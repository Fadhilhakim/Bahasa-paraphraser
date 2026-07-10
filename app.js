/* =====================================================
   BAHASA PARAPHRASER — Application Logic
   ===================================================== */

const OLLAMA_URL = 'http://localhost:11434'; // sesuaikan dengan alamat dan port Ollama Anda
const HISTORY_KEY = 'bahasa-paraphraser-history';
const MAX_HISTORY = 50;

const SYSTEM_PROMPT = `You are an Indonesian professional paraphrasing engine.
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
If the input is already natural, change as little as possible.`;

// =====================================================
// EDUCATIONAL TIPS DATA (50 entries)
// =====================================================
const TIPS_DATA = [
  // Tips Menulis (1-15)
  {
    category: "Tips Menulis",
    categoryClass: "tips-writing",
    title: "Gunakan Kalimat Aktif",
    content: "Kalimat aktif lebih jelas dan langsung dibanding kalimat pasif. \"Dia menerima penghargaan\" lebih kuat dari \"Penghargaan itu diterima olehnya.\"",
    tahukah: "Dalam Bahasa Indonesia, kalimat pasif sering ditandai dengan kata \"di-\", \"ter-\", atau \"di...oleh\"."
  },
  {
    category: "Tips Menulis",
    categoryClass: "tips-writing",
    title: "Prinsip KISS",
    content: "Keep It Simple, Stupid — keep it short and simple. Kalimat pendek lebih mudah dipahami. Pecah kalimat panjang menjadi dua atau lebih kalimat pendek.",
    tahukah: "Kalimat ideal memiliki 15-20 kata. Kalimat lebih dari 40 kata cenderung membingungkan pembaca."
  },
  {
    category: "Tips Menulis",
    categoryClass: "tips-writing",
    title: "Hindari Kata Pengisi",
    content: "Kurangi penggunaan kata seperti \"sangat\", \"sekali\", \"paling\", \"agak\", \"sedikit\", \"mungkin\", \"kiranya\". Kata-kata ini melemahkan tulisan.",
    tahukah: "Dalam penulisan akademis, kata pengisi dapat menurunkan kredibilitas penulis."
  },
  {
    category: "Tips Menulis",
    categoryClass: "tips-writing",
    title: "Gunakan Verb yang Spesifik",
    content: "Alih-alih \"melakukan\", gunakan \"menciptakan\", \"mengorganisir\", \"menganalisis\". Kata kerja spesifik membuat tulisan lebih hidup.",
    tahukah: "Dalam linguistik, ini disebut \"register\" — pilihan kata yang tepat untuk konteks tertentu."
  },
  {
    category: "Tips Menulis",
    categoryClass: "tips-writing",
    title: "Punctuation Matters",
    content: "Tanda baca bukan penghias. Titik, koma, dan tanda seru mengubah makna. \"Ayo makan!\" berbeda dengan \"Ayo, makan.\"",
    tahukah: "Bahasa Indonesia baku menggunakan tanda seru (!) hanya untuk seruan atau perintah bersemangat."
  },
  {
    category: "Tips Menulis",
    categoryClass: "tips-writing",
    title: "Buat Paragraf yang Padat",
    content: "Satu paragraf = satu ide utama. Mulailah dengan kalimat topik, lalu elaborasi, akhiri dengan transisi ke paragraf berikutnya.",
    tahukah: "Paragraf ideal memiliki 3-5 kalimat. Paragraf terlalu panjang membuat pembaca lelah."
  },
  {
    category: "Tips Menulis",
    categoryClass: "tips-writing",
    title: "Show, Don't Tell",
    content: "Alih-alih \"Dia marah\", tulis \"Tangannya mengepal, wajahnya memerah.\" Deskripsi spesifik lebih kuat dari pernyataan abstrak.",
    tahukah: "Teknik ini populer dalam penulisan kreatif dan fiksi, tapi juga efektif dalam esai dan artikel."
  },
  {
    category: "Tips Menulis",
    categoryClass: "tips-writing",
    title: "Hindari Repetisi yang Tidak Perlu",
    content: "Ulangi kata kunci untuk emphasis, tapi hindari mengulang ide yang sama dengan kata berbeda. Ini membuat tulisan berbelit.",
    tahukah: "Repetisi disengaja disebut \"epizeuxis\" dan digunakan untuk efek dramatis, seperti \"Sudah, sudah, cukup!\""
  },
  {
    category: "Tips Menulis",
    categoryClass: "tips-writing",
    title: "Gunakan Transisi yang Halus",
    content: "Hubungkan paragraf dengan kata transisi: \"Selain itu\", \"Kemudian\", \"Sebagai akibat\", \"Meskipun demikian\". Ini menjaga alur tulisan.",
    tahukah: "Transisi yang tepat dapat meningkatkan readability score hingga 20%."
  },
  {
    category: "Tips Menulis",
    categoryClass: "tips-writing",
    title: "Konsisten dalam Tone",
    content: "Pilih tone yang sesuai: formal untuk akademis, kasual untuk blog, profesional untuk bisnis. Jangan campur aduk dalam satu tulisan.",
    tahukah: "Tone konsisten membantu pembaca membangun ekspektasi dan tetap engaged."
  },
  {
    category: "Tips Menulis",
    categoryClass: "tips-writing",
    title: "Edit with Fresh Eyes",
    content: "Setelah menulis, simpan dokumen dan edit keesokan harinya. Mata yang segar menemukan kesalahan yang terlewat.",
    tahukah: "Ada yang namanya \"curse of knowledge\" — penulis lupa bahwa pembaca tidak memiliki konteks yang sama."
  },
  {
    category: "Tips Menulis",
    categoryClass: "tips-writing",
    title: "Baca Keras-keras",
    content: "Membaca tulisan dengan suara keras membantu menemukan kalimat yang awkward atau sulit dipahami. Telinga menangkap apa yang mata lewatkan.",
    tahukah: "Teknik ini membantu menemukan run-on sentences yang sering terlewat saat diam-diam membaca."
  },
  {
    category: "Tips Menulis",
    categoryClass: "tips-writing",
    title: "Avoid Nominalization",
    content: "Hindari mengubah kata kerja menjadi kata benda. \"Dia membuat keputusan\" lebih baik dari \"Dia mengambil keputusan\".",
    tahukah: "Dalam linguistik, nominalisasi adalah proses mengubah kata kerja menjadi kata benda, sering membuat kalimat berbelit."
  },
  {
    category: "Tips Menulis",
    categoryClass: "tips-writing",
    title: "Gunakan Heading dengan Bijak",
    content: "Heading membantu pembaca scan konten. Gunakan heading yang informatif, bukan generik seperti \"Bagian 1\".",
    tahukah: "Pembaca online biasanya hanya membaca heading dan kalimat pertama paragraf sebelum memutuskan membaca lebih dalam."
  },
  {
    category: "Tips Menulis",
    categoryClass: "tips-writing",
    title: "Tutup dengan Kesimpulan yang Kuat",
    content: "Jangan akhiri dengan \"Demikian yang dapat saya sampaikan\" yang lemah. Tutup dengan ringkasan atau call-to-action yang jelas.",
    tahukah: "Prinsip primacy dan recency menunjukkan bahwa pembaca mengingat bagian awal dan akhir tulisan paling baik."
  },

  // Fakta Bahasa Indonesia (16-30)
  {
    category: "Fakta Bahasa",
    categoryClass: "tips-writing",
    title: "Asal Usul 'Mafia'",
    content: "Kata 'mafia' dalam Bahasa Indonesia bukan dari Italia, tapi dari bahasa Melayu 'maaf' yang kemudian berubah makna secara historis. Menarik, bukan?",
    tahukah: "Banyak kata serapan Indonesia sebenarnya berakar dari bahasa Sanskerta, Arab, dan Portugis."
  },
  {
    category: "Fakta Bahasa",
    categoryClass: "tips-writing",
    title: "'Di' vs 'Ke'",
    content: "\"Pergi ke sekolah\" (arah tujuan) vs \"Ia di sekolah\" (lokasi). \"Ke\" menunjukkan gerakan menuju, \"di\" menunjukkan tempat berada.",
    tahukah: "Kesalahan ini sangat umum bahkan di media resmi. Perhatikan konsistensi penggunaan dalam tulisan Anda."
  },
  {
    category: "Fakta Bahasa",
    categoryClass: "tips-writing",
    title: "Huruf Kapital yang Benar",
    content: "Gunakan kapital untuk: nama orang, nama tempat, nama bangsa, judul buku (awalan kata), awal kalimat. Bukan untuk mata pelajaran!",
    tahukah: "\"Bahasa indonesia\" salah, yang benar \"Bahasa Indonesia\" (nama bahasa bangsa)."
  },
  {
    category: "Fakta Bahasa",
    categoryClass: "tips-writing",
    title: "'Yang' Bukan Selalu Perlu",
    content: "\"Orang yang的那个\" redundant. \"Orang itu\" sudah cukup. Kurangi penggunaan 'yang' yang tidak perlu.",
    tahukah: "Dalam percakapan santai, pengurangan 'yang' justru membuat bahasa terasa lebih natural."
  },
  {
    category: "Fakta Bahasa",
    categoryClass: "tips-writing",
    title: "Penulisan Angka",
    content: "Angka 1-9 ditulis dengan huruf, 10 ke atas ditulis dengan angka. Pengecualian: awal kalimat harus huruf, pengukuran harus angka.",
    tahukah: "\"Saya punya tiga ekor kucing\" (benar) vs \"Saya punya 12 ekor kucing\" (benar juga)."
  },
  {
    category: "Fakta Bahasa",
    categoryClass: "tips-writing",
    title: "'Telepon' atau 'Telepon'?",
    content: "Ejaan resmi adalah \"telepon\" (bukan \"telpon\"). Prefiks \"te-\" pada kata serapan menunjukkan kata benda. \"Menelepon\" (verba).",
    tahukah: "PUEBI (Pedoman Umum Ejaan Bahasa Indonesia) mengatur penulisan kata serapan ini."
  },
  {
    category: "Fakta Bahasa",
    categoryClass: "tips-writing",
    title: "Negasi Ganda",
    content: "\"Tidak tidak\" dalam bahasa Indonesia bisa bermakna affirmation (benar), berbeda dengan bahasa Inggris yang Double Negative Rules.",
    tahukah: "\"Saya tidak tidak mau\" sebenarnya berarti \"Saya memang mau\" dalam konteks informal."
  },
  {
    category: "Fakta Bahasa",
    categoryClass: "tips-writing",
    title: "Penulisan Singkatan",
    content: "Dr., Mr., Nr. (pakai titik). NATO, IKEA, NASA (tanpa titik). Panjang usia Indonesia (tanpa kapital 'i' karena bukan nama diri).",
    tahukah: "Aturan ini membedakan singkatan (singkatan jalan) dari akronim (NASA)."
  },
  {
    category: "Fakta Bahasa",
    categoryClass: "tips-writing",
    title: "Gabungan Kata",
    content: "\"Budaya tinggi\", \"adat istiadat\", \"karya tulis\". Kata yang digabung tidak perlu lagi menggunakan hyphen atau spasi.",
    tahukah: "PB1 (Pedoman Bahasa Pusat Bahasa) 1987 merekomendasikan gabungan kata tanpa penghubung."
  },
  {
    category: "Fakta Bahasa",
    categoryClass: "tips-writing",
    title: "'Sang' sebagai Artikel",
    content: "\"Sang raja\" = \"the king\" dalam bahasa Inggris. \"Sang\" adalah artikel definitif khas bahasa Melayu klasik yang masih dipakai.",
    tahukah: "\"Mega bintang\" tidak perlu \"sang\" karena sudah jelas maknanya."
  },
  {
    category: "Fakta Bahasa",
    categoryClass: "tips-writing",
    title: "Awalan 'Me-' yang Bermakna",
    content: "\"Menerjemahkan\" (ke bahasa lain), \"mentranslate\" (salah). Awalan 'me-' menunjukkan proses aktif yang benar dalam KBBI.",
    tahukah: "\"Mengoperasikan\" berasal dari 'operasi', bukan 'operate'. Ini mengapa penulisan resmi menggunakan 'mekanisme', bukan 'mekanisme'."
  },
  {
    category: "Fakta Bahasa",
    categoryClass: "tips-writing",
    title: "Kata Serapan dari Sanskerta",
    content: "70% kosakata dasar Indonesia berakar Sanskerta: nama (nama), waktu (waktu), bumi (bumi), air (air). Ini yang membuat Indonesia unik.",
    tahukah: "Kata \"negara\" berasal dari Sanskrit \"nagahara\" yang berarti \"tanah wilayah\"."
  },
  {
    category: "Fakta Bahasa",
    categoryClass: "tips-writing",
    title: "Penggunaan Tanda Kutip",
    content: "Gunakan „…\" untuk kutipan dalam kutipan. „Dia bilang, „Saya akan datang,\" kata Ani.\" Ini mengikuti PUEBI.",
    tahukah: 'Tanda kutip ganda „...“ berbeda dengan tanda kutip tunggal ‘...’ untuk kutipan dalam kutipan.'
  },
  {
    category: "Fakta Bahasa",
    categoryClass: "tips-writing",
    title: "'Karena' vs 'Karana'",
    content: "\"Karena\" (konjungsi, penunjuk sebab) vs \"karena\" (kata depan, penunjuk waktu). \"Karena sakit, ia tidak masuk\" vs \"Ia menangis karena.\"",
    tahukah: "Dalam konteks modern, perbedaan ini jarang dipertimbangkan dan \"karena\" sudah seragam untuk kedua makna."
  },
  {
    category: "Fakta Bahasa",
    categoryClass: "tips-writing",
    title: "Kata Baku vs Tidak Baku",
    content: "\"Tidak\" (baku) vs \"ndak/gak\" (tidak baku). \"Apakah\" (baku) vs \"apa\" (konversi). \"Saya\" (baku) vs \"gua\" (slang).",
    tahukah: "Konteks menentukan: \"gak\" fine untuk chat, \"tidak\" untuk email resmi."
  },

  // Microsoft Word Tips (31-40)
  {
    category: "Microsoft Word",
    categoryClass: "tips-word",
    title: "Shortcut Ctrl + Shift + V",
    content: "Jangan paste dengan formatting. Copy teks, lalu tekan Ctrl+Shift+V untuk paste sebagai plain text. Bersih dan rapi tanpa font asing.",
    tahukah: "Ini alternatif \"Paste Special > Unformatted Text\" tapi lebih cepat."
  },
  {
    category: "Microsoft Word",
    categoryClass: "tips-word",
    title: "Navigation Pane",
    content: "Tekan Alt+W + V untuk membuka Navigation Pane. Klik \"Heading\" untuk lompat ke bagian dokumen dengan cepat.",
    tahukah: "Feature ini sangat berguna untuk dokumen panjang seperti skripsi atau laporan tahunan."
  },
  {
    category: "Microsoft Word",
    categoryClass: "tips-word",
    title: "Format Painter Ganda",
    content: "Klik Format Painter sekali untuk paste satu kali. Klik dua kali untuk aktif terus — paste ke banyak tempat tanpa klik berulang.",
    tahukah: "Tekan ESC untuk menonaktifkan Format Painter yang aktif."
  },
  {
    category: "Microsoft Word",
    categoryClass: "tips-word",
    title: "Styles Panel",
    content: "Gunakan Styles (Ctrl+Alt+Shift+S) bukan formatting manual. Heading 1, Heading 2, dll. Saat perlu rubah format semua, cukup ubah style.",
    tahukah: "Styles juga mengontrol daftar isi otomatis dan outline view."
  },
  {
    category: "Microsoft Word",
    categoryClass: "tips-word",
    title: "Find & Replace Canggih",
    content: "Ctrl+H membuka Find & Replace. Klik \"More\" untuk regex, format, wildcard. Ganti kapitalization atau hapus spasi berlebihan sekaligus.",
    tahukah: "Find dengan wildcard \"<[A-Z]\" bisa menemukan semua kata yang salah kapital di tengah kalimat."
  },
  {
    category: "Microsoft Word",
    categoryClass: "tips-word",
    title: "AutoCorrect untuk Singkatan",
    content: "File > Options > Proofing > AutoCorrect Options. Tambahkan singkatan seperti \"yt\" → \"YouTube\" untuk input lebih cepat.",
    tahukah: "AutoCorrect juga bisa digunakan untuk koreksi otomatis kata yang sering typo."
  },
  {
    category: "Microsoft Word",
    categoryClass: "tips-word",
    title: "Heading untuk Outline",
    content: "Gunakan Heading 1 untuk bab, Heading 2 untuk subbab, dst. Bukan cuma untuk visual, tapi untuk struktur logical document.",
    tahukah: "Heading yang benar memungkinkan Anda membuat Table of Contents dalam 2 klik."
  },
  {
    category: "Microsoft Word",
    categoryClass: "tips-word",
    title: "Quick Parts",
    content: "Insert > Quick Parts > Save Selection. Simpan blok teks yang sering dipakai — tanda tangan, alamat, paragraf standar.",
    tahukah: "AutoText (pendahulu Quick Parts) masih bisa diakses dengan mengetik nama dan tekan F3."
  },
  {
    category: "Microsoft Word",
    categoryClass: "tips-word",
    title: "Track Changes untuk Kolaborasi",
    content: "Review > Track Changes. Setiap perubahan terekam dengan nama editor dan timestamp. Accept/Reject per perubahan.",
    tahukah: "Track Changes adalah standar industri untuk editing dokumen legal dan akademis."
  },
  {
    category: "Microsoft Word",
    categoryClass: "tips-word",
    title: "Section Break untuk Layout Berbeda",
    content: "Insert > Page > Break > Section Break (Next Page). Berbeda header/footer, orientasi, atau margin per section.",
    tahukah: "Section Break berbeda dari Page Break — Section Break memungkinkan formatting berbeda dalam satu dokumen."
  },

  // Microsoft Office Productivity (41-48)
  {
    category: "Office Productivity",
    categoryClass: "tips-office",
    title: "Ctrl + F di Mana Saja",
    content: "Ctrl+F bukan cuma di browser. Tekan di Windows Explorer untuk cari file, di Excel untuk cari cell, di PowerPoint untuk cari slide.",
    tahukah: "Di PowerPoint, Ctrl+F membuka Selection Pane untuk manage semua objek di slide."
  },
  {
    category: "Office Productivity",
    categoryClass: "tips-office",
    title: "Excel: Ctrl + Shift + L",
    content: "Toggle AutoFilter di Excel dengan satu shortcut. Berguna untuk filter data tabel tanpa klik ribbon menu.",
    tahukah: "Alt+↓ membuka dropdown filter di cell yang difilter."
  },
  {
    category: "Office Productivity",
    categoryClass: "tips-office",
    title: "PowerPoint: B untuk Blackout",
    content: "Presentasi dan mau layar hitam? Tekan B. Tekan lagi untuk kembali. Atau W untuk layar putih.",
    tahukah: "Ini lebih cepat daripada mencari menu \"Screen\" saat presentasi."
  },
  {
    category: "Office Productivity",
    categoryClass: "tips-office",
    title: "Outlook: Quick Parts untuk Email",
    content: "Simpan template email di Quick Parts. Tinggal insert dari ribbon tanpa ketik ulang. Efficient untuk CS atau sales.",
    tahukah: "Quick Parts di Outlook berbeda dengan Word — mereka tidak sinkron."
  },
  {
    category: "Office Productivity",
    categoryClass: "tips-office",
    title: "Ctrl + Drag untuk Copy",
    content: "Tekan Ctrl sambil drag file di Windows Explorer untuk copy, tanpa Ctrl tetap move. Ini sering lebih cepat dari copy-paste.",
    tahukah: "Shift+Drag untuk force move, Alt+Drag untuk create shortcut."
  },
  {
    category: "Office Productivity",
    categoryClass: "tips-office",
    title: "Print to PDF",
    content: "Bukannya save as PDF (yang tidak selalu tersedia), gunakan Print > Microsoft Print to PDF atau Ctrl+P > Save as PDF.",
    tahukah: "Ini menjamin format persis seperti yang dilihat di layar."
  },
  {
    category: "Office Productivity",
    categoryClass: "tips-office",
    title: "Snipping Tool",
    content: "Win+Shift+S untuk screenshot bagian layar. Atau Win+PrtScn untuk screenshot full screen langsung tersimpan.",
    tahukah: "Snipping Tool lama masih ada di Windows 11 untuk annotate, screenshot with delay, dll."
  },
  {
    category: "Office Productivity",
    categoryClass: "tips-office",
    title: "Undo yang Banyak",
    content: "Ctrl+Z untuk undo satu langkah. Tekan berulang untuk undo banyak. Ctrl+Y untuk redo. Tidak ada batas berapa banyak undo yang bisa dilakukan.",
    tahukah: "Excel undo bisa sampai 100 langkah, Word sampai 20 langkah (configurable)."
  },

  // AI Writing Tips (49-52)
  {
    category: "AI Writing",
    categoryClass: "tips-ai",
    title: "Prompt yang Spesifik",
    content: "Semakin detail prompt, semakin akurat hasil. Beri konteks: siapa target pembaca, tone apa, panjang berapa, format apa.",
    tahukah: "AI seperti manusia — pertanyaan vague menghasilkan jawaban vague."
  },
  {
    category: "AI Writing",
    categoryClass: "tips-ai",
    title: "Verify AI Output",
    content: "AI bisa \"hallucinate\" — menghasilkan informasi yang terdengar plausible tapi salah. Selalu cross-check fakta dan data.",
    tahukah: "Gejala ini lebih parah pada model lama dan topik niche."
  },
  {
    category: "AI Writing",
    categoryClass: "tips-ai",
    title: "Paraphrase sebagai Awal",
    content: "Gunakan AI untuk paraphrasing sebagai langkah pertama, bukan final. Edit manual untuk nuance, konteks, dan personal touch.",
    tahukah: "AI paraphrasing bagus untuk variety kata, tapi manusia lebih baik untuk voice dan authenticity."
  },
  {
    category: "AI Writing",
    categoryClass: "tips-ai",
    title: "Avoid Plagiarism dengan Transform",
    content: "Jangan langsung copy-paste output AI. Transform: rubah struktur, tambahkan insight pribadi, sesuaikan dengan voice Anda.",
    tahukah: "Beberapa platform sudah bisa mendeteksi teks yang 100% generated AI."
  },
  {
    category: "AI Writing",
    categoryClass: "tips-ai",
    title: "Iterative Refinement",
    content: "AI bukan magic wand. Minta draft pertama, berikan feedback, minta revisi. Proses iterative menghasilkan output terbaik.",
    tahukah: "Ini disebut \"human-in-the-loop\" — kolaborasi manusia-AI untuk hasil optimal."
  }
];

