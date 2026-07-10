"""
Optional backend for Bahasa Paraphraser.
Provides persistent history and document chunking for long texts.

Usage:
    pip install -r requirements.txt
    python main.py
"""

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import json
import os
from datetime import datetime

app = FastAPI(title="Bahasa Paraphraser Backend")

# CORS setup
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Restrict in production
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

HISTORY_FILE = "paraphrase_history.json"
CHUNK_SIZE = 2000  # tokens

class ParaphraseRequest(BaseModel):
    text: str
    model: str
    formality: str
    strength: str
    num_variants: int = 1

class HistoryEntry(BaseModel):
    id: str
    original: str
    variants: list
    model: str
    formality: str
    strength: str
    timestamp: str

def load_history():
    if os.path.exists(HISTORY_FILE):
        with open(HISTORY_FILE, 'r', encoding='utf-8') as f:
            return json.load(f)
    return []

def save_history(history):
    with open(HISTORY_FILE, 'w', encoding='utf-8') as f:
        json.dump(history, f, ensure_ascii=False, indent=2)

def chunk_text(text: str, chunk_size: int = CHUNK_SIZE) -> list:
    """Split text into chunks by sentences."""
    sentences = text.replace('!', '.').replace('?', '.').split('.')
    chunks = []
    current = []

    for sentence in sentences:
        sentence = sentence.strip()
        if not sentence:
            continue

        if sum(len(s.split()) for s in current) + len(sentence.split()) <= chunk_size:
            current.append(sentence)
        else:
            if current:
                chunks.append('. '.join(current) + '.')
            current = [sentence]

    if current:
        chunks.append('. '.join(current) + '.')

    return chunks

@app.get("/")
async def root():
    return {"status": "ok", "service": "Bahasa Paraphraser Backend"}

@app.get("/history")
async def get_history():
    return load_history()

@app.post("/history")
async def add_history(entry: HistoryEntry):
    history = load_history()
    history.insert(0, entry.dict())

    # Limit to 100 entries
    if len(history) > 100:
        history = history[:100]

    save_history(history)
    return {"status": "saved"}

@app.delete("/history")
async def clear_history():
    save_history([])
    return {"status": "cleared"}

@app.post("/chunk")
async def chunk_text_endpoint(text: str, chunk_size: Optional[int] = None):
    size = chunk_size or CHUNK_SIZE
    chunks = chunk_text(text, size)
    return {"chunks": chunks, "count": len(chunks)}

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
