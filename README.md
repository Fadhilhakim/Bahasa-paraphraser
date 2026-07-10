# Bahasa Paraphraser

<div align="center">

![Bahasa Paraphraser](https://img.shields.io/badge/Status-Active-success?style=for-the-badge)
![Ollama](https://img.shields.io/badge/Powered%20by-Ollama-purple?style=for-the-badge)
![Privacy](https://img.shields.io/badge/Privacy-100%25%20Local-green?style=for-the-badge)
![License](https://img.shields.io/badge/License-MIT-blue?style=for-the-badge)

**Paraphraser AI lokal untuk Bahasa Indonesia — tanpa cloud, tanpa biaya langganan.**

</div>

---

## ✨ Apa Itu Bahasa Paraphraser?

Bahasa Paraphraser adalah alat tulis ulang teks berbasis AI yang berjalan sepenuhnya di komputer Anda. Dengan Ollama, semua pemrosesan dilakukan secara lokal — tidak ada data yang dikirim ke server eksternal.

### Kasus Penggunaan

- **Penulis konten** yang ingin variasi kata untuk artikel yang sama
- **Mahasiswa** yang perlu menulis ulang pustaka dengan gaya berbeda
- **Profesional** yang membutuhkan email dengan tingkat formalitas berbeda
- **Pebisnis** yang ingin variasi pesan untuk audiens berbeda

---

## 🎯 Fitur

### Fitur Utama

| Fitur | Deskripsi |
|-------|-----------|
| **AI Lokal** | Semua berjalan di komputer Anda dengan Ollama |
| **3 Tingkat Formalitas** | Santai, Netral, atau Baku |
| **3 Tingkat Kekuatan** | Ringan (kata), Sedang (kalimat), Kuat (reformulasi penuh) |
| **Multi-Variasi** | Hasilkan 1-3 variasi sekaligus |
| **Streaming Response** | Lihat hasil terbentuk secara real-time |
| **Riwayat Lokal** | Semua histori tersimpan di browser |
| **Tips Menulis** | Bagian edukasi dengan tips menulis dan fakta menarik |

### Fitur Tambahan

- ✅ Tampilan light theme premium
- ✅ Responsive untuk mobile, tablet, desktop
- ✅ Aksesibilitas lengkap (keyboard navigation, ARIA labels)
- ✅ SEO-optimized metadata
- ✅ Tidak ada pelacakan atau analytics

---

## 🚀 Instalasi

### Prasyarat

- [Ollama](https://ollama.com) terinstal di komputer Anda
- Browser modern (Chrome, Firefox, Edge, Safari)

### Langkah 1: Instal Ollama

Unduh dan instal dari [ollama.com](https://ollama.com)

### Langkah 2: Unduh Model

Pilih model sesuai kemampuan hardware Anda:

```bash
# Light (CPU-only or under 16GB RAM):
bangundwir/bahasa-4b-chat or gemma2:2b

# Mid (16GB RAM, or 8-12GB VRAM):
Supa-AI/llama3-8b-cpt-sahabatai-v1-instruct:q4_1 or sailor2:8b

# High (24GB+ VRAM):
csalab/sahabatai1 (Sahabat-AI Gemma2-9B) or sailor2:20b (Recomended)
```

### Langkah 3: Jalankan Ollama

```bash
# Untuk development dengan CORS
OLLAMA_ORIGINS=http://localhost:5173 ollama serve

# Atau untuk akses dari port berapa pun
OLLAMA_ORIGINS=* ollama serve
```

### Langkah 4: Jalankan Aplikasi

```bash
# Opsi A: Langsung buka file (paling mudah)
# Buka index.html di browser

# Opsi B: Local server (direkomendasikan untuk konsistensi)
npx serve .

# Opsi C: Python
python -m http.server 8080
```

### Langkah 5: Mulai Menggunakan

1. Buka browser ke `http://localhost:3000` (atau sesuai port)
2. Pilih model dari dropdown
3. Pilih tingkat formalitas dan kekuatan
4. Tempel teks Anda
5. Klik **Parafrasekan**

---

## 📊 Perbandingan Model

| Model | Kualitas | Kecepatan | RAM | Rekomendasi |
|-------|----------|-----------|-----|-------------|
| `qwen2.5:7b` | ⭐⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ~8GB | **Terbaik** untuk kebanyakan pengguna |
| `llama3.2:3b` | ⭐⭐⭐⭐ | ⭐⭐⭐⭐⭐ | ~4GB | Untuk komputer dengan RAM terbatas |
| `gemma3:4b` | ⭐⭐⭐⭐ | ⭐⭐⭐⭐ | ~5GB | Alternatif seimbang |
| `llama3.1:8b` | ⭐⭐⭐⭐⭐ | ⭐⭐⭐ | ~10GB | Untuk hasil premium, perlu GPU |

> **Tips:** Model dengan `qwen2.5:7b` direkomendasikan karena keseimbangan kualitas dan kecepatan yang baik untuk tugas paraphrasing Bahasa Indonesia.

---

## 📁 Struktur Proyek

```
bahasa-paraphraser/
├── index.html          # Halaman utama aplikasi
├── style.css           # Stylesheet dengan design system
├── app.js              # Logic aplikasi (vanilla JavaScript)
├── README.md           # Dokumentasi proyek
└── server/             # (Opsional) Backend untuk fitur tambahan
    ├── main.py         # Python backend
    └── requirements.txt
```

---

## 🛠️ Teknologi

- **Frontend**: HTML5, CSS3 (modern features), Vanilla JavaScript (ES6+)
- **AI Backend**: [Ollama](https://ollama.com) (local LLM inference)
- **Fonts**: Plus Jakarta Sans, DM Sans, JetBrains Mono (Google Fonts)
- **No dependencies**: Tidak ada npm packages atau framework

---

## 🔒 Privasi

Semua pemrosesan terjadi secara lokal di komputer Anda:

- ❌ Tidak ada data dikirim ke cloud
- ❌ Tidak ada log atau tracking
- ❌ Tidak ada cookies tracking
- ✅ Riwayat hanya tersimpan di localStorage browser Anda
- ✅ Tidak ada server yang menyimpan apa pun

---

## 📝 Catatan Etika

Alat ini membantu menulis ulang teks untuk kejelasan dan gaya. Periksa kebijakan sekolah atau tempat kerja Anda tentang pengungkapan penggunaan bantuan AI.

---

## 🚧 Pengembangan Masa Depan

- [ ] Dukungan bahasa lain (English, dll)
- [ ] Mode perbandingan (original vs paraphrased side-by-side)
- [ ] Ekspor hasil ke berbagai format (DOCX, PDF)
- [ ] Integrasi keyboard shortcuts lebih lengkap
- [ ] Dark mode
- [ ] Tema kustom

---

## 🤝 Kontribusi

Kontribusi sangat diterima! Silakan buka issue atau pull request.

---

## 📄 Lisensi

MIT License — Gunakan sesuka hati.

---

<div align="center">

**Dibuat dengan ❤️ untuk komunitas penulis Bahasa Indonesia**

</div>