// =====================================================
// DOM Elements
// =====================================================
const modelSelect = document.getElementById('model-select');
const refreshBtn = document.getElementById('refresh-models');
const formalitySelect = document.getElementById('formality');
const strengthSelect = document.getElementById('strength');
const variantsSelect = document.getElementById('variants');
const inputText = document.getElementById('input-text');
const wordCount = document.getElementById('word-count');
const paraphraseBtn = document.getElementById('paraphrase-btn');
const clearBtn = document.getElementById('clear-btn');
const outputSection = document.getElementById('output-section');
const historyList = document.getElementById('history-list');
const historyEmpty = document.getElementById('history-empty');
const historyCount = document.getElementById('history-count');
const historyToggle = document.getElementById('history-toggle');
const historyContent = document.getElementById('history-content');
const clearHistoryBtn = document.getElementById('clear-history-btn');
const connectionStatus = document.getElementById('connection-status');
const placeholderHint = document.querySelector('.editor-placeholder-hint');

// Tips elements
const tipsCard = document.getElementById('tips-card');
const tipsCategory = document.getElementById('tips-category');
const tipsCardTitle = document.getElementById('tips-card-title');
const tipsCardContent = document.getElementById('tips-card-content');
const tipsTahukah = document.getElementById('tips-tahukah');
const tahukahContent = document.getElementById('tahukah-content');
const tipsRefresh = document.getElementById('tips-refresh');

