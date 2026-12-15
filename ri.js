/* Soal RI ujian lisan + pembahasan. RI_SETS = soal per sesi (sesuai RI), RI_ANS = pembahasan (satu jawaban bisa dipakai beberapa soal).
   k: topik, t: judul, j: jawaban singkat yang diucapkan, b: pembahasan (markdown), l: pertanyaan lanjutan [tanya, jawab] */
const RI_ANS = {
  /* ---------- Penelitian ---------- */
  ktia: { k: 'Penelitian', t: 'Penelitian kamu: judul, metode, tujuan',
    j: 'Penelitian saya berjudul …, tujuannya mengetahui hubungan … dengan … di Puskesmas …. Desainnya observasional analitik dengan pendekatan cross-sectional, datanya dari …, jumlah sampel …. Hasilnya p = …, artinya ada/tidak ada hubungan bermakna.',
    b: `**Isi titik-titiknya dari KTI kamu sendiri, lalu latih sampai lancar ± 1 menit.** Urutan yang enak didengar: judul → alasan memilih topik → tujuan → desain → sampel → uji → hasil → saran untuk puskesmas.

| Istilah | Arti | Kalau ditanya "kenapa?" |
|---|---|---|
| Observasional | peneliti hanya mengamati | tidak ada perlakuan/intervensi |
| Deskriptif | hanya menggambarkan | tidak ada uji hubungan |
| Analitik | mencari hubungan antarvariabel | ada variabel bebas dan terikat yang diuji |
| Cross-sectional | bebas & terikat diukur pada satu waktu | tidak ada follow up |
| Kasus-kontrol | mulai dari sakit/tidak sakit, lihat paparan ke belakang | ukurannya OR |
| Kohort | mulai dari terpapar/tidak, ikuti ke depan | ukurannya RR, bisa insidensi |

**"Analitik yang mana?"** → jawab salah satu: cross-sectional, kasus-kontrol, atau kohort.`,
    l: [['Apa manfaatnya untuk puskesmas?', 'Kaitkan hasil dengan program: misalnya hasil tentang hipertensi → skrining, CERDIK, Prolanis.'], ['Apa keterbatasannya?', 'Cross-sectional tidak bisa memastikan sebab-akibat karena paparan dan penyakit diukur bersamaan; sebut juga kemungkinan bias recall dan faktor perancu.']] },
  cross: { k: 'Penelitian', t: 'Kenapa disebut cross-sectional?',
    j: 'Karena variabel bebas dan variabel terikat diukur satu kali pada waktu yang sama, tanpa follow up.',
    b: `**Cross-sectional (potong lintang)** seperti memotret: paparan dan penyakit difoto bersamaan.

- **Kelebihan:** cepat, murah, tidak ada drop out, cocok untuk menghitung **prevalensi**.
- **Kekurangan:** tidak bisa memastikan mana yang lebih dulu (**hubungan temporal**), jadi tidak bisa menyimpulkan sebab-akibat; kurang cocok untuk penyakit langka.
- Ukuran asosiasi: **prevalence ratio (PR)** atau prevalence odds ratio.

"Satu waktu" **bukan** berarti semua responden harus diperiksa di hari yang sama, tetapi **tiap responden hanya diukur satu kali**.`,
    l: [['Bedanya dengan kohort?', 'Kohort mengikuti subjek dari paparan sampai muncul penyakit, jadi bisa menghitung insidensi dan RR.']] },
  uji: { k: 'Penelitian', t: 'Memilih uji statistik & korelasi (kenapa Spearman?)',
    j: 'Uji dipilih dari skala data dan distribusinya. Untuk korelasi dua data numerik yang normal dipakai Pearson; kalau tidak normal atau datanya ordinal dipakai Spearman.',
    b: `| Data bebas × terikat | Uji |
|---|---|
| kategorik × kategorik | **Chi-square** (alternatif: Fisher exact) |
| numerik × numerik, normal | **Pearson** |
| numerik tidak normal, atau **ordinal** | **Spearman** |
| 2 kelompok × numerik | t-test independen; tidak normal → Mann-Whitney |
| > 2 kelompok × numerik | ANOVA; tidak normal → Kruskal-Wallis |

**Kenapa Spearman?** Karena data **ordinal**, atau numerik tetapi **tidak berdistribusi normal** (dicek dengan Kolmogorov-Smirnov bila sampel > 50, Shapiro-Wilk bila ≤ 50; p > 0,05 = normal). Spearman termasuk uji **nonparametrik** yang memakai **peringkat**, bukan nilai asli.

**Untuk apa korelasi?** Mengetahui tiga hal:
1. **Ada/tidaknya hubungan** → p < 0,05 bermakna.
2. **Arah** → r positif = searah; r negatif = berlawanan.
3. **Kekuatan** → 0–0,2 sangat lemah; 0,2–0,4 lemah; 0,4–0,6 sedang; 0,6–0,8 kuat; > 0,8 sangat kuat.`,
    l: [['p = 0,03 dan r = −0,5 artinya?', 'Ada hubungan bermakna, arahnya berlawanan, kekuatannya sedang.']] },
  chi: { k: 'Penelitian', t: 'Kenapa pakai chi-square? Datanya jenis apa?',
    j: 'Karena variabel bebas dan terikatnya sama-sama kategorik, dan saya ingin melihat hubungan di antara keduanya.',
    b: `**Syarat chi-square:**
- Data **kategorik × kategorik** (nominal atau ordinal yang dikelompokkan).
- Sampel saling bebas (tidak berpasangan; kalau berpasangan → McNemar).
- Sel dengan **expected count < 5 maksimal 20%**, dan tidak ada expected < 1.
- Bila tabel **2×2** tidak memenuhi syarat → **Fisher exact**.

**Jenis data:**

| Kelompok | Skala | Contoh |
|---|---|---|
| Kategorik | **Nominal** (tanpa urutan) | jenis kelamin, golongan darah |
| Kategorik | **Ordinal** (ada urutan) | tingkat pendidikan, pengetahuan baik/cukup/kurang |
| Numerik | **Interval** (nol tidak mutlak) | suhu °C |
| Numerik | **Rasio** (nol mutlak) | berat badan, umur, tekanan darah |

**Primer vs sekunder:** data primer diambil langsung (kuesioner, pengukuran); data sekunder dari rekam medis atau laporan puskesmas.`,
    l: [['Yang dilihat expected atau observed?', 'Expected (nilai harapan), bukan jumlah yang teramati.']] },
  servqual: { k: 'Penelitian', t: 'Dimensi kepuasan pasien',
    j: 'Lima dimensi SERVQUAL: tangible, reliability, responsiveness, assurance, dan empathy.',
    b: `Ingat **RATER**:

| Dimensi | Arti | Contoh yang dinilai |
|---|---|---|
| **R**eliability | keandalan | jadwal tepat, tindakan benar, prosedur tidak berbelit |
| **A**ssurance | jaminan | petugas kompeten, sopan, pasien merasa aman |
| **T**angible | bukti fisik | ruang tunggu bersih, alat lengkap, petugas rapi |
| **E**mpathy | empati | didengarkan, tidak dibeda-bedakan |
| **R**esponsiveness | daya tanggap | cepat melayani, info jelas |

**Cara menilai:** bandingkan **kenyataan** dengan **harapan** pasien lewat kuesioner skala Likert. Kenyataan ≥ harapan → puas.

Di puskesmas, kepuasan juga dipantau dengan **Survei Kepuasan Masyarakat**, yang memakai 9 unsur pelayanan.`,
    l: [['Kenapa kepuasan penting?', 'Termasuk indikator mutu; memengaruhi kepatuhan berobat dan kunjungan ulang.']] },

  /* ---------- Pencegahan ---------- */
  cegah: { k: 'Pencegahan', t: 'Level pencegahan: primer, sekunder, tersier',
    j: 'Ada 3 tingkat dengan 5 level menurut Leavell dan Clark. Primer untuk orang sehat: promosi kesehatan dan perlindungan khusus. Sekunder untuk yang baru sakit: diagnosis dini dan pengobatan segera. Tersier untuk yang sudah lanjut: membatasi kecacatan dan rehabilitasi.',
    b: `| Tingkat | Sasaran | 5 level | Contoh |
|---|---|---|---|
| **Primer** | **sehat / berisiko** | 1. *Health promotion* 2. *Specific protection* | penyuluhan, olahraga · imunisasi, APD, kelambu |
| **Sekunder** | **sakit tahap awal** | 3. *Early diagnosis & prompt treatment* | skrining Posbindu, IVA, TCM TB, pengobatan |
| **Tersier** | **sakit lanjut / komplikasi** | 4. *Disability limitation* 5. *Rehabilitation* | rujuk komplikasi · fisioterapi pascastroke |

**Tujuannya:** primer = jangan sampai sakit; sekunder = temukan dini, sembuhkan, cegah penularan; tersier = cegah cacat, pulihkan fungsi.

**Cara cepat membedakan:** belum sakit = primer; baru sakit = sekunder; sudah lanjut = tersier.

**Contoh satu penyakit, tiga tingkat:**

| | Diabetes | Diare |
|---|---|---|
| Primer | diet, aktivitas fisik | CTPS, air bersih, jamban, imunisasi rotavirus |
| Sekunder | cek gula darah, obat | oralit + zinc sejak awal |
| Tersier | rawat kaki, cegah gagal ginjal | rehidrasi infus, rujuk dehidrasi berat |`,
    l: [['Imunisasi masuk level mana?', 'Primer, specific protection.'], ['Skrining masuk mana?', 'Sekunder, karena mencari orang yang sudah sakit tetapi belum bergejala.'], ['Ada level sebelum primer?', 'Primordial: mencegah munculnya faktor risiko di masyarakat, misalnya cukai rokok.']] },
  cegahtb: { k: 'TB', t: 'Pencegahan TB dari primer sampai tersier',
    j: 'Primer: BCG, etika batuk, rumah berventilasi, dan TPT untuk kontak. Sekunder: skrining dan temukan kasus dengan TCM lalu obati dengan OAT sampai tuntas. Tersier: tangani TB resistan obat dan komplikasinya, serta rehabilitasi paru.',
    b: `| Tingkat | Kegiatan |
|---|---|
| **Primer, promosi** | penyuluhan TOSS TB, gizi baik, tidak merokok, ventilasi dan sinar matahari masuk rumah |
| **Primer, proteksi khusus** | **BCG**, **TPT** (terapi pencegahan) untuk kontak serumah dan ODHIV setelah TB aktif disingkirkan, masker, etika batuk |
| **Sekunder** | investigasi kontak, skrining gejala dan rontgen, **TCM** untuk diagnosis, **OAT 2RHZE/4RH** dengan **PMO** |
| **Tersier** | tatalaksana **TB RO**, atasi hemoptisis/efusi/bronkiektasis, rehabilitasi paru, dukungan gizi dan psikososial |

**Kenapa pengobatan juga mencegah?** Mengobati pasien sampai sembuh memutus **sumber penularan**.`,
    l: [['BCG mencegah apa?', 'Terutama TB berat pada anak: TB milier dan meningitis TB; tidak menjamin bebas TB paru.'], ['Siapa yang boleh jadi PMO?', 'Orang yang dikenal, dipercaya, dan dihormati pasien, tinggal dekat, serta bersedia dilatih.']] },
  ht: { k: 'Pencegahan', t: 'Program pemerintah untuk hipertensi: primer, sekunder, tersier',
    j: 'Primer: GERMAS dan CERDIK untuk yang sehat. Sekunder: skrining tekanan darah di Posbindu, posyandu, dan Cek Kesehatan Gratis, lalu obati. Tersier: Prolanis dan PATUH supaya tekanan darah terkendali dan tidak jadi stroke, sakit jantung, atau gagal ginjal.',
    b: `| Tingkat | Program | Isi |
|---|---|---|
| **Primer** | **GERMAS, CERDIK**, kawasan tanpa rokok, batasi garam (± 1 sdt/hari) | cegah faktor risiko |
| **Sekunder** | **Posbindu PTM / posyandu ILP**, Cek Kesehatan Gratis, klaster 3 puskesmas | ukur TD, temukan dini, mulai terapi |
| **Tersier** | **Prolanis, PATUH**, Program Rujuk Balik | kontrol rutin, cegah stroke/PJK/gagal ginjal, rehabilitasi |

**CERDIK** (untuk yang sehat): **C**ek kesehatan berkala · **E**nyahkan asap rokok · **R**ajin aktivitas fisik · **D**iet seimbang · **I**stirahat cukup · **K**elola stres.

**PATUH** (untuk penderita): **P**eriksa rutin · **A**tasi penyakit dengan pengobatan tepat · **T**etap diet sehat · **U**payakan aktivitas fisik aman · **H**indari rokok dan alkohol.

**Hati-hati:** hipertensi boleh nomor 1 di *10 penyakit terbanyak*, tetapi menurut definisi dosen untuk **folio ujian tulis**, "masalah kesehatan" adalah penyakit **akut menular** yang meningkat. Jawab programnya, lalu jelaskan perbedaan ini bila ditanya.`,
    l: [['Hipertensi mulai dari berapa?', '≥ 140/90 mmHg pada pengukuran di fasyankes.'], ['Prolanis masuk mana?', 'Tersier (sebagian menyebut sekunder), karena pesertanya sudah terdiagnosis.']] },
  germas: { k: 'Pencegahan', t: 'Sasaran GERMAS',
    j: 'Sasarannya seluruh lapisan masyarakat: individu, keluarga, dan masyarakat, dengan dukungan pemerintah lintas sektor, akademisi, dunia usaha, dan organisasi masyarakat.',
    b: `**GERMAS** = Gerakan Masyarakat Hidup Sehat (**Inpres 1/2017**), tindakan sistematis dan terencana yang dilakukan bersama oleh seluruh komponen bangsa.

**7 kegiatan:**
1. Aktivitas fisik
2. Makan sayur dan buah
3. Tidak merokok
4. Tidak minum alkohol
5. Cek kesehatan berkala
6. Membersihkan lingkungan
7. Menggunakan jamban

**3 fokus awal:** aktivitas fisik, makan sayur-buah, cek kesehatan berkala.

**Aktivitas fisik yang disarankan:** 30 menit/hari atau 150 menit/minggu.`,
    l: [['GERMAS masuk pencegahan apa?', 'Terutama primer; bagian cek kesehatan berkala termasuk sekunder (deteksi dini).'], ['Bedanya dengan PHBS?', 'PHBS berupa indikator perilaku per tatanan (rumah tangga, sekolah, dll.); GERMAS adalah gerakan nasional lintas sektor.']] },

  /* ---------- PAK & K3 ---------- */
  pak7: { k: 'PAK & K3', t: '7 langkah diagnosis PAK',
    j: 'Tujuh langkah: tegakkan diagnosis klinis, tentukan pajanan di tempat kerja, cari hubungan pajanan dengan penyakit, nilai besar pajanan, nilai faktor individu, nilai pajanan di luar pekerjaan, lalu simpulkan diagnosis PAK.',
    b: `Jembatan keledai: **DiPaHub BF PaDi Di**. Contoh: **dermatitis pada pekerja semen**.

| # | Langkah | Yang dilakukan | Contoh |
|---|---|---|---|
| 1 | **Di**agnosis klinis | anamnesis, PF, penunjang | dermatitis kontak iritan di tangan |
| 2 | **Pa**janan di tempat kerja | fisik, kimia, biologi, ergonomi, psikososial | semen basah (kimia) |
| 3 | **Hub**ungan pajanan–penyakit | cari **bukti ilmiah** | semen bersifat basa, terbukti mengiritasi |
| 4 | **B**esar pajanan cukup? | lama kerja, jam/hari, kadar vs **NAB**, pemakaian **APD** | 8 jam/hari, tanpa sarung tangan |
| 5 | **F**aktor individu | atopi, merokok, genetik, kebersihan diri | ada/tidak riwayat atopi |
| 6 | **Pa**janan di luar kerja | hobi, pekerjaan kedua, rumah | sering memakai deterjen? |
| 7 | **Di**agnosis PAK | PAK / diperberat kerja / bukan PAK | membaik saat libur → mendukung PAK |

**PAK** = penyakit yang **disebabkan** oleh pekerjaan dan/atau lingkungan kerja (Perpres 7/2019).`,
    l: [['Petunjuk anamnesis yang kuat?', 'Keluhan membaik saat libur dan kambuh saat masuk kerja, serta ada rekan kerja dengan keluhan sama.'], ['PAK vs penyakit akibat hubungan kerja?', 'PAK: pekerjaan penyebab utama dan spesifik (silikosis). Hubungan kerja: pekerjaan hanya salah satu faktor (asma, nyeri punggung).']] },
  faktor: { k: 'PAK & K3', t: 'Kenapa faktor individu perlu ditanyakan?',
    j: 'Karena pada pajanan yang sama, tidak semua pekerja jatuh sakit. Faktor individu bisa memperberat penyakit, atau justru menjadi penyebab lain sehingga penyakitnya bukan PAK.',
    b: `Dua alasan utama:
1. **Kerentanan:** orang dengan atopi lebih mudah terkena dermatitis atau asma kerja.
2. **Menyingkirkan penyebab lain:** perokok berat dengan PPOK belum tentu sakit karena debu pabrik.

**Yang ditanyakan:** usia, jenis kelamin, riwayat atopi/alergi, riwayat penyakit sendiri dan keluarga, kebiasaan (rokok, alkohol), status gizi, kebersihan diri, kepatuhan memakai **APD**.

**Contoh:** dua pekerja di ruang bising yang sama; satu tuli lebih cepat karena pernah memakai obat ototoksik. Hal ini memengaruhi kesimpulan langkah ke-7, penempatan kerja, dan pencegahannya.`,
    l: [['Kalau ada faktor individu, apakah pasti bukan PAK?', 'Tidak. Bila pajanan kerja tetap cukup besar sebagai penyebab, tetap PAK; faktor individu hanya memperberat.']] },
  cegahpak: { k: 'PAK & K3', t: 'Cara mencegah PAK (2 aspek)',
    j: 'Dua aspek: lingkungan kerja dan pekerjanya. Lingkungan dikendalikan dengan eliminasi, substitusi, rekayasa teknik, dan administratif. Pekerjanya dilindungi dengan APD, pemeriksaan kesehatan, dan edukasi.',
    b: `**Aspek 1, lingkungan/pekerjaan** (paling efektif dulu):

| Urutan | Contoh |
|---|---|
| **Eliminasi** | hilangkan bahan/proses berbahaya |
| **Substitusi** | ganti dengan bahan yang lebih aman |
| **Rekayasa teknik** | ventilasi, peredam bising, pelindung mesin |
| **Administratif** | SOP, rotasi kerja, rambu, batas jam pajanan |

**Aspek 2, pekerja:**
- **APD** (pilihan terakhir dalam hierarki): masker, sarung tangan, pelindung telinga.
- **Pemeriksaan kesehatan (MCU):** sebelum kerja, berkala, dan khusus.
- Edukasi, kebersihan diri, vaksinasi, gizi, istirahat.

Di RI tidak tertulis persis 2 aspek yang dimaksud penguji. Pembagian ini sejalan dengan **Hiperkes**: higiene perusahaan (lingkungan) dan kesehatan kerja (pekerja).`,
    l: [['Kenapa APD terakhir?', 'Bahayanya masih ada, dan perlindungannya bergantung pada kepatuhan serta cara pakai.']] },
  hiperkes: { k: 'PAK & K3', t: 'Hiperkes',
    j: 'Hiperkes adalah higiene perusahaan dan kesehatan kerja. Higiene perusahaan mengurus lingkungan kerjanya, kesehatan kerja mengurus pekerjanya. Tujuannya pekerja sehat, selamat, dan produktif.',
    b: `| | Higiene perusahaan | Kesehatan kerja |
|---|---|---|
| Sasaran | **lingkungan kerja** | **manusia/pekerja** |
| Sifat | teknis | medis |
| Kegiatan | kenali, ukur, dan kendalikan bahaya (bising, debu, panas) | MCU, pengobatan, promosi kesehatan, gizi kerja |
| Alat banding | **NAB** (nilai ambang batas) | status kesehatan pekerja |

**Langkah higiene:** antisipasi → rekognisi → evaluasi → kontrol.

**5 bahaya di tempat kerja:** fisik (bising, panas, getaran), kimia (debu, gas), biologi (bakteri, virus), ergonomi (posisi janggal), psikososial (stres, kerja shift).`,
    l: [['Apa itu NAB?', 'Kadar bahaya rata-rata yang masih aman untuk pekerja selama 8 jam/hari dan 40 jam/minggu. Contoh: bising 85 dBA.']] },

  /* ---------- BPJS ---------- */
  bpjstk: { k: 'BPJS', t: 'Program BPJS Ketenagakerjaan',
    j: 'Ada lima: Jaminan Kecelakaan Kerja, Jaminan Kematian, Jaminan Hari Tua, Jaminan Pensiun, dan Jaminan Kehilangan Pekerjaan.',
    b: `| Program | Untuk apa | Contoh manfaat |
|---|---|---|
| **JKK** | kecelakaan kerja **dan PAK** | pengobatan sesuai kebutuhan medis, santunan, *return to work* |
| **JKM** | meninggal **bukan** karena kecelakaan kerja | santunan tunai ahli waris |
| **JHT** | tabungan hari tua | uang tunai saat pensiun, berhenti kerja, cacat total |
| **JP** | penghasilan setelah pensiun | uang **bulanan** |
| **JKP** | terkena PHK | uang tunai, info kerja, pelatihan |

**JKP** adalah program termuda. Materi lama mungkin hanya menyebut **4 program**; sebut 4 itu lalu tambahkan JKP.

**JHT vs JP:** JHT = tabungan, umumnya cair **sekaligus**. JP = dibayar **tiap bulan**.

**Jenis jaminan sosial (SJSN):** jaminan **kesehatan** (dikelola BPJS Kesehatan) + kecelakaan kerja, hari tua, pensiun, kematian, dan kehilangan pekerjaan (dikelola BPJS Ketenagakerjaan).`,
    l: [['Kecelakaan di jalan saat berangkat kerja dijamin?', 'Ya, JKK mencakup perjalanan dari rumah ke tempat kerja dan sebaliknya lewat jalur yang wajar.']] },
  bpjsuu: { k: 'BPJS', t: 'BPJS ditetapkan kapan?',
    j: 'BPJS dibentuk dengan UU Nomor 24 Tahun 2011, 25 November 2011. BPJS Kesehatan mulai beroperasi 1 Januari 2014, BPJS Ketenagakerjaan beroperasi penuh 1 Juli 2015.',
    b: `| Waktu | Kejadian |
|---|---|
| 19 Oktober 2004 | **UU 40/2004** tentang **SJSN** (sistemnya) |
| 25 November 2011 | **UU 24/2011** tentang **BPJS** (badannya) |
| **1 Januari 2014** | **BPJS Kesehatan** beroperasi (dulu PT **Askes**); PT Jamsostek menjadi BPJS Ketenagakerjaan |
| **1 Juli 2015** | **BPJS Ketenagakerjaan** beroperasi penuh (JKK, JKM, JHT, JP) |

**Beda istilah:**
- **SJSN** = sistem/tata cara.
- **BPJS** = badan penyelenggaranya.
- **JKN** = programnya (jaminan kesehatan).`,
    l: [['3 asas BPJS?', 'Kemanusiaan, manfaat, keadilan sosial bagi seluruh rakyat Indonesia.'], ['9 prinsip?', 'Gotong royong, nirlaba, keterbukaan, kehati-hatian, akuntabilitas, portabilitas, kepesertaan wajib, dana amanah, dan hasil pengelolaan dana dipakai seluruhnya untuk program dan peserta.']] },
  bpjsbiaya: { k: 'BPJS', t: 'Pembiayaan BPJS Kesehatan (bukan pembayaran)',
    j: 'Pembiayaan artinya dari mana uangnya. Sumbernya iuran dengan prinsip gotong royong: PBI dibayar pemerintah, pekerja penerima upah 5 persen gaji (4 persen pemberi kerja, 1 persen pekerja), dan peserta mandiri membayar sendiri sesuai kelas.',
    b: `**Ini jebakan soal. Bedakan:**
- **Pembiayaan** = uang **masuk** ke BPJS (iuran).
- **Pembayaran** = uang **keluar** dari BPJS ke faskes (**kapitasi** untuk puskesmas, **INA-CBGs** untuk RS).

| Peserta | Siapa yang bayar | Besar iuran |
|---|---|---|
| **PBI** (tidak mampu) | pemerintah | Rp42.000/orang/bulan |
| **PPU** (ASN, TNI/Polri, karyawan) | bersama | **5% upah**: 4% pemberi kerja + 1% pekerja (batas upah Rp12 juta) |
| **PBPU/BP** (mandiri) | sendiri | kelas 1 Rp150.000 · kelas 2 Rp100.000 · kelas 3 Rp42.000 (bayar Rp35.000, subsidi Rp7.000) |

Sistemnya **asuransi sosial**: wajib; yang sehat membantu yang sakit, yang mampu membantu yang kurang mampu.

🆕 **KRIS** (Perpres 59/2024) mengatur standar **ruang rawat inap**, bukan iuran, dan diterapkan bertahap. Dicek 15 Desember 2026: sumber yang ditemukan masih menyebut iuran di atas, dan iuran khusus KRIS belum ditetapkan.`,
    l: [['Kenapa iuran wajib walau tidak sakit?', 'Prinsip gotong royong dan kepesertaan wajib: risiko ditanggung bersama.']] },
  bpjsmanfaat: { k: 'BPJS', t: 'Pelayanan yang dijamin BPJS Kesehatan',
    j: 'Pelayanan promotif, preventif, kuratif, dan rehabilitatif, termasuk obat dan bahan medis, sesuai indikasi medis dan mengikuti rujukan berjenjang, kecuali gawat darurat.',
    b: `| Tempat | Yang dijamin |
|---|---|
| **FKTP** (puskesmas, klinik, dokter keluarga) | penyuluhan, imunisasi rutin, KB, skrining, konsultasi, obat, lab dasar, tindakan sederhana, rawat inap tingkat pertama, persalinan |
| **FKRTL** (RS) | spesialis, operasi, rawat inap, ICU, lab & radiologi lanjut, hemodialisis, rehabilitasi medik |
| Lainnya | ambulans **rujukan antar faskes**, kacamata/alat bantu dengan batas harga |

**Tidak dijamin (contoh):** estetik, meratakan gigi (ortodonti), infertilitas, pengobatan di luar negeri, tidak mengikuti prosedur, kecelakaan kerja/PAK (dijamin **JKK**), kecelakaan lalu lintas sampai batas **Jasa Raharja**, akibat alkohol/obat terlarang, sengaja menyakiti diri, pengobatan yang masih percobaan.

**Alur:** FKTP → RS bila ada indikasi. **Gawat darurat** boleh langsung ke IGD terdekat, termasuk RS yang tidak bekerja sama.`,
    l: [['Penyakit yang harus tuntas di puskesmas?', 'Penyakit dengan kompetensi 4A, misalnya gastritis dan hipertensi esensial tanpa komplikasi.']] },
  kapitasi: { k: 'BPJS', t: 'Sistem pembayaran di puskesmas: kapitasi',
    j: 'Di puskesmas memakai kapitasi: BPJS membayar di muka setiap bulan, sejumlah peserta yang terdaftar, tanpa melihat berapa yang berkunjung.',
    b: `**Rumus:** dana kapitasi = jumlah peserta **terdaftar** × tarif per orang per bulan.

**Contoh (angka misalnya):** 10.000 peserta × Rp6.000 = **Rp60 juta/bulan**, sama saja bila yang datang 500 atau 2.000 orang.

**Akibatnya:** puskesmas terdorong **promotif-preventif**, karena makin banyak warga sehat, makin sedikit biaya yang terpakai.

**Kapitasi Berbasis Kinerja (KBK), 3 indikator:**
1. **Angka kontak**
2. **Rasio rujukan non-spesialistik** (makin rendah makin baik)
3. **Rasio peserta Prolanis terkendali**

**Non-kapitasi** (dibayar per layanan/klaim): rawat inap puskesmas, persalinan, KB tertentu, ambulans, lab Prolanis/rujuk balik.`,
    l: [['Apa risikonya?', 'Faskes bisa terlalu mudah merujuk atau mengurangi layanan; karena itu dinilai dengan KBK.']] },
  inacbg: { k: 'BPJS', t: 'INA-CBGs di rumah sakit',
    j: 'INA-CBGs adalah Indonesian Case Based Groups: RS dibayar dengan tarif paket berdasarkan kelompok diagnosis dan prosedur, bukan per item tindakan.',
    b: `**Cara kerja:** diagnosis (**ICD-10**) + tindakan (**ICD-9-CM**) + tingkat keparahan → dikelompokkan oleh *grouper* → keluar **satu tarif paket**.

**Contoh:** pasien apendisitis dioperasi. Yang dibayar satu paket (dokter, obat, kamar, lab), bukan dijumlah satu per satu.

| | Kapitasi | INA-CBGs | *Fee for service* |
|---|---|---|---|
| Tempat | puskesmas/FKTP | RS/FKRTL | umum/pribadi |
| Dasar bayar | jumlah peserta | kelompok diagnosis | tiap tindakan |
| Waktu | **di muka** tiap bulan | **klaim setelah** layanan, tarif sudah ditetapkan | setelah layanan |

**Tarif dipengaruhi:** kelas RS, regional, kelas rawat, dan tingkat keparahan.`,
    l: [['Tujuan sistem paket?', 'Kendali mutu dan kendali biaya; mencegah pemeriksaan yang tidak perlu.']] },
  bpjstkpak: { k: 'BPJS', t: 'PAK masuk program BPJS yang mana?',
    j: 'PAK masuk Jaminan Kecelakaan Kerja atau JKK di BPJS Ketenagakerjaan, bukan BPJS Kesehatan.',
    b: `**JKK** mencakup: kecelakaan saat bekerja, kecelakaan di perjalanan rumah–tempat kerja, dan **penyakit akibat kerja**.

**Manfaat JKK:**
- Perawatan dan pengobatan sesuai kebutuhan medis.
- Santunan selama tidak mampu bekerja, santunan cacat, santunan kematian.
- *Return to work*: pendampingan agar bisa kembali bekerja.
- Beasiswa anak pada kondisi tertentu (meninggal/cacat total tetap).

**Alur:** dokter mencurigai PAK → 7 langkah diagnosis → perusahaan melapor ke BPJS Ketenagakerjaan dan dinas tenaga kerja paling lambat **2 × 24 jam** sejak didiagnosis.

Kalau hasilnya **bukan** PAK → dijamin BPJS Kesehatan seperti penyakit biasa.`,
    l: [['Pekerja sudah berhenti lalu muncul PAK?', 'Masih bisa dijamin JKK dalam batas waktu tertentu setelah hubungan kerja berakhir, dengan surat keterangan dokter.']] },
  bpjstkiuran: { k: 'BPJS', t: 'Siapa yang membiayai BPJS Ketenagakerjaan? Semua 5 program?',
    j: 'Tidak semuanya ditanggung perusahaan. JKK dan JKM dibayar penuh oleh pemberi kerja, JHT dan JP dibayar bersama pemberi kerja dan pekerja, sedangkan JKP dari pemerintah dan rekomposisi iuran JKK.',
    b: `Untuk **pekerja penerima upah** (karyawan):

| Program | Pemberi kerja | Pekerja | Pemerintah |
|---|---|---|---|
| **JKK** | 0,24–1,74% (sesuai risiko) | – | – |
| **JKM** | 0,3% | – | – |
| **JHT** | 3,7% | 2% | – |
| **JP** | 2% | 1% | – |
| **JKP** 🆕 | – (0,14% diambil dari iuran JKK) | – | 0,22% |

**Cara ingat:** yang menyangkut **musibah** (kecelakaan, kematian) → perusahaan. Yang menyangkut **masa tua** (JHT, JP) → patungan.

**Tidak semua peserta ikut 5 program.** Pekerja mandiri/bukan penerima upah (pedagang, ojol) biasanya **JKK + JKM, dan JHT bila mau**, dan membayar sendiri.

JKP di atas memakai **PP 6/2025**; sebagian catatan lama masih menulis ada dana dari iuran JKM.`,
    l: [['Apakah pekerja membayar tambahan untuk JKP?', 'Tidak ada iuran tambahan bagi pekerja.']] },
  prolanis: { k: 'BPJS', t: 'Prolanis bayar? Siapa yang membiayai?',
    j: 'Peserta tidak membayar. Prolanis dibiayai BPJS Kesehatan, untuk peserta JKN dengan diabetes melitus tipe 2 dan hipertensi.',
    b: `**Prolanis** = Program Pengelolaan Penyakit Kronis: pendekatan **proaktif** yang melibatkan **peserta, faskes, dan BPJS Kesehatan**.

**Tujuan:** kualitas hidup baik, penyakit terkendali, komplikasi dicegah.

**Kegiatan:**
1. Konsultasi medis
2. Edukasi kelompok/klub (senam)
3. *Reminder* jadwal kontrol
4. *Home visit*
5. Pemantauan kesehatan: tekanan darah, gula darah, **HbA1c**, fungsi ginjal, profil lipid
6. Pelayanan obat

**Termasuk pencegahan tersier** (sebagian menyebut sekunder), karena pesertanya sudah sakit.

**Kaitan dengan puskesmas:** rasio peserta Prolanis terkendali memengaruhi dana kapitasi (**KBK**).`,
    l: [['Bedanya dengan Posbindu?', 'Posbindu untuk orang sehat/berisiko (deteksi dini); Prolanis untuk yang sudah terdiagnosis.']] },

  /* ---------- Diare ---------- */
  diareupaya: { k: 'Diare', t: 'Upaya puskesmas untuk diare',
    j: 'Upayanya lintas program: promosi kesehatan, kesehatan lingkungan, pemberantasan penyakit menular dengan LINTAS diare, gizi, imunisasi rotavirus dan campak, serta surveilans supaya KLB cepat diketahui.',
    b: `| Program | Contoh kegiatan |
|---|---|
| **Promkes** | CTPS, PHBS, ASI eksklusif, cara membuat oralit |
| **Kesling** | **STBM**, jamban sehat, cek sumber air, inspeksi makanan |
| **P2M** | **LINTAS diare**, layanan rehidrasi/pojok oralit, penyelidikan epidemiologi |
| **Gizi** | tetap makan, pantau BB, vitamin A |
| **Imunisasi** | **rotavirus** (2, 3, 4 bulan), MR |
| **Surveilans** | pantau mingguan (SKDR), lapor KLB ≤ 24 jam |

**Menurut tingkat pencegahan:** primer = CTPS, air bersih, jamban, imunisasi; sekunder = oralit + zinc; tersier = infus dan rujuk dehidrasi berat.

**5 pilar STBM:** stop BAB sembarangan · cuci tangan pakai sabun · kelola air minum dan makanan · kelola sampah · kelola limbah cair.`,
    l: [['Kalau kasus naik mendadak?', 'Pastikan diagnosis, bandingkan dengan periode sebelumnya, lapor, lakukan PE, cari sumber (air/makanan), obati, lalu perbaiki sanitasi.']] },
  lintas: { k: 'Diare', t: 'LINTAS Diare',
    j: 'Lima Langkah Tuntaskan Diare: oralit, zinc 10 hari berturut-turut, teruskan ASI dan makan, antibiotik selektif, dan nasihat kepada ibu.',
    b: `| Langkah | Rincian |
|---|---|
| 1. **Oralit** osmolaritas rendah | 1 sachet dalam 200 mL air matang. Tiap BAB cair: < 1 th **50–100 mL**; ≥ 1 th **100–200 mL** |
| 2. **Zinc 10 hari** | < 6 bulan **½ tablet (10 mg)**; ≥ 6 bulan **1 tablet (20 mg)** per hari, **tetap lanjut walau diare berhenti** |
| 3. **ASI dan makanan** | diteruskan, porsi kecil tapi sering |
| 4. **Antibiotik selektif** | hanya bila ada indikasi: diare **berdarah** (disentri), **kolera** |
| 5. **Nasihat** | cara memberi oralit dan zinc, cegah ulang, kapan harus kembali |

**Manfaat zinc:** mengurangi lama dan beratnya diare, memperbaiki mukosa usus, serta mencegah kambuh 2–3 bulan ke depan.

**Anak muntah setelah oralit?** Tunggu 10 menit, lanjutkan sedikit-sedikit dengan sendok.`,
    l: [['Boleh obat antidiare pada anak?', 'Tidak dianjurkan: tidak mengatasi dehidrasi dan bisa berbahaya.'], ['Kalau tidak ada oralit?', 'Sementara beri cairan rumah tangga seperti kuah sayur, air tajin, atau larutan gula-garam, lalu cari oralit. Bayi < 6 bulan: ASI tetap utama.']] },
  diarekapan: { k: 'Diare', t: 'Kalau diare, harus langsung ke puskesmas?',
    j: 'Tidak selalu. Kalau tidak ada tanda dehidrasi bisa dirawat di rumah dengan oralit, zinc, dan makan seperti biasa. Segera ke faskes kalau ada tanda bahaya.',
    b: `**Boleh di rumah:** anak masih aktif, mau minum, mata tidak cekung, BAK normal. Beri oralit, zinc, ASI/makan. Zinc bisa didapat dari posyandu atau puskesmas.

**Segera ke puskesmas bila:**
- BAB cair makin sering
- muntah berulang
- **sangat haus**, atau malah **malas minum**
- mata cekung, lemas, mengantuk terus, BAK sangat berkurang
- **demam**
- **tinja berdarah**
- **tidak membaik dalam 3 hari**

**Langsung IGD:** tidak sadar, kejang, tidak bisa minum sama sekali.

**Lebih waspada** pada bayi (terutama < 2 bulan), gizi buruk, dan lansia: lebih cepat dibawa ke faskes.`,
    l: [['Bahaya utama diare?', 'Dehidrasi, gangguan elektrolit, asidosis, lalu syok; jangka panjang menurunkan status gizi.']] },
  f4: { k: 'Diare', t: 'Sebutkan 4F',
    j: 'Fingers, Flies, Fields, dan Fluids: tangan, lalat, tanah, dan air. Itu jalur kuman dari tinja masuk ke mulut, lewat makanan atau langsung.',
    b: `**Jalur fekal-oral:** tinja → **4F** → makanan (**Food**) → mulut.

| F | Jalur | Cara memutus |
|---|---|---|
| **Fingers** (jari) | tangan kotor setelah BAB | cuci tangan pakai sabun |
| **Flies** (lalat) | hinggap di tinja lalu makanan | jamban tertutup, tutup makanan |
| **Fields** (tanah) | BAB sembarangan, pupuk tinja | jamban, cuci sayur, alas kaki |
| **Fluids** (air) | air tercemar | rebus air, jarak jamban–sumur ≥ 10 m |

Sebagian sumber menyebut **5F** (ditambah **Food**). Jawab 4F dulu, lalu tambahkan.

**Penghalang terbaik** adalah **jamban sehat**, karena memutus di sumbernya.`,
    l: [['Penyakit lain lewat jalur ini?', 'Tifoid, disentri, kolera, hepatitis A, polio, kecacingan.']] },
  diarenilai: { k: 'Diare', t: 'Yang dinilai saat anak diare datang ke posyandu',
    j: 'Yang utama derajat dehidrasi: keadaan umum, mata cekung, rasa haus, dan turgor kulit. Lalu tanya lama dan frekuensi diare, ada darah atau tidak, muntah, demam, dan cek status gizinya.',
    b: `| Tanda | Tanpa dehidrasi | Ringan–sedang (≥ 2 tanda) | Berat (≥ 2 tanda) |
|---|---|---|---|
| Keadaan umum | baik, sadar | gelisah, rewel | lemas, tidak sadar |
| Mata | normal | cekung | cekung |
| Minum | biasa | haus, lahap | malas/tidak bisa minum |
| Turgor | cepat kembali | lambat | **sangat lambat (> 2 detik)** |
| **Tindakan** | **Rencana A**: rumah, oralit + zinc | **Rencana B**: oralit **75 mL/kgBB dalam 3 jam** di faskes | **Rencana C**: infus, **rujuk segera** |

**Tanyakan:** sejak kapan, berapa kali sehari, darah/lendir, muntah, demam, BAK terakhir, ASI/makan, sumber air, ada yang sakit serupa di rumah.

**Periksa:** BB (bandingkan dengan **KMS**), status gizi, riwayat imunisasi.

**Di posyandu:** tanpa dehidrasi → oralit, zinc, edukasi. Ada dehidrasi, darah, atau gizi buruk → **rujuk ke puskesmas** sambil terus diberi minum.`,
    l: [['Diare akut vs persisten?', 'Akut < 14 hari; persisten ≥ 14 hari.'], ['Definisi diare?', 'BAB cair ≥ 3 kali dalam 24 jam, atau lebih sering dari biasanya. Bayi ASI memang sering BAB lunak, jadi lihat perubahannya.']] },
  diareedukasi: { k: 'Diare', t: 'Peragaan: edukasi ibu dengan bayi 5 bulan diare',
    j: 'Ibu, ASI-nya diteruskan dan lebih sering. Beri oralit setiap bayi BAB cair, zinc setengah tablet sehari selama 10 hari, jaga kebersihan tangan, dan segera ke puskesmas kalau ada tanda bahaya.',
    b: `**Contoh dialog (hafalkan alurnya, bukan kata per kata):**

> "Selamat pagi Ibu, saya dokter muda …. Adik namanya siapa, Bu? Boleh cerita diarenya sejak kapan? Berapa kali sehari? Ada darah? Masih mau menyusu? Pipisnya masih banyak?"
>
> *(Periksa dulu tanda dehidrasi.)* "Adik masih aktif dan tidak kekurangan cairan, jadi bisa dirawat di rumah ya, Bu."
>
> "Pertama, **ASI diteruskan, lebih sering dari biasanya**. Karena adik baru 5 bulan, **jangan dulu diberi makanan atau susu formula**."
>
> "Kedua, **oralit**. Larutkan 1 bungkus dalam 1 gelas air matang 200 mL. Setiap kali BAB cair, beri **50–100 mL** sedikit-sedikit pakai sendok. Kalau muntah, tunggu 10 menit lalu lanjutkan."
>
> "Ketiga, **zinc setengah tablet sekali sehari selama 10 hari**, larutkan dengan sedikit ASI perah atau air matang di sendok. **Tetap dihabiskan walaupun diarenya sudah berhenti**."
>
> "Keempat, cuci tangan pakai sabun sebelum menyusui dan setelah membersihkan BAB adik. Buang tinjanya ke jamban."
>
> "**Segera bawa ke puskesmas** kalau BAB makin sering, muntah terus, tidak mau menyusu, matanya cekung, demam, BAB berdarah, atau tidak membaik dalam 3 hari."
>
> "Boleh Ibu ulangi, zinc-nya diminum berapa hari? … Betul sekali. Ada yang mau ditanyakan?"

**Poin penting:** salam, tanya dulu, bahasa awam, ASI diteruskan, dosis sesuai umur, tanda bahaya, dan **meminta ibu mengulang** (*teach back*).`,
    l: [['Bukankah bayi ASI eksklusif tidak boleh diberi apa-apa?', 'Oralit, vitamin, mineral (zinc), dan obat sesuai anjuran medis tetap diperbolehkan.']] },

  /* ---------- Gizi ---------- */
  kms: { k: 'Gizi & KMS', t: 'KMS: kepanjangan, isi, dan fungsinya',
    j: 'KMS adalah Kartu Menuju Sehat, kartu berisi kurva pertumbuhan normal anak berdasarkan berat badan menurut umur. Dipakai memantau pertumbuhan balita tiap bulan di posyandu. Untuk perkembangan dipakai KPSP atau SDIDTK.',
    b: `**Isi KMS:**
- Identitas anak
- **Grafik BB/U** (biru untuk laki-laki, merah muda untuk perempuan), kini ada di **Buku KIA**
- Catatan bulan, umur, dan BB; kolom **N/T** dan **KBM** (kenaikan berat minimal)
- Catatan ASI eksklusif
- Catatan pelayanan seperti imunisasi dan vitamin A (di Buku KIA), serta pesan penyuluhan

**Fungsi:** (1) alat pantau pertumbuhan, (2) catatan pelayanan kesehatan anak, (3) alat edukasi orang tua.

**Tumbuh vs kembang (sering jadi jebakan):**

| | Pertumbuhan | Perkembangan |
|---|---|---|
| Arti | **ukuran** bertambah | **kemampuan** bertambah |
| Contoh | BB, TB, lingkar kepala | duduk, bicara, bersosialisasi |
| Alat | **KMS**/kurva WHO | **KPSP, SDIDTK**, ceklis Buku KIA |`,
    l: [['KMS untuk umur berapa?', '0–5 tahun.'], ['Siapa yang mengisi?', 'Kader di meja 3, dan ibu diberi tahu artinya.']] },
  kmsgrafik: { k: 'Gizi & KMS', t: 'Grafik KMS: sumbu X, sumbu Y, cara pakai, kapan anak disebut sehat',
    j: 'Sumbu X adalah umur dalam bulan, sumbu Y berat badan dalam kilogram. Anak tumbuh baik kalau berat badannya naik tiap bulan, garisnya mengikuti atau pindah ke pita di atasnya, dan tidak di bawah garis merah.',
    b: `**Cara pakai:**
1. Isi bulan lahir pada umur 0, lalu bulan-bulan berikutnya.
2. Timbang, lalu beri **titik** di pertemuan umur (X) dan berat (Y).
3. **Hubungkan** dengan titik bulan lalu. Kalau bulan lalu tidak menimbang, jangan disambung.
4. Tentukan **N** atau **T**, lalu jelaskan ke ibu.

| Hasil | Arti | Tindakan |
|---|---|---|
| **N** (naik) | grafik mengikuti/pindah ke pita di atas, **atau** kenaikan ≥ **KBM** | puji ibu, lanjutkan |
| **T** (tidak naik) | mendatar, turun, atau pindah ke pita di bawahnya, **atau** kenaikan < KBM | cari sebab, konseling |
| **2T** (dua kali berturut-turut) | gagal tumbuh | **rujuk** |
| **BGM** (di bawah garis merah) | BB sangat kurang menurut umur | **rujuk**, pastikan dengan BB/TB |

**Yang dinilai bukan hanya letak satu titik, tetapi arah garisnya.** Anak di pita hijau tetapi tidak naik dua bulan tetap bermasalah.`,
    l: [['Anak di bawah garis merah pasti gizi buruk?', 'Belum tentu. KMS memakai BB/U; status gizi buruk dipastikan dengan BB/TB, LiLA, dan edema.']] },
  kmsstunting: { k: 'Gizi & KMS', t: 'KMS bisa mengukur stunting?',
    j: 'Tidak. KMS memakai berat badan menurut umur, sedangkan stunting dinilai dari panjang atau tinggi badan menurut umur.',
    b: `| Indeks | Menilai | Alat |
|---|---|---|
| **BB/U** | berat kurang (*underweight*) | **KMS** |
| **PB/U atau TB/U** | **stunting** | kurva WHO TB/U |
| **BB/PB atau BB/TB** | gizi kurang/buruk (*wasting*), gizi lebih | kurva WHO BB/TB |

**Contoh:** anak pendek dengan berat sesuai tinggi badannya bisa tampak "agak ringan" di KMS, tetapi KMS tidak memberi tahu bahwa ia pendek.

**Jawaban tambahan yang bagus:** KMS tetap berguna sebagai **tanda awal**. Kalau BB tidak naik, anak berisiko menjadi stunting sehingga harus diukur tinggi badannya. Grafik TB/U juga tersedia di **Buku KIA**, terpisah dari grafik KMS.`,
    l: [] },
  gizibaik: { k: 'Gizi & KMS', t: 'Cara tahu anak gizi baik',
    j: 'Dari berat badan menurut panjang atau tinggi badan: gizi baik kalau z-score antara minus 2 SD sampai plus 1 SD. Dari KMS terlihat pertumbuhannya baik bila berat naik mengikuti pita.',
    b: `**PMK 2/2020, indeks BB/PB atau BB/TB (0–60 bulan):**

| Z-score | Kategori |
|---|---|
| < −3 SD | gizi **buruk** |
| −3 s/d < −2 SD | gizi **kurang** |
| **−2 s/d +1 SD** | **gizi baik (normal)** |
| > +1 s/d +2 SD | berisiko gizi lebih |
| > +2 s/d +3 SD | gizi lebih |
| > +3 SD | obesitas |

**Penilaian lengkap (ABCD):** **A**ntropometri, **B**iokimia (Hb), **C**linical (edema, rambut, kulit), **D**ietary (riwayat makan).

**LiLA 6–59 bulan:** < 11,5 cm gizi buruk; 11,5 – < 12,5 cm gizi kurang; ≥ 12,5 cm baik.`,
    l: [['Edema kedua tungkai artinya?', 'Curiga gizi buruk (kwashiorkor) walaupun BB-nya tampak cukup, setelah penyebab edema lain disingkirkan.']] },
  stunting: { k: 'Gizi & KMS', t: 'Definisi stunting dan cara mengukurnya',
    j: 'Stunting adalah gangguan pertumbuhan dan perkembangan anak akibat kekurangan gizi kronis dan infeksi berulang, ditandai panjang atau tinggi badan menurut umur di bawah minus 2 SD kurva WHO.',
    b: `**Alat ukur:**

| Umur | Cara | Alat |
|---|---|---|
| **< 2 tahun** | berbaring (panjang badan) | **infantometer / length board** |
| **≥ 2 tahun** | berdiri (tinggi badan) | **microtoise / stadiometer** |

Koreksi: anak < 2 th diukur berdiri → **+0,7 cm**; ≥ 2 th diukur berbaring → **−0,7 cm**.

**Kategori PB/U–TB/U:** −3 s/d < −2 SD = **pendek** (*stunted*); < −3 SD = **sangat pendek** (*severely stunted*).

**Stunting vs sekadar pendek:** pendek bisa karena genetik/hormonal. Stunting disertai riwayat **gizi kurang kronis/infeksi berulang**, dan berdampak pada perkembangan otak.

**Pencegahan, fokus 1000 HPK (270 hari hamil + 730 hari sampai umur 2 tahun):**
- **Spesifik** (sektor kesehatan, ± 30%): TTD, ANC, PMT bumil KEK, ASI eksklusif, MP-ASI kaya protein hewani, imunisasi.
- **Sensitif** (luar kesehatan, ± 70%): air bersih, jamban, pangan, pendidikan, perlindungan sosial.

**Data:** prevalensi **19,8%** (SSGI 2024, angka resmi terbaru yang ditemukan); target RPJMN 2029 14,2%.`,
    l: [['Bisa diperbaiki setelah 2 tahun?', 'Jauh lebih sulit, karena itu fokusnya 1000 HPK. Anak tetap perlu ditangani agar tumbuh kembangnya optimal.']] },
  stuntingedu: { k: 'Gizi & KMS', t: 'Peragaan: penyuluhan stunting ke ibu',
    j: 'Salam, tanya apa yang ibu ketahui, jelaskan stunting dengan bahasa sederhana, beri langkah yang bisa dilakukan, minta ibu mengulang, lalu buat rencana kontrol.',
    b: `**Contoh dialog untuk ibu yang anaknya sudah stunting:**

> "Selamat pagi Ibu, saya dokter muda …. Terima kasih sudah membawa adik. Ibu pernah dengar tentang stunting? Menurut Ibu apa itu?"
>
> "Stunting artinya anak **lebih pendek dari anak seumurnya karena kurang gizi dalam waktu lama atau sering sakit**. Ini bukan untuk menyalahkan Ibu ya, kita perbaiki bersama. Kalau dibiarkan, anak bisa lebih mudah sakit dan belajarnya terganggu."
>
> "Boleh saya tahu, kemarin adik makan apa saja dari pagi sampai malam? Sering batuk pilek atau diare? Minumnya dari air apa?"
>
> "Yang bisa Ibu lakukan di rumah:
> 1. **Setiap makan ada lauk hewani**: telur, ikan, ayam, atau hati. Telur termasuk yang terjangkau.
> 2. Makan 3 kali dan selingan 2 kali; ASI diteruskan sampai 2 tahun.
> 3. Lengkapi imunisasi, vitamin A, dan obat cacing sesuai jadwal.
> 4. Cuci tangan pakai sabun, air minum dimasak, BAB di jamban.
> 5. **Datang ke posyandu tiap bulan** untuk ditimbang dan diukur.
> 6. Ajak bermain dan mengobrol supaya perkembangannya terbantu."
>
> "Hari ini adik saya rujuk ke dokter puskesmas supaya dicari penyebabnya ya, Bu, misalnya penyakit seperti TB."
>
> "Coba Ibu ceritakan lagi, besok adik mau dimasakkan apa? … Bagus sekali. Bulan depan kita ukur lagi."

**Poin penting:** tidak menyalahkan ibu, bahasa awam, dua arah, saran konkret dan terjangkau, *teach back*, ada tindak lanjut. Pakai **Buku KIA** sebagai alat bantu bila tersedia.`,
    l: [['Kalau pesertanya ibu hamil?', 'Tekankan pencegahan: ANC minimal 6 kali, TTD minimal 90 tablet, makan cukup protein, hindari asap rokok, rencanakan IMD dan ASI eksklusif.']] },
  skdn: { k: 'Gizi & KMS', t: 'SKDN: program, isi, rumus',
    j: 'SKDN dipakai di program gizi untuk memantau pertumbuhan balita di posyandu. S semua balita, K yang punya KMS, D yang ditimbang, dan N yang berat badannya naik.',
    b: `| Huruf | Arti |
|---|---|
| **S** | **S**emua balita di wilayah posyandu |
| **K** | balita yang punya **K**MS/Buku KIA |
| **D** | balita yang **D**itimbang bulan ini |
| **N** | balita yang **N**aik berat badannya |

| Rumus (× 100%) | Menunjukkan |
|---|---|
| **K/S** | **cakupan/jangkauan program** |
| **D/S** | **partisipasi masyarakat** |
| **N/D** | **keberhasilan penimbangan/pertumbuhan** |
| **N/S** | **keberhasilan program** keseluruhan |
| D/K | kelangsungan penimbangan (rutin datang) |

**Contoh:** S = 100, K = 90, D = 70, N = 56 → K/S 90%, D/S 70%, N/D **80%**, N/S 56%.
Artinya KMS sudah hampir merata, tetapi 30 balita tidak datang → kunjungan rumah/sweeping.`,
    l: [['D/S rendah, apa yang dilakukan?', 'Cari sebabnya (jadwal, jarak, kader kurang aktif), ingatkan lewat kader, kunjungan rumah, libatkan tokoh masyarakat.']] },

  /* ---------- Demografi & vital ---------- */
  piramida: { k: 'Statistik vital', t: 'Jenis piramida penduduk',
    j: 'Ada tiga: ekspansif dengan dasar lebar karena kelahiran tinggi, stasioner yang hampir lurus karena kelahiran dan kematian sama-sama rendah, dan konstriktif dengan dasar menyempit karena kelahiran turun.',
    b: `| Jenis | Bentuk | Kelahiran | Pertumbuhan |
|---|---|---|---|
| **Ekspansif** (muda) | segitiga, **dasar lebar** | tinggi | tumbuh cepat |
| **Stasioner** | hampir lurus, tiap umur hampir sama | rendah, seimbang dengan kematian | tetap |
| **Konstriktif** (tua) | **dasar menyempit** | sangat rendah | melambat/menurun |

**Cara membaca:** satu sisi laki-laki, sisi lain perempuan; sumbu Y kelompok umur (per 5 tahun), sumbu X jumlah atau persen.

**Fungsinya:** merencanakan program. Banyak balita → KIA dan imunisasi; banyak lansia → posyandu lansia dan PTM.`,
    l: [['Indonesia yang mana?', 'Sedang beralih dari ekspansif menuju stasioner, dengan usia produktif yang besar.']] },
  bonus: { k: 'Statistik vital', t: 'Piramida stasioner, yang dikhawatirkan, dan bonus demografi',
    j: 'Stasioner artinya angka kelahiran dan kematian rendah dan seimbang. Yang dikhawatirkan ke depan adalah penuaan penduduk: usia produktif sekarang menjadi lansia, sementara yang lahir sedikit, sehingga beban tanggungan dan penyakit kronis naik.',
    b: `**Bonus demografi** = usia produktif (15–64 th) jauh lebih banyak daripada usia nonproduktif, **dependency ratio < 50**. Di Indonesia diperkirakan sekitar **2020–2035**.

**Rumus dependency ratio:** (penduduk 0–14 th + ≥ 65 th) ÷ (15–64 th) × 100.

**Contoh:** (25.000 + 5.000) ÷ 60.000 × 100 = **50** → tiap 100 orang produktif menanggung 50 orang nonproduktif.

**Bisa untung, bisa rugi:**

| Kalau dimanfaatkan | Kalau gagal |
|---|---|
| banyak pekerja sehat dan terampil, ekonomi naik | pengangguran, kemiskinan, masalah jiwa dan sosial |

**Setelah bonus lewat → *ageing population*:**
- lansia banyak, PTM dan biaya kesehatan naik
- tenaga kerja berkurang, tanggungan bertambah
- beban pensiun dan JKN naik

**Yang disiapkan dari sisi kesehatan:** cegah stunting, kesehatan remaja, pengendalian PTM sejak muda (CERDIK), posyandu lansia.`,
    l: [['Penduduk disebut menua kalau?', 'Patokan yang sering dipakai: penduduk ≥ 60 tahun mencapai 10% atau lebih; Indonesia sudah melewatinya.']] },
  vital: { k: 'Statistik vital', t: 'Statistik vital & angka yang terlihat dari piramida',
    j: 'Statistik vital adalah data peristiwa penting kehidupan: kelahiran, kematian, perkawinan, dan perceraian. Dari piramida langsung terlihat jumlah per umur dan jenis kelamin, sehingga bisa dihitung sex ratio dan dependency ratio.',
    b: `**Kelompok ukuran yang sering ditanya:**

| Kelompok | Ukuran |
|---|---|
| **Kelahiran** (fertilitas) | CBR, GFR, **ASFR**, TFR |
| **Kematian** (mortalitas) | CDR, **ASDR**, AKB/IMR, AKI/MMR, CFR |
| **Kesakitan** (morbiditas) | insidensi, prevalensi |

**Dari piramida saja bisa dihitung:**
- **Sex ratio** = laki-laki ÷ perempuan × 100
- **Dependency ratio**
- Proporsi balita, WUS (15–49 th), lansia

**Dari piramida hanya bisa diperkirakan:** kelahiran tinggi/rendah (lebar dasar) dan harapan hidup (puncak).

**Butuh data tambahan:** ASFR, CBR, dan AKI tetap perlu jumlah **kelahiran hidup**/kematian. Piramida hanya memberi **penyebut penduduknya** (misalnya jumlah perempuan 20–24 th).`,
    l: [['CDR vs ASDR?', 'CDR kasar, untuk semua umur; ASDR khusus satu kelompok umur sehingga lebih adil untuk membandingkan wilayah.']] },
  asfr: { k: 'Statistik vital', t: 'Cara menghitung ASFR dan TFR',
    j: 'ASFR adalah jumlah kelahiran hidup dari ibu kelompok umur tertentu dibagi jumlah perempuan di kelompok umur itu, dikali seribu. Ada tujuh kelompok, dari 15–19 sampai 45–49 tahun.',
    b: `**ASFR = KH dari ibu umur i ÷ perempuan umur i × 1.000**

**Contoh (angka ilustrasi):** perempuan 20–24 th = 1.500, kelahiran hidup dari mereka = 180
→ 180 ÷ 1.500 × 1.000 = **120**
→ "Setiap 1.000 perempuan umur 20–24 tahun terjadi 120 kelahiran hidup dalam setahun."

**TFR = 5 × jumlah ASFR (7 kelompok) ÷ 1.000**
Contoh: ΣASFR = 420 → 5 × 420 ÷ 1.000 = **2,1 anak per perempuan**.

**Kenapa dikali 5?** Karena tiap kelompok umur berisi 5 tahun.

| Ukuran | Pembilang | Penyebut |
|---|---|---|
| **CBR** | KH setahun | **semua** penduduk pertengahan tahun |
| **GFR** | KH setahun | perempuan **15–49 th** |
| **ASFR** | KH dari ibu umur i | perempuan **umur i** |`,
    l: [['TFR 2,1 artinya?', 'Replacement level: tiap perempuan digantikan satu anak perempuan, sehingga penduduk cenderung stabil dalam jangka panjang.'], ['ASFR 15–19 tinggi artinya?', 'Banyak kehamilan remaja → cegah pernikahan dini, konseling remaja, KB.']] },
  asdr: { k: 'Statistik vital', t: 'Rumus ASDR',
    j: 'Age Specific Death Rate: jumlah kematian pada kelompok umur tertentu dibagi jumlah penduduk kelompok umur itu pada pertengahan tahun, dikali seribu.',
    b: `**ASDR = kematian umur i ÷ penduduk umur i (pertengahan tahun) × 1.000**

**Contoh (ilustrasi):** penduduk 65–69 th = 2.000, meninggal setahun = 40
→ 40 ÷ 2.000 × 1.000 = **20 per 1.000 penduduk umur 65–69 tahun**.

**Kenapa perlu selain CDR?** CDR dipengaruhi susunan umur. Wilayah yang banyak lansianya tampak "lebih buruk" padahal wajar. ASDR membandingkan umur yang sama.

**Jangan tertukar:**

| | ASDR 0–4 th | AKB/IMR |
|---|---|---|
| Pembilang | kematian umur 0–4 th | kematian bayi **< 1 th** |
| Penyebut | **penduduk** umur 0–4 th | **kelahiran hidup** |

Kelompok umur yang dipakai biasanya per 5 tahun: 0–4, 5–9, 10–14, dan seterusnya.`,
    l: [] },
  insprev: { k: 'Statistik vital', t: 'Insidensi vs prevalensi, termasuk "hari ini"',
    j: 'Insidensi hanya menghitung kasus baru dibagi populasi berisiko. Prevalensi menghitung semua kasus, lama dan baru, dibagi seluruh populasi. Jadi insidensi hari ini adalah yang baru sakit hari ini; prevalensi hari ini adalah semua yang sedang sakit hari ini.',
    b: `| | Insidensi | Prevalensi |
|---|---|---|
| Kasus | **baru** | **baru + lama** |
| Penyebut | populasi **berisiko** (belum sakit) | **seluruh** populasi |
| Menggambarkan | risiko terkena | beban penyakit |
| Desain | kohort | cross-sectional |
| Guna | evaluasi **pencegahan** | rencana obat, tenaga, faskes |

**Contoh "hari ini":** desa 1.000 orang. Dari kemarin ada 20 orang yang masih sakit flu. Hari ini muncul **5 kasus baru**, belum ada yang sembuh.
- **Insidensi hari ini** = 5 ÷ (1.000 − 20) = 5 ÷ 980 = **5,1 per 1.000**
- **Prevalensi hari ini** = (20 + 5) ÷ 1.000 = **25 per 1.000**

**Hubungan:** prevalensi ≈ insidensi × **lama sakit** (bila keadaan stabil).
- Penyakit kronis (DM): prevalensi bisa tinggi walau insidensi rendah.
- Penyakit singkat (diare): prevalensi pada satu hari rendah walau insidensi tinggi.
- Obat yang memperpanjang hidup tanpa menyembuhkan (ARV) **menaikkan** prevalensi.`,
    l: [['Point vs period prevalence?', 'Point: pada satu saat (hari ini). Period: selama kurun waktu, misalnya setahun.'], ['Attack rate?', 'Insidensi pada KLB: kasus selama KLB ÷ populasi berisiko × 100%.']] },
  rumus: { k: 'Statistik vital', t: 'Semua rumus penting dalam satu tabel',
    j: 'Kuncinya dua: apa pembilangnya dan apa penyebutnya. AKI dan AKB penyebutnya selalu kelahiran hidup.',
    b: `| Ukuran | Rumus | Pengali |
|---|---|---|
| **CBR** | lahir hidup ÷ penduduk pertengahan tahun | 1.000 |
| **GFR** | lahir hidup ÷ perempuan 15–49 th | 1.000 |
| **ASFR** | lahir hidup dari ibu umur i ÷ perempuan umur i | 1.000 |
| **TFR** | 5 × ΣASFR ÷ 1.000 | – |
| **CDR** (kematian kasar) | semua kematian ÷ penduduk | 1.000 |
| **ASDR** | kematian umur i ÷ penduduk umur i | 1.000 |
| **AKB/IMR** | kematian < 1 th ÷ **kelahiran hidup** | 1.000 |
| **AKI/MMR** | kematian ibu ÷ **kelahiran hidup** | **100.000** |
| **CFR** | meninggal karena penyakit X ÷ kasus penyakit X | 100% |
| **Insidensi** | kasus baru ÷ populasi berisiko | k |
| **Prevalensi** | kasus baru + lama ÷ populasi | k |
| **Sex ratio** | laki-laki ÷ perempuan | 100 |
| **Dependency ratio** | (0–14 + ≥ 65) ÷ 15–64 | 100 |
| **Cakupan** | pencapaian ÷ sasaran | 100% |
| **Kesenjangan** | cakupan − target | – |
| **Radius** | √(luas ÷ π) | – |
| **Kepadatan bruto** | penduduk ÷ luas wilayah | – |
| **Family size** | penduduk ÷ jumlah KK | – |
| **CNR TB** | semua kasus TB yang dilaporkan ÷ penduduk | 100.000 |
| **TSR** | (sembuh + pengobatan lengkap) ÷ kasus TB diobati | 100% |
| **ABJ** | rumah tanpa jentik ÷ rumah diperiksa | 100% |

⚠️ **CDR punya dua arti:** *Crude Death Rate* (statistik vital) dan *Case Detection Rate* (TB). Sebut kepanjangannya dulu saat menjawab.`,
    l: [] },

  /* ---------- KIA ---------- */
  aki: { k: 'AKI & KIA', t: 'AKI: definisi dan rumus',
    j: 'AKI adalah jumlah kematian ibu selama hamil, bersalin, dan nifas sampai 42 hari, karena sebab yang terkait kehamilan, bukan kecelakaan, per 100.000 kelahiran hidup.',
    b: `**AKI = kematian ibu ÷ kelahiran hidup × 100.000**

**Contoh:** kematian ibu 2, kelahiran hidup 650
→ 2 ÷ 650 × 100.000 = **308 per 100.000 KH** (307,7).

**Dihitung sebagai kematian ibu?**

| Kasus | Dihitung? |
|---|---|
| perdarahan setelah melahirkan | ✅ |
| eklampsia saat hamil | ✅ |
| sakit jantung yang diperberat kehamilan | ✅ (tidak langsung) |
| meninggal hari ke-30 nifas karena infeksi nifas | ✅ |
| tertabrak mobil saat hamil | ❌ (insidental) |
| meninggal hari ke-60 setelah melahirkan | ❌ (lewat 42 hari) |

**Data:** AKI Indonesia **189 per 100.000 KH** (Sensus Penduduk 2020); target SDGs **< 70** pada 2030.

**Kenapa penyebutnya kelahiran hidup, bukan ibu hamil?** Karena jumlah semua kehamilan sulit dicatat lengkap.`,
    l: [['Kenapa dikali 100.000?', 'Karena kejadiannya jarang; dengan 1.000 angkanya akan sangat kecil.'], ['Penduduk sedikit, AKI tampak tinggi sekali?', 'Di puskesmas KH sedikit, jadi satu kematian langsung melonjakkan angka. Laporkan juga jumlah absolutnya.']] },
  akisebab: { k: 'AKI & KIA', t: 'Penyebab kematian ibu',
    j: 'Langsung: perdarahan, hipertensi dalam kehamilan atau eklampsia, dan infeksi. Tidak langsung: anemia, KEK, penyakit penyerta, serta 4 Terlalu dan 3 Terlambat.',
    b: `**Langsung:** **perdarahan** (atonia uteri, retensio plasenta, robekan jalan lahir), **preeklampsia/eklampsia**, **infeksi/sepsis**, partus lama, abortus.

**Tidak langsung:** anemia, KEK, penyakit jantung, DM, TB, HIV, malaria.

**4 Terlalu (faktor ibu):**
1. Terlalu **muda** (< 20 th)
2. Terlalu **tua** (> 35 th)
3. Terlalu **dekat** (jarak < 2 th)
4. Terlalu **banyak** (batasnya > 2 sampai ≥ 4 anak, tergantung sumber)

**3 Terlambat (faktor sistem):**
1. Terlambat **mengenali bahaya dan memutuskan**
2. Terlambat **sampai** di faskes
3. Terlambat **ditangani** di faskes

**Contoh cerita:** ibu 38 tahun, anak kelima, perdarahan di rumah, menunggu suami pulang baru berangkat (terlambat 1), jalan rusak (terlambat 2), darah tidak tersedia (terlambat 3).`,
    l: [['Penyebab perdarahan pascasalin (4T)?', 'Tone (atonia, tersering), Trauma, Tissue (sisa plasenta), Thrombin (gangguan pembekuan). Jangan tertukar dengan 4 Terlalu.']] },
  akicegah: { k: 'AKI & KIA', t: 'Cara mencegah kematian ibu',
    j: 'Sebelum hamil dengan KB dan TTD, saat hamil dengan ANC minimal 6 kali, saat bersalin ditolong tenaga kesehatan di faskes dengan rujukan PONED–PONEK, dan setelahnya kunjungan nifas serta KB pascasalin.',
    b: `| Tahap | Program |
|---|---|
| **Sebelum hamil** | TTD remaja putri, cegah nikah dini, KB (hindari 4 Terlalu), skrining catin |
| **Hamil** | **ANC ≥ 6 kali (TM1 1×, TM2 2×, TM3 3×; 2× oleh dokter) dengan 12T**, TTD ≥ 90 tablet, PMT bila KEK, kelas ibu hamil, **P4K** |
| **Bersalin** | ditolong nakes **di faskes**, rumah tunggu kelahiran, **PONED** (puskesmas) → **PONEK** (RS) |
| **Nifas** | KF1–KF4 (sampai 42 hari), vitamin A, TTD, **KB pascasalin** |

**4 pilar Safe Motherhood:** KB · ANC · persalinan bersih dan aman · pelayanan obstetri esensial.

**Menjawab 3 Terlambat:** edukasi tanda bahaya + P4K (1), ambulans desa + rumah tunggu (2), PONED/PONEK + kesiapan darah (3).

**Tanda bahaya kehamilan:** perdarahan, sakit kepala hebat/pandangan kabur, bengkak wajah dan tangan, kejang, ketuban pecah dini, gerak janin berkurang, demam.`,
    l: [['PONED vs PONEK?', 'PONED: pelayanan obstetri neonatal emergensi dasar di puskesmas. PONEK: komprehensif di RS 24 jam, bisa operasi caesar dan transfusi.']] },

  /* ---------- TB ---------- */
  tbcdr: { k: 'TB', t: 'CDR dan CNR pada TB',
    j: 'CDR menunjukkan berapa persen kasus yang berhasil ditemukan dari perkiraan kasus yang ada. CNR menunjukkan jumlah kasus yang dilaporkan per 100.000 penduduk.',
    b: `| | **CDR** (Case Detection Rate) | **CNR** (Case Notification Rate) |
|---|---|---|
| Rumus | kasus ditemukan ÷ **perkiraan** kasus × 100% | semua kasus TB dilaporkan ÷ **jumlah penduduk** × 100.000 |
| Arti | seberapa banyak kasus yang tertangkap | angka notifikasi; dilihat **trennya** dari tahun ke tahun |
| Pertanyaan yang dijawab | "Masih berapa yang tersembunyi?" | "Penemuan kasus naik atau turun?" |

**Contoh (ilustrasi):** penduduk 50.000, perkiraan insidens 400 per 100.000, ditemukan 160 kasus.
- Perkiraan kasus = 400 × 50.000 ÷ 100.000 = **200**
- **CDR** = 160 ÷ 200 = **80%** → masih ada ± 40 kasus belum ditemukan
- **CNR** = 160 ÷ 50.000 × 100.000 = **320 per 100.000**

**Istilah sekarang:** CDR lama menghitung kasus baru BTA positif. Kini dipakai **treatment coverage/cakupan penemuan kasus** untuk semua kasus TB, target nasional **90%**.

**CNR naik itu baik atau buruk?** Bisa berarti penemuan kasus membaik, belum tentu penularan bertambah. Baca bersama jumlah orang yang diperiksa.`,
    l: [['CDR rendah, programnya apa?', 'Penemuan aktif: investigasi kontak, skrining di sekolah/pesantren/lapas, kader TB, TCM, jejaring dengan klinik swasta, lapor SITB.']] },
  tsr: { k: 'TB', t: 'Keberhasilan pengobatan TB dan rumus TSR',
    j: 'Pada pasien, berhasil kalau dinyatakan sembuh atau pengobatannya lengkap. Pada program dipakai TSR: jumlah yang sembuh ditambah pengobatan lengkap, dibagi semua kasus yang diobati, dikali 100 persen. Targetnya minimal 90 persen.',
    b: `**TSR (Treatment Success Rate) = (sembuh + pengobatan lengkap) ÷ semua kasus TB yang diobati dan dilaporkan × 100%**

**Contoh (ilustrasi):** 100 pasien diobati: 80 sembuh, 12 lengkap, 3 putus berobat, 3 meninggal, 2 gagal → TSR = **92%**, angka kesembuhan (*cure rate*) = 80%.

| Hasil | Arti |
|---|---|
| **Sembuh** | awalnya bakteriologis **positif**; dahak **negatif di akhir pengobatan** dan pada satu pemeriksaan sebelumnya |
| **Pengobatan lengkap** | obat tuntas, tidak ada bukti gagal, tetapi **tanpa hasil dahak akhir** |
| **Gagal** | dahak **tetap/kembali positif** pada bulan ke-5 atau setelahnya |
| **Putus berobat** | berhenti **≥ 2 bulan** berturut-turut |
| Meninggal · tidak dievaluasi | meninggal sebab apa pun · hasil akhir tidak diketahui |

**Memantau satu pasien:** keluhan berkurang, BB naik, dahak dicek **akhir bulan ke-2, ke-5, dan akhir pengobatan (bulan ke-6)**. Pemantauan memakai **mikroskopis BTA**, bukan TCM, karena TCM bisa mendeteksi kuman yang sudah mati.

**Indikator program lain:** penemuan kasus 90%, memulai pengobatan 95%, **keberhasilan 90%** (target 2025), dan cakupan TPT. Materi lama juga memakai *cure rate* ≥ 85%.`,
    l: [['TSR rendah penyebabnya?', 'Sering karena putus berobat: efek samping, merasa sudah sembuh, PMO tidak jalan, jarak/biaya.'], ['TSR vs cure rate?', 'Cure rate hanya yang sembuh; TSR sembuh + lengkap.']] },

  /* ---------- Puskesmas ---------- */
  luas: { k: 'Puskesmas & klaster', t: 'Luas wilayah kerja puskesmas kamu',
    j: 'Luas wilayah kerja Puskesmas … adalah … km². Radiusnya akar dari luas dibagi pi, yaitu … km, sehingga termasuk optimal, efektif, atau kurang efektif.',
    b: `**Isi sendiri dari profil puskesmas tempat stase** dan dari **profil yang kamu kerjakan saat ujian tulis**; penguji bisa menanyakan keduanya.

**Rumus radius:** r = √(luas ÷ 3,14)

| Radius | Luas | Kesimpulan |
|---|---|---|
| < 3 km | < 28,5 km² | **optimal** |
| 3 – < 5 km | < 78,5 km² | **efektif** |
| ≥ 5 km | ≥ 78,5 km² | **kurang efektif** |

**Contoh:** luas 50 km² → √(50 ÷ 3,14) = √15,9 = **3,99 km → efektif**.

**Kalau kurang efektif, solusinya:** pustu, puskesmas keliling, poskesdes, posyandu, kunjungan rumah, ambulans desa.

**Hafalkan juga:** jumlah desa, RW, posyandu, penduduk, KK, dan jarak desa terjauh.`,
    l: [['Untuk apa tahu luas wilayah?', 'Menilai keterjangkauan, waktu rujukan, kebutuhan pustu/pusling, dan kepadatan penduduk.']] },
  jenjang: { k: 'Puskesmas & klaster', t: 'Wilayah puskesmas dan pelayanan di tingkat desa',
    j: 'Puskesmas mencakup satu kecamatan atau sebagian kecamatan. Di bawah kecamatan ada desa atau kelurahan, pelayanannya puskesmas pembantu atau poskesdes. Di tingkat dusun atau RW ada posyandu.',
    b: `| Wilayah | Pelayanan kesehatan | Yang menjalankan |
|---|---|---|
| Provinsi | RS provinsi | Dinkes provinsi |
| Kabupaten/kota | RSUD, labkesmas | Dinkes kab/kota |
| **Kecamatan** | **Puskesmas** | kepala puskesmas |
| **Desa/kelurahan** | **Pustu**, poskesdes | perawat + bidan, dibantu kader |
| **Dusun/RW** | **Posyandu** | kader, dibina puskesmas |
| Rumah | kunjungan rumah | kader dan nakes |

**Pustu vs posyandu:**
- **Pustu** = fasilitas pemerintah, jaringan puskesmas, petugasnya nakes.
- **Posyandu** = **UKBM**, milik masyarakat, dijalankan kader.

Satu kecamatan bisa punya **lebih dari satu** puskesmas bila penduduknya banyak atau aksesnya sulit (patokan di template: ± 30.000 penduduk per puskesmas).`,
    l: [['Contoh UKBM lain?', 'Poskesdes, Posbindu, Pos UKK, poskestren, desa siaga, TOGA.']] },
  kegiatan: { k: 'Puskesmas & klaster', t: 'Kegiatan puskesmas',
    j: 'Puskesmas menjalankan UKM dan UKP tingkat pertama, mengutamakan promotif dan preventif. Sekarang kegiatannya disusun dalam lima klaster berdasarkan siklus hidup.',
    b: `| | **UKM** (masyarakat) | **UKP** (perorangan) |
|---|---|---|
| Sasaran | keluarga, kelompok, masyarakat | pasien |
| Fokus | promotif-preventif | kuratif-rehabilitatif |
| Contoh | penyuluhan, posyandu, imunisasi, PSN, STBM | rawat jalan, UGD, gigi, lab, farmasi |
| Dana utama | BOK, APBD | JKN (kapitasi) |

**UKM esensial (5):** promosi kesehatan · kesehatan lingkungan · kesehatan keluarga (KIA-KB) · gizi · pencegahan dan pengendalian penyakit.

**UKM pengembangan:** kesehatan jiwa, gigi masyarakat, olahraga, kerja, indera, tradisional, lansia.

**Manajemen puskesmas:** P1 (perencanaan) → P2 (penggerakan-pelaksanaan) → P3 (pengawasan-pengendalian-penilaian).

**Dasar:** Permenkes **19/2024** tentang Penyelenggaraan Puskesmas.`,
    l: [['UKM atau UKP yang diutamakan?', 'UKM, karena puskesmas mengutamakan promotif-preventif; UKP tetap berjalan.'], ['Lokmin bulanan vs tribulanan?', 'Bulanan: internal/lintas program. Tribulanan: lintas sektor.']] },
  klaster: { k: 'Puskesmas & klaster', t: 'Sistem puskesmas sekarang: ILP dan 5 klaster',
    j: 'Sekarang memakai Integrasi Layanan Primer. Klaster 1 manajemen, klaster 2 ibu dan anak, klaster 3 dewasa dan lansia, klaster 4 penanggulangan penyakit menular, dan klaster 5 lintas klaster.',
    b: `| Klaster | Isi | Contoh |
|---|---|---|
| **1** Manajemen | perencanaan, SDM, keuangan, mutu, sistem informasi | lokmin, akreditasi |
| **2** Ibu & anak | hamil, nifas, bayi, balita, anak sekolah, remaja | ANC, imunisasi, UKS |
| **3** Dewasa & lansia | usia dewasa dan lanjut usia | skrining PTM, jiwa, lansia |
| **4** Penyakit menular | surveilans dan kesling | TB, DBD, HIV, KLB |
| **5** Lintas klaster | penunjang untuk semua klaster | UGD, farmasi, lab, gigi |

**Dulu vs sekarang:** dulu layanan dibagi **per program/penyakit** (poli KIA, poli gizi); sekarang **per siklus hidup**, sehingga sekali datang kebutuhan sesuai umurnya dilayani.

**3 fokus ILP:** (1) siklus hidup, (2) layanan didekatkan sampai **pustu di desa dan posyandu di dusun/RW**, (3) **pemantauan wilayah setempat** dengan data digital dan kunjungan rumah.

**Dasar:** KMK HK.01.07/Menkes/2015/2023 dan Permenkes 19/2024.`,
    l: [['Ibu hamil dengan TB masuk klaster mana?', 'Dilayani di klaster 2 (ibu), bekerja sama dengan klaster 4 untuk TB-nya dan klaster 5 untuk lab/obat. Itulah gunanya integrasi.']] },
  klaster4: { k: 'Puskesmas & klaster', t: 'Tugas klaster 4',
    j: 'Klaster 4 bertugas menanggulangi penyakit menular lewat surveilans dan respons, termasuk KLB, serta kesehatan lingkungan dan pengendalian vektor.',
    b: `| Tugas | Contoh |
|---|---|
| **Surveilans** | SKDR mingguan, pencatatan TB di SITB |
| **Penyelidikan epidemiologi** dan respons KLB | PE DBD radius 100 m, pelacakan kontak campak |
| **Pencegahan** | vaksinasi saat KLB, TPT, pengobatan massal filariasis |
| **Kesehatan lingkungan** | cek air minum, inspeksi sanitasi, STBM |
| **Pengendalian vektor** | PSN, larvasida, fogging fokus |
| **Promosi** | komunikasi risiko ke masyarakat |

**Siapa yang mengobati pasiennya?** Umumnya pasien dilayani di klaster sesuai umur (2 atau 3), sedangkan klaster 4 fokus pada **penularan dan lingkungannya**. Di lapangan, pembagian ini bisa berbeda antar puskesmas.

**Contoh alur DBD:** klaster 3 mendiagnosis → lapor klaster 4 → PE → PSN, larvasidasi, fogging bila memenuhi syarat.`,
    l: [['Kapan fogging?', 'Bila hasil PE positif: ada kasus DBD lain atau ≥ 3 suspek demam, disertai jentik (≥ 5% rumah) di radius 100 m.']] },
  klaster5: { k: 'Puskesmas & klaster', t: 'Isi klaster 5',
    j: 'Klaster 5 lintas klaster: pelayanan gigi dan mulut, gawat darurat, kefarmasian, laboratorium, penanggulangan krisis kesehatan, dan rehabilitasi medik dasar. Di puskesmas rawat inap termasuk rawat inap.',
    b: `Disebut **lintas klaster** karena dipakai oleh semua klaster lain.

| Layanan | Contoh |
|---|---|
| Gawat darurat | triase, stabilisasi, rujukan |
| Kefarmasian | resep, stok obat, konseling |
| Laboratorium | Hb, gula darah, urin, dahak |
| Kesehatan gigi dan mulut | cabut dan tambal gigi |
| Penanggulangan krisis kesehatan | bencana |
| Rehabilitasi medik dasar | latihan pascastroke sederhana |
| Rawat inap | di puskesmas rawat inap |

**Contoh:** ibu hamil dari klaster 2 perlu cek Hb → lab; pasien hipertensi klaster 3 mengambil obat → farmasi. Keduanya klaster 5.`,
    l: [] },
  surv: { k: 'Puskesmas & klaster', t: 'Apa itu surveilans?',
    j: 'Surveilans adalah pengamatan yang sistematis dan terus-menerus terhadap data penyakit dan faktor risikonya, lalu diolah, dianalisis, dan disebarkan, supaya bisa segera diambil tindakan.',
    b: `**Langkah:** kumpulkan data → olah → analisis → interpretasi → **sebarkan informasi** → tindakan.

Ringkasnya: ***information for action***, data harus dipakai untuk bertindak.

| Jenis | Cara | Contoh |
|---|---|---|
| **Pasif** | menunggu laporan faskes | laporan bulanan puskesmas |
| **Aktif** | petugas mencari kasus | mencari kasus lumpuh layu (AFP) ke RS |
| **Sentinel** | dari faskes terpilih | influenza (ILI) |
| **Berbasis masyarakat** | kader/warga melapor | jumantik |

**Kegunaan:** deteksi dini KLB, melihat tren, menentukan prioritas, dan menilai program.

**Laporan penting:** **W1** = KLB, **≤ 24 jam**; **W2/SKDR** = mingguan.

**Dasar:** PMK 45/2014 tentang Penyelenggaraan Surveilans Kesehatan.`,
    l: [['Surveilans vs penyelidikan epidemiologi?', 'Surveilans rutin dan terus-menerus; PE dilakukan saat ada kasus/dugaan KLB.']] },

  /* ---------- Posyandu ---------- */
  posyandu: { k: 'Posyandu', t: 'Syarat berdirinya posyandu',
    j: 'Satu posyandu idealnya untuk 1 RW, sekitar 100 balita, 120 KK, atau 700 penduduk. Harus ada kader yang cukup, idealnya minimal 5 orang, tempat, sarana, dan dukungan masyarakat serta petugas puskesmas.',
    b: `| Patokan | 1 posyandu untuk |
|---|---|
| RW | **1 RW** |
| Balita | **± 100** |
| KK | **± 120** |
| Penduduk | **± 700** |

**Syarat lain:**
- **Kader** dari warga setempat, sukarela, bisa baca-tulis; idealnya ≥ 5 orang.
- Tempat mudah dijangkau, bersih, aman.
- Alat: timbangan, alat ukur panjang/tinggi, LiLA, Buku KIA/KMS, buku register, oralit, vitamin A.
- Dibina puskesmas, diketahui kepala desa/lurah.

**Dasar sekarang:** **Permendagri 13/2024**. Posyandu menjadi lembaga kemasyarakatan desa/kelurahan dan melayani **seluruh siklus hidup**, tidak hanya balita.

**Contoh hitung:** 350 balita → 350 ÷ 100 = 3,5 → butuh **4 posyandu**.`,
    l: [['Strata posyandu?', 'Pratama → madya → purnama → mandiri. Mandiri: cakupan > 50%, ada program tambahan, dana sehat ≥ 50% KK.']] },
  meja: { k: 'Posyandu', t: '5 meja posyandu: kegiatan dan tujuannya',
    j: 'Meja 1 pendaftaran, meja 2 penimbangan dan pengukuran, meja 3 pencatatan di KMS, meja 4 penyuluhan, meja 5 pelayanan kesehatan. Meja 1 sampai 4 oleh kader, meja 5 oleh tenaga kesehatan.',
    b: `| Meja | Kegiatan | Tujuan | Petugas |
|---|---|---|---|
| **1 Pendaftaran** | lihat rincian di bawah | tahu siapa yang datang dan **siapa yang tidak** | kader |
| **2 Penimbangan & pengukuran** | BB, panjang/tinggi, LiLA, lingkar kepala | dapat data pertumbuhan | kader |
| **3 Pencatatan** | salin ke KMS/Buku KIA, beri titik, tentukan N/T/BGM | menilai pertumbuhan | kader |
| **4 Penyuluhan** | jelaskan hasil ke ibu, saran gizi, PMT, vitamin A, oralit | ibu paham dan tahu tindakannya | kader |
| **5 Pelayanan kesehatan** | imunisasi, ANC, KB, obat ringan, rujukan | layanan medis | **nakes** |

**Rincian meja 1 (diminta detail di RI):**
1. Sapa, tanyakan Buku KIA/KMS.
2. Catat balita di **register balita**, ibu hamil/nifas/WUS di register masing-masing.
3. Balita lama: cocokkan data. **Balita baru:** daftarkan, beri Buku KIA, catat nama, **tanggal lahir**, orang tua, alamat.
4. Beri nomor antrean dan secarik kertas untuk menulis hasil timbang.
5. Arahkan balita ke meja 2; ibu hamil ke pengukuran lalu nakes.

**Kenapa tanggal lahir penting?** Umur yang salah membuat titik di KMS salah.

**Setelah selesai:** kader merekap **SKDN** dan merencanakan kunjungan rumah untuk yang tidak datang.`,
    l: [['Sekarang masih 5 meja?', 'Di posyandu ILP disebut 5 langkah pelayanan dan sasarannya seluruh siklus hidup; intinya tetap daftar, ukur, catat, pelayanan kesehatan, dan penyuluhan.']] },
  posyandupf: { k: 'Posyandu', t: 'Pemeriksaan anak dan ibu di posyandu',
    j: 'Anak: berat badan, panjang atau tinggi badan, lingkar kepala, LiLA, perkembangan, dan tanda sakit. Ibu hamil: berat badan, tekanan darah, LiLA, tinggi fundus, dan denyut jantung janin.',
    b: `**Anak:**
- BB, PB/TB, **lingkar kepala**, **LiLA** (≥ 6 bulan) → catat di Buku KIA
- Perkembangan: ceklis Buku KIA/**KPSP**
- Fisik singkat: konjungtiva pucat (anemia), mata (bercak Bitot), turgor, edema kaki, napas cepat, kulit
- Cek imunisasi, vitamin A, obat cacing
- Skrining gejala **TB**: batuk ≥ 2 minggu, demam lama, BB tidak naik, kontak TB

**Ibu hamil:**
- BB, TB (kunjungan pertama), **tekanan darah**
- **LiLA** (< 23,5 cm = KEK)
- Konjungtiva, edema
- **TFU**, letak janin, **DJJ** (normal 120–160×/menit) oleh **bidan**
- Cek TTD, status Td, tanda bahaya

**Ibu nifas/menyusui:** tekanan darah, suhu, perdarahan/lokia, kontraksi dan TFU, payudara, luka jahitan, kondisi jiwa (*baby blues*).

**Siapa yang melakukan?** Pengukuran sederhana oleh kader; palpasi, DJJ, dan imunisasi oleh **nakes**. USG dan pemeriksaan lab lengkap di puskesmas.`,
    l: [['Lingkar kepala untuk apa?', 'Mendeteksi mikrosefali (< −2 SD) atau makrosefali (> +2 SD).']] },

  /* ---------- Masalah & prioritas ---------- */
  yankes: { k: 'Masalah & prioritas', t: 'Definisi masalah pelayanan kesehatan dan cara menentukannya',
    j: 'Masalah pelayanan kesehatan adalah kesenjangan antara cakupan program dengan targetnya. Menentukannya: hitung cakupan, kurangi dengan target; kalau negatif, itu masalah.',
    b: `**Langkah:**
1. Ambil data program: sasaran, pencapaian, target.
2. **Cakupan** = pencapaian ÷ sasaran × 100%.
3. **Kesenjangan** = cakupan − target.
4. **Negatif → masalah pelayanan.** Nol/positif → bukan masalah.
5. Bila masalahnya banyak → prioritas dengan **USG**.
6. Cari akar masalah dengan **fishbone** → alternatif → pemecahan terpilih → **RUK/POA**.

**Contoh:** sasaran K4 = 503 ibu hamil, pencapaian 410, target 100%
→ cakupan 410 ÷ 503 = **81,5%** → kesenjangan **−18,5%** → **masalah**.

**Istilah:**
- **Sasaran** = orang yang **seharusnya** dilayani (503)
- **Pencapaian** = orang yang **sudah** dilayani (410)
- **Cakupan** = persennya (81,5%)
- **Target** = persen yang **ingin** dicapai (100%)

Target tidak tertulis di profil → pakai 100% sesuai catatan analisis profil.`,
    l: [['Cakupan 110%, kok bisa?', 'Sasaran hanya perkiraan, ada pasien dari luar wilayah, atau pencatatan ganda.']] },
  bedamasalah: { k: 'Masalah & prioritas', t: 'Masalah kesehatan vs masalah pelayanan kesehatan',
    j: 'Masalah kesehatan adalah penyakitnya: akut, menular, kasusnya meningkat, dan berpotensi KLB, seperti DBD. Masalah pelayanan kesehatan adalah programnya: cakupan lebih rendah dari target, seperti K4 81,5 persen dari target 100 persen.',
    b: `| | Masalah **kesehatan** | Masalah **pelayanan** kesehatan |
|---|---|---|
| Yang bermasalah | **penyakit** | **program** puskesmas |
| Ukuran | kasus/kematian meningkat | cakupan < target |
| Sumber data | tren penyakit, laporan KLB | tabel capaian program |
| Contoh | DBD, diare, pneumonia, COVID-19 | K4 rendah, DPT-HB-Hib3 rendah |
| Prioritas | PAHO (bila lebih dari satu) | **USG** |
| Solusi | penanganan segera, lintas sektor | perbaiki pelaksanaan program |

**Definisi masalah kesehatan yang dipakai dosen:** penyakit **akut** dan **menular** dengan kejadian atau kematian **meningkat**, **berpotensi KLB**, dan perlu penanganan **segera**.

**Jebakan:**
- **Bukan** diambil dari *10 penyakit terbanyak* (hipertensi dan gastritis tidak cocok).
- **TB tidak dimasukkan**: menular, tetapi kronis dan cenderung stabil.
- Tidak ada yang memenuhi → jawab **"tidak ada masalah kesehatan"** dan jelaskan alasannya.

Saat ditanya *"dari profilmu apa?"*: sebut penyakitnya, **angka dua periode** sebagai bukti kenaikan, lalu cocokkan dengan definisi.`,
    l: [['Penguji berkata hipertensi itu masalah kesehatan?', 'Di RI 3, dr. July Ivone menyebut hipertensi nomor 1 masalah kesehatan. Ikuti konteks penguji dan jawab programnya; bila perlu jelaskan bahwa di folio dipakai definisi pengarahan: akut, menular, meningkat.']] },
  usg: { k: 'Masalah & prioritas', t: 'USG, PAHO, dan fishbone',
    j: 'USG dan PAHO untuk memilih prioritas masalah, fishbone untuk mencari akar penyebabnya. USG dijumlah: urgency, seriousness, growth. PAHO dikalikan: magnitude, severity, vulnerability, dan community concern.',
    b: `**1. USG → prioritas masalah pelayanan.** Skor 1–5, **dijumlahkan**.

| Huruf | Arti | Pertanyaan |
|---|---|---|
| **U**rgency | mendesak | seberapa cepat harus ditangani? |
| **S**eriousness | serius | seberapa besar akibatnya? |
| **G**rowth | berkembang | makin buruk kalau dibiarkan? |

Contoh: K4 = 5+4+4 = **13**; jamban = 3+4+3 = 10 → prioritas **K4**.

**2. PAHO → prioritas masalah kesehatan (penyakit).** Skor 1–10, **dikalikan**: M × S × V × C.

| Huruf | Arti | Pertanyaan |
|---|---|---|
| **M**agnitude | besarnya | berapa banyak yang terkena? |
| **S**everity | keparahan | seberapa mematikan/merugikan? |
| **V**ulnerability | kemudahan diatasi | ada cara dan teknologi yang efektif? |
| **C**ommunity concern | kepedulian | masyarakat dan pemerintah peduli? |

Contoh: DBD = 7×8×8×9 = **4.032**; diare = 8×5×8×6 = 1.920 → prioritas **DBD**.

**3. Fishbone (Ishikawa) → akar penyebab.** Kepala ikan = masalah; tulang = **Manusia, Metode, Sarana, Dana, Lingkungan**.

Contoh K4 rendah: kader kurang aktif (manusia) · tidak ada pengingat jadwal (metode) · alat kurang (sarana) · dana transport terbatas (dana) · jalan jauh (lingkungan).

**Setelah fishbone:** alternatif pemecahan → pilih terbaik → **RUK/POA** → evaluasi.`,
    l: [['Kenapa skor bisa berbeda antar orang?', 'Penilaiannya subjektif, karena itu dibahas bersama tim dan memakai data.'], ['Kenapa vulnerability tinggi berarti prioritas?', 'Karena makin mudah diatasi, makin besar hasil yang didapat dari sumber daya yang ada.']] },
  cakupan: { k: 'Masalah & prioritas', t: 'Rumus cakupan berbagai program',
    j: 'Cakupan adalah pencapaian dibagi sasaran dikali 100 persen. Yang berbeda tiap program adalah siapa sasarannya.',
    b: `| Program | Pembilang (sudah dilayani) | Penyebut (sasaran) |
|---|---|---|
| **K1** | ibu hamil ANC pertama | sasaran ibu hamil |
| **K4/K6** | ibu hamil ANC ≥ 4/≥ 6 kali sesuai standar | sasaran ibu hamil |
| **Persalinan** | bersalin ditolong nakes di faskes | sasaran ibu bersalin |
| **KN lengkap** | bayi dikunjungi sesuai jadwal | sasaran bayi baru lahir |
| **Fe3** | ibu hamil dapat ≥ 90 TTD | sasaran ibu hamil |
| **DPT-HB-Hib3** | bayi dapat dosis ke-3 | sasaran bayi |
| **ASI eksklusif** | bayi 0–6 bulan ASI saja | bayi 0–6 bulan yang didata |
| **D/S** | balita ditimbang | semua balita |
| **KB aktif** | peserta KB aktif | PUS |
| **Jamban sehat** | KK dengan akses jamban sehat | semua KK |
| **PHBS** | rumah tangga ber-PHBS | rumah tangga yang dipantau |

Semua × 100%. **Contoh:** DPT-HB-Hib3: 340 dari 400 bayi = **85%**.

**Perkiraan sasaran bila tidak ada data riil:** ibu hamil ≈ **1,1 × CBR × penduduk**; ibu bersalin ≈ 1,05 × CBR × penduduk (CBR dalam per orang, misalnya 18/1.000 = 0,018).`,
    l: [['Cakupan vs target?', 'Cakupan = kenyataan; target = yang diinginkan.']] },

  /* ---------- Imunisasi, kesling, DBD ---------- */
  dpt: { k: 'Imunisasi', t: 'Cakupan DPT-HB-Hib3 kurang: program kamu sebagai kepala puskesmas?',
    j: 'Saya cari dulu penyebabnya per desa, lalu sweeping dan kunjungan rumah untuk imunisasi kejar, tambah jadwal posyandu, pengingat ke orang tua, dan penyuluhan bersama kader serta tokoh masyarakat.',
    b: `**Jawab sistematis, jangan langsung menyebut kegiatan:**

**1. Cari penyebab.** Lihat **PWS per desa** dan hitung **drop out** DPT1 → DPT3:
DO = (DPT1 − DPT3) ÷ DPT1 × 100%. Contoh: 380 → 340 = **10,5%** (tinggi; patokan umum maksimal 5–10%).

| Temuan | Artinya | Solusi |
|---|---|---|
| DPT1 sudah rendah | akses/penolakan | sosialisasi, pos imunisasi dekat |
| DPT1 tinggi, DPT3 rendah | **drop out** | pengingat, sweeping |

**2. Fishbone → program:**

| Penyebab | Program |
|---|---|
| Ibu lupa | pengingat WA/kader, tulis tanggal di Buku KIA |
| Takut demam/KIPI, hoaks | penyuluhan, tokoh agama, jelaskan cara mengatasi demam |
| Anak sakit saat jadwal | jadwal pengganti; batuk pilek ringan tetap boleh |
| Jauh/ibu bekerja | posyandu sore/Minggu, pusling |
| Vaksin kosong | perbaiki perencanaan, jaga rantai dingin 2–8 °C |

**3. POA singkat (contoh):** kegiatan *sweeping imunisasi kejar*; sasaran bayi belum DPT3; PJ koordinator imunisasi + bidan desa; waktu 1 bulan; dana BOK; indikator cakupan naik sesuai target.

**4. Evaluasi** tiap bulan dengan grafik PWS.`,
    l: [['Jadwal DPT-HB-Hib?', '2, 3, dan 4 bulan; penguat umur 18 bulan.'], ['Mencegah apa?', 'Difteri, pertusis, tetanus, hepatitis B, serta pneumonia dan meningitis akibat Hib.']] },
  catchup: { k: 'Imunisasi', t: 'Catch-up immunization',
    j: 'Imunisasi kejar: melengkapi imunisasi anak yang terlambat atau belum lengkap, sesuai umur dan jarak minimal antar dosis. Tidak perlu mengulang dari awal.',
    b: `**Prinsip:**
1. **Lanjutkan, jangan ulang dari awal.** Dosis yang sudah masuk tetap dihitung.
2. Patuhi **jarak minimal** (DPT-HB-Hib dosis dasar minimal **4 minggu**).
3. Perhatikan **batas umur** (misalnya rotavirus).
4. Beberapa vaksin boleh **sekaligus** di tempat suntik berbeda.
5. Tidak ada catatan/bukti → anggap belum, lalu lengkapi.

**Contoh:** anak 10 bulan baru mendapat DPT-HB-Hib1 → hari ini beri **dosis ke-2**, dosis ke-3 minimal **4 minggu** kemudian. Sekaligus lengkapi polio, PCV, dan MR sesuai umur.

**Istilah berdekatan:**

| Istilah | Arti |
|---|---|
| **Kejar** (*catch-up*) | melengkapi yang tertinggal |
| **Sweeping** | petugas **mendatangi** anak yang belum lengkap |
| **BIAN / ORI** | kampanye massal / imunisasi sebagai respons KLB |
| **Booster** | dosis penguat setelah dosis dasar **lengkap** |`,
    l: [['BCG terlambat?', 'Tetap perlu dinilai; menurut IDAI, bila umur ≥ 3 bulan diberikan setelah uji tuberkulin negatif.']] },
  jamban: { k: 'Kesling & vektor', t: 'Menghitung/mengukur jamban sehat',
    j: 'Cakupan jamban sehat adalah jumlah KK yang punya akses jamban sehat dibagi jumlah seluruh KK, dikali 100 persen. Sehat atau tidaknya dinilai dengan inspeksi memakai ceklis syarat jamban.',
    b: `**Rumus:** KK dengan akses jamban sehat ÷ jumlah KK × 100%
**Contoh:** 800 dari 1.000 KK = **80%**; target 100% → kesenjangan −20% → masalah pelayanan.

**Kalau yang dihitung bangunannya:** jamban memenuhi syarat ÷ jamban **diperiksa** × 100%. Lihat definisi di profil puskesmas dan sebutkan penyebut yang kamu pakai.

**Ceklis jamban sehat:**
1. Tidak mencemari **air minum**: jarak lubang ke sumur ≥ **10 m**
2. Tidak berbau
3. Tinja tidak dijamah lalat/tikus (**leher angsa**, tertutup)
4. Tidak mencemari tanah sekitar
5. Mudah dibersihkan, aman dipakai
6. Ada dinding dan atap
7. Penerangan dan **ventilasi** cukup
8. Lantai kedap air
9. Tersedia air, sabun, dan alat pembersih

**Kalau rendah:** pemicuan **STBM** menuju desa **ODF** (bebas BAB sembarangan), arisan jamban, kerja sama desa/PU.`,
    l: [['Leher angsa gunanya?', 'Selalu terisi air sehingga menahan bau dan mencegah lalat masuk.'], ['Penyakit akibat jamban buruk?', 'Diare, kolera, tifoid, hepatitis A, polio, kecacingan, dan ikut berperan pada stunting.']] },
  dbd: { k: 'Kesling & vektor', t: 'Pencegahan DBD dan gerakan 3M Plus',
    j: '3M: menguras, menutup, dan mendaur ulang barang bekas. Plus-nya mencegah gigitan dan jentik: larvasida, ikan pemakan jentik, kelambu, obat nyamuk, kasa, dan tidak menggantung baju.',
    b: `**3M:**
1. **Menguras** dan **menyikat** bak mandi minimal **seminggu sekali**
2. **Menutup** rapat tempat air
3. **Mendaur ulang**/menyingkirkan barang bekas yang menampung air

**Plus:** larvasida (temefos/abate) di tempat sulit dikuras · ikan pemakan jentik · kelambu · repelen · kasa ventilasi · cahaya masuk rumah · tidak menggantung baju · tanaman pengusir nyamuk.

**Kenapa seminggu sekali?** Telur sampai nyamuk dewasa butuh ± **7–10 hari**. **Kenapa disikat?** Telur menempel di dinding dan tahan kering berbulan-bulan.

| Tingkat | DBD |
|---|---|
| **Primer** | 3M Plus, **1 rumah 1 jumantik**, vaksin dengue |
| **Sekunder** | kenali demam mendadak, NS1, cek trombosit/hematokrit, cairan |
| **Tersier** | atasi syok (DSS), rujuk RS |

**ABJ** = rumah tanpa jentik ÷ rumah diperiksa × 100%, target **≥ 95%**. Contoh: 90 dari 100 rumah = 90% → belum tercapai.

**Fogging** hanya membunuh **nyamuk dewasa**, jentik tetap hidup; karena itu PSN tetap yang utama.`,
    l: [['Fase kritis DBD?', 'Sekitar hari ke-3 sampai ke-7, saat demam turun: waspada syok. Jangan mengira sudah sembuh.'], ['Kapan nyamuknya menggigit?', 'Aedes aegypti aktif pagi dan sore hari.']] }
};
const RI_SETS = [
  { id: '1j', g: 'RI 1', who: 'dr. July Ivone', when: 'Senin, 30 November', note: 'Di RI tertulis ada sekitar 2 pertanyaan lain yang peserta lupa, di luar RI IKM gabungan.', qs: [
    ['Jelaskan langkah diagnosis PAK.', 'pak7'],
    ['Level pencegahan kesehatan ada apa saja?', 'cegah'],
    ['BPJS Ketenagakerjaan ada apa saja? Apa saja jaminan sosial?', 'bpjstk'],
    ['BPJS ditetapkan tanggal berapa?', 'bpjsuu'],
    ['BPJS Kesehatan: pembiayaannya bagaimana? Bukan pembayaran, ya.', 'bpjsbiaya'],
    ['Diare: upaya puskesmas apa saja?', 'diareupaya'],
    ['LINTAS diare itu apa?', 'lintas'],
    ['Kalau diare, harus langsung ke puskesmas?', 'diarekapan'],
    ['Sebutkan 4F!', 'f4'],
    ['Apa saja yang kamu nilai ketika anak diare datang ke posyandu?', 'diarenilai'],
    ['Coba edukasi saya sebagai ibu dari bayi 5 bulan yang diare dan datang ke posyandu.', 'diareedukasi'],
    ['Untuk ukur tumbuh kembang balita di posyandu pakai apa? KMS singkatan apa? Isinya?', 'kms'],
    ['Grafik KMS: sumbu X apa, sumbu Y apa? Bila anak dikatakan sehat, apa yang dinilai?', 'kmsgrafik'],
    ['Piramida penduduk ada apa saja?', 'piramida'],
    ['Grafik stasioner artinya? Apa yang ditakutkan di masa mendatang? Bonus demografi?', 'bonus'],
    ['Jelaskan statistik vital! Angka apa saja yang bisa dilihat dari grafik itu?', 'vital'],
    ['Cara hitung ASFR dan lainnya?', 'asfr'],
    ['Apa itu AKI? Rumusnya?', 'aki'] ] },
  { id: '1c', g: 'RI 1', who: 'dr. Cindra', when: 'Senin, 30 November', qs: [
    ['Penelitian tentang apa? Metode dan tujuannya?', 'ktia'],
    ['Analisisnya pakai apa, kenapa? Korelasi pakai apa, kenapa, untuk apa?', 'uji'],
    ['Puskesmas kamu berapa luas wilayah kerjanya?', 'luas'],
    ['Puskesmas mencakup area apa? Di bawah kecamatan apa? Kalau desa, pelayanan kesehatannya apa?', 'jenjang'],
    ['Kegiatan puskesmas apa saja?', 'kegiatan'],
    ['Syarat adanya posyandu?', 'posyandu'],
    ['Jelaskan 5 meja posyandu dan tujuannya. Meja 1 pendaftaran ngapain? Detail.', 'meja'],
    ['Di posyandu, pemeriksaan fisik anak dan ibu apa saja?', 'posyandupf'],
    ['Definisi masalah pelayanan kesehatan?', 'yankes'],
    ['Jelaskan USG, PAHO, fishbone: fungsi, arti tiap indikator, cara menghitung.', 'usg'],
    ['Statistik TB: rumus CDR dan CNR, jelaskan artinya.', 'tbcdr'],
    ['Keberhasilan TB pakai apa? Jelaskan TSR.', 'tsr'],
    ['Pelayanan yang dijamin BPJS?', 'bpjsmanfaat'],
    ['Rumus cakupan?', 'cakupan'],
    ['SKDN itu di program mana? Isinya? Rumusnya?', 'skdn'],
    ['Rumus ASDR?', 'asdr'],
    ['Intinya semua rumus.', 'rumus'] ] },
  { id: '2j', g: 'RI 2', who: 'dr. July Ivone', qs: [
    ['Apa itu masalah kesehatan, apa itu masalah pelayanan kesehatan? Apa bedanya?', 'bedamasalah'],
    ['Bagaimana cara menentukan masalah pelayanan kesehatan?', 'yankes'],
    ['Pencegahan ada berapa? Contoh dan sasaran primer, sekunder, tersier?', 'cegah'],
    ['Cara hitung/mengukur jamban sehat?', 'jamban'],
    ['Langkah diagnosis PAK?', 'pak7'],
    ['Definisi stunting apa? Diukur pakai apa?', 'stunting'],
    ['Di depanmu ada ibu-ibu yang anaknya stunting. Coba peragakan penyuluhan.', 'stuntingedu'],
    ['Tahu KMS? Kepanjangannya apa?', 'kms'],
    ['KMS bisa mengukur stunting?', 'kmsstunting'],
    ['Cara pakai KMS? Garis X dan Y apa?', 'kmsgrafik'],
    ['Cara kita tahu anak ini gizi baik gimana?', 'gizibaik'],
    ['Jelaskan klaster-klaster puskesmas.', 'klaster'],
    ['Apa saja program BPJS Ketenagakerjaan?', 'bpjstk'],
    ['BPJS Kesehatan di puskesmas sistem pembayarannya apa? Apa itu kapitasi?', 'kapitasi'],
    ['Kalau di RS pakai apa? Apa itu INA-CBGs?', 'inacbg'] ] },
  { id: '2c', g: 'RI 2', who: 'dr. Cindra', note: 'Peserta menulis masih ada pertanyaan lain yang lupa; materinya ada di RI IKM gabungan.', qs: [
    ['Penelitian kamu metodenya apa? Analitik yang mana?', 'ktia'],
    ['Kenapa pakai Spearman?', 'uji'],
    ['Indikasi keberhasilan TB?', 'tsr'],
    ['Jelaskan meja-meja di posyandu.', 'meja'],
    ['Pencegahan ada apa saja?', 'cegah'],
    ['Contoh pencegahan TB, dari primer sampai tersier?', 'cegahtb'],
    ['Beda prevalensi dan insidensi? Rumusnya? Insidensi hari ini vs prevalensi hari ini?', 'insprev'],
    ['Pencegahan DBD?', 'dbd'] ] },
  { id: '3j', g: 'RI 3', who: 'dr. July Ivone', qs: [
    ['Kemarin penelitiannya apa?', 'ktia'],
    ['Dimensi kepuasan pasien yang dinilai apa saja?', 'servqual'],
    ['Dari profil puskesmas di ujian tulis, masalah kesehatannya apa? Definisinya? Bedanya dengan masalah pelayanan?', 'bedamasalah'],
    ['Cakupan DPT-HB-Hib3 masih kurang. Kalau kamu jadi kapus, program apa?', 'dpt'],
    ['Catch-up immunization itu apa?', 'catchup'],
    ['Hipertensi nomor 1 masalah kesehatan. Jelaskan program pemerintah untuk pencegahan primer, sekunder, tersier.', 'ht'],
    ['Jelaskan beda pencegahan primer, sekunder, tersier.', 'cegah'],
    ['Cara tahu pengobatan TB berhasil? Rumus TSR?', 'tsr'],
    ['Sasaran GERMAS siapa saja?', 'germas'],
    ['Prolanis bayar? Siapa yang membiayai?', 'prolanis'],
    ['Jelaskan langkah-langkah diagnosis PAK.', 'pak7'],
    ['Kenapa perlu ditanya tentang faktor individu?', 'faktor'],
    ['Gimana cara mencegah PAK? (Ada 2 aspek.)', 'cegahpak'],
    ['Hiperkes?', 'hiperkes'],
    ['Berapa jenis BPJS Ketenagakerjaan?', 'bpjstk'],
    ['Kalau PAK masuk ke mana?', 'bpjstkpak'],
    ['Siapa yang membiayai BPJS Ketenagakerjaan? Apakah mencakup seluruh 5 jenis?', 'bpjstkiuran'] ] },
  { id: '3c', g: 'RI 3', who: 'dr. Cindra', qs: [
    ['Penelitiannya tentang apa? Metodenya apa?', 'ktia'],
    ['Kenapa disebut cross-sectional?', 'cross'],
    ['Analisisnya pakai apa? Kenapa chi-square? Jenis datanya apa?', 'chi'],
    ['Puskesmas sekarang pakai sistem apa? Ada apa saja klasternya?', 'klaster'],
    ['Klaster 4 tugasnya apa saja?', 'klaster4'],
    ['Surveilans itu apa?', 'surv'],
    ['Gerakan 3M Plus apa saja?', 'dbd'],
    ['Klaster 5 ada apa saja?', 'klaster5'],
    ['Apa saja indikator keberhasilan pengobatan TB?', 'tsr'],
    ['Rumus CNR apa?', 'tbcdr'],
    ['Gimana cara hitung AKI?', 'aki'],
    ['Gimana cara mencegah AKI?', 'akicegah'],
    ['Contoh-contoh penyebab kematian ibu?', 'akisebab'],
    ['Jelaskan pencegahan primer, sekunder, tersier dan contohnya.', 'cegah'] ] }
];
if (typeof module !== 'undefined') module.exports = { RI_ANS, RI_SETS };
