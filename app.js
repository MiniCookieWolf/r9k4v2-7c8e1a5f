/* Belajar IKM — aplikasi belajar ujian Stase IKM (statis, tanpa build). */
'use strict';

/* ================= Versi & changelog ================= */
const APP_VERSION = '1.4.0';
const CHANGELOG = [
  {
    version: '1.4.0', date: '2026-12-06', title: 'Narator Suara (TTS) Natural & Ringan',
    items: [
      'Fitur baru Narator Suara (TTS) ringan tanpa unduhan model: otomatis memilih suara Bahasa Indonesia paling natural yang tersedia di perangkat/browser (seperti Microsoft Gadis/Ardi Natural di Edge, Google Bahasa Indonesia di Chrome/Android, atau Damayanti di Safari).',
      'Tombol “Jelaskan” di setiap bagian catatan, toolbar dokumen (“Jelaskan semua”), flashcard Ujian Lisan/Posttest, dan kartu Rumus IKM.',
      'Mode “Jelaskan” mengubah catatan padat, tabel, simbol matematika, dan singkatan IKM (memakai Kamus Singkatan) menjadi penjelasan lisan yang mengalir natural; tersedia juga mode “Ringkas” untuk baca cepat.',
      'Sorotan teks aktif otomatis mengikuti kalimat/poin/baris tabel yang sedang dijelaskan, plus kontrol pemutar mengambang (putar/jeda, maju/mundur poin, kecepatan 0,85×–1,5×, pilih suara, dan lanjut otomatis ke bagian berikutnya).'
    ]
  },
  {
    version: '1.3.0', date: '2026-12-05', title: 'Penyesuaian Pengarahan Resmi Ujian Akhir',
    items: [
      'Urutan & jadwal ujian diperbarui sesuai pengarahan resmi (semua offline): Posttest (Jum, 11 Des) → Ujian Tertulis (Sen, 14 Des) → Ujian Lisan (mulai Sen, 14–18 Des, sesuai jadwal).',
      'Ujian Tertulis: ditambahkan teknis resmi Open Book penuh (boleh bawa laptop, HP, catatan apa pun), profil Puskesmas random dibagikan via WA, tulis di folio bergaris (format Lokakarya Blok 27–28), dan folio disimpan IKM untuk tanya-jawab di Ujian Lisan.',
      'Posttest: ditambahkan kisi-kisi 2 soal dari Dr. dr. Cindra — Vital Statistik (AKI, AKB, ASFR, prevalensi vs insidensi, piramida penduduk) dan Program TB Nasional (penemuan aktif vs pasif, investigasi kontak, CDR, cure rate).',
      'Ujian Lisan: alur pembuka berbasis lembar folio analisis profil + materi tambahan yang ditekankan penguji — Seven Star Doctor (Five Star Doctor + 2 tambahan di Indonesia: Researcher & IMTAQ), kelas-kelas BPJS Kesehatan (Kelas I/II/III + KRIS), dampak & pencegahan defisiensi mikronutrien (Vit A, Fe, Yodium), serta Transformasi Layanan Primer (ILP).',
      'Bank soal & flashcard diperbarui dengan tanda ★ untuk kisi-kisi pengarahan, ditambah checklist administrasi selesai stase (kuitansi BLUD, surat tanda serah terima barang, pengembalian berkas IKM).'
    ]
  },
  {
    version: '1.2.0', date: '2026-12-02', title: 'Rumus IKM & tampilan HP',
    items: [
      'Halaman baru “Rumus IKM”: 36 rumus (statistik vital, morbiditas, demografi, analisis profil puskesmas, prioritas masalah, TB, gizi, kesling) dalam bentuk pecahan yang jelas.',
      'Tiap rumus punya versi lengkap: arti, kalimat kesimpulan baku, contoh hitung, standar/target, dan jebakan.',
      'Kata rumus di catatan (cakupan, kesenjangan, insidensi, prevalensi, radius, kepadatan, family size, cure rate, …) bergaris putus-putus: ketuk untuk membuka rumus lengkap.',
      'Singkatan yang punya rumus (CBR, MMR, IMR, TSR, CNR, USG, PAHO, SKDN, …) menampilkan rumusnya langsung di popover + tombol “Rumus lengkap”.',
      'Tabel kini bisa digeser ke samping; angka dan kata tidak lagi terpotong per huruf. Ada petunjuk “Geser tabel” bila tabel lebih lebar dari layar.',
      'Tampilan dirapatkan untuk HP layar kecil (≤ 420 px): judul, kartu, tombol, dan jarak lebih efisien.'
    ]
  },
  {
    version: '1.1.0', date: '2026-12-02', title: 'Kamus singkatan',
    items: [
      'Semua singkatan di catatan & flashcard (±280, mis. UKBM, PONED, KMS, JKK) bergaris titik: ketuk untuk melihat kepanjangan dan artinya.',
      'Singkatan bernomor ikut dikenali (K1–K6, TM1–3, KN1–3, OPV1–4, DPT-HB-Hib1–4, ASFR1–7, Fe1/Fe3, T1–T5).',
      'Singkatan bermakna ganda dijelaskan keduanya (mis. SD = Sekolah Dasar / Standar Deviasi; CDR = Crude Death Rate / Case Detection Rate).',
      'Halaman baru “Kamus Singkatan”: dikelompokkan per topik dan bisa dicari; dibuka dari Beranda, Belajar, dan Lainnya.',
      'Konfirmasi reset kini di dalam halaman; ekspor progres lewat salin teks.'
    ]
  },
  {
    version: '1.0.0', date: '2026-11-30', title: 'Rilis pertama',
    items: [
      'Beranda “Fokus sekarang”: otomatis menampilkan ujian terdekat, hitung mundur, dan tombol lanjut belajar.',
      'Jalur belajar per ujian (Lisan, Posttest, Tulis) dengan langkah berurutan: High Yield → Latihan → Catatan Lengkap.',
      'Pembaca catatan per bagian: tandai “sudah paham”, progres tersimpan, bookmark ⭐, daftar isi.',
      'Flashcard bank soal RI ujian lisan (per dokter, ★ sering keluar) + latihan soal posttest dengan kunci.',
      'Tautan langsung dari soal ke bagian jawaban di catatan.',
      'Template analisis profil puskesmas (ketik ulang + scan asli).',
      'Pencarian di semua catatan.',
      'Pengaturan: tema, ukuran teks, tanggal ujian, sembunyikan bagian selesai, ekspor/impor/reset progres.',
      'Bisa dipasang ke layar utama & dibuka offline (PWA).'
    ]
  }
];

/* ================= Data ================= */
const DOCS = {
  'panduan':          { title: 'Panduan Persiapan & Goal Belajar', short: 'Panduan', code: '00', exam: null },
  'posttest-hy':      { title: 'Posttest — High Yield', short: 'High Yield', code: '01a', exam: 'posttest', kind: 'hy' },
  'posttest-lengkap': { title: 'Posttest — Catatan Lengkap', short: 'Catatan Lengkap', code: '01b', exam: 'posttest', kind: 'full' },
  'tulis-hy':         { title: 'Ujian Tulis — High Yield', short: 'High Yield', code: '02a', exam: 'tulis', kind: 'hy' },
  'tulis-lengkap':    { title: 'Ujian Tulis — Catatan Lengkap', short: 'Catatan Lengkap', code: '02b', exam: 'tulis', kind: 'full' },
  'tulis-template':   { title: 'Template Analisis Profil Puskesmas', short: 'Template (ketik ulang)', code: '02c', exam: 'tulis', kind: 'template' },
  'lisan-hy':         { title: 'Ujian Lisan — High Yield', short: 'High Yield', code: '03a', exam: 'lisan', kind: 'hy' },
  'lisan-lengkap':    { title: 'Ujian Lisan — Catatan Lengkap', short: 'Catatan Lengkap', code: '03b', exam: 'lisan', kind: 'full' },
  'lisan-banksoal':   { title: 'Ujian Lisan — Bank Soal RI', short: 'Bank Soal (tabel)', code: '03c', exam: 'lisan', kind: 'bank' }
};
const CODE2DOC = Object.fromEntries(Object.entries(DOCS).map(([id, d]) => [d.code, id]));

const EXAMS = {
  posttest: {
    name: 'Posttest', sub: 'Offline · 6 soal (1 soal per CBD)', color: 'var(--post)', soft: 'var(--post-soft)', hex: '#c2570c',
    defStart: '2026-12-11', defEnd: '2026-12-11', when: '13.00–14.00 · D202 · Offline', icon: 'check',
    goals: ['Vital statistik: AKI, AKB, ASFR, prevalensi vs insidensi, piramida penduduk + interpretasi.',
      'Program TB Nasional: penemuan aktif vs pasif, investigasi kontak, indikator CDR & cure rate.',
      'Patient safety (jenis insiden & SKP) dan K3/PAK (7 langkah diagnosis).',
      'KIA-KB-Imunisasi dan KLB vs wabah (7 kriteria).'],
    steps: [
      { doc: 'posttest-hy', label: 'Baca High Yield 6 CBD', hint: 'Kisi-kisi pengarahan, rumus, jebakan, jawaban baku' },
      { deck: 'posttest', label: 'Kerjakan Latihan Soal', hint: 'Soal hitungan & kasus + kunci' },
      { doc: 'posttest-lengkap', label: 'Perdalam: Catatan Lengkap', hint: 'Variasi kasus CBD semua kelompok' }
    ]
  },
  tulis: {
    name: 'Ujian Tulis', sub: 'Offline · Open Book · profil random · folio · 3 jam', color: 'var(--tulis)', soft: 'var(--tulis-soft)', hex: '#1f5fae',
    defStart: '2026-12-14', defEnd: '2026-12-14', when: '07.00–10.00 · D202 · Open Book', icon: 'pen',
    goals: ['Bawa laptop (profil dibagikan via WA), HP, & catatan; tulis di kertas folio bergaris.',
      'Kuasai alur: analisis data → masalah pelayanan & kesehatan → USG → Fishbone → POA/RUK.',
      'Pahami alasan di balik tiap angka & pilihan prioritas (folio disimpan IKM untuk Ujian Lisan).'],
    steps: [
      { doc: 'tulis-hy', label: 'Baca High Yield', hint: 'Teknis open book, alur, angka ideal, rumus, jebakan' },
      { doc: 'tulis-template', label: 'Pelajari Template', hint: 'Template asli diketik ulang + scan' },
      { doc: 'tulis-lengkap', label: 'Perdalam: Catatan Lengkap', hint: 'Langkah demi langkah + contoh jawaban' }
    ]
  },
  lisan: {
    name: 'Ujian Lisan', sub: 'Offline · berbasis folio ujian tulis + IKM umum', color: 'var(--lisan)', soft: 'var(--lisan-soft)', hex: '#7a3fb3',
    defStart: '2026-12-14', defEnd: '2026-12-18', when: 'Mulai Sen, 14 Des · sesuai jadwal', icon: 'mic',
    goals: ['Pertahankan folio ujian tulis: masalah pelayanan vs kesehatan, cakupan, USG, Fishbone, POA.',
      'dr. Ivone: Patient Safety, K3/PAK, Five Level of Prevention (+ aplikasi), ASFR & AKI.',
      'dr. Dani: BPJS Kesehatan (kelas & prinsip), Safe Motherhood, 10T ANC, KB (MKJP/IUD), Seven Star Doctor.',
      'Umum: Posyandu & KMS, stunting 1000 HPK (spesifik/sensitif), defisiensi Vit A/Fe/Yodium, 3M Plus DBD, ILP.'],
    steps: [
      { doc: 'lisan-hy', label: 'Baca High Yield', hint: 'Alur folio + 16 topik paling sering ditanya' },
      { deck: 'lisan', label: 'Latihan Flashcard Bank Soal', hint: 'Jawab lisan ≤ 1 menit, per dokter' },
      { doc: 'lisan-lengkap', label: 'Perdalam: Catatan Lengkap', hint: 'Materi komprehensif per topik' },
      { doc: 'lisan-banksoal', label: 'Lihat Bank Soal (tabel)', hint: 'Semua soal per penguji + rujukan jawaban' }
    ]
  }
};
const EXAM_ORDER = ['posttest', 'tulis', 'lisan'];