// State
let models = [];
let isGenerating = false;
let currentTipIndex = -1;
let usedTipIndices = [];

// =====================================================
// Initialize
// =====================================================
document.addEventListener('DOMContentLoaded', () => {
  loadHistory();
  fetchModels();
  setupEventListeners();
  initTips();
  updatePlaceholderVisibility();
});

// =====================================================
// Event Listeners
// =====================================================
function setupEventListeners() {
  inputText.addEventListener('input', () => {
    updateWordCount();
    updatePlaceholderVisibility();
  });
  inputText.addEventListener('focus', updatePlaceholderVisibility);
  inputText.addEventListener('blur', updatePlaceholderVisibility);

  paraphraseBtn.addEventListener('click', handleParaphrase);
  clearBtn.addEventListener('click', clearInput);
  refreshBtn.addEventListener('click', fetchModels);
  clearHistoryBtn.addEventListener('click', clearHistory);

  historyToggle.addEventListener('click', toggleHistory);
  tipsRefresh.addEventListener('click', showRandomTip);

  // Keyboard shortcuts
  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleParaphrase();
    }
  });
}

function updatePlaceholderVisibility() {
  if (inputText.value || inputText === document.activeElement) {
    placeholderHint.classList.add('hidden');
  } else {
    placeholderHint.classList.remove('hidden');
  }
}

