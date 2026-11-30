# Belajar IKM

Aplikasi web untuk belajar efisien menghadapi ujian **Stase Ilmu Kesehatan Masyarakat (IKM)**:

- **Ujian Lisan (SOCA)**: High Yield (15 topik paling sering ditanya), flashcard bank soal RI per penguji, catatan lengkap.
- **Posttest**: 6 CBD (Vital Statistik, Patient Safety, KIA-KB-Imunisasi, KLB & Wabah, DOTS/TB, PAK) + latihan soal dengan kunci.
- **Ujian Tulis**: analisis profil puskesmas: alur, angka ideal, rumus, template (ketik ulang + scan), USG/PAHO/fishbone/RUK.

**Buka aplikasi:** https://koastungkare-hue.github.io/belajar-ikm/

## Fitur
- Beranda "Fokus sekarang" (ujian terdekat + hitung mundur + langkah berikutnya)
- Jalur belajar berurutan per ujian, progres per bagian, bookmark, daftar isi
- Flashcard dengan jawaban yang tampil langsung dari catatan
- Pencarian di semua catatan
- Pengaturan (tema, ukuran teks, tanggal ujian, ekspor/impor progres), versi & changelog
- Optimal untuk ponsel & tablet; bisa dipasang ke layar utama dan dibuka offline (PWA)

## Struktur
```
index.html, app.css, app.js   aplikasi (tanpa build step)
content/*.md                  catatan belajar (Markdown)
assets/                       scan template analisis profil puskesmas
sw.js, manifest.webmanifest   offline & PWA
```

## Rilis versi baru
1. Ubah `content/*.md` atau kode.
2. Naikkan versi di `app.js` (`APP_VERSION` + entri `CHANGELOG`), `sw.js` (`VERSION`), dan `?v=` di `index.html` + `sw.js`.
3. Commit & push ke `main`. GitHub Pages akan memperbarui otomatis, dan pengguna akan melihat tombol "Muat ulang".

> Catatan belajar mandiri, bukan pengganti arahan preceptor/dosen.
