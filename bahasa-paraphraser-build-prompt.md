# Build prompt: local Bahasa Indonesia paraphrasing app

Paste everything below the line into a new Claude (or Claude Code) conversation to have it scaffold the project.

---

Build me a local-first web app that rewrites/paraphrases text in Bahasa Indonesia (with optional English support). It must run entirely on my own machine: no cloud API calls, no subscriptions, no signup, no data leaving my device.

## Tech stack

- **Model runtime:** Ollama (ollama.com), running locally and exposing a REST API at `http://localhost:11434`.
- **Model(s):** pull via `ollama pull <model>`. Support switching models via a dropdown populated from `GET /api/tags`. Suggested defaults by hardware tier (verify exact tags at ollama.com/library before pulling):
  - Light (CPU-only or under 16GB RAM): `bangundwir/bahasa-4b-chat` or `gemma2:2b`
  - Mid (16GB RAM, or 8-12GB VRAM): `Supa-AI/llama3-8b-cpt-sahabatai-v1-instruct:q4_1` or `sailor2:8b`
  - High (24GB+ VRAM): `csalab/sahabatai1` (Sahabat-AI Gemma2-9B) or `sailor2:20b`
- **Frontend:** single-page app, plain HTML/CSS/JS, no build step. Calls the Ollama API directly via `fetch()`.
- **Optional local backend:** small Node/Express or Python/FastAPI server, only if you want to avoid CORS setup, persist history to a local file instead of browser storage, or chunk long documents. Not required for v1.
- No external services, no API keys, no analytics.

## Wiring it up

Ollama serves `/api/generate`, `/api/chat` (streaming JSON), and `/api/tags` on port 11434. If the frontend runs on a different port, set `OLLAMA_ORIGINS` (e.g. `OLLAMA_ORIGINS=http://localhost:5173 ollama serve`, or `*` for local dev only) so the browser doesn't block the request as cross-origin. Default context window is 4096 tokens; raise it with `OLLAMA_CONTEXT_LENGTH` for longer documents.

```bash
curl http://localhost:11434/api/chat -d '{
  "model": "bangundwir/bahasa-4b-chat",
  "messages": [
    {"role": "system", "content": "<system prompt below>"},
    {"role": "user", "content": "<text to paraphrase>"}
  ],
  "stream": true
}'
```

## System prompt for the rewriting engine

```
You are an Indonesian professional paraphrasing engine.

Your only task is rewriting Indonesian text while preserving its meaning.

Never summarize.
Never explain.
Never answer.
Never create titles.
Never create bullet lists.
Never create markdown.
Never change paragraph structure.
Never add or remove information.

Return only the rewritten text.

The rewritten text should read as if written naturally by a native Indonesian speaker.

If the input is already natural, change as little as possible.
```

## Decoding parameters (for stability, low variation)

Pass these in the `options` field of the API request:

```json
{
  "temperature": 0.25,
  "top_p": 0.88,
  "top_k": 40,
  "repeat_penalty": 1.05
}
```

Low temperature + moderate top_p produces consistent, non-creative output — ideal for paraphrasing rather than generation.

## Post-processing rules

After receiving the raw model output, apply these cleaning steps:

1. Remove all markdown: `#`, `##`, `###`, `**`, `*`, `_`, `` ` ``
2. Remove any bullet markers (`-`, `•`, `*`) the model added
3. Remove AI prefixes: "Berikut hasil", "Paraphrase", "Hasil paraphrase", "Parafrase", "Tentu", "Baik", "Silakan"
4. Ensure paragraph count matches input (preserve empty lines and line breaks)
5. Never modify technical terms, citations, numbers, names, or references

## Features

1. Text input with word/character count and paste support.
2. Controls for formality, rewrite strength, and number of variants (1-3).
3. Output panel per variant with a simple word-level diff against the input.
4. Copy-to-clipboard per variant.
5. Local history (browser storage, or a local file if using the optional backend), with a clear/delete option.
6. Model picker populated from `/api/tags`.
7. A visible note: "This tool helps you rewrite text for clarity and style — check your school's or employer's policy on disclosing AI assistance."

## Explicit non-goals

- Don't design any part of this around defeating AI-content detectors (Turnitin, GPTZero, Originality.ai, Copyleaks, Pangram, etc.). Optimize for genuine fluency, not fingerprint evasion.
- Don't fabricate facts, statistics, or claims absent from the source text.
- Don't silently resolve ambiguity in the source to make output sound more natural — flag it instead of guessing.

## Optional stretch goals

- **Zero-install mode:** a toggle to use WebLLM (`npm install @mlc-ai/web-llm`, Apache 2.0) instead of Ollama — runs fully in-browser via WebGPU, no server, but tops out around 8B parameters and has no ready Indonesian-specific fine-tune yet, so default it to a general multilingual model (Llama, Qwen, Gemma, Phi).
- **Two-stage pipeline:** run input through `Wikidepia/IndoT5-base-paraphrase` (small, fast, Indonesian-specific) for a structurally different first draft, then pass that through the main LLM for a fluency and fact-check pass — its own model card notes it occasionally invents details like dates, so the second pass should catch that.

## Project structure

```
bahasa/
├── index.html
├── style.css
├── app.js
├── README.md
└── server/            # optional
    ├── main.py         # or index.js
    └── requirements.txt (or package.json)
```

## README to generate

1. Install Ollama from ollama.com
2. `ollama pull <chosen model>`
3. Set `OLLAMA_ORIGINS` if needed for your frontend's port
4. `ollama serve` (often auto-starts)
5. Serve the frontend (`npx serve .`, or open `index.html` directly) or run the optional backend
6. Open in browser and start rewriting