// =====================================================
// Word Count
// =====================================================
function updateWordCount() {
  const text = inputText.value;
  const words = text.trim() ? text.trim().split(/\s+/).filter(w => w.length > 0).length : 0;
  const chars = text.length;

  const wordCountEl = wordCount.querySelector('.word-count-number');
  const charCountEl = wordCount.querySelectorAll('.word-count-number')[1];

  if (wordCountEl) wordCountEl.textContent = words;
  if (charCountEl) charCountEl.textContent = chars;
}

// =====================================================
// Ollama Connection
// =====================================================
async function fetchModels() {
  setConnectionStatus('loading', 'Memuat...');
  refreshBtn.disabled = true;
  updateRefreshButton();

  try {
    const response = await fetch(`${OLLAMA_URL}/api/tags`);
    if (!response.ok) throw new Error('Failed to fetch models');

    const data = await response.json();
    models = data.models || [];

    modelSelect.innerHTML = '';
    if (models.length === 0) {
      modelSelect.innerHTML = '<option value="">Tidak ada model</option>';
      setConnectionStatus('error', 'Tidak ada model');
    } else {
      models.forEach(model => {
        const option = document.createElement('option');
        option.value = model.name;
        option.textContent = model.name;
        modelSelect.appendChild(option);
      });

      if (models.length > 0) {
        modelSelect.value = models[0].name;
      }
      setConnectionStatus('connected', `Terhubung (${models.length} model)`);
    }
  } catch (error) {
    setConnectionStatus('error', 'Tidak dapat terhubung ke Ollama');
    modelSelect.innerHTML = '<option value="">Ollama tidak berjalan</option>';
    console.error('Error fetching models:', error);
  } finally {
    refreshBtn.disabled = false;
    updateRefreshButton();
  }
}

