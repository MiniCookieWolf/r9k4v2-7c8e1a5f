/* Belajar IKM — aplikasi belajar ujian Stase IKM (statis, tanpa build). */
'use strict';

/* ================= Versi & changelog ================= */
const APP_VERSION = '1.11.0';
const CHANGELOG = [
  {
    version: '1.11.0', date: '2026-12-15', title: 'Tab Soal RI: 89 soal asli + pembahasan lengkap',
    items: [
      'Tab baru Soal RI: 89 soal dari 3 set RI ujian lisan (dr. July Ivone & dr. Cindra), tiap soal punya jawaban singkat untuk diucapkan, pembahasan lengkap, dan sebagian besar punya pertanyaan lanjutan.',
      'Lihat per sesi atau per topik (soal yang sering ditanya di atas), filter per penguji, cari, dan tandai ✓ Saya paham (tersimpan).',
      'Termasuk contoh dialog peragaan: edukasi ibu bayi 5 bulan diare dan penyuluhan stunting.',
      'Halaman Cari ikut menampilkan hasil dari Soal RI.',
    ],
  },
  {
    version: '1.10.0', date: '2026-12-15', title: '12 Video Kuliah Animasi HD Ujian Lisan + Quiz Interaktif',
    items: [
      '12 video kuliah animasi HD 16:9 (1280×720) untuk semua topik Ujian Lisan IKM (termasuk Penelitian & KTI, TB CDR/CNR/TSR, Diare/Kesling, dan Imunisasi/Catch-Up) dengan diagram medis animasi, narasi ekspresif Chatterbox-TTS-Indonesian, dan subtitle Indonesia.',
      'Pembahasan per segmen/soal (ketuk segmen untuk langsung melompat), quiz interaktif 3–4 soal per modul dengan pembahasan & penyimpanan skor, serta ringkasan hafalan + transkrip lengkap.',
      'Filter berdasarkan penguji (dr. Ivone, dr. Cindra, dr. Dani), High Yield, dan status ditonton; koleksi 13 video Shorts Ringkas (termasuk panduan Ujian Tulis) tetap tersedia melalui sakelar mode di tab Video.',
      'Progres video kuliah & quiz ikut tersimpan di cadangan ekspor/impor progres.'
    ]
  },
  {
    version: '1.9.0', date: '2026-12-12', title: 'Video Tutorial Animasi, lewati tahap Hafalan, ANC 1-2-3',
    items: [
      'Tab baru Video: 13 video animasi stick figure (1 cara mengerjakan ujian tulis + 12 topik ujian lisan dari pertanyaan penguji yang paling sering keluar).',
      'Pemutar seperti YouTube: putar/jeda, video sebelumnya/berikutnya, mundur/maju 10 detik (tombol, ketuk 2× sisi kiri/kanan, atau ← →), bab per adegan, kecepatan, layar penuh.',
      'Caption gaya Shorts (kata yang diucapkan disorot), narasi suara Bahasa Indonesia (Chatterbox-TTS-Indonesian).',
      'Kuis 3 soal setelah tiap video; posisi tonton & skor kuis tersimpan.',
      'Hafalan: tiap tahap (Pemanasan, Hafalkan, Latihan, Cek 100%) bisa dilewati; ketuk nama tahap untuk lompat, atau tombol ✓ Sudah hafal untuk menandai langkah/ujian modul selesai.',
      'ANC diperbarui: minimal 6x dengan pembagian TM1 1x, TM2 2x, TM3 3x (PMK 21/2021, Pedoman Puskesmas Klaster 2); 2-1-3 ditandai skema lama; rencana 8x ANC 2026 dicatat.'
    ]
  },
  {
    version: '1.8.0', date: '2026-12-10', title: 'Mode Pintar (eksperimental) di Hafalan',
    items: [
      'Opsi baru di tab Hafalan, Cara belajar: Jalur bertahap · Pintar (eksperimental).',
      'Tebak dulu: fakta baru langsung ditanyakan; yang sudah diketahui langsung lolos, waktu dipakai untuk yang belum hafal.',
      'Salah → lihat jawaban + gambaran visual, lalu ditanya lagi 2× dengan kartu lain di sela-selanya.',
      'Pengulangan berjarak (10 menit → 1 jam → 5 jam → 1 hari → 3 hari) yang otomatis dipadatkan sebelum tanggal ujian.',
      'Topik dicampur dalam satu sesi; format makin sulit seiring hafalan menguat (susun ulang → ketik), simbol pengingat menghilang perlahan.',
      'Dasbor: perlu diulang, sedang dipelajari, dikuasai, belum dicoba, target fakta baru per hari. Langkah di jalur ikut tercentang bila semua faktanya dikuasai.'
    ]
  },
  {
    version: '1.7.2', date: '2026-12-10', title: 'ANC: 12T jadi standar utama',
    items: [
      'Semua catatan (Posttest HY, Lisan HY & Lengkap, Bank Soal, Panduan) kini memakai 12T sebagai standar ANC terbaru; 10T hanya disebut sebagai versi lama.',
      '12T = 10 poin lama + USG oleh dokter + skrining kesehatan jiwa.',
      'Hafalan: langkah ANC & Safe Motherhood diganti ke 12T, ditambah puzzle urutan lengkap 12T.'
    ]
  },
  {
    version: '1.7.1', date: '2026-12-10', title: 'Singkatan & rumus bisa diketuk di Hafalan',
    items: [
      'Di tab Hafalan, singkatan (AKB, DOTS, PMO, UKBM, KMS, …) dan kata rumus (insidensi, cakupan, radius, …) kini bisa diketuk untuk melihat kepanjangan/rumus lengkap, sama seperti tab lain.',
      'Berlaku di layar hafalkan, gambaran visual, umpan balik jawaban, dan daftar yang perlu diperbaiki.',
      'Saat soal belum dijawab, singkatan yang kepanjangannya membocorkan jawaban tidak bisa diketuk, supaya latihan tetap jujur.'
    ]
  },
  {
    version: '1.7.0', date: '2026-12-10', title: 'Bantuan visual untuk hafalan',
    items: [
      'Opsi baru di tab Hafalan: Bantuan visual: Mati · Simbol · Simbol + Gambar (default).',
      'Simbol: tiap fakta & keping puzzle diberi simbol pengingat (mis. 👶⚰️ AKB, 🤰⚰️ AKI, 🫁 TB, 🦟 DBD, 💉 imunisasi, 🐟 fishbone).',
      "Gambar: tiap langkah (60 langkah) punya 'gambaran untuk diingat', yaitu satu adegan yang mengikat fakta-faktanya (mis. bak mandi insidensi–prevalensi, tumpeng piramida, kereta alur analisis, gedung 5 klaster).",
      '17 diagram kecil: piramida penduduk, bak mandi insidensi/prevalensi, fishbone, 5 meja posyandu, tangga 5 level pencegahan, KMS, radius, cakupan vs target, tangga insiden, corong pengendalian PAK, 7 langkah PAK, dll.',
      'Petunjuk simbol muncul saat pemanasan & latihan, tetapi disembunyikan saat Cek 100% dan ujian supaya hafalan benar-benar teruji.'
    ]
  },
  {
    version: '1.6.0', date: '2026-12-09', title: 'Hafalan 3 ujian + mode susun ulang',
    items: [
      'Hafalan bertahap kini untuk SEMUA ujian: Posttest (180 fakta), Ujian Tulis (72), Ujian Lisan (91). Masing-masing punya jalur linear, uji modul, dan ujian akhir sendiri.',
      'Mode latihan default baru: “Susun ulang” seperti puzzle. Kalimat, frase, rumus, dan urutan langkah dipotong jadi keping lalu disusun kembali, dengan 1 keping pengecoh. Mode ketik & nilai sendiri tetap tersedia.',
      'Kartu rumus & urutan untuk disusun: CBR, TFR, IMR, MMR, insidensi, prevalensi, DR, CDR TB, TSR, CNR, radius, kepadatan, family size, cakupan, kesenjangan, USG, PAHO, MIV/C, alur analisis, fishbone, 5 meja posyandu, 5 level pencegahan, PAK 7 langkah, Five Star Doctor, dll.',
      'Konten Ujian Tulis & Lisan disusun dari Transkrip Pengarahan Ujian IKM (teknis, urutan analisis, topik per penguji).',
      'Koreksi materi sesuai pengarahan dosen: masalah kesehatan = penyakit akut menular yang meningkat/berpotensi KLB (DBD, diare, pneumonia, COVID-19), bukan 10 penyakit terbanyak; TB tidak termasuk.',
      'Hafalan menjadi langkah di jalur belajar ketiga ujian dan muncul di Beranda sesuai ujian terdekat.'
    ]
  },
  {
    version: '1.5.0', date: '2026-12-09', title: 'Tab Hafalan Posttest',
    items: [
      'Tab baru “Hafalan”: jalur hafalan linear untuk 6 CBD posttest (30 langkah kecil, 170 fakta), dimulai dari kisi-kisi dr. Cindra (Vital Statistik & Program TB).',
      'Tiap langkah: pemanasan materi sebelumnya → hafalkan 5–7 fakta → latihan isi-titik (yang salah diulang sampai benar) → cek akhir harus 100%. Langkah berikutnya baru terbuka setelah lulus.',
      'Uji Modul (10 soal acak, lulus ≥ 80%) di akhir tiap CBD dan Ujian Akhir (30 soal acak, lulus ≥ 90%).',
      'Jawaban diketik dan dinilai otomatis (toleran huruf besar, tanda baca, angka gaya Indonesia, salah ketik 1 huruf), atau mode “tunjukkan & nilai sendiri”.',
      'Daftar “Ulang yang sering salah” untuk fakta yang paling sering keliru; progres hafalan ikut ekspor/impor.',
      'Hafalan menjadi langkah wajib ke-2 di jalur belajar Posttest dan muncul di Beranda.'
    ]
  },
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
      { hafal: 'posttest', label: 'Hafalan bertahap (wajib)', hint: 'Susun ulang fakta & rumus per langkah, lulus 100% baru lanjut' },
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
      { hafal: 'tulis', label: 'Hafalan bertahap: alur & rumus analisis', hint: 'Urutan analisis, masalah pelayanan vs kesehatan, USG-fishbone-POA' },
      { doc: 'tulis-template', label: 'Pelajari Template', hint: 'Template asli diketik ulang + scan' },
      { doc: 'tulis-lengkap', label: 'Perdalam: Catatan Lengkap', hint: 'Langkah demi langkah + contoh jawaban' }
    ]
  },
  lisan: {
    name: 'Ujian Lisan', sub: 'Offline · berbasis folio ujian tulis + IKM umum', color: 'var(--lisan)', soft: 'var(--lisan-soft)', hex: '#7a3fb3',
    defStart: '2026-12-14', defEnd: '2026-12-18', when: 'Mulai Sen, 14 Des · sesuai jadwal', icon: 'mic',
    goals: ['Pertahankan folio ujian tulis: masalah pelayanan vs kesehatan, cakupan, USG, Fishbone, POA.',
      'dr. Ivone: Patient Safety, K3/PAK, Five Level of Prevention (+ aplikasi), ASFR & AKI.',
      'dr. Dani: BPJS Kesehatan (kelas & prinsip), Safe Motherhood, 12T ANC, KB (MKJP/IUD), Seven Star Doctor.',
      'Umum: Posyandu & KMS, stunting 1000 HPK (spesifik/sensitif), defisiensi Vit A/Fe/Yodium, 3M Plus DBD, ILP.'],
    steps: [
      { doc: 'lisan-hy', label: 'Baca High Yield', hint: 'Alur folio + 16 topik paling sering ditanya' },
      { hafal: 'lisan', label: 'Hafalan bertahap: topik lisan', hint: 'Pembuka folio, klaster, posyandu, gizi, BPJS, KB, KLB, PHBS, five star' },
      { deck: 'lisan', label: 'Latihan Flashcard Bank Soal', hint: 'Jawab lisan ≤ 1 menit, per dokter' },
      { video: 'lisan', label: 'Tonton Video Kuliah Animasi', hint: '12 modul HD per segmen soal + audio Chatterbox ID + quiz interaktif' },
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
  rew: '<path d="M3 12a9 9 0 1 0 3-6.7"/><path d="M3 3v6h6"/>',
  fwd: '<path d="M21 12a9 9 0 1 1-3-6.7"/><path d="M21 3v6h-6"/>',
  full: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
  film: '<rect x="3" y="4" width="18" height="16" rx="3"/><polygon points="10 9 15 12 10 15 10 9"/>',
  pause: '<rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/>',
  prev: '<polygon points="19 20 9 12 19 4 19 20"/><line x1="5" y1="19" x2="5" y2="5"/>',
  next: '<polygon points="5 4 15 12 5 20 5 4"/><line x1="19" y1="5" x2="19" y2="19"/>',
  close: '<path d="M18 6 6 18M6 6l12 12"/>',
  target: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1.5"/>',
  lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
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
function stepProgress(st) {
  if (st.video) {
    const list = window.VIDEOS || [];
    const done = list.filter((v) => videoState.watched[v.id]).length;
    return { done, total: list.length, pct: list.length ? Math.round(done / list.length * 100) : 0 };
  }
  return st.hafal ? hafalProgress(st.hafal) : st.deck ? deckProgress(st.deck) : docProgress(st.doc);
}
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
  if (/^#\/hafal/.test(hash)) tab = 'hafal';
  if (/^#\/video/.test(hash)) tab = 'video';
  if (/^#\/ri(\/|$)/.test(hash)) tab = 'ri';
  if (/^#\/cari/.test(hash)) tab = 'cari';
  if (/^#\/(pengaturan|changelog|kamus)/.test(hash)) tab = 'pengaturan';
  document.querySelectorAll('.rail a[data-tab]').forEach((a) => { if (a.dataset.tab === tab) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
}
function render() {
  const activeVid = document.getElementById('ikm-video');
  if (activeVid) {
    if (activeVid.dataset.vid && !activeVid.ended) {
      videoState.lastTime[activeVid.dataset.vid] = Math.round((activeVid.currentTime || 0) * 10) / 10;
      saveVideoState();
    }
    if (!activeVid.paused) { try { activeVid.pause(); } catch (e) {} }
  }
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
  const items = [['home', '#/', 'Beranda', 'home'], ['belajar', '#/belajar', 'Belajar', 'book'], ['hafal', '#/hafal', 'Hafalan', 'target'], ['latihan', '#/latihan', 'Latihan', 'cards'], ['ri', '#/ri', 'Soal RI', 'mic'], ['video', '#/video', 'Video', 'film'], ['cari', '#/cari', 'Cari', 'search'], ['pengaturan', '#/pengaturan', 'Lainnya', 'gear']];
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
  if (st.video) return '#/video';
  if (st.hafal) { const c = hfCurrent(st.hafal); return c ? '#/hafal/' + c.id : '#/hafal/t/' + st.hafal; }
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
  const vidList = window.VIDEOS || [];
  const vidDone = vidList.filter((v) => videoState.watched[v.id]).length;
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
      ${HF_TRACKS.length ? (() => { const tid = hfDefaultTrack(), tr = hfTrack(tid), hp = hafalProgress(tid), hc = hfCurrent(tid); return `<a class="item" href="${hc ? '#/hafal/' + hc.id : '#/hafal/t/' + tid}">${icon('target')}<div class="t"><b>Hafalan bertahap: ${esc(tr.title)}</b><small>${hp.done}/${hp.total} langkah${hc ? ' · berikutnya: ' + esc(hc.t) : ' · selesai semua'} · mode susun ulang</small></div>${icon('chev')}</a>`; })() : ''}
      <a class="item" href="#/video">${icon('film')}<div class="t"><b>Video Kuliah Animasi Ujian Lisan</b><small>${vidDone}/${vidList.length} modul HD ditonton · + 13 Shorts ringkas</small></div>${icon('chev')}</a>
      <a class="item" href="#/doc/panduan">${icon('info')}<div class="t"><b>Panduan Persiapan & Goal Belajar</b><small>Peta ujian, goal, rencana belajar per tanggal</small></div>${icon('chev')}</a>
      <a class="item" href="#/ri">${icon('mic')}<div class="t"><b>Soal RI ujian lisan</b><small>${RI.reduce((t, s) => t + s.qs.length, 0)} soal asli + pembahasan lengkap</small></div>${icon('chev')}</a>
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

/* ================= Hafalan bertahap (3 jalur linear: Posttest, Tulis, Lisan) ================= */
const HF_TRACKS = typeof HAFALAN_TRACKS !== 'undefined' ? HAFALAN_TRACKS : (typeof HAFALAN !== 'undefined' ? [{ id: 'posttest', exam: 'posttest', title: 'Posttest', modules: HAFALAN, color: '#c2570c' }] : []);
const HF_MOD_PASS = 0.8, HF_FINAL_PASS = 0.9, HF_MOD_N = 10, HF_FINAL_N = 30, HF_WARM_N = 3;
const HF_STEPS_BY = {}; const HF_STEP = {}; const HF_ITEMS = {};
HF_TRACKS.forEach((tr) => {
  const list = HF_STEPS_BY[tr.id] = [];
  tr.modules.forEach((m) => {
    m.units.forEach((u) => list.push({ id: u.id, type: 'unit', mod: m, unit: u, t: u.t, track: tr }));
    list.push({ id: m.id + '-uji', type: 'mod', mod: m, t: 'Uji Modul: ' + m.title, track: tr });
    m.units.forEach((u) => u.items.forEach((it) => { HF_ITEMS[it.id] = Object.assign({ unit: u.id, mod: m.id, track: tr.id }, it); }));
  });
  // id 'final' dipertahankan untuk Posttest agar progres versi lama tidak hilang.
  list.push({ id: tr.id === 'posttest' ? 'final' : 'final-' + tr.id, type: 'final', t: 'Ujian Akhir ' + tr.title, track: tr });
  list.forEach((s, i) => { s.i = i; HF_STEP[s.id] = s; });
});
const HF_STEPS = HF_TRACKS.flatMap((t) => HF_STEPS_BY[t.id]);
let hafal = Object.assign({ done: {}, miss: {}, best: {} }, store.get('hafal', {}));
const saveHafal = () => store.set('hafal', hafal);
const hfTrack = (id) => HF_TRACKS.find((t) => t.id === id) || HF_TRACKS[0];
const hfUnlockedStep = (s) => HF_STEPS_BY[s.track.id].slice(0, s.i).every((x) => hafal.done[x.id]);
const hfCurrent = (trackId = 'posttest') => (HF_STEPS_BY[trackId] || []).find((s) => !hafal.done[s.id]) || null;
function hafalProgress(trackId = 'posttest') { const L = HF_STEPS_BY[trackId] || []; const d = L.filter((s) => hafal.done[s.id]).length; return { done: d, total: L.length, pct: L.length ? Math.round(d / L.length * 100) : 0 }; }
function hfDefaultTrack() { const f = typeof focusExam === 'function' ? focusExam() : 'posttest'; return HF_TRACKS.some((t) => t.id === f) ? f : HF_TRACKS[0].id; }
const hfShuffle = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const hfFull = (it) => it.z ? it.z.join(' ') : it.a[0];
const hfFill = (it) => esc(it.p).replace('___', `<b class="hfans">${esc(hfFull(it))}</b>`);
const hfBlank = (it) => esc(it.p).replace('___', '<span class="hfblank">?</span>');
const hfMode = () => (HS && HS.step.type === 'smart' && HS.fmt && /^#\/hafal\/pintar/.test(location.hash) ? HS.fmt : settings.hafalMode || 'puzzle');
// Singkatan & kata rumus di hafalan bisa diketuk (seperti tab lain). Saat soal belum dijawab, tombol yang penjelasannya membocorkan jawaban dibuang.
function hfG(html, it) {
  const out = glossify(html); if (!it) return out;
  const ans = (it.a || []).concat(it.z || []).map((a) => String(a).toLowerCase().trim()).filter((a) => a.length >= 3);
  if (!ans.length) return out;
  const tpl = document.createElement('template'); tpl.innerHTML = out;
  tpl.content.querySelectorAll('button.abbr, button.fx').forEach((b) => {
    let txt = '';
    if (b.classList.contains('abbr')) { const g = glossLookup(b.dataset.k); txt = g ? g.e.filter(Boolean).join(' ') : ''; }
    else { const f = FX[b.dataset.id]; txt = f ? [f.name, f.lhs, f.num, f.den, f.alt, f.def].filter(Boolean).join(' ') : ''; }
    txt = txt.replace(/<[^>]+>/g, ' ').toLowerCase();
    if (ans.some((a) => txt.includes(a))) b.replaceWith(document.createTextNode(b.textContent));
  });
  return tpl.innerHTML;
}
// Bantuan visual: 'off' | 'simbol' | 'full' (simbol + gambaran mental + diagram). Default: full.
const hfVis = () => (typeof HF_SYMBOLS === 'undefined' ? 'off' : settings.hafalVisual || 'full');
const hfSym = (it) => { if (hfVis() === 'off') return []; const full = it.z ? it.z.join(' ') : it.p.replace('___', it.a[0]); return hfSymbolsFor(full, it.a[0], 3); };
const hfSymHtml = (it) => { const e = hfSym(it); return e.length ? '<span class="hfsym" aria-hidden="true">' + e.join(' ') + '</span>' : ''; };
const hfCuePhase = () => HS && HS.step.type === 'smart' ? !!HS.cue : HS && (HS.phase === 'warm' || HS.phase === 'drill') && HS.step.type !== 'free' || (HS && HS.step.type === 'free');

// ---- Pemeriksa jawaban ketik: toleran huruf besar, aksen, tanda baca, angka gaya Indonesia, salah ketik 1 huruf.
const SUBS = { '₀': '0', '₁': '1', '₂': '2', '₃': '3', '₄': '4', '₅': '5', '₆': '6', '₇': '7', '₈': '8', '₉': '9' };
function hfNorm(s) {
  return String(s).toLowerCase().replace(/[₀-₉]/g, (c) => SUBS[c]).normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[–—]/g, '-').replace(/[^a-z0-9π√]+/g, ' ').trim();
}
function hfNum(s) {
  let t = String(s).trim().replace(/\s/g, '').replace(/%$/, '').replace(/^−/, '-');
  if (!/^-?[\d.,]+$/.test(t)) return NaN;
  if (t.includes(',') && t.includes('.')) t = t.replace(/\./g, '').replace(',', '.');
  else if (t.includes(',')) t = t.replace(',', '.');
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
  return parseFloat(t);
}
function hfLev(a, b) {
  if (Math.abs(a.length - b.length) > 1) return 2;
  const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
  for (let j = 1; j <= b.length; j++) d[0][j] = j;
  for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++) d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
  return d[a.length][b.length];
}
function hfCheck(it, input) {
  const raw = String(input || '').trim(); if (!raw) return false;
  if (it.num != null) { const x = hfNum(raw); if (!isNaN(x)) return Math.abs(x - it.num) <= (it.tol || 0); }
  const n = hfNorm(raw); if (!n) return false;
  const nc = n.replace(/ /g, '');
  if (it.a.some((a) => hfNorm(a) === n || hfNorm(a).replace(/ /g, '') === nc)) return true;
  if (it.keys && it.keys.every((k) => n.includes(hfNorm(k)) || nc.includes(hfNorm(k).replace(/ /g, '')))) return true;
  if (it.num == null && it.a.some((a) => { const na = hfNorm(a); return na.length >= 5 && hfLev(na, n) <= 1; })) return true;
  return false;
}

// ---- Puzzle "susun ulang": kalimat/frase/rumus dipotong jadi keping, ditambah 1 keping pengecoh.
function hfSplitBlank(it) {
  // Ambil karakter yang menempel pada titik-titik (mis. "(", "0–", "ke-", "%", ")", "-Alike") agar tetap satu keping.
  const [pre0, post0] = it.p.split('___');
  const mPre = pre0.match(/^(.*?)(\S*)$/s), mPost = post0.match(/^(\S*)(.*)$/s);
  return { pre: mPre[1], glueL: mPre[2], glueR: mPost[1], post: mPost[2] };
}
function hfChunks(it) {
  if (it.z) return it.z.slice();
  const { pre, glueL, glueR, post } = hfSplitBlank(it);
  const group = (txt) => {
    const w = txt.trim().split(/\s+/).filter(Boolean); if (!w.length) return [];
    const n = Math.min(3, Math.max(1, Math.round(w.length / 3))); const size = Math.ceil(w.length / n); const out = [];
    for (let i = 0; i < w.length; i += size) out.push(w.slice(i, i + size).join(' '));
    return out;
  };
  return [...group(pre), glueL + it.a[0] + glueR, ...group(post)].filter(Boolean);
}
function hfDecoy(it) {
  it = HF_ITEMS[it.id] || it;
  if (it.z) {
    const others = Object.values(HF_ITEMS).filter((o) => o.z && o.id !== it.id && o.track === it.track).flatMap((o) => o.z);
    const pool = others.filter((c) => !it.z.includes(c) && c.length > 1 && !/^[=+×÷−→(),]$/.test(c));
    return pool.length ? pool[Math.floor(Math.random() * pool.length)] : null;
  }
  const sameKind = (o) => (o.num != null) === (it.num != null) && !o.z && o.id !== it.id && o.a[0] !== it.a[0] && o.a[0].length <= 40;
  let sib = Object.values(HF_ITEMS).filter((o) => o.unit === it.unit && sameKind(o));
  if (!sib.length) sib = Object.values(HF_ITEMS).filter((o) => o.mod === it.mod && sameKind(o));
  if (!sib.length) sib = Object.values(HF_ITEMS).filter((o) => o.track === it.track && sameKind(o));
  if (!sib.length) return null;
  const { glueL, glueR } = hfSplitBlank(it);
  return glueL + sib[Math.floor(Math.random() * sib.length)].a[0] + glueR;
}
function hfMakePuzzle(it) {
  const target = hfChunks(it); const dec = hfDecoy(it);
  const chips = target.map((t, i) => ({ k: 'c' + i, t })); if (dec) chips.push({ k: 'd', t: dec, decoy: true });
  let order = hfShuffle(chips); let guard = 0;
  while (guard++ < 6 && target.length > 1 && order.filter((c) => !c.decoy).map((c) => c.t).join('|') === target.join('|')) order = hfShuffle(chips);
  return { item: it.id, target, chips: order, picked: [] };
}
const hfJoin = (arr) => arr.join(' ').replace(/\s+([.,;:)])/g, '$1').replace(/\s+/g, ' ').trim();

// ---- Halaman jalur (per ujian)
route(/^#\/hafal(?:\/t\/(\w+))?$/, (tid) => {
  const tr = hfTrack(tid || store.get('hafalTrack', hfDefaultTrack())); store.set('hafalTrack', tr.id);
  const steps = HF_STEPS_BY[tr.id]; const p = hafalProgress(tr.id), cur = hfCurrent(tr.id), st = examStatus(tr.exam), d = examDates(tr.exam);
  const missIds = Object.entries(hafal.miss).filter(([id, n]) => n > 0 && HF_ITEMS[id] && HF_ITEMS[id].track === tr.id).sort((a, b) => b[1] - a[1]).map(([id]) => id);
  const modeLbl = { puzzle: 'Susun ulang', ketik: 'Ketik', nilai: 'Nilai sendiri' };
  const tabs = `<div class="filters hftabs" role="tablist">${HF_TRACKS.map((t) => { const tp = hafalProgress(t.id); return `<a class="pill" role="tab" href="#/hafal/t/${t.id}" aria-pressed="${t.id === tr.id}" style="${t.id === tr.id ? `background:${t.color};border-color:${t.color};color:#fff` : ''}">${esc(t.title)} · ${tp.pct}%</a>`; }).join('')}</div>`;
  const path = tr.modules.map((m) => {
    const ms = steps.filter((s) => s.mod === m); const md = ms.filter((s) => hafal.done[s.id]).length;
    return `<section class="hfmod" style="--mc:${m.color}"><header><div><small>${esc(m.tag)}</small><h3>${esc(m.title)}</h3></div><span class="chip">${md}/${ms.length}</span></header>
      <ol class="hfpath">${ms.map((s) => { const done = !!hafal.done[s.id], open = hfUnlockedStep(s), isCur = cur && cur.id === s.id;
        return `<li><a class="hfnode ${done ? 'done' : isCur ? 'cur' : open ? '' : 'locked'} ${s.type !== 'unit' ? 'exam' : ''}" href="#/hafal/${s.id}" data-locked="${!open}">
          <span class="dot">${done ? icon('check') : open ? (s.type === 'unit' ? m.units.indexOf(s.unit) + 1 : icon('flag')) : icon('lock')}</span>
          <span class="t"><b>${esc(s.t)}</b><small>${s.type === 'unit' ? s.unit.items.length + ' fakta · lulus 100%' : 'Acak ' + Math.min(HF_MOD_N, s.mod.units.reduce((a, u) => a + u.items.length, 0)) + ' soal · lulus ≥ ' + HF_MOD_PASS * 100 + '%'}${hafal.best[s.id] != null && s.type !== 'unit' ? ' · terbaik ' + hafal.best[s.id] + '%' : ''}</small></span></a></li>`; }).join('')}</ol></section>`;
  }).join('');
  const fin = steps[steps.length - 1]; const finOpen = hfUnlockedStep(fin);
  mount(topbar('Hafalan Bertahap', { back: false, progress: p.pct }) + tabs + `
    <div class="hfmodebar"><span>Cara belajar</span><div class="seg" role="group">${[['jalur', 'Jalur bertahap'], ['pintar', 'Pintar (eksperimental)']].map(([v, l]) => `<button data-act="hf-plan" data-v="${v}" aria-pressed="${hfPlan() === v}">${l}</button>`).join('')}</div></div>
    ${hfPlan() === 'pintar' ? hfSmartPanel(tr) : `<section class="hfhero" style="--hc:${tr.color}">
      <div><small>${esc(tr.title)} · ${st.state === 'soon' ? 'H-' + st.days + ' · ' + esc(fmtDate(d.start)) : st.state === 'live' ? 'berlangsung' : 'selesai'}</small>
      <h2>Hafalkan bertahap, jangan loncat.</h2>
      <p>Tiap langkah: <b>pemanasan</b> materi sebelumnya → <b>hafalkan</b> → <b>latihan susun ulang</b> (yang salah diulang) → <b>cek 100%</b>. Langkah berikutnya baru terbuka setelah lulus.</p></div>
      <div class="hfstat"><b>${p.done}/${p.total}</b><span>langkah</span></div>
    </section>
    <div class="hfmodebar"><span>Mode latihan</span><div class="seg" role="group">${['puzzle', 'ketik', 'nilai'].map((m) => `<button data-act="hf-mode" data-v="${m}" aria-pressed="${hfMode() === m}">${modeLbl[m]}</button>`).join('')}</div></div>`}
    ${typeof HF_SYMBOLS !== 'undefined' ? `<div class="hfmodebar"><span>Bantuan visual</span><div class="seg" role="group">${[['off', 'Mati'], ['simbol', 'Simbol'], ['full', 'Simbol + Gambar']].map(([v, l]) => `<button data-act="hf-vis" data-v="${v}" aria-pressed="${hfVis() === v}">${l}</button>`).join('')}</div></div>` : ''}
    ${hfPlan() === 'pintar' ? '<h3 class="hfmaptitle">Peta materi (jalur bertahap)</h3>' : cur ? `<a class="btn primary hfgo" href="#/hafal/${cur.id}" style="background:${tr.color}">${icon('play')} ${p.done ? 'Lanjutkan' : 'Mulai'}: ${esc(cur.t)}</a>` : `<div class="card empty">${icon('check')}<h3>Semua hafalan ${esc(tr.title)} selesai!</h3><p>Ulangi Ujian Akhir atau fakta yang sering salah.</p></div>`}
    ${missIds.length ? `<a class="card item hfweak" href="#/hafal/ulang-${tr.id}">${icon('shuffle')}<div class="t"><b>Ulang yang sering salah</b><small>${missIds.length} fakta pernah salah · latihan bebas</small></div>${icon('chev')}</a>` : ''}
    ${path}
    <a class="hfnode final ${hafal.done[fin.id] ? 'done' : finOpen ? 'cur' : 'locked'}" href="#/hafal/${fin.id}" data-locked="${!finOpen}"><span class="dot">${hafal.done[fin.id] ? icon('check') : finOpen ? icon('flag') : icon('lock')}</span>
      <span class="t"><b>${esc(fin.t)}</b><small>Acak ${HF_FINAL_N} soal dari semua modul · lulus ≥ ${HF_FINAL_PASS * 100}%${hafal.best[fin.id] != null ? ' · terbaik ' + hafal.best[fin.id] + '%' : ''}</small></span></a>
    <div class="toolbar" style="justify-content:center;margin-top:18px"><button class="btn small bad" data-act="hf-reset" data-track="${tr.id}">Reset hafalan ${esc(tr.title)}</button></div>
    <p class="foot">${tr.id === 'posttest' ? 'Kisi-kisi dr. Cindra (Vital Statistik & Program TB) didahulukan.' : tr.id === 'tulis' ? 'Disusun dari transkrip pengarahan: urutan analisis → masalah pelayanan & kesehatan → USG → fishbone → POA.' : 'Disusun dari transkrip pengarahan: pembuka dari folio, lalu topik yang disebut dosen.'}</p>`);
});

// ---- Sesi langkah
let HS = null;
route(/^#\/hafal\/([\w-]+)$/, (id) => {
  if (id.startsWith('ulang')) return hfStartFree(id.split('-')[1] || 'posttest');
  if (id.startsWith('pintar-')) { const p = id.split('-'); store.set('hafalTrack', hfTrack(p[1]).id); return hfStartSmart(hfTrack(p[1]).id, p[2] === 'awal'); }
  const s = HF_STEP[id]; if (!s) return go('#/hafal');
  if (!hfUnlockedStep(s)) { toast('Selesaikan langkah sebelumnya dulu'); return go('#/hafal/t/' + s.track.id); }
  store.set('hafalTrack', s.track.id);
  if (s.type === 'unit') {
    const prevItems = HF_STEPS_BY[s.track.id].slice(0, s.i).filter((x) => x.type === 'unit' && hafal.done[x.id]).flatMap((x) => x.unit.items);
    const warm = hfShuffle(prevItems).slice(0, HF_WARM_N);
    HS = { step: s, phase: warm.length ? 'warm' : 'learn', hadWarm: warm.length > 0, warmItems: warm.slice(), queue: warm, items: s.unit.items, wrong: [], answered: 0, right: 0, fb: null, retry: false };
  } else {
    const pool = s.type === 'mod' ? s.mod.units.flatMap((u) => u.items) : s.track.modules.flatMap((m) => m.units.flatMap((u) => u.items));
    const n = s.type === 'mod' ? HF_MOD_N : HF_FINAL_N;
    HS = { step: s, phase: 'exam', queue: hfShuffle(pool).slice(0, n), total: Math.min(n, pool.length), wrong: [], answered: 0, right: 0, fb: null };
  }
  hfDraw();
});
function hfStartFree(trackId) {
  const ids = Object.entries(hafal.miss).filter(([id, n]) => n > 0 && HF_ITEMS[id] && HF_ITEMS[id].track === trackId).sort((a, b) => b[1] - a[1]).slice(0, 15).map(([id]) => id);
  if (!ids.length) return go('#/hafal/t/' + trackId);
  HS = { step: { id: 'ulang-' + trackId, type: 'free', t: 'Ulang yang sering salah', track: hfTrack(trackId) }, phase: 'drill', queue: hfShuffle(ids.map((id) => HF_ITEMS[id])), wrong: [], answered: 0, right: 0, fb: null, total: ids.length };
  hfDraw();
}

/* ---- Mode Pintar (eksperimental): tes dulu → relearning berselang → pengulangan berjarak yang dipadatkan menjelang ujian.
   Data per fakta disimpan di hafal.sr[id] = { b: kotak 1–5, due: waktu ulang (ms), n: jumlah ulang, lapse: berapa kali lupa }. */
const HF_IVL = [0, 10 * 60e3, 60 * 60e3, 5 * 3600e3, 20 * 3600e3, 3 * DAY]; // kotak 1..5
const HF_SMART_MAX = 20, HF_SMART_MASTER = 3;
const hfPlan = () => settings.hafalPlan || 'jalur';
const hfSR = () => (hafal.sr = hafal.sr || {});
const hfTrackItems = (tid) => (HF_STEPS_BY[tid] || []).filter((s) => s.type === 'unit').flatMap((s) => s.unit.items.map((i) => HF_ITEMS[i.id]));
function hfExamTime(tid) { const tr = hfTrack(tid); const { start } = examDates(tr.exam); return parseDate(start).getTime() + 7 * 3600e3; }
function hfIvl(b, tid) {
  const base = HF_IVL[Math.max(1, Math.min(5, b))]; const left = hfExamTime(tid) - Date.now();
  return left > 0 ? Math.min(base, Math.max(10 * 60e3, left * 0.4)) : base; // jadwal dipadatkan supaya sempat diulang sebelum ujian
}
function hfSmartStats(tid) {
  const SR = hfSR(), now = Date.now(); const all = hfTrackItems(tid); let due = 0, fresh = 0, learning = 0, master = 0, next = Infinity;
  all.forEach((i) => { const r = SR[i.id]; if (!r) { fresh++; return; } if (r.due <= now) due++; else next = Math.min(next, r.due); if (r.b >= HF_SMART_MASTER) master++; else learning++; });
  const st = examStatus(hfTrack(tid).exam); const days = st.state === 'soon' ? Math.max(1, st.days) : 1;
  return { total: all.length, due, fresh, learning, master, next, perDay: Math.ceil(fresh / days), days, st };
}
function hfSmartNewN(tid) { const s = hfSmartStats(tid); return Math.min(12, Math.max(6, Math.ceil(s.perDay / 3))); }
function hfStartSmart(tid, early) {
  const SR = hfSR(), now = Date.now(); const all = hfTrackItems(tid);
  let due = all.filter((i) => SR[i.id] && SR[i.id].due <= now).sort((a, b) => SR[a.id].due - SR[b.id].due || SR[a.id].b - SR[b.id].b).slice(0, 16);
  if (early && !due.length) due = all.filter((i) => SR[i.id]).sort((a, b) => SR[a.id].b - SR[b.id].b || SR[a.id].due - SR[b.id].due).slice(0, 12);
  const fresh = all.filter((i) => !SR[i.id]).slice(0, Math.max(0, Math.min(hfSmartNewN(tid), HF_SMART_MAX - due.length)));
  if (!due.length && !fresh.length) { toast('Belum ada yang perlu diulang sekarang'); return go('#/hafal/t/' + tid); }
  // Interleaving: ulangan diacak lintas topik; fakta baru disisipkan tiap 2 kartu, tetap urut kurikulum (dasar dulu).
  const q = []; const d = hfShuffle(due); let k = 0;
  fresh.forEach((it) => { q.push(...d.slice(k, k + 2)); k += 2; q.push(it); }); q.push(...d.slice(k));
  const st = {}; q.forEach((i) => { st[i.id] = { isNew: !SR[i.id], tried: false, need: 0 }; });
  HS = { step: { id: 'pintar-' + tid, type: 'smart', t: 'Sesi Pintar', track: hfTrack(tid) }, phase: 'smart', queue: q, st, answered: 0, right: 0, fb: null,
    total: q.length, known: 0, learned: 0, lapses: 0, wrong: [] };
  hfDraw();
}
function hfSmartPrep(it) { // format & petunjuk mengikuti kekuatan ingatan (makin hafal → makin sulit, simbol menghilang)
  const r = hfSR()[it.id], s = HS.st[it.id] || {}; const b = r ? r.b : 0; const weak = s.isNew || s.need > 0 || b < 2;
  HS.fmt = it.z || weak ? 'puzzle' : 'ketik';
  HS.cue = s.isNew ? s.tried : (s.need > 0 || b <= 1);
}
function hfSmartCommit(it, b) {
  const SR = hfSR(); const r = SR[it.id] || { n: 0, lapse: 0 };
  r.b = b; r.due = Date.now() + hfIvl(b, HS.step.track.id); r.n++; r.last = Date.now(); SR[it.id] = r;
  const u = HF_STEP[it.unit]; // langkah di jalur ikut tercentang bila semua faktanya sudah dikuasai
  if (u && !hafal.done[u.id] && u.unit.items.every((x) => SR[x.id] && SR[x.id].b >= HF_SMART_MASTER)) hafal.done[u.id] = Date.now();
  saveHafal();
}
function hfSmartAdvance() {
  const it = HS.queue.shift(); const ok = HS.fb.ok; HS.fb = null; HS.reveal = false; HS.pz = null; HS.answered++; if (ok) HS.right++;
  const s = HS.st[it.id]; const r = hfSR()[it.id];
  const again = () => HS.queue.splice(Math.min(3, HS.queue.length), 0, it); // ditanya lagi setelah ±3 kartu lain
  if (s.isNew && !s.tried) {
    s.tried = true;
    if (ok) { HS.known++; hfSmartCommit(it, 2); } else { s.need = 2; again(); }
  } else if (s.need > 0) {
    if (ok) s.need--; else s.need = 2;
    if (s.need > 0) again(); else { if (s.isNew) HS.learned++; hfSmartCommit(it, 1); }
  } else if (ok) hfSmartCommit(it, Math.min(5, (r ? r.b : 1) + 1));
  else { HS.lapses++; const R = hfSR()[it.id]; if (R) { R.lapse = (R.lapse || 0) + 1; R.b = 1; } s.need = 2; again(); }
  if (!HS.queue.length) HS.phase = 'done';
  hfDraw();
}
const hfWhen = (t) => { if (!isFinite(t)) return '–'; const m = Math.round((t - Date.now()) / 60e3); if (m <= 0) return 'sekarang';
  if (m < 60) return m + ' menit lagi'; if (m < 60 * 24) return Math.round(m / 60) + ' jam lagi'; return Math.round(m / 1440) + ' hari lagi'; };
function hfSmartPanel(tr) {
  const s = hfSmartStats(tr.id); const pct = s.total ? Math.round(s.master / s.total * 100) : 0;
  const nothing = !s.due && !s.fresh;
  return `<section class="hfhero hfsmart" style="--hc:${tr.color}">
      <div><small>${esc(tr.title)} · Mode Pintar <span class="chip exp">eksperimental</span></small>
      <h2>${nothing ? 'Semua terjadwal. Istirahat dulu.' : s.due ? s.due + ' fakta waktunya diulang' : 'Siap belajar fakta baru'}</h2>
      <p>${s.st.state === 'soon' ? `Ujian H-${s.st.days}. ` : ''}${s.fresh ? `Target: ±<b>${s.perDay} fakta baru/hari</b> supaya semua tercakup sebelum ujian. ` : ''}${nothing ? `Ulangan berikutnya ${hfWhen(s.next)}.` : 'Satu sesi ±10 menit, ulangi beberapa kali sehari.'}</p></div>
      <div class="hfstat"><b>${pct}%</b><span>dikuasai</span></div>
    </section>
    <div class="hfsm"><div><b>${s.due}</b><span>perlu diulang</span></div><div><b>${s.learning}</b><span>sedang dipelajari</span></div><div><b>${s.master}</b><span>dikuasai</span></div><div><b>${s.fresh}</b><span>belum dicoba</span></div></div>
    <div class="hfbar"><i style="width:${pct}%;background:${tr.color}"></i><i style="width:${s.total ? Math.round(s.learning / s.total * 100) : 0}%"></i></div>
    ${nothing ? `<a class="btn hfgo2" href="#/hafal/pintar-${tr.id}-awal">${icon('shuffle')} Ulang lebih awal (opsional)</a>`
      : `<a class="btn primary hfgo" href="#/hafal/pintar-${tr.id}" style="background:${tr.color}">${icon('play')} Mulai sesi pintar${s.due ? ` · ${Math.min(16, s.due)} ulang` : ''}${s.fresh ? ` · ${Math.min(hfSmartNewN(tr.id), s.fresh)} baru` : ''}</a>`}
    <details class="card hfhow"><summary>Bagaimana Mode Pintar bekerja?</summary><ol>
      <li><b>Tebak dulu.</b> Fakta baru langsung ditanyakan. Yang sudah kamu tahu langsung lolos, jadi waktu dipakai untuk yang belum hafal.</li>
      <li><b>Salah? Pelajari, lalu ditanya lagi 2×</b> dengan kartu lain di sela-selanya (<i>successive relearning</i>).</li>
      <li><b>Pengulangan berjarak:</b> 10 menit → 1 jam → 5 jam → 1 hari → 3 hari. Jarak otomatis dipadatkan supaya sempat diulang sebelum tanggal ujian. Lupa → kembali ke awal.</li>
      <li><b>Topik dicampur</b> dalam satu sesi (<i>interleaving</i>), fakta baru tetap urut dari dasar.</li>
      <li><b>Makin hafal, makin sulit:</b> mulai dari susun ulang, lalu ketik dari ingatan. Simbol pengingat menghilang setelah fakta mulai kuat.</li>
      <li><b>Dikuasai</b> = lolos minimal 3 kali ulang berjarak. Bila semua fakta sebuah langkah dikuasai, langkah itu ikut tercentang di jalur.</li></ol>
      <p class="hfnote">Eksperimental: jalur bertahap tetap tersedia dan progresnya tidak hilang. Jadwal disimpan di perangkat ini.</p></details>`;
}
function hfPhaseLabel() {
  if (HS.step.type === 'smart') { const it = HS.queue[0]; const s = it && HS.st[it.id]; const r = it && hfSR()[it.id];
    return HS.phase === 'done' ? 'Selesai' : s && s.isNew && !s.tried ? '🆕 Tebak dulu (boleh salah)' : s && s.need > 0 ? 'Ulang: perlu benar ' + s.need + '× lagi' : 'Ulangan · kotak ' + (r ? r.b : 1) + '/5'; }
  return { warm: 'Pemanasan: ingat lagi langkah sebelumnya', learn: 'Hafalkan', drill: HS.step.type === 'free' ? 'Latihan bebas' : 'Latihan: yang salah diulang', check: 'Cek akhir: harus 100%', exam: HS.step.type === 'final' ? 'Ujian Akhir' : 'Uji Modul', done: 'Selesai' }[HS.phase];
}
function hfQuestionHtml(it) {
  const mode = hfMode(); const fb = HS.fb;
  const cueOn = hfVis() !== 'off' && hfCuePhase() && !fb; const cueE = cueOn ? hfSym(it) : [];
  const cue = cueE.length ? `<div class="hfcue" title="Petunjuk visual (disembunyikan saat Cek 100% & ujian)"><span aria-hidden="true">${cueE.join(' ')}</span><small>petunjuk visual</small></div>` : '';
  const chipE = (t) => { if (!cueOn) return ''; const e = hfSymbolsFor(t, '', 1); return e.length ? '<span class="pzsym" aria-hidden="true">' + e[0] + '</span>' : ''; };
  if (mode === 'puzzle') {
    if (!HS.pz || HS.pz.item !== it.id) HS.pz = hfMakePuzzle(it);
    const pz = HS.pz; const byK = Object.fromEntries(pz.chips.map((c) => [c.k, c]));
    const label = it.z ? hfG(esc(it.p.split('___')[0].trim()), fb ? null : it) : 'Susun ulang fakta ini:';
    const placed = pz.picked.map((k) => `<button class="chip pzc on" data-act="hf-unpick" data-k="${k}" ${fb ? 'disabled' : ''}>${chipE(byK[k].t)}${esc(byK[k].t)}</button>`).join('');
    const pool = pz.chips.filter((c) => !pz.picked.includes(c.k)).map((c) => `<button class="chip pzc" data-act="hf-pick" data-k="${c.k}" ${fb ? 'disabled' : ''}>${chipE(c.t)}${esc(c.t)}</button>`).join('');
    return `${cue}<div class="hfp hfpz-label">${label}</div>
      <div class="pzline ${pz.picked.length ? '' : 'empty'}" aria-label="Susunan jawaban">${placed || '<span>Ketuk keping di bawah sesuai urutan…</span>'}</div>
      ${fb ? '' : `<div class="pzpool">${pool}</div>${byK.d ? '<p class="hfnote">Ada 1 keping pengecoh yang tidak dipakai.</p>' : ''}`}`;
  }
  return `${cue}<div class="hfp">${hfG(hfBlank(it), fb ? null : it)}</div>${fb || mode === 'nilai' ? '' : `<form class="hfform" data-form="hf"><input id="hfin" autocomplete="off" autocapitalize="off" spellcheck="false" enterkeyhint="done" ${it.num != null ? 'inputmode="decimal"' : ''} placeholder="Ketik jawaban…" aria-label="Jawaban"></form>`}`;
}
function hfButtonsHtml(it) {
  const fb = HS.fb; const mode = hfMode();
  if (fb) return fb.ok ? `<button class="btn ok" data-act="hf-next" style="grid-column:1/-1">Lanjut →</button>`
    : (fb.typed && mode === 'ketik' ? `<button class="btn ghost" data-act="hf-override">Saya benar (salah ketik)</button><button class="btn primary" data-act="hf-next">Lanjut →</button>`
      : `<button class="btn primary" data-act="hf-next" style="grid-column:1/-1">Lanjut →</button>`);
  if (mode === 'puzzle') { const need = HS.pz ? HS.pz.target.length : 0, have = HS.pz ? HS.pz.picked.length : 0;
    return `<button class="btn ghost" data-act="hf-pzreset">Ulang susun</button><button class="btn primary" data-act="hf-pzcheck" ${have < need ? 'disabled' : ''}>Cek (${have}/${need})</button>`; }
  if (mode === 'nilai') return HS.reveal ? `<button class="btn bad" data-act="hf-self" data-v="0">✗ Salah</button><button class="btn ok" data-act="hf-self" data-v="1">✓ Benar</button>`
    : `<button class="btn primary" data-act="hf-reveal" style="grid-column:1/-1">Tunjukkan jawaban</button>`;
  return `<button class="btn ghost" data-act="hf-giveup">Tidak tahu</button><button class="btn primary" data-act="hf-submit">Cek</button>`;
}
function hfDraw() {
  const s = HS.step; const it = HS.queue[0];
  if (s.type === 'smart' && it && !HS.fb) hfSmartPrep(it);
  const phases = s.type === 'unit' ? (HS.hadWarm ? ['warm', 'learn', 'drill', 'check'] : ['learn', 'drill', 'check']) : [];
  const curPh = HS.phase === 'checkfail' ? 'check' : HS.phase;
  const stepper = phases.length ? `<ol class="hfsteps">${phases.map((ph) => `<li class="${ph === curPh ? 'on' : phases.indexOf(ph) < phases.indexOf(curPh) || HS.phase === 'done' ? 'ok' : ''}"><button data-act="hf-phase" data-ph="${ph}" title="Lompat ke tahap ini">${{ warm: 'Pemanasan', learn: 'Hafalkan', drill: 'Latihan', check: 'Cek 100%' }[ph]}</button></li>`).join('')}</ol>` + hfSkipBar() : '';
  const mc = s.mod ? s.mod.color : s.track.color;
  const head = topbar(s.t) + (!phases.length && (s.type === 'mod' || s.type === 'final') && HS.phase === 'exam' ? hfSkipBar() : '') + `<div class="hfmeta"><span class="chip" style="background:color-mix(in srgb, ${s.track.color} 16%, transparent);color:${s.track.color}">${esc(s.track.title)}</span>${s.mod ? `<span class="chip" style="color:${mc}">${esc(s.mod.title)}</span>` : ''}<span class="chip">${esc(hfPhaseLabel())}</span></div>${stepper}`;
  let body = '';
  if (HS.phase === 'learn') {
    const sc = hfVis() === 'full' && typeof HF_SCENES !== 'undefined' ? HF_SCENES[s.id] : null;
    const scene = sc ? `<article class="card hfscene"><div class="hfscene-h">${icon('target')} Gambaran untuk diingat</div><p>${hfG(esc(sc.s))}</p>${sc.d && HF_DIAGRAMS[sc.d] ? '<div class="hfdiagwrap">' + HF_DIAGRAMS[sc.d]() + '</div>' : ''}</article>` : '';
    body = scene + `<article class="card hflearn" id="hflearn"><h3>Hafalkan ${HS.items.length} fakta ini</h3>
      <ol>${HS.items.map((x) => `<li>${hfSymHtml(x)}${hfG(hfFill(x) + (x.n ? `<div class="hfnote">${esc(x.n)}</div>` : ''))}</li>`).join('')}</ol>
      <p class="hftip">Baca keras-keras 2×, tutup layar, ucapkan lagi bagian yang <b>tebal</b>. Rumus & urutan: ucapkan dari kiri ke kanan. Setelah yakin, mulai latihan.</p></article>
      <div class="fcbar" style="grid-template-columns:${window.IKM_TTS && window.IKM_TTS.supported ? '1fr 2fr' : '1fr'}">
        ${window.IKM_TTS && window.IKM_TTS.supported ? `<button class="btn" data-act="hf-tts">${icon('vol')} Bacakan</button>` : ''}
        <button class="btn primary" data-act="hf-startdrill">Saya sudah hafal: uji saya</button></div>`;
  } else if (HS.phase === 'done') {
    body = hfDoneHtml();
  } else if (it) {
    const count = HS.phase === 'exam' ? `Soal ${HS.answered + (HS.fb ? 0 : 1)}/${HS.total} · benar ${HS.right}` :
      HS.phase === 'check' ? `Sisa ${HS.queue.length} · harus benar semua` : `Sisa ${HS.queue.length} · benar ${HS.right}`;
    const fb = HS.fb;
    body = `<div class="stat"><span>${count}</span></div>
      <article class="card hfq ${fb ? (fb.ok ? 'ok' : 'bad') : ''}">
        ${hfQuestionHtml(it)}
        ${fb ? `<div class="hffb">${fb.ok ? `<b>${icon('check')} Benar</b>` : `<b>${icon('close')} ${fb.typed ? 'Belum tepat' : 'Jawaban'}</b>`}
            ${fb.typed && !fb.ok ? `<div class="hfyour">Jawabanmu: <s>${esc(fb.typed)}</s></div>` : ''}
            <div class="hfright">${hfSymHtml(it)}${hfG(hfFill(it))}</div>${it.n ? `<div class="hfnote">${hfG(esc(it.n))}</div>` : ''}${s.type === 'smart' && !fb.ok && hfVis() === 'full' && typeof HF_SCENES !== 'undefined' && HF_SCENES[it.unit] ? `<div class="hfnote hfscenemini"><b>Gambaran:</b> ${hfG(esc(HF_SCENES[it.unit].s))}</div>` : ''}</div>` : ''}
      </article>
      <div class="fcbar">${hfButtonsHtml(it)}</div>
      ${hfMode() === 'nilai' && HS.reveal && !fb ? `<article class="card hfq"><div class="hfright">${hfSymHtml(it)}${hfG(hfFill(it))}</div>${it.n ? `<div class="hfnote">${hfG(esc(it.n))}</div>` : ''}</article>` : ''}`;
  }
  mount(head + body, { scroll: false });
  const inp = $('#hfin'); if (inp) setTimeout(() => inp.focus(), 30);
}
/* Lewati tahap / tandai sudah hafal (v1.9) */
function hfSkipBar() {
  const p = HS.phase, t = HS.step.type; const b = [];
  if (t === 'unit') {
    if (p === 'warm') b.push(['hf-phase', 'learn', 'Lewati pemanasan ›']);
    if (p === 'learn' || p === 'drill') b.push(['hf-phase', 'check', 'Lewati latihan → Cek 100% ›']);
    if (p !== 'done') b.push(['hf-known', '', '✓ Sudah hafal, tandai selesai']);
  } else if ((t === 'mod' || t === 'final') && p === 'exam') b.push(['hf-known', '', '✓ Sudah hafal, tandai lulus']);
  return b.length ? `<div class="hfskip">${b.map(([a, ph, l]) => `<button class="${a === 'hf-known' ? 'known' : ''}" data-act="${a}"${ph ? ` data-ph="${ph}"` : ''}>${l}</button>`).join('')}</div>` : '';
}
function hfJump(ph) {
  if (!HS || HS.step.type !== 'unit') return;
  HS.fb = null; HS.reveal = false; HS.pz = null; HS.retry = false; HS.wrong = []; HS.right = 0;
  if (ph === 'warm') { if (!HS.warmItems || !HS.warmItems.length) return; HS.queue = hfShuffle(HS.warmItems); }
  else if (ph === 'learn') HS.queue = [];
  else HS.queue = hfShuffle(HS.items);
  HS.phase = ph; hfDraw(); window.scrollTo(0, 0);
}
function hfMarkKnown() {
  const s = HS.step; hafal.done[s.id] = Date.now();
  if (s.type === 'mod' || s.type === 'final') hafal.best[s.id] = Math.max(hafal.best[s.id] || 0, 100);
  saveHafal(); HS.fb = null; HS.queue = []; HS.wrong = [];
  if (s.type !== 'unit') { HS.pct = 100; HS.pass = true; HS.right = HS.total; }
  HS.phase = 'done'; HS.skipped = true; toast('Ditandai sudah hafal ✓'); hfDraw(); window.scrollTo(0, 0);
}
function hfRecord(ok, typed) {
  const it = HS.queue[0];
  if (!ok) { hafal.miss[it.id] = (hafal.miss[it.id] || 0) + 1; saveHafal(); }
  HS.fb = { ok, typed };
}
function hfAdvance() {
  if (HS.step.type === 'smart') return hfSmartAdvance();
  const it = HS.queue.shift(); const ok = HS.fb.ok; HS.fb = null; HS.reveal = false; HS.pz = null; HS.answered++;
  if (ok) HS.right++;
  if (HS.phase === 'warm' || HS.phase === 'drill') { if (!ok) HS.queue.splice(Math.min(3, HS.queue.length), 0, it); }
  else if (HS.phase === 'check' || HS.phase === 'exam') { if (!ok) HS.wrong.push(it); }
  if (HS.queue.length) return hfDraw();
  if (HS.phase === 'warm') { HS.phase = 'learn'; return hfDraw(); }
  if (HS.phase === 'drill') {
    if (HS.step.type === 'free') { HS.phase = 'done'; return hfDraw(); }
    HS.phase = 'check'; HS.queue = hfShuffle(HS.retry ? HS.retryItems : HS.items); HS.right = 0; HS.wrong = []; return hfDraw();
  }
  if (HS.phase === 'check') {
    if (!HS.wrong.length) { hafal.done[HS.step.id] = Date.now(); saveHafal(); HS.phase = 'done'; return hfDraw(); }
    HS.phase = 'checkfail'; return hfDrawFail();
  }
  if (HS.phase === 'exam') {
    const pct = Math.round(HS.right / HS.total * 100); const need = HS.step.type === 'final' ? HF_FINAL_PASS : HF_MOD_PASS;
    hafal.best[HS.step.id] = Math.max(hafal.best[HS.step.id] || 0, pct);
    HS.pct = pct; HS.pass = pct >= need * 100;
    if (HS.pass) hafal.done[HS.step.id] = Date.now();
    saveHafal(); HS.phase = 'done'; return hfDraw();
  }
}
function hfDrawFail() {
  mount(topbar(HS.step.t) + `<div class="card empty hfresult bad"><h3>Belum 100%: ${HS.wrong.length} fakta salah</h3>
    <p>Hafalkan lagi yang di bawah ini, lalu latih sampai benar. Setelah itu cek ulang.</p></div>
    <article class="card hflearn"><ol>${HS.wrong.map((x) => `<li>${hfG(hfFill(x))}</li>`).join('')}</ol></article>
    <div class="fcbar" style="grid-template-columns:1fr"><button class="btn primary" data-act="hf-retry">Latih ulang yang salah</button></div>${hfSkipBar()}`);
}
function hfDoneHtml() {
  const s = HS.step; const nx = s.track && HF_STEPS_BY[s.track.id] && s.i != null ? HF_STEPS_BY[s.track.id][s.i + 1] : null;
  const back = `<a class="btn" href="#/hafal/t/${s.track.id}">Lihat jalur</a>`;
  if (s.type === 'smart') { const st = hfSmartStats(s.track.id);
    return `<div class="card empty hfresult ok">${icon('check')}<h3>Sesi pintar selesai</h3><p>${HS.known} fakta sudah kamu tahu (langsung lolos) · ${HS.learned} fakta baru dipelajari · ${HS.lapses} sempat lupa & diulang.</p><p>Dikuasai ${st.master}/${st.total}. Ulangan berikutnya ${st.due ? 'sudah menunggu' : hfWhen(st.next)}.</p>
    <div class="toolbar" style="justify-content:center">${st.due || st.fresh ? `<a class="btn primary" href="#/hafal/pintar-${s.track.id}">Sesi berikutnya</a>` : ''}<a class="btn" href="#/hafal/t/${s.track.id}">Kembali</a></div></div>`; }
  if (s.type === 'free') return `<div class="card empty hfresult ok">${icon('check')}<h3>Latihan selesai</h3><p>Benar ${HS.right} dari ${HS.answered} percobaan.</p><a class="btn primary" href="#/hafal/t/${s.track.id}">Kembali ke jalur</a></div>`;
  if (s.type === 'unit') return `<div class="card empty hfresult ok">${icon('check')}<h3>${HS.skipped ? 'Ditandai sudah hafal' : 'Langkah lulus 100%'}</h3><p>“${esc(s.t)}” ${HS.skipped ? 'dilewati karena sudah hafal. Bisa diulang kapan saja dari jalur.' : 'sudah terkunci di ingatan.'} ${nx ? 'Langkah berikutnya terbuka.' : ''}</p>
    <div class="toolbar" style="justify-content:center">${nx ? `<a class="btn primary" href="#/hafal/${nx.id}">Lanjut: ${esc(nx.t)} →</a>` : ''}${back}</div></div>`;
  const need = (s.type === 'final' ? HF_FINAL_PASS : HF_MOD_PASS) * 100;
  return `<div class="card empty hfresult ${HS.pass ? 'ok' : 'bad'}">${HS.pass ? icon('check') : ''}<h3>${HS.skipped ? 'Ditandai sudah hafal' : (HS.pass ? 'Lulus' : 'Belum lulus') + ': ' + HS.pct + '%'}</h3><p>${HS.skipped ? 'Ujian dilewati. Bisa dikerjakan ulang kapan saja dari jalur.' : `Benar ${HS.right}/${HS.total}. Syarat lulus ≥ ${need}%.`}</p>
    ${HS.wrong.length ? `<article class="card hflearn" style="text-align:left"><h3>Perbaiki ini:</h3><ol>${HS.wrong.map((x) => `<li>${hfG(hfFill(x))}</li>`).join('')}</ol></article>` : ''}
    <div class="toolbar" style="justify-content:center">${HS.pass ? (nx ? `<a class="btn primary" href="#/hafal/${nx.id}">Lanjut: ${esc(nx.t)} →</a>` : `<a class="btn primary" href="#/hafal/t/${s.track.id}">Selesai, kembali ke jalur</a>`)
      : `<button class="btn primary" data-act="hf-again">Ulangi ujian (soal diacak)</button>`}${back}</div></div>`;
}
function hfSubmit() {
  if (!HS || HS.fb) return; const inp = $('#hfin'); const v = inp ? inp.value : '';
  if (!v.trim()) { inp && inp.focus(); return; }
  hfRecord(hfCheck(HS.queue[0], v), v); hfDraw();
}
function hfPzCheck() {
  if (!HS || HS.fb || !HS.pz) return; const pz = HS.pz; const byK = Object.fromEntries(pz.chips.map((c) => [c.k, c]));
  const got = pz.picked.map((k) => byK[k].t); const ok = hfJoin(got) === hfJoin(pz.target);
  hfRecord(ok, ok ? null : hfJoin(got)); hfDraw();
}

/* ================= Video tutorial animasi (ujian lisan) ================= */
let VIDS = null; let vidState = store.get('vid', {}); const saveVid = () => store.set('vid', vidState);
const vidLoad = () => VIDS ? Promise.resolve(VIDS) : fetch('video/videos.json?v=' + APP_VERSION).then((r) => r.json()).then((d) => (VIDS = d)).catch(() => (VIDS = []));
const vfmt = (s) => { s = Math.max(0, Math.floor(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
const vMB = (b) => (b / 1048576).toFixed(1) + ' MB';

let videoState = Object.assign({ watched: {}, quiz: {}, lastTime: {} }, store.get('videos', {}));
const saveVideoState = () => store.set('videos', videoState);
let videoFilter = store.get('videofilt', 'all');
let videoMode = store.get('videomode', 'kuliah');

function vModeBarHtml(shortsCount) {
  const hCount = (window.VIDEOS || []).length;
  const sCount = shortsCount != null ? shortsCount : (VIDS ? VIDS.length : 13);
  return `<div class="vmode-bar" role="group" aria-label="Pilih koleksi video">
    <button type="button" class="vmode-btn" data-act="vmode" data-m="kuliah" aria-pressed="${videoMode === 'kuliah'}">Kuliah Animasi HD (${hCount})</button>
    <button type="button" class="vmode-btn" data-act="vmode" data-m="shorts" aria-pressed="${videoMode === 'shorts'}">Shorts Ringkas (${sCount})</button>
  </div>`;
}
function fmtVideoDur(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(s / 60), r = s % 60;
  return `${String(m).padStart(2, '0')}:${String(r).padStart(2, '0')}`;
}
function renderVideoQuizHtml(v) {
  const saved = videoState.quiz[v.id] || { answers: {}, score: 0, total: (v.interactiveQuiz || []).length };
  const ansMap = saved.answers || {};
  const qs = v.interactiveQuiz || [];
  const answered = Object.keys(ansMap).length;
  const score = qs.reduce((acc, q, i) => acc + (ansMap[i] === q.answer ? 1 : 0), 0);
  const letters = ['A', 'B', 'C', 'D'];
  return `<div class="vquiz-wrap">
    <div class="vquiz-head">
      <div><b>Skor Quiz: ${score}/${qs.length}</b> <small style="color:var(--ink-2)">(${answered}/${qs.length} terjawab)</small></div>
      <button type="button" class="btn small ghost" data-act="vqreset" data-id="${esc(v.id)}">Ulangi Quiz</button>
    </div>
    ${qs.map((q, qi) => {
      const picked = ansMap[qi];
      const hasPicked = picked !== undefined;
      return `<article class="vq-card">
        <div class="vcard-top"><span>SOAL ${qi + 1} · ${esc(q.examiner)}</span>${hasPicked ? `<span class="chip ${picked === q.answer ? 'done' : 'live'}">${picked === q.answer ? '✓ Benar' : '✕ Salah'}</span>` : ''}</div>
        <p class="vq-q">${esc(q.q)}</p>
        <div class="vq-opts">${q.options.map((op, oi) => {
          const cls = hasPicked ? (oi === q.answer ? 'ok' : (oi === picked ? 'bad' : '')) : '';
          return `<button type="button" class="vq-opt ${cls}" data-act="vqans" data-id="${esc(v.id)}" data-q="${qi}" data-o="${oi}">
            <span class="vq-let">${letters[oi]}</span><span>${esc(op)}</span></button>`;
        }).join('')}</div>
        ${hasPicked ? `<div class="vq-exp"><b>Pembahasan:</b> ${esc(q.explain)}</div>` : ''}
      </article>`;
    }).join('')}
  </div>`;
}

route(/^#\/video$/, () => {
  if (videoMode === 'shorts') {
    mount(topbar('Video Tutorial Animasi', { back: false }) + vModeBarHtml() + '<div class="card empty">Memuat video…</div>');
    vidLoad().then((L) => {
      if (!/^#\/video$/.test(location.hash) || videoMode !== 'shorts') return;
      const done = L.filter((v) => (vidState[v.id] || {}).done).length;
      mount(topbar('Video Tutorial Animasi', { back: false, progress: L.length ? Math.round(done / L.length * 100) : 0 }) + vModeBarHtml(L.length) + `
        <section class="vhero"><small>Tulis + Lisan · ${L.length} video · ±${Math.round(L.reduce((a, v) => a + v.dur, 0) / 60)} menit</small>
          <h2>Belajar ujian lewat animasi singkat</h2>
          <p>Video lisan diambil dari pertanyaan penguji yang paling sering muncul; video tulis memandu cara mengerjakan analisis profil. Tonton, lalu jawab <b>kuis 3 soal</b> di akhir video.</p></section>
        ${[...new Set(L.map((v) => v.group || 'Ujian Lisan'))].map((g) => '<h3 class="vgrp">' + esc(g) + '</h3><div class="vlist">' + L.filter((v) => (v.group || 'Ujian Lisan') === g).map((v, i) => { const s = vidState[v.id] || {}; const pct = s.max ? Math.min(100, Math.round(s.max / v.dur * 100)) : 0;
          return `<a class="vitem" href="#/video/${v.id}"><span class="vthumb"><img src="${v.poster}" alt="" loading="lazy"><b>${vfmt(v.dur)}</b>${pct ? `<i style="width:${pct}%"></i>` : ''}</span>
            <span class="t"><small>${i + 1}. ${esc(v.who)}</small><b>${esc(v.title)}</b><span class="vmeta">${s.done ? `${icon('check')} Selesai` : pct ? `Ditonton ${pct}%` : 'Belum ditonton'}${s.quiz != null ? ` · Kuis ${s.quiz}/3` : ''}</span></span></a>`; }).join('') + '</div>').join('')}
        <p class="foot">Narasi: Chatterbox-TTS-Indonesian (suara sintetis). Animasi: stick figure. Fakta mengikuti catatan HY; cek ulang ke catatan bila ragu.</p>`);
    });
    return;
  }

  const list = window.VIDEOS || [];
  const watchedCount = list.filter((v) => videoState.watched[v.id]).length;
  const pct = list.length ? Math.round(watchedCount / list.length * 100) : 0;
  const totalQ = list.reduce((a, v) => a + (v.interactiveQuiz || []).length, 0);
  const totalScore = list.reduce((a, v) => a + ((videoState.quiz[v.id] && videoState.quiz[v.id].score) || 0), 0);
  const filters = [
    ['all', 'Semua'],
    ['hy', 'High Yield'],
    ['dr. Ivone', 'dr. Ivone'],
    ['dr. Cindra', 'dr. Cindra'],
    ['dr. Dani', 'dr. Dani'],
    ['unwatched', 'Belum Ditonton']
  ];
  const shown = list.filter((v) => {
    if (videoFilter === 'hy') return !!v.highYield;
    if (videoFilter === 'unwatched') return !videoState.watched[v.id];
    if (videoFilter === 'dr. Ivone' || videoFilter === 'dr. Cindra' || videoFilter === 'dr. Dani') return (v.examiners || []).includes(videoFilter);
    return true;
  });
  mount(topbar('Video Kuliah IKM', { back: false, progress: pct }) + vModeBarHtml() + `
    <div class="vstats">
      <div class="vs-main">
        <b>${watchedCount}/${list.length} Modul Selesai Ditonton (${pct}%)</b>
        <small>Audio narasi ekspresif Chatterbox TTS Indonesia + quiz interaktif (Skor total ${totalScore}/${totalQ})</small>
      </div>
      <div class="vs-bar"><div class="progressbar"><i style="width:${pct}%"></i></div></div>
    </div>
    <div class="vfilters" role="group" aria-label="Filter modul video">
      ${filters.map(([k, lbl]) => `<button type="button" class="vchipbtn" data-act="vfilt" data-f="${esc(k)}" aria-pressed="${videoFilter === k}">${esc(lbl)}</button>`).join('')}
    </div>
    ${shown.length ? `<div class="vgrid">${shown.map((v) => {
      const done = !!videoState.watched[v.id];
      const qSaved = videoState.quiz[v.id];
      return `<a class="vcard" href="#/video/${esc(v.id)}">
        <div class="vlthumb">
          <img src="${esc(v.posterSrc)}" alt="${esc(v.shortTitle)}" width="640" height="360" loading="lazy">
          ${done ? '<span class="vdone">✓ Selesai</span>' : ''}
          <span class="vbadge">${fmtVideoDur(v.duration)}</span>
        </div>
        <div class="vcard-body">
          <div class="vcard-top"><span>MODUL ${String(v.num).padStart(2, '0')}</span>${v.highYield ? '<span class="chip live">High Yield</span>' : ''}</div>
          <h3 class="vcard-title">${esc(v.title)}</h3>
          <p class="vcard-sub">${esc(v.subtitle)}</p>
          <div class="vcard-meta">
            ${(v.examiners || []).map((ex) => `<span class="chip">${esc(ex)}</span>`).join('')}
            ${qSaved && Object.keys(qSaved.answers || {}).length ? `<span class="chip done">Quiz ${qSaved.score}/${qSaved.total}</span>` : ''}
          </div>
        </div>
      </a>`;
    }).join('')}</div>` : '<div class="empty"><p>Tidak ada video di filter ini.</p></div>'}
  `);
});

let VP = null; // state pemutar Shorts
route(/^#\/video\/([\w-]+)$/, (id) => {
  const hdList = window.VIDEOS || [];
  const hdIdx = hdList.findIndex((x) => x.id === id);
  if (hdIdx >= 0) {
    const v = hdList[hdIdx];
    const prev = hdIdx > 0 ? hdList[hdIdx - 1] : null;
    const next = hdIdx < hdList.length - 1 ? hdList[hdIdx + 1] : null;
    const done = !!videoState.watched[v.id];
    const qSaved = videoState.quiz[v.id] || { answers: {}, score: 0, total: (v.interactiveQuiz || []).length };
    const qDoneCount = Object.keys(qSaved.answers || {}).length;

    mount(topbar(`Modul ${String(v.num).padStart(2, '0')}: ${v.shortTitle}`) + `
      <div style="margin-bottom:10px;display:flex;flex-wrap:wrap;gap:6px;align-items:center">
        ${v.highYield ? '<span class="chip live">High Yield</span>' : ''}
        ${(v.examiners || []).map((ex) => `<span class="chip">${esc(ex)}</span>`).join('')}
        <span class="chip">${fmtVideoDur(v.duration)}</span>
      </div>
      <h2 style="margin:0 0 6px;font-size:19px">${esc(v.title)}</h2>
      <p style="margin:0 0 12px;color:var(--ink-2);font-size:14px">${esc(v.subtitle)}</p>
      <div class="vplayer-wrap">
        <video id="ikm-video" data-vid="${esc(v.id)}" controls playsinline preload="metadata" width="1280" height="720" poster="${esc(v.posterSrc)}">
          <source src="${esc(v.videoSrc)}" type="video/mp4">
          <track kind="captions" srclang="id" label="Bahasa Indonesia" src="${esc(v.vttSrc)}" default>
        </video>
      </div>
      <div class="vcontrols" role="toolbar" aria-label="Kontrol pemutar video">
        <div class="vc-grp">
          ${[0.75, 1, 1.25, 1.5].map((r) => `<button type="button" class="btn small ghost vspd" data-act="vspd" data-r="${r}" aria-pressed="${r === 1}">${String(r).replace('.', ',')}×</button>`).join('')}
        </div>
        <div class="vc-grp">
          <button type="button" id="vwatch-btn" class="btn small ${done ? 'primary' : 'ghost'}" data-act="vwatched" data-id="${esc(v.id)}" aria-pressed="${done}">${done ? '✓ Sudah Ditonton' : 'Tandai Selesai'}</button>
          ${prev ? `<a class="btn small ghost" href="#/video/${esc(prev.id)}">← Modul ${String(prev.num).padStart(2, '0')}</a>` : ''}
          ${next ? `<a class="btn small primary" href="#/video/${esc(next.id)}">Modul ${String(next.num).padStart(2, '0')} →</a>` : ''}
        </div>
      </div>

      <div class="vtabs" role="tablist" focusgroup="tablist nomemory" aria-label="Materi & Quiz Modul">
        <button type="button" role="tab" id="vtab-seg" aria-controls="vp-seg" aria-selected="true" tabindex="0">Segmen &amp; Soal (${v.segments.length})</button>
        <button type="button" role="tab" id="vtab-quiz" aria-controls="vp-quiz" aria-selected="false" tabindex="-1">Quiz Interaktif (<span id="vtab-qcnt">${qDoneCount}/${(v.interactiveQuiz || []).length}</span>)</button>
        <button type="button" role="tab" id="vtab-sum" aria-controls="vp-sum" aria-selected="false" tabindex="-1">Ringkasan &amp; Transkrip</button>
      </div>

      <section id="vp-seg" class="vpanel" role="tabpanel" aria-labelledby="vtab-seg" tabindex="0">
        <div class="vseg-list">${v.segments.map((sg, i) => `
          <button type="button" class="vseg ${i === 0 ? 'active' : ''}" data-act="vseek" data-t="${sg.start}" data-start="${sg.start}" data-end="${sg.end}">
            <span class="vseg-tc">${fmtVideoDur(sg.start)}</span>
            <div class="vseg-body">
              <b>${i + 1}. ${esc(sg.label)}</b>
              ${(sg.points && sg.points.length) ? `<ul class="vseg-pts">${sg.points.map((pt) => `<li>${esc(pt)}</li>`).join('')}</ul>` : ''}
            </div>
          </button>`).join('')}
        </div>
      </section>

      <section id="vp-quiz" class="vpanel" role="tabpanel" aria-labelledby="vtab-quiz" tabindex="0" hidden="until-found">
        ${renderVideoQuizHtml(v)}
      </section>

      <section id="vp-sum" class="vpanel" role="tabpanel" aria-labelledby="vtab-sum" tabindex="0" hidden="until-found">
        <div class="card" style="padding:16px;margin-bottom:14px">
          <h3 style="margin:0 0 8px;font-size:16px">Poin Kunci Hafalan Ujian</h3>
          <ul style="margin:0;padding-left:18px;line-height:1.55">${(v.summaryBullets || []).map((b) => `<li style="margin-bottom:6px">${esc(b)}</li>`).join('')}</ul>
          ${(v.docLinks && v.docLinks.length) ? `<div style="margin-top:12px;display:flex;flex-wrap:wrap;gap:8px">${v.docLinks.map((dl) => `<a class="btn small ghost" href="${esc(dl.href)}">${esc(dl.label)} →</a>`).join('')}</div>` : ''}
        </div>
        <div class="card" style="padding:12px 14px">
          <h3 style="margin:0 0 8px;font-size:16px">Transkrip Lengkap (ketuk waktu untuk melompat)</h3>
          <div>${(v.transcript || []).map((tr) => `
            <button type="button" class="vtrans-row" data-act="vseek" data-t="${tr.start}">
              <span>${fmtVideoDur(tr.start)}</span><span>${esc(tr.text)}</span>
            </button>`).join('')}
          </div>
        </div>
      </section>
    `);

    const tablist = document.querySelector('.vtabs[role="tablist"]');
    const tabs = tablist ? [...tablist.querySelectorAll('[role="tab"]')] : [];
    const panels = [...document.querySelectorAll('.vpanel[role="tabpanel"]')];
    const activateTab = (tabEl, moveFocus = false) => {
      tabs.forEach((tb) => {
        const sel = tb === tabEl;
        tb.setAttribute('aria-selected', String(sel));
        tb.tabIndex = sel ? 0 : -1;
        const pid = tb.getAttribute('aria-controls');
        const panel = pid && document.getElementById(pid);
        if (panel) {
          if (sel) panel.removeAttribute('hidden');
          else panel.setAttribute('hidden', 'until-found');
        }
      });
      if (moveFocus) tabEl.focus();
    };
    tabs.forEach((tb) => { tb.addEventListener('click', () => activateTab(tb)); });
    panels.forEach((pn) => {
      pn.addEventListener('beforematch', () => {
        const tb = tabs.find((x) => x.getAttribute('aria-controls') === pn.id);
        if (tb) activateTab(tb);
      });
    });
    if (tablist && !('focusGroup' in HTMLElement.prototype)) {
      tablist.addEventListener('keydown', (e) => {
        const cur = tabs.indexOf(document.activeElement);
        if (cur < 0) return;
        let nx = -1;
        if (e.key === 'ArrowRight') nx = (cur + 1) % tabs.length;
        else if (e.key === 'ArrowLeft') nx = (cur - 1 + tabs.length) % tabs.length;
        else if (e.key === 'Home') nx = 0;
        else if (e.key === 'End') nx = tabs.length - 1;
        if (nx >= 0) { e.preventDefault(); activateTab(tabs[nx], true); }
      });
    }

    const vidEl = document.getElementById('ikm-video');
    if (vidEl) {
      let lastSavedAt = 0;
      vidEl.addEventListener('loadedmetadata', () => {
        const resume = videoState.lastTime[v.id];
        if (resume && resume > 1 && vidEl.duration && resume < vidEl.duration - 3) {
          try { vidEl.currentTime = resume; } catch (e) {}
        }
      });
      vidEl.addEventListener('play', () => {
        if (window.IKM_TTS) window.IKM_TTS.stop();
      });
      vidEl.addEventListener('timeupdate', () => {
        const ct = vidEl.currentTime || 0;
        document.querySelectorAll('#vp-seg .vseg').forEach((btn) => {
          const s0 = +btn.dataset.start, s1 = +btn.dataset.end;
          btn.classList.toggle('active', ct >= s0 && ct < s1);
        });
        const now = Date.now();
        if (now - lastSavedAt > 3000) {
          lastSavedAt = now;
          videoState.lastTime[v.id] = Math.round(ct * 10) / 10;
          saveVideoState();
        }
        if (vidEl.duration && ct / vidEl.duration >= 0.85 && !videoState.watched[v.id]) {
          videoState.watched[v.id] = true;
          saveVideoState();
          const wb = document.getElementById('vwatch-btn');
          if (wb) { wb.className = 'btn small primary'; wb.setAttribute('aria-pressed', 'true'); wb.textContent = '✓ Sudah Ditonton'; }
        }
      });
      vidEl.addEventListener('ended', () => {
        if (!videoState.watched[v.id]) {
          videoState.watched[v.id] = true;
          saveVideoState();
          const wb = document.getElementById('vwatch-btn');
          if (wb) { wb.className = 'btn small primary'; wb.setAttribute('aria-pressed', 'true'); wb.textContent = '✓ Sudah Ditonton'; }
        }
      });
    }
    return;
  }

  vidLoad().then((L) => {
    const i = L.findIndex((v) => v.id === id); if (i < 0) return go('#/video');
    const v = L[i], prev = L[i - 1], next = L[i + 1];
    mount(topbar(v.title) + `
      <div class="vplayer" id="vp" tabindex="0">
        <video id="vv" src="${v.src}" poster="${v.poster}" playsinline preload="metadata"></video>
        <div class="vtap"><span class="vzone l" data-z="-1"></span><span class="vzone r" data-z="1"></span></div>
        <div class="vripple l"><b>«</b>10 detik</div><div class="vripple r"><b>»</b>10 detik</div>
        <button class="vbig" data-v="toggle" aria-label="Putar">${icon('play')}</button>
        <div class="vctl">
          <div class="vbar" id="vbar"><div class="vbuf"></div><div class="vfill"></div>${v.chapters.slice(1).map((c) => `<span class="vmark" style="left:${c.t / v.dur * 100}%"></span>`).join('')}<div class="vknob"></div></div>
          <div class="vrow">
            <button data-v="prev" ${prev ? '' : 'disabled'} aria-label="Video sebelumnya">${icon('prev')}</button>
            <button data-v="back" aria-label="Mundur 10 detik"><span class="v10">10</span>${icon('rew')}</button>
            <button data-v="toggle" class="vpp" aria-label="Putar / jeda">${icon('play')}</button>
            <button data-v="fwd" aria-label="Maju 10 detik"><span class="v10">10</span>${icon('fwd')}</button>
            <button data-v="next" ${next ? '' : 'disabled'} aria-label="Video berikutnya">${icon('next')}</button>
            <span class="vtime" id="vtime">0:00 / ${vfmt(v.dur)}</span>
            <button data-v="speed" class="vspd" aria-label="Kecepatan">1×</button>
            <button data-v="full" aria-label="Layar penuh">${icon('full')}</button>
          </div>
        </div>
      </div>
      <div class="vchap" id="vchap"><b>Bab</b>${v.chapters.map((c, k) => `<button data-t="${c.t}" data-k="${k}"><span>${vfmt(c.t)}</span>${esc(c.title)}</button>`).join('')}</div>
      <div id="vquiz"></div>
      <p class="foot">${esc(v.who)} · ${vMB(v.size)} · Tips: ketuk 2× sisi kiri/kanan video untuk mundur/maju 10 detik. Keyboard: spasi, ← →, J/L.</p>`);
    vpInit(v, prev, next);
  });
});
function vpInit(v, prev, next) {
  const box = $('#vp'), vd = $('#vv'), bar = $('#vbar'); const st = vidState[v.id] = vidState[v.id] || {};
  VP = { v, vd, box, hideT: 0, speeds: [1, 1.25, 1.5, 2, 0.75], si: 0 };
  if (st.pos && st.pos < v.dur - 3) vd.currentTime = st.pos;
  const setPP = () => { const p = vd.paused; box.classList.toggle('playing', !p); box.querySelectorAll('[data-v="toggle"]').forEach((b) => { b.innerHTML = icon(p ? 'play' : 'pause'); }); };
  const showCtl = () => { box.classList.add('ctl'); clearTimeout(VP.hideT); if (!vd.paused) VP.hideT = setTimeout(() => box.classList.remove('ctl'), 2600); };
  const toggle = () => { if (vd.paused) { if (vd.ended) vd.currentTime = 0; vd.play().catch(() => {}); } else vd.pause(); showCtl(); };
  const skip = (d, side) => { vd.currentTime = Math.max(0, Math.min(vd.duration || v.dur, vd.currentTime + d)); const r = box.querySelector('.vripple.' + side); r.classList.remove('on'); void r.offsetWidth; r.classList.add('on'); showCtl(); };
  const upd = () => { const d = vd.duration || v.dur, t = vd.currentTime; const p = t / d * 100; bar.querySelector('.vfill').style.width = p + '%'; bar.querySelector('.vknob').style.left = p + '%';
    $('#vtime').textContent = vfmt(t) + ' / ' + vfmt(d);
    if (vd.buffered.length) bar.querySelector('.vbuf').style.width = vd.buffered.end(vd.buffered.length - 1) / d * 100 + '%';
    let k = 0; v.chapters.forEach((c, j) => { if (t >= c.t - 0.05) k = j; });
    document.querySelectorAll('#vchap button').forEach((b) => b.classList.toggle('on', +b.dataset.k === k));
    st.pos = t; st.max = Math.max(st.max || 0, t); };
  let saveT = 0; vd.addEventListener('timeupdate', () => { upd(); if (Date.now() - saveT > 4000) { saveT = Date.now(); saveVid(); } });
  vd.addEventListener('progress', upd); vd.addEventListener('loadedmetadata', upd);
  vd.addEventListener('play', () => { if (window.IKM_TTS) window.IKM_TTS.stop(); setPP(); showCtl(); }); vd.addEventListener('pause', () => { setPP(); showCtl(); saveVid(); });
  vd.addEventListener('ended', () => { st.pos = 0; st.max = v.dur; saveVid(); setPP(); box.classList.add('ctl'); vqDraw(v, next); $('#vquiz').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
  // ketuk: 1× tampil/sembunyi kontrol (atau putar), 2× di sisi kiri/kanan = -10/+10 detik (seperti YouTube)
  let lastTap = 0, tapT = 0;
  box.querySelector('.vtap').addEventListener('click', (e) => {
    const z = e.target.dataset.z; const now = Date.now();
    if (z && now - lastTap < 320) { clearTimeout(tapT); skip(10 * z, z < 0 ? 'l' : 'r'); lastTap = 0; return; }
    lastTap = now; clearTimeout(tapT);
    tapT = setTimeout(() => { if (vd.paused) toggle(); else if (box.classList.contains('ctl')) { box.classList.remove('ctl'); } else showCtl(); }, 260);
  });
  box.addEventListener('mousemove', showCtl);
  box.querySelectorAll('[data-v]').forEach((b) => b.addEventListener('click', (e) => {
    e.stopPropagation(); const a = b.dataset.v;
    if (a === 'toggle') toggle(); else if (a === 'back') skip(-10, 'l'); else if (a === 'fwd') skip(10, 'r');
    else if (a === 'prev' && prev) go('#/video/' + prev.id); else if (a === 'next' && next) go('#/video/' + next.id);
    else if (a === 'speed') { VP.si = (VP.si + 1) % VP.speeds.length; vd.playbackRate = VP.speeds[VP.si]; b.textContent = VP.speeds[VP.si] + '×'; showCtl(); }
    else if (a === 'full') { const el = box; if (document.fullscreenElement) document.exitFullscreen(); else if (el.requestFullscreen) el.requestFullscreen().catch(() => vd.webkitEnterFullscreen && vd.webkitEnterFullscreen()); else if (vd.webkitEnterFullscreen) vd.webkitEnterFullscreen(); }
  }));
  // geser di progress bar
  const seekAt = (x) => { const r = bar.getBoundingClientRect(); const p = Math.max(0, Math.min(1, (x - r.left) / r.width)); vd.currentTime = p * (vd.duration || v.dur); upd(); };
  let drag = false;
  bar.addEventListener('pointerdown', (e) => { drag = true; bar.setPointerCapture(e.pointerId); box.classList.add('seeking'); seekAt(e.clientX); showCtl(); });
  bar.addEventListener('pointermove', (e) => { if (drag) seekAt(e.clientX); });
  bar.addEventListener('pointerup', () => { drag = false; box.classList.remove('seeking'); });
  document.querySelectorAll('#vchap button').forEach((b) => b.addEventListener('click', () => { vd.currentTime = +b.dataset.t + 0.01; vd.play().catch(() => {}); box.scrollIntoView({ behavior: 'smooth', block: 'center' }); }));
  box.addEventListener('keydown', (e) => {
    if (e.key === ' ' || e.key === 'k') { e.preventDefault(); toggle(); }
    else if (e.key === 'ArrowLeft' || e.key === 'j') { e.preventDefault(); skip(-10, 'l'); }
    else if (e.key === 'ArrowRight' || e.key === 'l') { e.preventDefault(); skip(10, 'r'); }
    else if (e.key === 'N' && next) go('#/video/' + next.id); else if (e.key === 'P' && prev) go('#/video/' + prev.id);
    else if (e.key === 'f') box.querySelector('[data-v="full"]').click();
  });
  box.focus({ preventScroll: true }); box.classList.add('ctl'); upd(); setPP();
  if (st.done || st.quiz != null) vqDraw(v, next, true);
}
window.addEventListener('hashchange', () => { if (VP && VP.vd) { try { VP.vd.pause(); } catch (e) {} saveVid(); VP = null; } });
function vqDraw(v, next, collapsed) {
  const el = $('#vquiz'); if (!el) return; const st = vidState[v.id] = vidState[v.id] || {};
  if (collapsed) { el.innerHTML = `<div class="card vqmini">${icon('check')}<span>Kuis video ini: terbaik <b>${st.quiz != null ? st.quiz : 0}/3</b></span><button class="btn small" id="vqgo">Kerjakan lagi</button></div>`;
    $('#vqgo').onclick = () => vqDraw(v, next); return; }
  const Q = v.quiz.map((q) => ({ q: q.q, e: q.e, opts: hfShuffle(q.o.map((t, k) => ({ t, ok: k === 0 }))), pick: null }));
  const draw = () => {
    const answered = Q.filter((q) => q.pick != null).length, right = Q.filter((q) => q.pick != null && q.opts[q.pick].ok).length;
    el.innerHTML = `<section class="card vq"><h3>${icon('target')} Kuis kecil · ${answered}/${Q.length}</h3>
      ${Q.map((q, qi) => `<div class="vqq"><p><b>${qi + 1}.</b> ${esc(q.q)}</p><div class="vqo">${q.opts.map((o, oi) => {
        const cls = q.pick == null ? '' : o.ok ? 'ok' : q.pick === oi ? 'bad' : 'dim';
        return `<button class="${cls}" data-q="${qi}" data-o="${oi}" ${q.pick != null ? 'disabled' : ''}>${esc(o.t)}</button>`; }).join('')}</div>
        ${q.pick != null ? `<p class="vqe ${q.opts[q.pick].ok ? 'ok' : 'bad'}">${q.opts[q.pick].ok ? 'Benar!' : 'Kurang tepat.'} ${esc(q.e)}</p>` : ''}</div>`).join('')}
      ${answered === Q.length ? `<div class="vqres"><b>Skor ${right}/${Q.length}</b> ${right === Q.length ? '· Sempurna! 🎉' : '· Tonton lagi bagian yang salah, lalu ulangi.'}</div>
        <div class="toolbar" style="justify-content:center"><button class="btn" id="vqagain">Ulangi kuis</button>${next ? `<a class="btn primary" href="#/video/${next.id}">Video berikutnya →</a>` : `<a class="btn primary" href="#/video">Semua video</a>`}</div>` : ''}
    </section>`;
    el.querySelectorAll('[data-q]').forEach((b) => b.onclick = () => { const q = Q[+b.dataset.q]; if (q.pick != null) return; q.pick = +b.dataset.o;
      if (Q.every((x) => x.pick != null)) { const r = Q.filter((x) => x.opts[x.pick].ok).length; st.quiz = Math.max(st.quiz || 0, r); st.done = true; saveVid(); }
      draw(); });
    const ag = $('#vqagain'); if (ag) ag.onclick = () => vqDraw(v, next);
  };
  draw();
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
  const rh = Object.keys(RA).filter((k) => { const x = RA[k], tx = [x.t, x.k, x.j, x.b, ...RI_FREQ[k].map((r) => r.q)].join(' ').toLowerCase(); return terms.every((w) => tx.includes(w)); });
  if (rh.length) { const hd = `<h2 class="sectiontitle">Soal RI (${rh.length})</h2><div class="card">${rh.slice(0, 8).map((k) => `<a class="res" href="#/ri/a/${k}"><small>${esc(RA[k].k)}</small><b>${esc(RA[k].t)}</b></a>`).join('')}</div>`; out.innerHTML = hd + (res.length ? '<h2 class="sectiontitle">Catatan</h2>' + out.innerHTML : ''); }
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
document.addEventListener('submit', (e) => { if (e.target.dataset.form === 'hf') { e.preventDefault(); hfSubmit(); } });
/* ================= Halaman: Soal RI (soal asli ujian lisan + pembahasan) ================= */
const RI = typeof RI_SETS !== 'undefined' ? RI_SETS : [];
const RA = typeof RI_ANS !== 'undefined' ? RI_ANS : {};
const RI_FREQ = {}; RI.forEach((s) => s.qs.forEach(([q, a]) => { (RI_FREQ[a] = RI_FREQ[a] || []).push({ q, s }); }));
const RI_WHO = [...new Set(RI.map((s) => s.who))];
let riQ = '';
const riDone = () => store.get('ri', {});
const riView = () => Object.assign({ v: 'sesi', f: '' }, store.get('riview', {}));
function riItem(aid, title, showAsk) {
  const a = RA[aid], done = riDone()[aid], n = RI_FREQ[aid].length;
  return `<details class="riq${done ? ' ok' : ''}" data-aid="${aid}" data-ask="${showAsk ? 1 : ''}"><summary><span class="dot">${icon('check')}</span><span class="qt"><b>${esc(title)}</b><small>${showAsk ? '' : esc(a.k)}${n > 1 ? `${showAsk ? '' : ' · '}<em>ditanya ${n}×</em>` : showAsk ? 'ditanya 1×' : ''}</small></span>${icon('chev')}</summary><div class="ribody"></div></details>`;
}
function riFill(d) {
  const box = d.querySelector('.ribody'); if (box.childElementCount) return;
  const id = d.dataset.aid, a = RA[id], ask = RI_FREQ[id];
  box.innerHTML = `<div class="risay"><small>Jawaban singkat (ucapkan ini dulu)</small><p>${glossify(esc(a.j))}</p></div>
    <h3 class="rih">Pembahasan</h3><div class="md">${renderMd(a.b)}</div>
    ${a.l.length ? `<h3 class="rih">Kemungkinan pertanyaan lanjutan</h3><dl class="rilan">${a.l.map(([q, j]) => `<dt>${esc(q)}</dt><dd>${glossify(esc(j))}</dd>`).join('')}</dl>` : ''}
    ${d.dataset.ask ? `<h3 class="rih">Cara penguji bertanya</h3><ul class="riask">${ask.map((x) => `<li>“${esc(x.q)}” <small>${esc(x.s.g)} · ${esc(x.s.who)}</small></li>`).join('')}</ul>` : ''}
    <div class="toolbar"><button class="btn small ${riDone()[id] ? '' : 'primary'}" data-act="ri-ok">${riDone()[id] ? 'Batalkan tanda paham' : '✓ Saya paham'}</button><button class="btn small" data-act="ri-close">Tutup</button></div>`;
}
function riStat() {
  const el = $('#ristat'); if (!el) return;
  const dn = riDone(), tot = Object.keys(RA).length, n = Object.keys(RA).filter((k) => dn[k]).length;
  el.innerHTML = `<div class="stat"><span><b>${n}</b>/${tot} pembahasan dipahami</span></div><div class="progressbar"><i style="width:${Math.round(100 * n / tot)}%"></i></div>`;
}
function riDraw() {
  const out = $('#rilist'); if (!out) return;
  const { v, f } = riView(), dn = riDone();
  const terms = riQ.toLowerCase().split(/\s+/).filter(Boolean);
  const hit = (aid, q) => { const a = RA[aid]; const tx = [q, a.t, a.k, a.j, a.b, a.l.flat().join(' ')].join(' ').toLowerCase(); return terms.every((t) => tx.includes(t)) && !(f === 'belum' && dn[aid]); };
  const whoOk = (s) => !RI_WHO.includes(f) || s.who === f;
  let html = '', n = 0;
  if (v === 'sesi') {
    for (const s of RI) {
      if (!whoOk(s)) continue;
      const qs = s.qs.filter(([q, a]) => hit(a, q)); if (!qs.length) continue; n += qs.length;
      html += `<h2 class="sectiontitle">${esc(s.g)} · ${esc(s.who)}</h2>${s.when ? `<p class="rinote">${esc(s.when)}</p>` : ''}<div class="card rilist">${qs.map(([q, a]) => riItem(a, q)).join('')}</div>${s.note && !terms.length ? `<p class="rinote">${esc(s.note)}</p>` : ''}`;
    }
  } else {
    const by = {};
    for (const id of Object.keys(RA)) if (RI_FREQ[id].some((x) => whoOk(x.s)) && hit(id, RI_FREQ[id].map((x) => x.q).join(' '))) (by[RA[id].k] = by[RA[id].k] || []).push(id);
    for (const [k, ids] of Object.entries(by)) { n += ids.length; ids.sort((a, b) => RI_FREQ[b].length - RI_FREQ[a].length); html += `<h2 class="sectiontitle">${esc(k)}</h2><div class="card rilist">${ids.map((a) => riItem(a, RA[a].t, true)).join('')}</div>`; }
  }
  out.innerHTML = html || `<div class="card empty"><p>${riQ ? `Tidak ditemukan untuk “${esc(riQ)}”.` : 'Semua soal di sini sudah ditandai paham. 🎉'}</p></div>`;
  $('#ricount').textContent = `${n} ${v === 'sesi' ? 'soal' : 'pembahasan'}`;
  document.querySelectorAll('[data-act="ri-view"]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.v === v));
  document.querySelectorAll('[data-act="ri-f"]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.f === f));
}
route(/^#\/ri(?:\/a\/(\w+))?$/, (id) => {
  const open = id && RA[id] ? id : '';
  riQ = ''; if (open) store.set('riview', { v: 'topik', f: '' });
  const nq = RI.reduce((t, s) => t + s.qs.length, 0);
  mount(topbar('Soal RI') + `
    <section class="hello"><h1>Soal RI ujian lisan</h1><p class="rinote">${nq} soal dari 3 set RI. Jawab dulu dengan suara, lalu ketuk soalnya untuk melihat pembahasan.</p></section>
    <div id="ristat"></div>
    <div class="search">${icon('search')}<input id="riq" type="search" placeholder="Cari soal atau isi pembahasan" aria-label="Cari soal RI" autocomplete="off"></div>
    <div class="ribar"><div class="seg" role="group" aria-label="Urutan"><button data-act="ri-view" data-v="sesi">Per sesi</button><button data-act="ri-view" data-v="topik">Per topik</button></div><span id="ricount"></span></div>
    <div class="rifilter" role="group" aria-label="Filter">${[['', 'Semua'], ...RI_WHO.map((w) => [w, w]), ['belum', 'Belum paham']].map(([f, l]) => `<button class="pill" data-act="ri-f" data-f="${esc(f)}">${esc(l)}</button>`).join('')}</div>
    <div id="rilist"></div>
    <p class="foot">Teks soal dirapikan dari RI. Pembahasan disusun dari catatan belajar; soal penelitian dan luas wilayah perlu kamu isi dengan data sendiri.</p>`);
  riStat(); riDraw();
  $('#riq').addEventListener('input', (e) => { riQ = e.target.value.trim(); riDraw(); });
  $('#rilist').addEventListener('toggle', (e) => { if (e.target.matches('.riq') && e.target.open) riFill(e.target); }, true);
  if (open) { const d = document.querySelector(`.riq[data-aid="${open}"]`); riFill(d); d.open = true; setTimeout(() => d.scrollIntoView({ block: 'start' }), 60); }
});
function riToggle(d) {
  const dn = riDone(), id = d.dataset.aid; if (dn[id]) delete dn[id]; else dn[id] = Date.now();
  store.set('ri', dn);
  document.querySelectorAll(`.riq[data-aid="${id}"]`).forEach((x) => { x.classList.toggle('ok', !!dn[id]); const b = x.querySelector('[data-act="ri-ok"]'); if (b) { b.textContent = dn[id] ? 'Batalkan tanda paham' : '✓ Saya paham'; b.classList.toggle('primary', !dn[id]); } });
  if (dn[id]) riClose(d);
  riStat();
}
function riClose(d) { d.open = false; if (d.getBoundingClientRect().top < 60) d.scrollIntoView({ block: 'start' }); }

document.addEventListener('click', (e) => {
  const lk = e.target.closest('a[data-locked="true"]');
  if (lk) { e.preventDefault(); toast('Terkunci: selesaikan langkah sebelumnya dulu'); return; }
  const t = e.target.closest('[data-act]');
  if (!t) { if (!e.target.closest('#pop')) hideAbbr(); else if (e.target.closest('#pop a')) hideAbbr(); return; }
  const act = t.dataset.act;
  const sec = t.closest('.sec');
  if (act !== 'abbr') hideAbbr();
  switch (act) {
    case 'abbr': e.preventDefault(); e.stopPropagation(); if (t.classList.contains('on')) hideAbbr(); else showAbbr(t); break;
    case 'fx': case 'fxopen': e.preventDefault(); openFx(t.dataset.id); break;
    case 'ri-view': store.set('riview', { ...riView(), v: t.dataset.v }); riDraw(); break;
    case 'ri-f': store.set('riview', { ...riView(), f: t.dataset.f }); riDraw(); break;
    case 'ri-ok': riToggle(t.closest('.riq')); break;
    case 'ri-close': riClose(t.closest('.riq')); break;
    case 'hf-phase': hfJump(t.dataset.ph); break;
    case 'hf-known': hfMarkKnown(); break;
    case 'hf-startdrill': HS.phase = 'drill'; HS.queue = hfShuffle(HS.items); HS.right = 0; HS.pz = null; hfDraw(); window.scrollTo(0, 0); break;
    case 'hf-submit': hfSubmit(); break;
    case 'hf-giveup': if (HS && !HS.fb) { hfRecord(false, null); hfDraw(); } break;
    case 'hf-reveal': HS.reveal = true; hfDraw(); break;
    case 'hf-self': if (HS && !HS.fb) { hfRecord(t.dataset.v === '1', null); hfDraw(); } break;
    case 'hf-override': if (HS && HS.fb && !HS.fb.ok) { const id = HS.queue[0].id; hafal.miss[id] = Math.max(0, (hafal.miss[id] || 1) - 1); saveHafal(); HS.fb.ok = true; hfDraw(); } break;
    case 'hf-next': if (HS && HS.fb) { hfAdvance(); window.scrollTo(0, 0); } break;
    case 'hf-retry': HS.pz = null; HS.retry = true; HS.retryItems = HS.wrong.slice(); HS.queue = hfShuffle(HS.wrong); HS.wrong = []; HS.right = 0; HS.phase = 'drill'; hfDraw(); break;
    case 'hf-again': render(); break;
    case 'hf-mode': settings.hafalMode = t.dataset.v; saveSettings(); toast({ puzzle: 'Mode: susun ulang (puzzle)', ketik: 'Mode: ketik jawaban', nilai: 'Mode: tunjukkan & nilai sendiri' }[t.dataset.v]); render(); break;
    case 'hf-plan': settings.hafalPlan = t.dataset.v; saveSettings(); toast(t.dataset.v === 'pintar' ? 'Mode Pintar (eksperimental) aktif' : 'Kembali ke jalur bertahap'); render(); break;
    case 'hf-vis': settings.hafalVisual = t.dataset.v; saveSettings(); toast({ off: 'Bantuan visual dimatikan', simbol: 'Bantuan visual: simbol', full: 'Bantuan visual: simbol + gambar' }[t.dataset.v]); render(); break;
    case 'hf-pick': if (HS && HS.pz && !HS.fb) { HS.pz.picked.push(t.dataset.k); hfDraw(); } break;
    case 'hf-unpick': if (HS && HS.pz && !HS.fb) { HS.pz.picked = HS.pz.picked.filter((k) => k !== t.dataset.k); hfDraw(); } break;
    case 'hf-pzreset': if (HS && HS.pz && !HS.fb) { HS.pz.picked = []; hfDraw(); } break;
    case 'hf-pzcheck': hfPzCheck(); break;
    case 'hf-reset': { const tid = t.dataset.track; toast('Hapus progres hafalan ' + hfTrack(tid).title + '?', { label: 'Ya, reset', fn: () => { HF_STEPS_BY[tid].forEach((x) => delete hafal.done[x.id]); Object.keys(hafal.miss).forEach((k) => { if (HF_ITEMS[k] && HF_ITEMS[k].track === tid) delete hafal.miss[k]; }); HF_STEPS_BY[tid].forEach((x) => delete hafal.best[x.id]); Object.keys(hfSR()).forEach((k) => { if (HF_ITEMS[k] && HF_ITEMS[k].track === tid) delete hafal.sr[k]; }); saveHafal(); render(); } }); break; }
    case 'hf-tts': { const TTS = window.IKM_TTS; const el = $('#hflearn'); if (TTS && TTS.supported && el) TTS.speakElement(el, HS.step.t, 'Hafalkan. '); break; }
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
      const json = JSON.stringify({ app: 'belajar-ikm', version: APP_VERSION, exported: new Date().toISOString(), progress, bookmarks, cards, settings, hafal, videos: videoState, vid: vidState, ri: riDone() });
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
    case 'reset': toast('Hapus semua progres, kartu, video & bookmark?', { label: 'Ya, hapus', fn: () => { progress = {}; bookmarks = {}; cards = {}; last = null; hafal = { done: {}, miss: {}, best: {} }; videoState = { watched: {}, quiz: {}, lastTime: {} }; vidState = {}; store.set('ri', {}); ['progress', 'bookmarks', 'cards', 'last', 'hafal', 'videos', 'vid'].forEach(store.del); toast('Progres direset'); render(); } }); break;
    case 'update': checkUpdate(true); break;
    case 'vmode': {
      videoMode = t.dataset.m === 'shorts' ? 'shorts' : 'kuliah';
      store.set('videomode', videoMode);
      render();
      break;
    }
    case 'vfilt': {
      videoFilter = t.dataset.f || 'all';
      store.set('videofilt', videoFilter);
      render();
      break;
    }
    case 'vspd': {
      const vid = document.getElementById('ikm-video');
      const r = +t.dataset.r || 1;
      if (vid) vid.playbackRate = r;
      document.querySelectorAll('.vcontrols .vspd').forEach((b) => b.setAttribute('aria-pressed', String(+b.dataset.r === r)));
      break;
    }
    case 'vwatched': {
      const id = t.dataset.id; if (!id) break;
      if (videoState.watched[id]) delete videoState.watched[id]; else videoState.watched[id] = true;
      saveVideoState();
      const on = !!videoState.watched[id];
      t.className = 'btn small ' + (on ? 'primary' : 'ghost');
      t.setAttribute('aria-pressed', String(on));
      t.textContent = on ? '✓ Sudah Ditonton' : 'Tandai Selesai';
      toast(on ? 'Modul ditandai selesai ✓' : 'Status selesai dibatalkan');
      break;
    }
    case 'vseek': {
      const vid = document.getElementById('ikm-video');
      const sec = +t.dataset.t || 0;
      if (vid) {
        try { vid.currentTime = sec; } catch (err) {}
        const p = vid.play(); if (p && p.catch) p.catch(() => {});
        const wrap = vid.closest('.vplayer-wrap');
        if (wrap) {
          const rect = wrap.getBoundingClientRect();
          if (rect.top < 0 || rect.bottom > window.innerHeight) wrap.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        }
      }
      break;
    }
    case 'vqans': {
      const v = (window.VIDEOS || []).find((x) => x.id === t.dataset.id); if (!v) break;
      const qi = +t.dataset.q, oi = +t.dataset.o;
      const cur = videoState.quiz[v.id] || { answers: {}, score: 0, total: (v.interactiveQuiz || []).length };
      cur.answers = Object.assign({}, cur.answers, { [qi]: oi });
      cur.total = (v.interactiveQuiz || []).length;
      cur.score = (v.interactiveQuiz || []).reduce((acc, q, idx) => acc + (cur.answers[idx] === q.answer ? 1 : 0), 0);
      videoState.quiz[v.id] = cur;
      saveVideoState();
      const panel = document.getElementById('vp-quiz');
      if (panel) panel.innerHTML = renderVideoQuizHtml(v);
      const qcnt = document.getElementById('vtab-qcnt');
      if (qcnt) qcnt.textContent = `${Object.keys(cur.answers).length}/${cur.total}`;
      break;
    }
    case 'vqreset': {
      const v = (window.VIDEOS || []).find((x) => x.id === t.dataset.id); if (!v) break;
      delete videoState.quiz[v.id];
      saveVideoState();
      const panel = document.getElementById('vp-quiz');
      if (panel) panel.innerHTML = renderVideoQuizHtml(v);
      const qcnt = document.getElementById('vtab-qcnt');
      if (qcnt) qcnt.textContent = `0/${(v.interactiveQuiz || []).length}`;
      toast('Quiz direset');
      break;
    }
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
    if (d.hafal) { hafal = Object.assign({ done: {}, miss: {}, best: {} }, d.hafal); saveHafal(); }
    if (d.videos) { videoState = Object.assign({ watched: {}, quiz: {}, lastTime: {} }, d.videos); saveVideoState(); }
    if (d.vid) { vidState = d.vid; saveVid(); }
    if (d.ri) store.set('ri', d.ri);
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
  if (HS && HS.fb && e.key === 'Enter' && /^#\/hafal\//.test(location.hash)) { e.preventDefault(); hfAdvance(); return; }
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