/* ================= Storage aman ================= */
const store = {
  get(k, d) { try { const v = localStorage.getItem('ikm.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set(k, v) { try { localStorage.setItem('ikm.' + k, JSON.stringify(v)); } catch (e) {} },
  del(k) { try { localStorage.removeItem('ikm.' + k); } catch (e) {} }
};
const DEFAULT_SETTINGS = { theme: 'auto', fontSize: 16, lineHeight: 1.65, hideDone: false, focusMode: true, dates: {} };
let settings = Object.assign({}, DEFAULT_SETTINGS, store.get('settings', {}));
let progress = store.get('progress', {});   // { "doc#slug": 1 }
let bookmarks = store.get('bookmarks', {}); // { "doc#slug": {doc, slug, title, t} }
let cards = store.get('cards', {});         // { cardId: {k: 1|0, n: count} }
let last = store.get('last', null);         // { doc, slug, title, t }

function saveSettings() { store.set('settings', settings); applySettings(); }
// Tema "Otomatis" mengikuti tema bawaan host (mis. claude.ai) bila ada, atau tema sistem.
const HOST_THEME = (() => { const t = document.documentElement.getAttribute('data-theme'); try { const s = JSON.parse(localStorage.getItem('ikm.settings') || '{}'); if (s.theme && s.theme !== 'auto' && s.theme === t) return null; } catch (e) {} return t; })();
function applySettings() {
  const r = document.documentElement;
  if (settings.theme === 'auto') { if (HOST_THEME) r.setAttribute('data-theme', HOST_THEME); else r.removeAttribute('data-theme'); }
  else r.setAttribute('data-theme', settings.theme);
  r.style.setProperty('--fs-read', settings.fontSize + 'px');
  r.style.setProperty('--lh-read', settings.lineHeight);
}

/* ================= Util ================= */
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const slugify = (s) => s.toLowerCase().normalize('NFKD').replace(/[̀-ͯ]/g, '').replace(/<[^>]+>/g, '').replace(/[^a-z0-9§]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 60) || 'bagian';
const stripMd = (s) => s.replace(/!\[[^\]]*\]\([^)]*\)/g, '').replace(/\[([^\]]+)\]\([^)]*\)/g, '$1').replace(/[*_`>#|]/g, ' ').replace(/\s+/g, ' ').trim();
const DAY = 86400000;
function today() { const d = new Date(); d.setHours(0, 0, 0, 0); return d; }
function parseDate(s) { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); }
function fmtDate(s) { return parseDate(s).toLocaleDateString('id-ID', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' }); }
function examDates(id) { const e = EXAMS[id], d = settings.dates[id] || {}; return { start: d.start || e.defStart, end: d.end || e.defEnd }; }
function examStatus(id) {
  const { start, end } = examDates(id); const t = today(), s = parseDate(start), e = parseDate(end);
  if (t > e) return { state: 'done', days: 0 };
  if (t >= s) return { state: 'live', days: 0 };
  return { state: 'soon', days: Math.round((s - t) / DAY) };
}

/* ================= SVG ikon ================= */
const ICONS = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  book: '<path d="M4 4.5A2.5 2.5 0 0 1 6.5 2H20v17H6.5A2.5 2.5 0 0 0 4 21.5z"/><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>',
  cards: '<rect x="3" y="6" width="14" height="15" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
  back: '<path d="M15 18l-6-6 6-6"/>',
  chev: '<path d="M9 18l6-6-6-6"/>',
  check: '<path d="M20 6 9 17l-5-5"/>',
  star: '<path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>',
  mic: '<rect x="9" y="2" width="6" height="12" rx="3"/><path d="M5 10a7 7 0 0 0 14 0M12 19v3"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
  flag: '<path d="M4 22V4a1 1 0 0 1 1-1h12l-2 4 2 4H5"/>',
  shuffle: '<path d="M16 3h5v5M4 20 21 3M21 16v5h-5M15 15l6 6M4 4l5 5"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 16v-4M12 8h.01"/>',
  arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
  up: '<path d="M18 15l-6-6-6 6"/>',
  vol: '<polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/>',
  play: '<polygon points="6 4 20 12 6 20 6 4"/>',
  pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
  prev: '<polygon points="19 20 9 12 19 4 19 20"/><line x1="5" y1="19" x2="5" y2="5"/>',
  next: '<polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  tune: '<line x1="4" y1="21" x2="4" y2="14"/><line x1="4" y1="10" x2="4" y2="3"/><line x1="12" y1="21" x2="12" y2="12"/><line x1="12" y1="8" x2="12" y2="3"/><line x1="20" y1="21" x2="20" y2="16"/><line x1="20" y1="12" x2="20" y2="3"/><line x1="2" y1="14" x2="6" y2="14"/><line x1="10" y1="8" x2="14" y2="8"/><line x1="18" y1="16" x2="22" y2="16"/>'
};
const icon = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[n]}</svg>`;

/* ================= Muat & parse dokumen ================= */
const DATA = {}; // id -> {meta, intro, sections:[{slug,title,md,text,h3:[]}]}
function parseDoc(id, raw) {
  let meta = {};
  raw = raw.replace(/^﻿/, '').replace(/\r\n?/g, '\n');
  const fm = raw.match(/^---\n([\s\S]*?)\n---\n/);
  if (fm) {
    raw = raw.slice(fm[0].length);
    fm[1].split('\n').forEach((l) => { const m = l.match(/^(\w+):\s*"?(.*?)"?$/); if (m && m[2]) meta[m[1]] = m[2]; });
  }
  // buang H1 & baris "Daftar isi" yang tidak perlu di app
  const lines = raw.split('\n');
  const sections = []; let intro = []; let cur = null; let inCode = false;
  for (const line of lines) {
    if (/^```/.test(line)) inCode = !inCode;
    if (!inCode && /^# (?!#)/.test(line)) continue;
    if (!inCode && /^## (?!#)/.test(line)) {
      const title = line.slice(3).trim();
      let slug = slugify(title), n = 2; while (sections.some((s) => s.slug === slug)) slug = slugify(title) + '-' + n++;
      cur = { slug, title, lines: [] }; sections.push(cur); continue;
    }
    (cur ? cur.lines : intro).push(line);
  }
  sections.forEach((s) => {
    s.md = s.lines.join('\n').replace(/^\s*---\s*$/gm, '').trim();
    s.text = stripMd(s.title + ' ' + s.md);
    s.h3 = [...s.md.matchAll(/^###\s+(.+)$/gm)].map((m) => m[1].trim());
    delete s.lines;
  });
  const introMd = intro.join('\n').replace(/^\s*---\s*$/gm, '').trim();
  return { meta, intro: introMd, sections };
}
async function loadAll() {
  await Promise.all(Object.keys(DOCS).map(async (id) => {
    const r = await fetch('content/' + id + '.md');
    if (!r.ok) throw new Error('Gagal memuat ' + id);
    DATA[id] = parseDoc(id, await r.text());
  }));
  buildDecks();
}

/* ================= Render markdown ================= */
function linkPointers(md) {
  // "03a TOP2", "01a §6", "03b §P2M (TB)", "02b §E.3", "`02c`" -> link ke dokumen/bagian
  md = md.replace(/\b(0[0-3][abc]?)\s+(TOP\s?\d+|§[\wÀ-ÿ.]+)/g, (m, code, sec) => CODE2DOC[code] ? `[${m}](#/go/${code}/${encodeURIComponent(sec.replace(/\s/g, ''))})` : m);
  md = md.replace(/`(0[0-3][abc]?)`/g, (m, code) => CODE2DOC[code] ? `[${code} · ${DOCS[CODE2DOC[code]].short}](#/doc/${CODE2DOC[code]})` : m);
  return md;
}
function renderMd(md) {
  let html = window.marked ? marked.parse(linkPointers(md), { gfm: true, breaks: false }) : '<pre>' + esc(md) + '</pre>';
  html = html.replace(/<table>/g, '<div class="tbl"><table>').replace(/<\/table>/g, '</table></div>');
  html = html.replace(/<a href="#\/go\//g, '<a class="ptr" href="#/go/');
  html = html.replace(/<img /g, '<img loading="lazy" ');
  return glossify(html);
}

/* ================= Kamus singkatan ================= */
const G = typeof GLOSSARY !== 'undefined' ? GLOSSARY : {};
const GNUM = typeof GLOSSARY_NUMBERED !== 'undefined' ? GLOSSARY_NUMBERED : [];
const ABBR_RE = /(?<![A-Za-z0-9])(DPT-HB-Hib\d?|DPT-HB\d?|PIS-PK|INA-CBGs|MP-ASI|LNG-IUS|COVID-19|PAMM-RT|PB-TB|PRECEDE-PROCEED|Posbindu|Prolanis|SATUSEHAT|PrEP|LiLA|TBaK|BPaLM|BPaL|PaDi|DiPaHub|MgSO4|NaCl|KCl|IgM|IgG|HbA1c|HepB|Hib|Td|Fe\d|[A-Z][A-Za-z0-9]*[A-Z0-9][A-Za-z0-9]*)(?![A-Za-z0-9])/g;
function glossLookup(tok) {
  if (G[tok] && G[tok][0]) return { key: tok, e: G[tok] };
  const m = tok.match(/^(.*?)(\d+)$/);
  if (m && GNUM.includes(m[1]) && G[m[1]]) return { key: tok, base: m[1], n: m[2], e: G[m[1]] };
  return null;
}
function glossify(html) {
  if (!Object.keys(G).length) return html;
  const tpl = document.createElement('template'); tpl.innerHTML = html;
  const walker = document.createTreeWalker(tpl.content, NodeFilter.SHOW_TEXT);
  const nodes = []; let n;
  while ((n = walker.nextNode())) { if (!n.parentElement || !n.parentElement.closest('a,code,pre,button,script,style')) nodes.push(n); }
  nodes.forEach((node) => {
    const txt = node.nodeValue; ABBR_RE.lastIndex = 0;
    if (!ABBR_RE.test(txt)) return; ABBR_RE.lastIndex = 0;
    const frag = document.createDocumentFragment(); let last = 0, m, hit = false;
    while ((m = ABBR_RE.exec(txt))) {
      const g = glossLookup(m[1]); if (!g) continue;
      hit = true;
      frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
      const b = document.createElement('button'); b.type = 'button'; b.className = 'abbr'; b.dataset.act = 'abbr'; b.dataset.k = m[1];
      b.setAttribute('aria-label', m[1] + ': ' + g.e[0]); b.textContent = m[1];
      frag.appendChild(b); last = m.index + m[1].length;
    }
    if (!hit) return;
    frag.appendChild(document.createTextNode(txt.slice(last)));
    node.parentNode.replaceChild(frag, node);
  });
  // Kata rumus (cakupan, insidensi, radius, ...) → bisa diklik; hanya kemunculan pertama per blok.
  if (FX_RE) {
    const seen = new Set(); const w2 = document.createTreeWalker(tpl.content, NodeFilter.SHOW_TEXT); const tnodes = [];
    while ((n = w2.nextNode())) { if (!n.parentElement || !n.parentElement.closest('a,code,pre,button,script,style')) tnodes.push(n); }
    tnodes.forEach((node) => {
      const txt = node.nodeValue; FX_RE.lastIndex = 0; let m, last = 0, hit = false; const frag = document.createDocumentFragment();
      while ((m = FX_RE.exec(txt))) {
        const id = FX_TERM_MAP[m[1].toLowerCase()]; if (!id || seen.has(id)) continue;
        seen.add(id); hit = true;
        frag.appendChild(document.createTextNode(txt.slice(last, m.index)));
        const b = document.createElement('button'); b.type = 'button'; b.className = 'fx'; b.dataset.act = 'fx'; b.dataset.id = id;
        b.setAttribute('aria-label', 'Rumus ' + FX[id].name); b.textContent = m[1];
        frag.appendChild(b); last = m.index + m[1].length;
      }
      if (!hit) return;
      frag.appendChild(document.createTextNode(txt.slice(last)));
      node.parentNode.replaceChild(frag, node);
    });
  }
  // Sel tabel pendek (angka, kode) tidak boleh terlipat.
  tpl.content.querySelectorAll('td, th').forEach((c) => {
    const L = c.textContent.trim().length;
    if (L <= 16) c.classList.add('nw'); else if (L > 70) c.classList.add('xwide'); else if (L > 28) c.classList.add('wide');
  });
  return tpl.innerHTML;
}

/* ================= Rumus IKM ================= */
const FX = typeof FORMULAS !== 'undefined' ? FORMULAS : {};
const FX_BY_ABBR = typeof FORMULA_BY_ABBR !== 'undefined' ? FORMULA_BY_ABBR : {};
const FX_TERMS = typeof FORMULA_TERMS !== 'undefined' ? FORMULA_TERMS : [];
const FX_TERM_MAP = Object.fromEntries(FX_TERMS.map(([t, id]) => [t.toLowerCase(), id]));
const FX_RE = FX_TERMS.length ? new RegExp('(?<![\\p{L}\\d])(' + FX_TERMS.map(([t]) => t).sort((a, b) => b.length - a.length)
  .map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')(?![\\p{L}\\d])', 'giu') : null;
function fxEq(f) {
  if (f.alt) return `<div class="eq eq-alt">${esc(f.alt)}</div>`;
  return `<div class="eq"><span class="lhs">${f.lhs}</span><span class="op">=</span><span class="frac"><span class="nu">${esc(f.num)}</span><span class="de">${esc(f.den)}</span></span>${f.k ? `<span class="k">${esc(f.k)}</span>` : ''}</div>`;
}
function fxCard(id, opts = {}) {
  const f = FX[id]; if (!f) return '';
  return `<article class="fxcard">${opts.noEq ? '' : `<div class="fxhead">${f.abbr ? `<span class="chip">${esc(f.abbr)}</span>` : ''}<span class="chip">${esc(f.cat)}</span></div>
    ${fxEq(f)}`}
    ${f.def ? `<p><b>Arti:</b> ${esc(f.def)}</p>` : ''}
    ${f.interp ? `<p><b>Kalimat kesimpulan:</b> ${esc(f.interp)}</p>` : ''}
    ${f.ex ? `<div class="fxex"><b>Contoh hitung</b><p>${esc(f.ex)}</p></div>` : ''}
    ${f.std ? `<p><b>Standar / target:</b> ${esc(f.std)}</p>` : ''}
    ${f.notes && f.notes.length ? `<div class="fxnote"><b>Perhatikan</b><ul>${f.notes.map((x) => `<li>${esc(x)}</li>`).join('')}</ul></div>` : ''}
    ${window.IKM_TTS && window.IKM_TTS.supported ? `<div class="fxfoot"><button type="button" class="btn small" data-act="tts-fx" data-id="${esc(id)}">${icon('vol')} Jelaskan rumus</button></div>` : ''}
  </article>`;
}
function openFx(id) { if (FX[id]) { hideAbbr(); openSheet(FX[id].name, fxCard(id) + `<p class="foot"><a href="#/rumus/${id}">Lihat semua rumus IKM →</a></p>`); } }
function markTables(root) {
  (root || document).querySelectorAll('.md .tbl').forEach((t) => {
    if (t.dataset.h) return; t.dataset.h = 1;
    if (t.scrollWidth > t.clientWidth + 4) t.insertAdjacentHTML('beforebegin', `<div class="tblhint">${icon('arrow')} Geser tabel ke samping</div>`);
  });
}
function glossCard(tok) {
  const g = glossLookup(tok); if (!g) return '';
  const [full, note, cat] = g.e;
  const numNote = g.base ? `<p class="gn">${esc(tok)} = ${esc(g.base)} ke-${esc(g.n)}</p>` : '';
  return `<div class="gk">${esc(tok)}${cat ? `<span class="chip">${esc(cat)}</span>` : ''}</div><div class="gf">${esc(full)}</div>${note ? `<p class="gx">${esc(note)}</p>` : ''}${numNote}`;
}
function showAbbr(btn) {
  const pop = $('#pop'); const tok = btn.dataset.k;
  const base = glossLookup(tok).base || tok;
  const fxs = (FX_BY_ABBR[base] || []).filter((id) => FX[id]);
  const fxHtml = fxs.length ? `<div class="popfx">${fxs.map((id) => `<div class="popfxi"><div class="popfxn">${esc(FX[id].name)}</div>${fxEq(FX[id])}
      <button class="btn small primary" data-act="fxopen" data-id="${id}">Rumus lengkap</button></div>`).join('')}</div>` : '';
  pop.innerHTML = glossCard(tok) + fxHtml + `<div class="gl"><a href="#/kamus/${encodeURIComponent(base)}">Buka di Kamus →</a></div>`;
  pop.hidden = false;
  const r = btn.getBoundingClientRect(), vw = document.documentElement.clientWidth, vh = window.innerHeight;
  const w = Math.min(320, vw - 24); pop.style.width = w + 'px';
  let left = Math.min(Math.max(12, r.left + r.width / 2 - w / 2), vw - w - 12);
  const ph = pop.offsetHeight; let top = r.bottom + 8;
  if (top + ph > vh - 12 && r.top - ph - 8 > 12) top = r.top - ph - 8;
  pop.style.left = left + 'px'; pop.style.top = top + 'px';
  document.querySelectorAll('.abbr.on').forEach((x) => x.classList.remove('on')); btn.classList.add('on');
  popScrollY = window.scrollY;
}
let popScrollY = 0;
function onScrollPop() { if (Math.abs(window.scrollY - popScrollY) > 80) hideAbbr(); }
function hideAbbr() { const pop = $('#pop'); if (pop && !pop.hidden) { pop.hidden = true; document.querySelectorAll('.abbr.on').forEach((x) => x.classList.remove('on')); } }
function resolvePointer(code, token) {
  const id = CODE2DOC[code]; if (!id) return null;
  const doc = DATA[id]; token = decodeURIComponent(token || '');
  if (!token) return { id };
  let t = token.replace(/^§/, '');
  const top = t.match(/^TOP\s?(\d+)/i);
  const tests = [];
  if (top) tests.push((h) => new RegExp('TOP\\s?' + top[1] + '(?!\\d)', 'i').test(h));
  else {
    const re = t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    tests.push((h) => h.includes('§' + t));
    tests.push((h) => new RegExp('^(CBD\\s+)?' + re + '([\\s.)—-]|$)', 'i').test(h));
    tests.push((h) => new RegExp('\\b' + re + '\\b', 'i').test(h));
  }
  for (const test of tests) {
    for (const s of doc.sections) {
      if (test(s.title)) return { id, slug: s.slug };
      const h = s.h3.find(test); if (h) return { id, slug: s.slug, h3: h };
    }
  }
  return { id };
}

/* ================= Progres ================= */
const key = (id, slug) => id + '#' + slug;
function docProgress(id) {
  const secs = DATA[id] ? DATA[id].sections : []; if (!secs.length) return { done: 0, total: 0, pct: 0 };
  const done = secs.filter((s) => progress[key(id, s.slug)]).length;
  return { done, total: secs.length, pct: Math.round(done / secs.length * 100) };
}
function deckProgress(deck) {
  const list = DECKS[deck] || []; if (!list.length) return { done: 0, total: 0, pct: 0 };
  const done = list.filter((c) => cards[c.id] && cards[c.id].k).length;
  return { done, total: list.length, pct: Math.round(done / list.length * 100) };
}
function stepProgress(st) { return st.deck ? deckProgress(st.deck) : docProgress(st.doc); }
function examProgress(id) {
  let d = 0, t = 0; EXAMS[id].steps.forEach((s) => { const p = stepProgress(s); d += p.done; t += p.total; });
  return t ? Math.round(d / t * 100) : 0;
}
function setDone(id, slug, val) {
  if (val) progress[key(id, slug)] = 1; else delete progress[key(id, slug)];
  store.set('progress', progress);
}

/* ================= Flashcard decks ================= */
const DECKS = { lisan: [], posttest: [] };
function buildDecks() {
  // Bank soal lisan: tabel "| # | Pertanyaan | → |" per dokter
  const bank = DATA['lisan-banksoal']; DECKS.lisan = [];
  bank.sections.forEach((s) => {
    const dm = s.title.match(/^([A-D])\.\s*(.+)$/); if (!dm) return;
    const who = dm[1] === 'D' ? 'Semua penguji' : dm[2].replace(/\s*\(.*\)\s*/, '').trim();
    const whoKey = { A: 'ivone', B: 'cindra', C: 'dani', D: 'semua' }[dm[1]];
    s.md.split('\n').forEach((line) => {
      const cells = line.split('|').map((c) => c.trim());
      if (cells.length >= 4 && /^\d+/.test(cells[1])) {
        const num = cells[1].match(/^\d+/)[0];
        DECKS.lisan.push({ id: 'L' + dm[1] + num, who, whoKey, star: cells[1].includes('★'), q: cells[2], a: cells[3] });
      }
      const li = line.match(/^(\d+)\.\s+(.+)$/);
      if (dm[1] === 'D' && li) DECKS.lisan.push({ id: 'LD' + li[1], who, whoKey, star: true, q: li[2], a: 'Lihat 03a High Yield & 03c' });
    });
  });
  // Latihan posttest: daftar soal + **Kunci:**
  const pl = DATA['posttest-lengkap']; DECKS.posttest = [];
  const sec = pl.sections.find((s) => /LATIHAN SOAL/i.test(s.title));
  if (sec) {
    const [qPart, kPart = ''] = sec.md.split(/\*\*Kunci:\*\*/);
    const qs = [...qPart.matchAll(/^(\d+)\.\s+([\s\S]*?)(?=^\d+\.\s|\s*$(?![\s\S]))/gm)];
    const ks = [...kPart.matchAll(/^(\d+)\.\s+([\s\S]*?)(?=^\d+\.\s|\s*$(?![\s\S]))/gm)];
    const kmap = Object.fromEntries(ks.map((m) => [m[1], m[2].trim()]));
    qs.forEach((m) => DECKS.posttest.push({ id: 'P' + m[1], who: 'Latihan Posttest', whoKey: 'post', star: false, q: m[2].trim(), a: kmap[m[1]] || '' }));
  }
}

/* ================= Router ================= */
const routes = [];
const route = (re, fn) => routes.push([re, fn]);
function go(h) { location.hash = h; }
function navCurrent(hash) {
  let tab = 'home';
  if (/^#\/(ujian|doc|go|belajar|rumus)/.test(hash)) tab = 'belajar';
  if (/^#\/latihan/.test(hash)) tab = 'latihan';
  if (/^#\/cari/.test(hash)) tab = 'cari';
  if (/^#\/(pengaturan|changelog|kamus)/.test(hash)) tab = 'pengaturan';
  document.querySelectorAll('.rail a[data-tab]').forEach((a) => { if (a.dataset.tab === tab) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
}
function render() {
  const hash = location.hash || '#/';
  document.querySelector('.shell').classList.remove('has-toc');
  navCurrent(hash);
  for (const [re, fn] of routes) {
    const m = hash.match(re);
    if (m) { fn(...m.slice(1).map((x) => x && decodeURIComponent(x))); return; }
  }
  go('#/');
}
function mount(html, { scroll = true } = {}) {
  const main = $('#main'); main.innerHTML = html;
  if (scroll) window.scrollTo(0, 0);
}
function topbar(title, { back = true, actions = '', progress: pct = null } = {}) {
  return `<header class="top">${back ? `<button class="iconbtn" data-act="back" aria-label="Kembali">${icon('back')}</button>` : ''}
    <h1>${esc(title)}</h1>${actions}${pct != null ? `<div class="progressbar"><i style="width:${pct}%"></i></div>` : ''}</header>`;
}

/* ================= Nav ================= */
function renderNav() {
  const items = [['home', '#/', 'Beranda', 'home'], ['belajar', '#/belajar', 'Belajar', 'book'], ['latihan', '#/latihan', 'Latihan', 'cards'], ['cari', '#/cari', 'Cari', 'search'], ['pengaturan', '#/pengaturan', 'Lainnya', 'gear']];
  $('#nav').innerHTML = `<a class="brand" href="#/"><img src="icon.svg" alt="">Belajar IKM</a>` +
    items.map(([t, h, l, i]) => `<a href="${h}" data-tab="${t}">${icon(i)}<span>${l}</span></a>`).join('') +
    `<a class="ver" href="#/changelog">Versi ${APP_VERSION}</a>`;
}

/* ================= Halaman: Beranda ================= */
function focusExam() {
  for (const id of EXAM_ORDER) { const s = examStatus(id); if (s.state !== 'done') return id; }
  return EXAM_ORDER[EXAM_ORDER.length - 1];
}
function nextStep(id) {
  const ex = EXAMS[id];
  for (const st of ex.steps) { const p = stepProgress(st); if (p.pct < 100) return st; }
  return ex.steps[0];
}
function stepHref(st) {
  if (st.deck) return '#/latihan/' + st.deck;
  const p = DATA[st.doc]; const firstUndone = p.sections.find((s) => !progress[key(st.doc, s.slug)]);
  return '#/doc/' + st.doc + (firstUndone ? '/' + firstUndone.slug : '');
}
function statusChip(id) {
  const s = examStatus(id);
  if (s.state === 'live') return '<span class="chip live">● Berlangsung</span>';
  if (s.state === 'done') return '<span class="chip done">Selesai</span>';
  return `<span class="chip">H-${s.days}</span>`;
}
route(/^#\/$/, () => {
  const fid = focusExam(), ex = EXAMS[fid], st = examStatus(fid), ns = nextStep(fid), d = examDates(fid);
  const hour = new Date().getHours();
  const greet = hour < 11 ? 'Selamat pagi' : hour < 15 ? 'Selamat siang' : hour < 19 ? 'Selamat sore' : 'Selamat malam';
  const pct = examProgress(fid);
  const bm = Object.values(bookmarks).sort((a, b) => b.t - a.t).slice(0, 5);
  mount(`
    <section class="hello"><small>${greet}</small><h1>Mau belajar apa sekarang?</h1></section>
    <section class="focus" style="--fc:${ex.hex}">
      <span class="tag">${icon('flag')} Fokus sekarang</span>
      <div class="count">${st.state === 'live' ? '<b>Hari ini</b><span>berlangsung</span>' : st.state === 'done' ? '<b>✓</b><span>selesai</span>' : `<b>H-${st.days}</b><span>${esc(fmtDate(d.start))}</span>`}</div>
      <h2>${esc(ex.name)}</h2><p>${esc(ex.when)}</p>
      <div class="bar" aria-label="Progres ${pct}%"><i style="width:${pct}%"></i></div>
      <a class="next" href="${stepHref(ns)}"><div><small>Langkah berikutnya</small><strong>${esc(ns.label)}</strong></div>${icon('arrow')}</a>
      ${last && DATA[last.doc] ? `<a class="next" href="#/doc/${last.doc}/${last.slug}"><div><small>Lanjutkan terakhir dibaca</small><strong>${esc(last.title)}</strong></div>${icon('arrow')}</a>` : ''}
    </section>
    <h2 class="sectiontitle">Pilih ujian</h2>
    <div class="grid g3">${EXAM_ORDER.map((id) => examCard(id)).join('')}</div>
    <h2 class="sectiontitle">Mulai dari sini</h2>
    <div class="card list">
      <a class="item" href="#/doc/panduan">${icon('info')}<div class="t"><b>Panduan Persiapan & Goal Belajar</b><small>Peta ujian, goal, rencana belajar per tanggal</small></div>${icon('chev')}</a>
      <a class="item" href="#/latihan/lisan">${icon('cards')}<div class="t"><b>Flashcard Bank Soal Lisan</b><small>${deckProgress('lisan').done}/${DECKS.lisan.length} dikuasai</small></div>${icon('chev')}</a>
      <a class="item" href="#/rumus">${icon('list')}<div class="t"><b>Rumus IKM</b><small>${Object.keys(FX).length} rumus + contoh hitung & jebakan</small></div>${icon('chev')}</a>
      <a class="item" href="#/kamus">${icon('book')}<div class="t"><b>Kamus Singkatan</b><small>UKBM, PONED, KMS, JKK, … ketuk singkatan di catatan</small></div>${icon('chev')}</a>
    </div>
    ${bm.length ? `<h2 class="sectiontitle">Bookmark ⭐</h2><div class="card list">${bm.map((b) => `<a class="item" href="#/doc/${b.doc}/${b.slug}">${icon('star')}<div class="t"><b>${esc(b.title)}</b><small>${esc(DOCS[b.doc].title)}</small></div>${icon('chev')}</a>`).join('')}</div>` : ''}
    <p class="foot">Catatan belajar mandiri, bukan pengganti arahan preceptor.<br><a href="#/changelog">Versi ${APP_VERSION} · Changelog</a></p>`);
});
function examCard(id) {
  const ex = EXAMS[id], d = examDates(id), pct = examProgress(id);
  return `<a class="card exam" href="#/ujian/${id}" style="--c:${ex.color};--cs:${ex.soft}">
    <div class="h"><span class="ic">${icon(ex.icon)}</span><div><h3>${esc(ex.name)}</h3><div class="meta">${esc(d.start === d.end ? fmtDate(d.start) : fmtDate(d.start) + ' – ' + fmtDate(d.end))}</div></div></div>
    <div class="row">${statusChip(id)}<span>${pct}% selesai</span></div>
    <div class="progressbar"><i style="width:${pct}%"></i></div></a>`;
}

/* ================= Halaman: Belajar (daftar) ================= */
route(/^#\/belajar$/, () => {
  mount(topbar('Belajar', { back: false }) + `
    <div class="grid g3">${EXAM_ORDER.map(examCard).join('')}</div>
    <h2 class="sectiontitle">Semua catatan</h2>
    <div class="card list">${Object.entries(DOCS).map(([id, d]) => { const p = docProgress(id); return `<a class="item" href="#/doc/${id}"><span class="num ${p.pct === 100 ? 'ok' : ''}">${p.pct === 100 ? '✓' : d.code}</span><div class="t"><b>${esc(d.title)}</b><small>${p.done}/${p.total} bagian dipahami</small></div>${icon('chev')}</a>`; }).join('')}
      <a class="item" href="#/rumus"><span class="num">ƒx</span><div class="t"><b>Rumus IKM</b><small>${Object.keys(FX).length} rumus lengkap dengan contoh</small></div>${icon('chev')}</a>
      <a class="item" href="#/kamus"><span class="num">Aa</span><div class="t"><b>Kamus Singkatan</b><small>Kepanjangan & arti semua singkatan</small></div>${icon('chev')}</a></div>`);
});

/* ================= Halaman: Ujian ================= */
route(/^#\/ujian\/(\w+)$/, (id) => {
  const ex = EXAMS[id]; if (!ex) return go('#/');
  const d = examDates(id);
  mount(topbar(ex.name) + `
    <section class="exhead">${statusChip(id)}<span class="chip">${esc(d.start === d.end ? fmtDate(d.start) : fmtDate(d.start) + ' – ' + fmtDate(d.end))}</span>
      <h2>${esc(ex.name)}</h2><p>${esc(ex.sub)} · ${esc(ex.when)}</p></section>
    <h2 class="sectiontitle">Jalur belajar (ikuti berurutan)</h2>
    <div class="card steps" style="--c:${ex.color};--cs:${ex.soft}">${ex.steps.map((st, i) => { const p = stepProgress(st); return `
      <a class="step ${p.pct === 100 ? 'done' : ''}" href="${stepHref(st)}"><span class="dot">${p.pct === 100 ? '✓' : i + 1}</span>
        <div class="t"><b>${esc(st.label)}</b><small>${esc(st.hint)} · ${p.done}/${p.total}</small></div>
        <div class="mini"><div class="progressbar"><i style="width:${p.pct}%;background:${ex.color}"></i></div></div></a>`; }).join('')}</div>
    <h2 class="sectiontitle">Goal yang harus dikuasai</h2>
    <div class="card goal"><ul>${ex.goals.map((g) => `<li>${esc(g)}</li>`).join('')}</ul></div>
    <p class="foot"><a href="#/doc/panduan">Lihat panduan persiapan lengkap</a></p>`);
});

/* ================= Halaman: Dokumen ================= */
route(/^#\/go\/(\w+)\/(.+)$/, (code, tok) => {
  const r = resolvePointer(code, tok);
  if (!r) return go('#/');
  history.replaceState(null, '', '#/doc/' + r.id + (r.slug ? '/' + r.slug + (r.h3 ? '/' + encodeURIComponent(slugify(r.h3)) : '') : ''));
  render();
});
route(/^#\/doc\/([\w-]+)(?:\/([^/]+))?(?:\/([^/]+))?$/, (id, slug, h3) => renderDoc(id, slug, h3));

function renderDoc(id, openSlug, h3slug) {
  const doc = DATA[id], meta = DOCS[id]; if (!doc) return go('#/');
  const p = docProgress(id);
  const ex = meta.exam ? EXAMS[meta.exam] : null;
  document.querySelector('.shell').classList.add('has-toc');
  const tocHtml = `<ul class="toclist">${doc.sections.map((s) => `<li><a href="#/doc/${id}/${s.slug}" class="${progress[key(id, s.slug)] ? 'done' : ''}"><i></i><span>${esc(s.title)}</span></a></li>`).join('')}</ul>`;
  const hide = settings.hideDone ? 'hide-done' : '';
  mount(`<div>
    ${topbar(meta.title, { actions: `<button class="iconbtn tocbtn" data-act="toc" aria-label="Daftar isi">${icon('list')}</button>`, progress: p.pct })}
    <div class="docmeta">${ex ? `<a class="chip" href="#/ujian/${meta.exam}" style="background:${ex.soft};color:${ex.color}">${esc(ex.name)}</a>` : ''}
      <span class="chip">${p.done}/${p.total} bagian dipahami</span>${doc.meta.jadwal ? `<span class="chip">${esc(doc.meta.jadwal)}</span>` : ''}</div>
    ${doc.intro ? `<div class="card intro md">${renderMd(doc.intro)}</div>` : ''}
    <div class="toolbar"><button type="button" class="btn small" data-act="expand">Buka semua</button><button type="button" class="btn small" data-act="collapse">Tutup semua</button>
      ${window.IKM_TTS && window.IKM_TTS.supported ? `<button type="button" class="btn small primary" data-act="tts-doc">${icon('vol')} Jelaskan semua</button>` : ''}
      <button type="button" class="btn small ghost" data-act="hidedone" aria-pressed="${settings.hideDone}">${settings.hideDone ? 'Tampilkan yang selesai' : 'Sembunyikan yang selesai'}</button></div>
    <div id="secs" class="${hide}">${doc.sections.map((s, i) => secHtml(id, s, i)).join('')}</div>
    <p class="foot">${esc(meta.code)} · ${esc(meta.title)}</p></div>
    <aside class="toc card" aria-label="Daftar isi"><h4>Daftar isi</h4>${tocHtml}</aside>`);
  const target = openSlug || null;
  if (target) {
    const el = document.getElementById('s-' + target);
    if (el) {
      openSec(el, true);
      requestAnimationFrame(() => {
        let t = el;
        if (h3slug) { const h = [...el.querySelectorAll('h3')].find((x) => slugify(x.textContent) === h3slug); if (h) { t = h; h.classList.add('flash'); } }
        t.scrollIntoView({ block: 'start' });
      });
    }
  }
}
function secHtml(id, s, i) {
  const done = !!progress[key(id, s.slug)], bm = !!bookmarks[key(id, s.slug)];
  const ts = window.IKM_TTS ? window.IKM_TTS.getState() : null;
  const speaking = !!(ts && ts.state !== 'idle' && ts.docId === id && ts.slug === s.slug);
  return `<section class="card sec ${done ? 'done' : ''}" id="s-${s.slug}" data-slug="${s.slug}" data-doc="${id}" data-i="${i}">
    <header><button type="button" class="title" data-act="toggle" aria-expanded="false"><span class="check" aria-hidden="true">${icon('check')}</span><span>${esc(s.title)}</span></button>
      ${ts && ts.supported ? `<button type="button" class="iconbtn tts-btn" data-act="tts-sec" aria-pressed="${speaking}" aria-label="Jelaskan bagian ${esc(s.title)}" title="Jelaskan dengan suara">${icon('vol')}</button>` : ''}
      <button type="button" class="iconbtn ${bm ? 'on' : ''}" data-act="bm" aria-pressed="${bm}" aria-label="Bookmark ${esc(s.title)}">${icon('star')}</button>
      ${icon('chev', 'chev')}</header>
    <div class="body"></div></section>`;
}
function openSec(el, only) {
  const body = el.querySelector('.body');
  if (!body.dataset.r) {
    const id = el.dataset.doc, s = DATA[id].sections[+el.dataset.i];
    body.innerHTML = `<div class="md">${renderMd(s.md)}</div>
      <div class="secfoot"><button class="btn small ghost" data-act="totop">${icon('up')} Ke judul</button>
      <button class="btn ${progress[key(id, s.slug)] ? '' : 'primary'}" data-act="donext">${icon('check')} ${progress[key(id, s.slug)] ? 'Lanjut ke bagian berikutnya' : 'Sudah paham, lanjut'}</button></div>`;
    body.dataset.r = 1;
  }
  setTimeout(() => markTables(el), 60);
  if (only && settings.focusMode) document.querySelectorAll('.sec.open').forEach((o) => { if (o !== el) closeSec(o); });
  el.classList.add('open'); el.querySelector('button.title').setAttribute('aria-expanded', 'true');
  const id = el.dataset.doc, s = DATA[id].sections[+el.dataset.i];
  last = { doc: id, slug: s.slug, title: s.title, t: Date.now() }; store.set('last', last);
}
function closeSec(el) { el.classList.remove('open'); el.querySelector('button.title').setAttribute('aria-expanded', 'false'); }
function refreshDocChrome(id) {
  const p = docProgress(id); const bar = $('.top .progressbar i'); if (bar) bar.style.width = p.pct + '%';
  const chips = document.querySelectorAll('.docmeta .chip'); chips.forEach((c) => { if (/bagian dipahami/.test(c.textContent)) c.textContent = `${p.done}/${p.total} bagian dipahami`; });
  document.querySelectorAll('.toclist a').forEach((a) => { const sl = a.getAttribute('href').split('/').pop(); a.classList.toggle('done', !!progress[key(id, sl)]); });
}

/* ================= Halaman: Latihan ================= */
route(/^#\/latihan$/, () => {
  const L = deckProgress('lisan'), P = deckProgress('posttest');
  mount(topbar('Latihan', { back: false }) + `
    <p style="color:var(--ink-2);margin-top:0">Jawab dulu dengan suara/di kepala, baru buka jawaban. Kartu yang “belum bisa” akan diulang di akhir sesi.</p>
    <div class="grid g2">
      <a class="card exam" href="#/latihan/lisan" style="--c:var(--lisan);--cs:var(--lisan-soft)"><div class="h"><span class="ic">${icon('mic')}</span><div><h3>Bank Soal Ujian Lisan</h3><div class="meta">${DECKS.lisan.length} kartu · per dokter · ★ sering keluar</div></div></div>
        <div class="row"><span>${L.done} dikuasai</span><span>${L.pct}%</span></div><div class="progressbar"><i style="width:${L.pct}%"></i></div></a>
      <a class="card exam" href="#/latihan/posttest" style="--c:var(--post);--cs:var(--post-soft)"><div class="h"><span class="ic">${icon('check')}</span><div><h3>Latihan Soal Posttest</h3><div class="meta">${DECKS.posttest.length} soal kasus & hitungan + kunci</div></div></div>
        <div class="row"><span>${P.done} dikuasai</span><span>${P.pct}%</span></div><div class="progressbar"><i style="width:${P.pct}%"></i></div></a>
    </div>`);
});
let session = null;
const FILTERS = { lisan: [['all', 'Semua'], ['ivone', 'dr. July Ivone'], ['cindra', 'dr. Cindra'], ['dani', 'dr. Dani'], ['semua', 'Semua penguji']], posttest: [['all', 'Semua']] };
route(/^#\/latihan\/(lisan|posttest)$/, (deck) => {
  const st = store.get('deckpref.' + deck, { who: 'all', star: false, todo: true, shuffle: false });
  const pool = DECKS[deck].filter((c) => (st.who === 'all' || c.whoKey === st.who) && (!st.star || c.star) && (!st.todo || !(cards[c.id] && cards[c.id].k)));
  let queue = pool.slice(); if (st.shuffle) queue.sort(() => Math.random() - .5);
  session = { deck, st, queue, idx: 0, shown: false, right: 0, wrong: 0 };
  drawCard();
});
function drawCard() {
  const { deck, st, queue } = session; const prog = deckProgress(deck);
  const title = deck === 'lisan' ? 'Flashcard Ujian Lisan' : 'Latihan Posttest';
  const pills = FILTERS[deck].map(([k, l]) => `<button class="pill" data-act="flt" data-k="who" data-v="${k}" aria-pressed="${st.who === k}">${l}</button>`).join('') +
    (deck === 'lisan' ? `<button class="pill" data-act="flt" data-k="star" aria-pressed="${st.star}">★ Sering keluar</button>` : '') +
    `<button class="pill" data-act="flt" data-k="todo" aria-pressed="${st.todo}">Belum dikuasai saja</button>
     <button class="pill" data-act="flt" data-k="shuffle" aria-pressed="${st.shuffle}">${icon('shuffle')} Acak</button>`;
  let body;
  if (!queue.length) {
    body = `<div class="card empty">${icon('check')}<h3>${session.right + session.wrong ? 'Sesi selesai!' : 'Tidak ada kartu untuk filter ini'}</h3>
      <p>${session.right + session.wrong ? `Bisa: <b>${session.right}</b> · Diulang: <b>${session.wrong}</b>` : 'Ubah filter atau reset status kartu.'}</p>
      <div class="toolbar" style="justify-content:center"><button class="btn primary" data-act="restart">Ulangi sesi</button><button class="btn" data-act="resetdeck">Reset status dek ini</button></div></div>`;
  } else {
    const c = queue[0];
    const ans = deck === 'lisan'
      ? `<div class="md"><p><b>Jawaban ada di:</b> ${renderMd(c.a).replace(/^<p>|<\/p>\s*$/g, '')}</p></div>${pointerPreview(c.a)}`
      : `<div class="md">${renderMd(c.a)}</div>`;
    body = `<div class="stat"><span>Sisa <b>${queue.length}</b></span><span>Bisa <b>${session.right}</b></span><span>Diulang <b>${session.wrong}</b></span><span>Dikuasai total <b>${prog.done}/${prog.total}</b></span></div>
      <article class="card fc"><div class="who"><span class="chip">${esc(c.who)}</span>${c.star ? '<span class="chip" style="background:var(--post-soft);color:var(--post)">★ sering</span>' : ''}
        ${window.IKM_TTS && window.IKM_TTS.supported ? `<button type="button" class="btn small ghost tts-fc" data-act="tts-card">${icon('vol')} ${session.shown ? 'Jelaskan jawaban' : 'Bacakan soal'}</button>` : ''}</div>
        <div class="q md">${renderMd(c.q)}</div>
        ${session.shown ? `<div class="a">${ans}</div>` : ''}</article>
      ${session.shown
        ? `<div class="fcbar"><button class="btn bad" data-act="no">✗ Belum bisa</button><button class="btn ok" data-act="yes">✓ Sudah bisa</button></div>`
        : `<div class="fcbar" style="grid-template-columns:1fr"><button class="btn primary" data-act="show">Lihat jawaban</button></div>`}`;
  }
  mount(topbar(title, { progress: prog.pct }) + `<div class="filters" role="toolbar" aria-label="Filter">${pills}</div>` + body, { scroll: false });
  setTimeout(() => markTables($('#main')), 60);
}

// Tampilkan isi bagian yang dirujuk langsung di kartu (tanpa pindah halaman).
function pointerPreview(a) {
  const m = a.match(/\b(0[0-3][abc]?)\s+(TOP\s?\d+|§[\wÀ-ÿ.]+)/); if (!m) return '';
  const r = resolvePointer(m[1], m[2]); if (!r || !r.slug) return '';
  const sec = DATA[r.id].sections.find((s) => s.slug === r.slug); let md = sec.md, title = sec.title;
  if (r.h3) {
    const lines = md.split('\n'); const i = lines.findIndex((l) => l.replace(/^###\s+/, '').trim() === r.h3);
    if (i >= 0) { let j = i + 1; while (j < lines.length && !/^###\s/.test(lines[j])) j++; md = lines.slice(i + 1, j).join('\n'); title = r.h3; }
  }
  return `<div class="ansbox"><div class="anshead">${esc(title)}</div><div class="md">${renderMd(md)}</div></div>
    <p style="margin:8px 0 0"><a href="#/doc/${r.id}/${r.slug}${r.h3 ? '/' + encodeURIComponent(slugify(r.h3)) : ''}">Buka di catatan →</a></p>`;
}

/* ================= Halaman: Cari ================= */
let searchTimer = null;
route(/^#\/cari(?:\/(.*))?$/, (q = '') => {
  mount(topbar('Cari', { back: false }) + `
    <div class="search">${icon('search')}<input id="q" type="search" placeholder="Cari: posyandu, MMR, PAK, kapitasi…" value="${esc(q)}" autocomplete="off" enterkeyhint="search" aria-label="Cari di semua catatan"></div>
    <div id="results"></div>`);
  const input = $('#q'); input.addEventListener('input', () => { clearTimeout(searchTimer); searchTimer = setTimeout(() => doSearch(input.value), 120); });
  if (!q) setTimeout(() => input.focus(), 50);
  doSearch(q);
});
function doSearch(q) {
  const out = $('#results'); if (!out) return;
  history.replaceState(null, '', '#/cari' + (q ? '/' + encodeURIComponent(q) : ''));
  const terms = q.toLowerCase().split(/\s+/).filter((t) => t.length > 1);
  if (!terms.length) {
    const sug = ['masalah pelayanan', 'posyandu meja', 'KMS', 'PAK langkah', 'kapitasi', 'MMR', 'CDR', 'USG', 'LINTAS diare', 'KLB kriteria', 'stunting', 'chi-square'];
    out.innerHTML = `<h2 class="sectiontitle">Coba cari</h2><div class="suggest">${sug.map((s) => `<button class="pill" data-act="sug">${s}</button>`).join('')}</div>`;
    return;
  }
  const res = [];
  for (const [id, doc] of Object.entries(DATA)) {
    for (const s of doc.sections) {
      const txt = s.text.toLowerCase(); if (!terms.every((t) => txt.includes(t))) continue;
      let score = terms.reduce((a, t) => a + (s.title.toLowerCase().includes(t) ? 5 : 0) + (txt.split(t).length - 1), 0);
      if (DOCS[id].kind === 'hy') score += 2;
      const pos = txt.indexOf(terms[0]); const st = Math.max(0, pos - 60);
      let snip = esc(s.text.slice(st, st + 200));
      terms.forEach((t) => { snip = snip.replace(new RegExp('(' + t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi'), '<mark>$1</mark>'); });
      res.push({ id, s, score, snip: (st ? '… ' : '') + snip + ' …' });
    }
  }
  res.sort((a, b) => b.score - a.score);
  out.innerHTML = res.length ? `<p class="stat"><span><b>${res.length}</b> bagian ditemukan</span></p><div class="card">${res.slice(0, 60).map((r) =>
    `<a class="res" href="#/doc/${r.id}/${r.s.slug}"><small>${esc(DOCS[r.id].title)}</small><b>${esc(r.s.title)}</b><p>${r.snip}</p></a>`).join('')}</div>`
    : `<div class="card empty"><p>Tidak ditemukan untuk “${esc(q)}”.</p></div>`;
}

/* ================= Halaman: Pengaturan ================= */
route(/^#\/pengaturan$/, () => {
  const seg = (k, opts) => `<div class="seg" role="group">${opts.map(([v, l]) => `<button data-act="set" data-k="${k}" data-v="${v}" aria-pressed="${String(settings[k]) === String(v)}">${l}</button>`).join('')}</div>`;
  const sw = (k) => `<label class="switch"><input type="checkbox" data-act="toggle-set" data-k="${k}" ${settings[k] ? 'checked' : ''}><span></span></label>`;
  const dateRows = EXAM_ORDER.map((id) => { const d = examDates(id); return `<div class="row"><div class="t"><b>${esc(EXAMS[id].name)}</b><small>${id === 'lisan' ? 'Mulai – selesai' : 'Tanggal'}</small></div>
    <input type="date" data-act="date" data-id="${id}" data-k="start" value="${d.start}" aria-label="Tanggal mulai ${EXAMS[id].name}">
    ${id === 'lisan' ? `<input type="date" data-act="date" data-id="${id}" data-k="end" value="${d.end}" aria-label="Tanggal selesai ${EXAMS[id].name}">` : ''}</div>`; }).join('');
  mount(topbar('Pengaturan', { back: false }) + `
    <h2 class="sectiontitle">Tampilan</h2>
    <div class="card set">
      <div class="row"><div class="t"><b>Tema</b></div>${seg('theme', [['auto', 'Otomatis'], ['light', 'Terang'], ['dark', 'Gelap']])}</div>
      <div class="row"><div class="t"><b>Ukuran teks</b><small>${settings.fontSize}px</small></div><input type="range" min="14" max="22" step="1" value="${settings.fontSize}" data-act="range" data-k="fontSize" aria-label="Ukuran teks"></div>
      <div class="row"><div class="t"><b>Jarak baris</b></div>${seg('lineHeight', [['1.5', 'Rapat'], ['1.65', 'Normal'], ['1.85', 'Lega']])}</div>
      <div class="preview md">Contoh teks: <b>Kesenjangan = cakupan − target</b>. Negatif berarti masalah pelayanan kesehatan.</div>
    </div>
    <h2 class="sectiontitle">Cara belajar</h2>
    <div class="card set">
      <div class="row"><div class="t"><b>Mode fokus</b><small>Saat membuka satu bagian, bagian lain otomatis tertutup</small></div>${sw('focusMode')}</div>
      <div class="row"><div class="t"><b>Sembunyikan bagian yang sudah paham</b><small>Daftar jadi lebih pendek</small></div>${sw('hideDone')}</div>
    </div>
    ${window.IKM_TTS && window.IKM_TTS.supported ? `<h2 class="sectiontitle">Suara narator (TTS)</h2><div class="card set">${ttsSettingsHtml()}</div>` : ''}
    <h2 class="sectiontitle">Tanggal ujian</h2>
    <div class="card set">${dateRows}<div class="row"><div class="t"><small>Dipakai untuk hitung mundur & “Fokus sekarang”.</small></div><button class="btn small" data-act="resetdates">Kembalikan default</button></div></div>
    <h2 class="sectiontitle">Data progres</h2>
    <div class="card set">
      <div class="row"><div class="t"><b>Ekspor progres</b><small>Salin teks cadangan untuk pindah perangkat</small></div><button class="btn small" data-act="export">Ekspor</button></div>
      <div class="row"><div class="t"><b>Impor progres</b><small>Tempel teks ekspor, atau pilih file .json</small></div><button class="btn small" data-act="importtext">Tempel</button><label class="btn small">File<input id="impfile" type="file" accept="application/json,.json" data-act="import" class="vh"></label></div>
      <div class="row"><div class="t"><b>Reset semua progres</b><small>Centang paham, kartu, bookmark</small></div><button class="btn small bad" data-act="reset">Reset</button></div>
    </div>
    <h2 class="sectiontitle">Aplikasi</h2>
    <div class="card list">
      <a class="item" href="#/rumus">${icon('list')}<div class="t"><b>Rumus IKM</b><small>Semua rumus lengkap dengan contoh</small></div>${icon('chev')}</a>
      <a class="item" href="#/kamus">${icon('book')}<div class="t"><b>Kamus Singkatan</b><small>Kepanjangan & arti semua singkatan</small></div>${icon('chev')}</a>
      <a class="item" href="#/changelog">${icon('info')}<div class="t"><b>Versi & Changelog</b><small>Versi ${APP_VERSION} · ${esc(CHANGELOG[0].date)}</small></div>${icon('chev')}</a>
      <button class="item" data-act="update">${icon('shuffle')}<div class="t"><b>Cek pembaruan</b><small>Ambil versi terbaru catatan & aplikasi</small></div></button>
      <a class="item" href="#/doc/panduan">${icon('book')}<div class="t"><b>Panduan Persiapan</b><small>Peta ujian & rencana belajar</small></div>${icon('chev')}</a>
    </div>
    <p class="foot">Progres tersimpan di perangkat ini saja (tanpa akun).<br>Catatan belajar mandiri, bukan pengganti arahan preceptor.</p>`);
});

/* ================= Halaman: Kamus singkatan ================= */
route(/^#\/kamus(?:\/(.*))?$/, (q = '') => {
  const total = Object.keys(G).filter((k) => G[k][0]).length;
  mount(topbar('Kamus Singkatan') + `
    <p style="color:var(--ink-2);margin-top:0">${total} singkatan dari semua catatan. Di dalam catatan dan flashcard, ketuk singkatan yang bergaris titik untuk melihat kepanjangannya.</p>
    <div class="search">${icon('search')}<input id="kq" type="search" placeholder="Cari singkatan atau kata: UKBM, kapitasi, imunisasi…" value="${esc(q)}" autocomplete="off" aria-label="Cari di kamus singkatan"></div>
    <div id="kres"></div>`);
  const input = $('#kq'); input.addEventListener('input', () => drawKamus(input.value)); drawKamus(q);
  if (q) { const hit = document.querySelector('.gitem'); if (hit) hit.classList.add('flash'); }
});
function drawKamus(q) {
  const out = $('#kres'); if (!out) return;
  const ql = q.trim().toLowerCase();
  const items = Object.entries(G).filter(([k, e]) => e[0] && (!ql || k.toLowerCase().includes(ql) || e.join(' ').toLowerCase().includes(ql)))
    .sort((a, b) => { const ea = a[0].toLowerCase() === ql, eb = b[0].toLowerCase() === ql; if (ea !== eb) return ea ? -1 : 1; return a[0].localeCompare(b[0], 'id'); });
  if (!items.length) { out.innerHTML = `<div class="card empty"><p>Tidak ada singkatan untuk “${esc(q)}”.</p></div>`; return; }
  const groups = {};
  items.forEach(([k, e]) => { const c = ql ? 'Hasil' : (e[2] || 'Lainnya'); (groups[c] = groups[c] || []).push([k, e]); });
  out.innerHTML = Object.entries(groups).sort((a, b) => a[0].localeCompare(b[0], 'id')).map(([c, list]) => `
    <h2 class="sectiontitle">${esc(c)} · ${list.length}</h2>
    <div class="card glist">${list.map(([k, e]) => `<div class="gitem" id="g-${esc(k)}"><div class="gk">${esc(k)}</div><div><div class="gf">${esc(e[0])}</div>${e[1] ? `<div class="gx">${esc(e[1])}</div>` : ''}</div></div>`).join('')}</div>`).join('');
}

/* ================= Halaman: Rumus IKM ================= */
route(/^#\/rumus(?:\/(\w+))?$/, (open) => {
  const groups = {};
  Object.entries(FX).forEach(([id, f]) => { (groups[f.cat] = groups[f.cat] || []).push(id); });
  mount(topbar('Rumus IKM') + `
    <p style="color:var(--ink-2);margin-top:0">${Object.keys(FX).length} rumus untuk posttest, ujian tulis, dan lisan. Ketuk rumus untuk membuka arti, kalimat kesimpulan, contoh hitung, dan jebakannya. Di dalam catatan, kata rumus bergaris putus-putus juga bisa diketuk.</p>
    ${Object.entries(groups).map(([cat, ids]) => `<h2 class="sectiontitle">${esc(cat)}</h2>
      <div class="fxlist">${ids.map((id) => `<details class="card fxitem" id="fx-${id}" ${open === id ? 'open' : ''}>
        <summary><span class="fxt">${esc(FX[id].name)}${FX[id].abbr ? ` <span class="chip">${esc(FX[id].abbr)}</span>` : ''}</span>${fxEq(FX[id])}</summary>
        <div class="fxbody">${fxCard(id, { noEq: true })}</div></details>`).join('')}</div>`).join('')}`);
  if (open) { const el = document.getElementById('fx-' + open); if (el) requestAnimationFrame(() => { el.scrollIntoView({ block: 'start' }); el.classList.add('flash'); }); }
});

/* ================= Halaman: Changelog ================= */
route(/^#\/changelog$/, () => {
  mount(topbar('Versi & Changelog') + `
    <div class="card set" style="margin-bottom:16px"><div class="row"><div class="t"><b>Belajar IKM</b><small>Versi terpasang</small></div><span class="chip live">v${APP_VERSION}</span></div></div>
    ${CHANGELOG.map((r) => `<article class="card rel"><h3>v${esc(r.version)} <span class="chip">${esc(r.title)}</span><time datetime="${r.date}">${esc(fmtDate(r.date))}</time></h3>
      <ul>${r.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul></article>`).join('')}`);
});

/* ================= Event (delegasi) ================= */
document.addEventListener('click', (e) => {
  const t = e.target.closest('[data-act]');
  if (!t) { if (!e.target.closest('#pop')) hideAbbr(); else if (e.target.closest('#pop a')) hideAbbr(); return; }
  const act = t.dataset.act;
  const sec = t.closest('.sec');
  if (act !== 'abbr') hideAbbr();
  switch (act) {
    case 'abbr': e.preventDefault(); e.stopPropagation(); if (t.classList.contains('on')) hideAbbr(); else showAbbr(t); break;
    case 'fx': case 'fxopen': e.preventDefault(); openFx(t.dataset.id); break;
    case 'back': if (history.length > 1) history.back(); else go('#/'); break;
    case 'toggle': { if (sec.classList.contains('open')) closeSec(sec); else { openSec(sec, true); sec.scrollIntoView({ block: 'start' }); } break; }
    case 'bm': {
      const k = key(sec.dataset.doc, sec.dataset.slug);
      if (bookmarks[k]) delete bookmarks[k]; else bookmarks[k] = { doc: sec.dataset.doc, slug: sec.dataset.slug, title: DATA[sec.dataset.doc].sections[+sec.dataset.i].title, t: Date.now() };
      store.set('bookmarks', bookmarks); t.classList.toggle('on', !!bookmarks[k]); t.setAttribute('aria-pressed', !!bookmarks[k]);
      toast(bookmarks[k] ? 'Ditambahkan ke bookmark ⭐' : 'Bookmark dihapus'); break;
    }
    case 'donext': {
      const id = sec.dataset.doc; setDone(id, sec.dataset.slug, true); sec.classList.add('done'); refreshDocChrome(id);
      let nx = sec.nextElementSibling; while (nx && settings.hideDone && nx.classList.contains('done')) nx = nx.nextElementSibling;
      closeSec(sec);
      if (nx) { openSec(nx, true); nx.scrollIntoView({ block: 'start' }); }
      else { const p = docProgress(id); toast(p.pct === 100 ? 'Dokumen selesai! 🎉' : 'Akhir dokumen'); sec.scrollIntoView({ block: 'start' }); }
      break;
    }
    case 'totop': sec.scrollIntoView({ block: 'start' }); break;
    case 'expand': document.querySelectorAll('.sec').forEach((s) => openSec(s, false)); break;
    case 'collapse': document.querySelectorAll('.sec').forEach(closeSec); break;
    case 'hidedone': settings.hideDone = !settings.hideDone; saveSettings(); $('#secs').classList.toggle('hide-done', settings.hideDone);
      t.textContent = settings.hideDone ? 'Tampilkan yang selesai' : 'Sembunyikan yang selesai'; t.setAttribute('aria-pressed', settings.hideDone); break;
    case 'toc': openSheet('Daftar isi', $('.toc .toclist').outerHTML); break;
    case 'show': session.shown = true; drawCard(); break;
    case 'yes': case 'no': {
      const c = session.queue.shift(); cards[c.id] = { k: act === 'yes' ? 1 : 0, n: ((cards[c.id] || {}).n || 0) + 1 }; store.set('cards', cards);
      if (act === 'yes') session.right++; else { session.wrong++; session.queue.push(c); }
      session.shown = false; drawCard(); window.scrollTo(0, 0); break;
    }
    case 'flt': {
      const st = session.st, k = t.dataset.k; if (k === 'who') st.who = t.dataset.v; else st[k] = !st[k];
      store.set('deckpref.' + session.deck, st); render(); break;
    }
    case 'restart': render(); break;
    case 'resetdeck': toast('Reset status semua kartu di dek ini?', { label: 'Ya, reset', fn: () => { DECKS[session.deck].forEach((c) => delete cards[c.id]); store.set('cards', cards); render(); } }); break;
    case 'sug': { const q = t.textContent; $('#q').value = q; doSearch(q); break; }
    case 'set': settings[t.dataset.k] = isNaN(+t.dataset.v) ? t.dataset.v : +t.dataset.v; saveSettings(); render(); break;
    case 'resetdates': settings.dates = {}; saveSettings(); render(); toast('Tanggal ujian dikembalikan'); break;
    case 'export': {
      const json = JSON.stringify({ app: 'belajar-ikm', version: APP_VERSION, exported: new Date().toISOString(), progress, bookmarks, cards, settings });
      openSheet('Ekspor progres', `<p style="margin:0 8px 10px;color:var(--ink-2)">Salin teks ini, lalu tempel di menu <b>Impor progres</b> pada perangkat lain.</p>
        <textarea id="exp" readonly style="width:100%;min-height:140px;border-radius:12px;border:1px solid var(--line);background:var(--surface-2);color:var(--ink);padding:10px;font:12px var(--mono)">${esc(json)}</textarea>
        <div class="toolbar" style="margin-top:10px"><button class="btn primary" data-act="copyexp">Salin</button></div>`);
      break;
    }
    case 'copyexp': {
      const ta = $('#exp'); const done = () => toast('Tersalin');
      if (navigator.clipboard) navigator.clipboard.writeText(ta.value).then(done).catch(() => { ta.select(); toast('Tekan Ctrl/⌘+C untuk menyalin'); });
      else { ta.select(); toast('Tekan Ctrl/⌘+C untuk menyalin'); }
      break;
    }
    case 'importtext': {
      openSheet('Impor progres', `<p style="margin:0 8px 10px;color:var(--ink-2)">Tempel teks hasil ekspor di sini.</p>
        <textarea id="imp" style="width:100%;min-height:140px;border-radius:12px;border:1px solid var(--line);background:var(--surface-2);color:var(--ink);padding:10px;font:12px var(--mono)"></textarea>
        <div class="toolbar" style="margin-top:10px"><button class="btn primary" data-act="doimport">Impor</button></div>`);
      break;
    }
    case 'doimport': { importJson($('#imp').value); closeSheet(); break; }
    case 'reset': toast('Hapus semua progres, kartu & bookmark?', { label: 'Ya, hapus', fn: () => { progress = {}; bookmarks = {}; cards = {}; last = null; ['progress', 'bookmarks', 'cards', 'last'].forEach(store.del); toast('Progres direset'); render(); } }); break;
    case 'update': checkUpdate(true); break;
    case 'tts-sec': {
      const TTS = window.IKM_TTS; if (!TTS || !TTS.supported) { toast('Browser ini belum mendukung suara (TTS)'); break; }
      const st = TTS.getState();
      if (st.state !== 'idle' && st.docId === sec.dataset.doc && st.slug === sec.dataset.slug) { TTS.togglePlay(); break; }
      startSectionTts(sec); break;
    }
    case 'tts-doc': {
      const TTS = window.IKM_TTS; if (!TTS || !TTS.supported) { toast('Browser ini belum mendukung suara (TTS)'); break; }
      const target = document.querySelector('#secs .sec.open') || [...document.querySelectorAll('#secs .sec')].find((s) => !(settings.hideDone && s.classList.contains('done')));
      if (target) startSectionTts(target);
      else toast('Tidak ada bagian yang tampil');
      break;
    }
    case 'tts-card': {
      const TTS = window.IKM_TTS; if (!TTS || !TTS.supported) { toast('Browser ini belum mendukung suara (TTS)'); break; }
      if (!session || !session.queue.length) break;
      const fc = $('.fc');
      const target = session.shown ? (fc.querySelector('.a .ansbox .md') || fc.querySelector('.a .md')) : fc.querySelector('.q');
      const lbl = session.shown ? 'Penjelasan jawaban' : 'Soal ' + session.queue[0].who;
      TTS.speakElement(target, lbl, session.shown ? 'Penjelasan jawaban: ' : 'Pertanyaan: ');
      break;
    }
    case 'tts-fx': {
      const TTS = window.IKM_TTS; if (!TTS || !TTS.supported) { toast('Browser ini belum mendukung suara (TTS)'); break; }
      const f = FX[t.dataset.id]; if (f) TTS.speakFormula(f);
      break;
    }
    case 'tts-play': window.IKM_TTS && window.IKM_TTS.togglePlay(); break;
    case 'tts-prev': window.IKM_TTS && window.IKM_TTS.prev(); break;
    case 'tts-next': window.IKM_TTS && window.IKM_TTS.next(); break;
    case 'tts-stop': window.IKM_TTS && window.IKM_TTS.stop(); break;
    case 'tts-rate-cycle': {
      if (!window.IKM_TTS) break;
      const r = window.IKM_TTS.cycleRate();
      announceTts(`Kecepatan suara ${r} kali`);
      break;
    }
    case 'tts-mode-toggle': {
      if (!window.IKM_TTS) break;
      const cur = window.IKM_TTS.getState().cfg.mode;
      const next = cur === 'explain' ? 'read' : 'explain';
      window.IKM_TTS.setConfig({ mode: next });
      announceTts(next === 'explain' ? 'Mode jelaskan aktif' : 'Mode baca ringkas aktif');
      break;
    }
    case 'tts-mode': {
      if (!window.IKM_TTS) break;
      window.IKM_TTS.setConfig({ mode: t.dataset.v });
      refreshTtsSettingsUI(); break;
    }
    case 'tts-rate': {
      if (!window.IKM_TTS) break;
      window.IKM_TTS.setConfig({ rate: +t.dataset.v });
      refreshTtsSettingsUI(); break;
    }
    case 'tts-sample': window.IKM_TTS && window.IKM_TTS.speakSample(); break;
    case 'tts-opts': openSheet('Pengaturan Suara (TTS)', `<div class="set">${ttsSettingsHtml()}</div>`); break;
  }
});
document.addEventListener('change', (e) => {
  const t = e.target;
  if (t.dataset.act === 'toggle-set') { settings[t.dataset.k] = t.checked; saveSettings(); }
  if (t.dataset.act === 'date' && t.value) { settings.dates[t.dataset.id] = Object.assign({}, examDates(t.dataset.id), { [t.dataset.k]: t.value }); saveSettings(); toast('Tanggal disimpan'); }
  if (t.dataset.act === 'import' && t.files[0]) t.files[0].text().then(importJson);
  if (t.dataset.act === 'tts-voice' && window.IKM_TTS) { window.IKM_TTS.setConfig({ voiceURI: t.value }); toast('Suara narator diperbarui'); }
  if (t.dataset.act === 'tts-autonext' && window.IKM_TTS) { window.IKM_TTS.setConfig({ autoNext: t.checked }); }
});
function importJson(txt) {
  try {
    const d = JSON.parse(txt); if (d.app !== 'belajar-ikm') throw new Error();
    progress = d.progress || {}; bookmarks = d.bookmarks || {}; cards = d.cards || {};
    store.set('progress', progress); store.set('bookmarks', bookmarks); store.set('cards', cards);
    if (d.settings) { settings = Object.assign({}, DEFAULT_SETTINGS, d.settings); saveSettings(); }
    toast('Progres berhasil diimpor'); render();
  } catch (e) { toast('Teks/file progres tidak valid'); }
}
document.addEventListener('input', (e) => {
  const t = e.target;
  if (t.dataset.act === 'range') { settings[t.dataset.k] = +t.value; saveSettings(); const s = t.closest('.row').querySelector('small'); if (s) s.textContent = t.value + 'px'; }
});
$('#sheet').addEventListener('click', (e) => { if (e.target.id === 'sheet' || e.target.closest('a')) closeSheet(); });
window.addEventListener('scroll', onScrollPop, { passive: true });
window.addEventListener('hashchange', hideAbbr);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { closeSheet(); hideAbbr(); }
  if (session && /^#\/latihan\//.test(location.hash) && !/input|textarea/i.test(document.activeElement.tagName)) {
    if (e.key === ' ' && !session.shown) { e.preventDefault(); session.shown = true; drawCard(); }
    else if (session.shown && (e.key === 'ArrowRight' || e.key === 'y')) $('[data-act="yes"]')?.click();
    else if (session.shown && (e.key === 'ArrowLeft' || e.key === 'n')) $('[data-act="no"]')?.click();
  }
});

function openSheet(title, html) { const s = $('#sheet'); s.innerHTML = `<div class="panel" role="dialog" aria-modal="true" aria-label="${esc(title)}"><div class="grab"></div><h3>${esc(title)}</h3>${html}</div>`; s.hidden = false; }
function closeSheet() { const s = $('#sheet'); s.hidden = true; s.innerHTML = ''; }
let toastTimer;
function toast(msg, action) {
  const t = $('#toast'); t.innerHTML = `<span>${esc(msg)}</span>${action ? `<button>${esc(action.label)}</button>` : ''}`; t.hidden = false;
  if (action) t.querySelector('button').onclick = () => { t.hidden = true; action.fn(); };
  clearTimeout(toastTimer); toastTimer = setTimeout(() => { t.hidden = true; }, action ? 10000 : 2200);
}

/* ================= UI Narator Suara (TTS) ================= */
function announceTts(msg) {
  const el = $('#tts-status'); if (el) el.textContent = msg;
}
function startSectionTts(secEl) {
  if (!secEl || !window.IKM_TTS) return false;
  if (!secEl.classList.contains('open')) openSec(secEl, true);
  const id = secEl.dataset.doc, s = DATA[id] && DATA[id].sections[+secEl.dataset.i];
  if (!s) return false;
  return window.IKM_TTS.speakSection(secEl, s.title, id, s.slug);
}
function ttsSettingsHtml() {
  const TTS = window.IKM_TTS; if (!TTS || !TTS.supported) return '';
  const st = TTS.getState();
  const idVoices = st.voices.filter((v) => v.isId);
  const otherVoices = st.voices.filter((v) => !v.isId).slice(0, 12);
  const voiceOpts = `<option value="">Otomatis (${st.voice ? esc(st.voice.name) : 'terbaik'})</option>` +
    (idVoices.length ? `<optgroup label="Bahasa Indonesia">${idVoices.map((v) => `<option value="${esc(v.voiceURI)}" ${st.cfg.voiceURI === v.voiceURI ? 'selected' : ''}>${esc(v.name)} (${esc(v.badge)})</option>`).join('')}</optgroup>` : '') +
    (otherVoices.length ? `<optgroup label="Suara lain">${otherVoices.map((v) => `<option value="${esc(v.voiceURI)}" ${st.cfg.voiceURI === v.voiceURI ? 'selected' : ''}>${esc(v.name)} [${esc(v.lang)}]</option>`).join('')}</optgroup>` : '');
  const modeSeg = [['explain', 'Jelaskan'], ['read', 'Ringkas']].map(([v, l]) =>
    `<button type="button" data-act="tts-mode" data-v="${v}" aria-pressed="${st.cfg.mode === v}">${l}</button>`).join('');
  const rateSeg = TTS.RATES.map((r) =>
    `<button type="button" data-act="tts-rate" data-v="${r}" aria-pressed="${st.cfg.rate === r}">${String(r).replace('.', ',')}×</button>`).join('');
  const tip = st.hasIdVoice
    ? 'Mode <b>Jelaskan</b> otomatis menguraikan singkatan IKM, simbol rumus, dan tabel menjadi kalimat lisan yang natural.'
    : 'Belum terdeteksi suara Bahasa Indonesia di perangkat ini. Untuk suara paling natural gratis, buka di <b>Microsoft Edge</b> (suara Gadis/Ardi Natural), <b>Chrome Android</b>, atau pasang paket suara Bahasa Indonesia di pengaturan OS.';
  return `
    <div class="row"><div class="t"><b>Suara</b><small>${st.voice ? esc(st.voice.name) + ' · ' + esc(st.voice.badge) : 'Default browser'}</small></div>
      <select class="tts-select" data-act="tts-voice" aria-label="Pilih suara narator">${voiceOpts}</select></div>
    <div class="row"><div class="t"><b>Gaya narasi</b><small>Jelaskan singkatan & tabel vs baca ringkas</small></div><div class="seg" role="group" aria-label="Gaya narasi">${modeSeg}</div></div>
    <div class="row"><div class="t"><b>Kecepatan</b></div><div class="seg" role="group" aria-label="Kecepatan suara">${rateSeg}</div></div>
    <div class="row"><div class="t"><b>Lanjut otomatis</b><small>Otomatis buka & jelaskan bagian berikutnya</small></div>
      <label class="switch"><input type="checkbox" data-act="tts-autonext" ${st.cfg.autoNext ? 'checked' : ''} aria-label="Lanjut otomatis ke bagian berikutnya"><span></span></label></div>
    <div class="row"><div class="t"><b>Tes suara</b><small>Dengarkan contoh narasi</small></div>
      <button type="button" class="btn small primary" data-act="tts-sample">${icon('vol')} Coba suara</button></div>
    <p class="tts-tip">${tip}</p>`;
}
function refreshTtsSettingsUI() {
  if (/^#\/pengaturan$/.test(location.hash)) render();
  else if (!$('#sheet').hidden && $('#sheet .panel')?.getAttribute('aria-label') === 'Pengaturan Suara (TTS)') {
    openSheet('Pengaturan Suara (TTS)', `<div class="set">${ttsSettingsHtml()}</div>`);
  }
}
function wireToolbarFallback(bar) {
  if (!bar || 'focusGroup' in HTMLElement.prototype || bar.dataset.fg) return;
  bar.dataset.fg = 1;
  const getItems = () => [...bar.querySelectorAll('button:not([disabled])')];
  const init = () => getItems().forEach((b, i) => { b.tabIndex = i ? -1 : 0; });
  init();
  bar.addEventListener('focusin', ({ target }) => {
    const items = getItems();
    if (items.includes(target)) items.forEach((b) => { b.tabIndex = b === target ? 0 : -1; });
  });
  bar.addEventListener('keydown', (e) => {
    const items = getItems(); const cur = items.indexOf(document.activeElement);
    if (cur < 0) return;
    let next = -1;
    if (e.key === 'ArrowRight') next = (cur + 1) % items.length;
    else if (e.key === 'ArrowLeft') next = (cur - 1 + items.length) % items.length;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = items.length - 1;
    if (next >= 0) { e.preventDefault(); items[next].focus(); }
  });
}
let lastTtsState = 'idle';
function syncVoiceDropdown(st) {
  document.querySelectorAll('select[data-act="tts-voice"]').forEach((sel) => {
    if (sel.options.length <= 1 && st.voices.length) {
      const idVoices = st.voices.filter((v) => v.isId);
      const otherVoices = st.voices.filter((v) => !v.isId).slice(0, 12);
      sel.innerHTML = `<option value="">Otomatis (${st.voice ? esc(st.voice.name) : 'terbaik'})</option>` +
        (idVoices.length ? `<optgroup label="Bahasa Indonesia">${idVoices.map((v) => `<option value="${esc(v.voiceURI)}" ${st.cfg.voiceURI === v.voiceURI ? 'selected' : ''}>${esc(v.name)} (${esc(v.badge)})</option>`).join('')}</optgroup>` : '') +
        (otherVoices.length ? `<optgroup label="Suara lain">${otherVoices.map((v) => `<option value="${esc(v.voiceURI)}" ${st.cfg.voiceURI === v.voiceURI ? 'selected' : ''}>${esc(v.name)} [${esc(v.lang)}]</option>`).join('')}</optgroup>` : '');
    }
  });
}
function renderTtsBar(st) {
  syncVoiceDropdown(st);
  const bar = $('#ttsbar'); if (!bar) return;
  const active = st && st.state !== 'idle';
  document.body.classList.toggle('has-tts', active);
  document.documentElement.classList.toggle('has-tts', active);
  // Sinkronkan tombol speaker pada tiap bagian dokumen.
  document.querySelectorAll('.sec').forEach((el) => {
    const btn = el.querySelector('.tts-btn'); if (!btn) return;
    const on = active && st.docId === el.dataset.doc && st.slug === el.dataset.slug;
    btn.setAttribute('aria-pressed', String(on));
  });
  if (!active) {
    bar.hidden = true; bar.innerHTML = '';
    if (lastTtsState !== 'idle') announceTts('Narator dihentikan');
    lastTtsState = 'idle';
    return;
  }
  const focusedAct = bar.contains(document.activeElement) ? document.activeElement.dataset.act : null;
  const playing = st.state === 'playing';
  const rateLbl = String(st.cfg.rate).replace('.', ',') + '×';
  const explainOn = st.cfg.mode === 'explain';
  bar.hidden = false;
  bar.innerHTML = `
    <div class="tts-prog" aria-hidden="true"><i style="width:${st.pct}%"></i></div>
    <div class="tts-top">
      <div class="tts-title">${esc(st.title || 'Narator IKM')}</div>
      <div class="tts-meta">${st.idx + 1}/${st.total}${st.voice ? ' · ' + esc(st.voice.badge) : ''}</div>
    </div>
    <div class="tts-ctrls" role="toolbar" focusgroup="toolbar wrap" aria-label="Kontrol suara narator">
      <div class="tts-grp" role="group" aria-label="Navigasi pemutaran">
        <button type="button" data-act="tts-prev" aria-label="Poin sebelumnya" title="Poin sebelumnya">${icon('prev')}</button>
        <button type="button" class="tts-play" data-act="tts-play" aria-label="${playing ? 'Jeda suara' : 'Lanjutkan suara'}" title="${playing ? 'Jeda' : 'Putar'}">${icon(playing ? 'pause' : 'play')}<span>${playing ? 'Jeda' : 'Putar'}</span></button>
        <button type="button" data-act="tts-next" aria-label="Poin berikutnya" title="Poin berikutnya">${icon('next')}</button>
      </div>
      <span class="tts-sep" role="separator" aria-orientation="vertical"></span>
      <div class="tts-grp" role="group" aria-label="Pengaturan cepat">
        <button type="button" class="tts-chip" data-act="tts-rate-cycle" aria-label="Ubah kecepatan suara, saat ini ${rateLbl}" title="Kecepatan suara">${rateLbl}</button>
        <button type="button" class="tts-chip" data-act="tts-mode-toggle" aria-pressed="${explainOn}" title="Jelaskan singkatan dan tabel">Jelaskan</button>
        <button type="button" data-act="tts-opts" aria-label="Pilih suara dan pengaturan narator" title="Pilih suara">${icon('tune')}</button>
      </div>
      <button type="button" class="tts-push" data-act="tts-stop" aria-label="Hentikan narator" title="Tutup">${icon('close')}</button>
    </div>`;
  wireToolbarFallback(bar.querySelector('[role="toolbar"]'));
  if (focusedAct) bar.querySelector(`[data-act="${focusedAct}"]`)?.focus({ preventScroll: true });
  if (st.state !== lastTtsState) {
    announceTts(playing ? `Memutar ${st.title}` : 'Narator dijeda');
    lastTtsState = st.state;
  }
}
if (window.IKM_TTS) {
  window.IKM_TTS.onChange(renderTtsBar);
  window.IKM_TTS.setNextSectionHandler((curSec) => {
    if (!curSec || !document.contains(curSec)) return false;
    let nx = curSec.nextElementSibling;
    while (nx && (!nx.classList.contains('sec') || (settings.hideDone && nx.classList.contains('done')))) nx = nx.nextElementSibling;
    if (!nx) return false;
    setTimeout(() => startSectionTts(nx), 450);
    return true;
  });
}

/* ================= Service worker / pembaruan ================= */
let swReg = null;
function checkUpdate(manual) {
  if (!swReg) { if (manual) location.reload(); return; }
  swReg.update().then(() => { if (manual && !swReg.waiting) toast('Sudah versi terbaru'); });
}
const IS_DEV = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
if ('serviceWorker' in navigator && location.protocol.startsWith('http') && !IS_DEV) {
  navigator.serviceWorker.register('sw.js').then((reg) => {
    swReg = reg;
    const prompt = () => toast('Versi baru tersedia', { label: 'Muat ulang', fn: () => reg.waiting && reg.waiting.postMessage('skip') });
    if (reg.waiting) prompt();
    reg.addEventListener('updatefound', () => { const w = reg.installing; w && w.addEventListener('statechange', () => { if (w.state === 'installed' && navigator.serviceWorker.controller) prompt(); }); });
  }).catch(() => {});
  let reloaded = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => { if (!reloaded) { reloaded = true; location.reload(); } });
}

/* ================= Start ================= */
applySettings();
renderNav();
mount('<div class="empty"><p>Memuat catatan…</p></div>');
loadAll().then(() => { window.addEventListener('hashchange', render); render(); })
  .catch((err) => mount(`<div class="card empty"><h3>Gagal memuat</h3><p>${esc(err.message)}. Periksa koneksi lalu muat ulang.</p><button class="btn primary" onclick="location.reload()">Muat ulang</button></div>`));