function setConnectionStatus(state, message) {
  connectionStatus.className = `header-status ${state}`;
  connectionStatus.querySelector('.status-text').textContent = message;
}

function updateRefreshButton() {
  if (refreshBtn.disabled) {
    refreshBtn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" class="spinning">
        <path d="M14 9a5 5 0 11-1.25-3.5M14 4v4h-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `;
  } else {
    refreshBtn.innerHTML = `
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
        <path d="M14 9a5 5 0 11-1.25-3.5M14 4v4h-4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
    `;
  }
}

// =====================================================
// Paraphrase Logic
// =====================================================
async function handleParaphrase() {
  const text = inputText.value.trim();
  if (!text) {
    shakeElement(paraphraseBtn);
    return;
  }

  const model = modelSelect.value;
  if (!model) {
    shakeElement(modelSelect);
    return;
  }

  if (isGenerating) return;
  isGenerating = true;

  paraphraseBtn.classList.add('loading');
  paraphraseBtn.disabled = true;

  const formality = formalitySelect.value;
  const strength = strengthSelect.value;
  const numVariants = parseInt(variantsSelect.value);

  // Show loading cards
  outputSection.innerHTML = `
    <div class="output-variants">
      ${Array(numVariants).fill().map((_, i) => `
        <div class="variant-card" id="variant-${i}">
          <div class="variant-header">
            <span class="variant-title">Variasi ${i + 1}</span>
            <div class="variant-loading">
              <span class="variant-loading-bar"></span>
              <span>Memproses...</span>
            </div>
          </div>
          <div class="variant-content">
            <div class="diff-view"><span class="generating">Generating...</span></div>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  try {
    const results = await Promise.all(
      Array(numVariants).fill().map((_, i) =>
        generateVariant(text, model, formality, strength, i, numVariants === 1)
      )
    );

    saveToHistory(text, results, model, formality, strength);

    // Scroll to results
    outputSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
  } catch (error) {
    console.error('Error generating variants:', error);
    outputSection.innerHTML = `
      <div class="variant-card">
        <div class="variant-header">
          <span class="variant-title">Error</span>
        </div>
        <div class="variant-content">
          <div class="diff-view" style="color: var(--color-error);">
            Gagal menghasilkan parafrase. Pastikan Ollama berjalan dan model dipilih.
          </div>
        </div>
      </div>
    `;
  } finally {
    isGenerating = false;
    paraphraseBtn.classList.remove('loading');
    paraphraseBtn.disabled = false;
  }
}

async function generateVariant(text, model, formality, strength, variantIndex, computeDiff = false) {
  // ponytail: inline post-processing, no extra abstraction needed
  const postProcess = (raw) => {
    let out = raw
      // Remove markdown headers
      .replace(/^#+\s+/gm, '')
      // Remove bold/italic markers
      .replace(/\*\*(.+?)\*\*/g, '$1')
      .replace(/\*(.+?)\*/g, '$1')
      .replace(/__(.+?)__/g, '$1')
      .replace(/_(.+?)_/g, '$1')
      // Remove inline code markers
      .replace(/`(.+?)`/g, '$1')
      // Remove bullet markers at line start
      .replace(/^[\s]*[-•*]\s+/gm, '')
      // Remove numbered lists that weren't in original (detect if input had numbering)
      .replace(/^(\d+)\.\s+(?=\S)/gm, '$1. ')
      // Remove common AI prefixes
      .replace(/^(Berikut hasil|Paraphrase|Hasil paraphrase|Parafrase|Tentu|Baik|Silakan)[\s:]+/gim, '')
      .trim();
    return out;
  };

  const userPrompt = `Rewrite this text preserving meaning and paragraph structure. Output only the rewritten text:

${text}`;

  const response = await fetch(`${OLLAMA_URL}/api/chat`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: model,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userPrompt }
      ],
      stream: true,
      options: {
        temperature: 0.25,
        top_p: 0.88,
        top_k: 40,
        repeat_penalty: 1.05,
        num_predict: -1
      }
    }),
    signal: AbortSignal.timeout(180000)
  });

  if (!response.ok) throw new Error('Generation failed');

  const reader = response.body.getReader();
  const decoder = new TextDecoder();
  let result = '';
  const diffEl = document.getElementById(`variant-${variantIndex}`)?.querySelector('.diff-view');

  while (true) {
    const { done, value } = await reader.read();
    if (done) break;

    const chunk = decoder.decode(value);
    const lines = chunk.split('\n').filter(Boolean);

    for (const line of lines) {
      try {
        const data = JSON.parse(line);
        if (data.message?.content) {
          result += data.message.content;
          if (diffEl) {
            diffEl.innerHTML = escapeHtml(result) + '<span class="generating">|</span>';
          }
        }
      } catch {
        // Skip malformed JSON
      }
    }
  }

  const rawResult = result.trim();
  // Apply post-processing to clean any markdown/formatting artifacts
  const finalResult = postProcess(rawResult);

  // Update card with final result and copy button
  const card = document.getElementById(`variant-${variantIndex}`);
  if (card) {
    const header = card.querySelector('.variant-header');
    header.innerHTML = `
      <span class="variant-title">Variasi ${variantIndex + 1}</span>
      <div class="variant-actions">
        <button class="btn btn-sm btn-secondary copy-btn" data-text="${escapeHtml(finalResult)}">
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <rect x="4" y="4" width="8" height="8" rx="1" stroke="currentColor" stroke-width="1.5"/>
            <path d="M2 10V3a1 1 0 011-1h7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
          </svg>
          Salin
        </button>
      </div>
    `;

    if (diffEl) {
      diffEl.textContent = finalResult;
    }

    // Add copy listener
    const copyBtn = header.querySelector('.copy-btn');
    copyBtn.addEventListener('click', () => handleCopy(finalResult, copyBtn));
  }

  return finalResult;
}

function handleCopy(text, btn) {
  navigator.clipboard.writeText(text).then(() => {
    btn.classList.add('copied');
    btn.innerHTML = `
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
        <path d="M3 7l3 3 5-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      Tersalin!
    `;
    setTimeout(() => {
      btn.classList.remove('copied');
      btn.innerHTML = `
        <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
          <rect x="4" y="4" width="8" height="8" rx="1" stroke="currentColor" stroke-width="1.5"/>
          <path d="M2 10V3a1 1 0 011-1h7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
        </svg>
        Salin
      `;
    }, 2000);
  });
}

function shakeElement(el) {
  el.style.animation = 'shake 0.5s';
  setTimeout(() => el.style.animation = '', 500);
}

// =====================================================
// Utility Functions
// =====================================================
function escapeHtml(text) {
  const div = document.createElement('div');
  div.textContent = text;
  return div.innerHTML;
}

function clearInput() {
  inputText.value = '';
  updateWordCount();
  updatePlaceholderVisibility();
  outputSection.innerHTML = '';
  inputText.focus();
}

// =====================================================
// History Management
// =====================================================
function loadHistory() {
  const history = getHistory();
  renderHistory(history);
  updateHistoryUI(history.length);
}

function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(HISTORY_KEY)) || [];
  } catch {
    return [];
  }
}

function saveToHistory(original, variants, model, formality, strength) {
  const history = getHistory();

  history.unshift({
    id: Date.now(),
    original,
    variants,
    model,
    formality,
    strength,
    timestamp: new Date().toISOString()
  });

  if (history.length > MAX_HISTORY) {
    history.splice(MAX_HISTORY);
  }

  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
  renderHistory(history);
  updateHistoryUI(history.length);
}

function renderHistory(history) {
  if (history.length === 0) {
    historyList.innerHTML = '';
    historyEmpty.hidden = false;
    return;
  }

  historyEmpty.hidden = true;

  historyList.innerHTML = history.map(item => `
    <article class="history-item" data-id="${item.id}" tabindex="0" role="button" aria-label="Muat ulang hasil paraphrasing">
      <div class="history-item-header">
        <div class="history-item-meta">
          <span class="history-item-badge">${getFormalityLabel(item.formality)}</span>
          <span class="history-item-badge">${getStrengthLabel(item.strength)}</span>
        </div>
        <span class="history-item-time">${formatTime(item.timestamp)}</span>
      </div>
      <p class="history-item-preview">${escapeHtml(item.original)}</p>
    </article>
  `).join('');

  // Add click listeners
  document.querySelectorAll('.history-item').forEach(el => {
    el.addEventListener('click', () => loadHistoryItem(el.dataset.id));
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        loadHistoryItem(el.dataset.id);
      }
    });
  });
}

function loadHistoryItem(id) {
  const history = getHistory();
  const item = history.find(h => h.id === parseInt(id));
  if (!item) return;

  inputText.value = item.original;
  updateWordCount();
  updatePlaceholderVisibility();

  // Re-render variants
  outputSection.innerHTML = `
    <div class="output-variants">
      ${item.variants.map((text, i) => `
        <div class="variant-card" id="variant-${i}">
          <div class="variant-header">
            <span class="variant-title">Variasi ${i + 1}</span>
            <div class="variant-actions">
              <button class="btn btn-sm btn-secondary copy-btn" data-text="${escapeHtml(text)}">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <rect x="4" y="4" width="8" height="8" rx="1" stroke="currentColor" stroke-width="1.5"/>
                  <path d="M2 10V3a1 1 0 011-1h7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
                Salin
              </button>
            </div>
          </div>
          <div class="variant-content">
            <div class="diff-view">${escapeHtml(text)}</div>
          </div>
        </div>
      `).join('')}
    </div>
  `;

  // Add copy listeners
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', () => handleCopy(btn.dataset.text, btn));
  });

  // Scroll to top
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function updateHistoryUI(count) {
  historyCount.textContent = count;
  clearHistoryBtn.hidden = count === 0;
}

function toggleHistory() {
  const isExpanded = historyToggle.getAttribute('aria-expanded') === 'true';
  historyToggle.setAttribute('aria-expanded', !isExpanded);
  historyContent.hidden = isExpanded;
}

function clearHistory() {
  if (confirm('Hapus semua riwayat?')) {
    localStorage.removeItem(HISTORY_KEY);
    renderHistory([]);
    updateHistoryUI(0);
  }
}

function getFormalityLabel(formality) {
  const labels = { santai: 'Santai', netral: 'Netral', baku: 'Baku' };
  return labels[formality] || formality;
}

function getStrengthLabel(strength) {
  const labels = { ringan: 'Ringan', sedang: 'Sedang', kuat: 'Kuat' };
  return labels[strength] || strength;
}

function formatTime(isoString) {
  const date = new Date(isoString);
  const now = new Date();
  const diff = now - date;

  if (diff < 60000) return 'Baru saja';
  if (diff < 3600000) return `${Math.floor(diff / 60000)} menit lalu`;
  if (diff < 86400000) return `${Math.floor(diff / 3600000)} jam lalu`;
  return date.toLocaleDateString('id-ID', { day: 'numeric', month: 'short' });
}

// =====================================================
// Educational Tips
// =====================================================
function initTips() {
  showRandomTip();
}

function showRandomTip() {
  // Get random index that hasn't been used recently
  let newIndex;
  if (usedTipIndices.length >= TIPS_DATA.length) {
    usedTipIndices = [];
  }

  do {
    newIndex = Math.floor(Math.random() * TIPS_DATA.length);
  } while (usedTipIndices.includes(newIndex) && TIPS_DATA.length > 1);

  usedTipIndices.push(newIndex);
  currentTipIndex = newIndex;

  const tip = TIPS_DATA[currentTipIndex];

  // Update card with animation
  tipsCard.classList.add('animating');

  setTimeout(() => {
    tipsCategory.innerHTML = `<span class="tips-badge ${tip.categoryClass}">${tip.category}</span>`;
    tipsCardTitle.textContent = tip.title;
    tipsCardContent.textContent = tip.content;

    if (tip.tahukah) {
      tipsTahukah.hidden = false;
      tahukahContent.textContent = tip.tahukah;
    } else {
      tipsTahukah.hidden = true;
    }

    tipsCard.classList.remove('animating');
  }, 200);
}

// Add CSS for shake animation
const style = document.createElement('style');
style.textContent = `
  @keyframes shake {
    0%, 100% { transform: translateX(0); }
    10%, 30%, 50%, 70%, 90% { transform: translateX(-4px); }
    20%, 40%, 60%, 80% { transform: translateX(4px); }
  }
  .spinning {
    animation: spin 1s linear infinite;
  }
`;
document.head.appendChild(style);
