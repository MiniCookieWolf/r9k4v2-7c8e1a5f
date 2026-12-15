/* Manifest & materi 12 video kuliah Ujian Lisan IKM (Chatterbox TTS Indonesia) */
window.VIDEOS = [
  {
    "id": "v01-penelitian",
    "num": 1,
    "title": "Penelitian & KTI: Desain, Uji Statistik & SERVQUAL",
    "shortTitle": "Penelitian & KTI",
    "subtitle": "Cara menjawab metode Cross-Sectional, pilih Chi-Square vs Spearman, dan 5 dimensi SERVQUAL dalam ≤1 menit.",
    "examiners": [
      "dr. Cindra",
      "dr. Ivone"
    ],
    "highYield": true,
    "accent": "#2563eb",
    "duration": 96.02,
    "videoSrc": "videos/v01-penelitian.mp4",
    "posterSrc": "videos/posters/v01-penelitian.jpg",
    "vttSrc": "videos/vtt/v01-penelitian.vtt",
    "docLinks": [
      {
        "label": "High Yield Topik 1 (KTI)",
        "href": "#/doc/lisan-hy"
      },
      {
        "label": "Catatan Lengkap §Penelitian",
        "href": "#/doc/lisan-lengkap"
      },
      {
        "label": "Bank Soal dr. Cindra",
        "href": "#/doc/lisan-banksoal"
      }
    ],
    "segments": [
      {
        "id": "s1",
        "label": "Pembuka & Peta KTI",
        "layout": "title",
        "start": 0.75,
        "end": 13.54,
        "points": [
          "Cross-Sectional",
          "Chi-Square vs Spearman",
          "SERVQUAL 5 Dimensi"
        ]
      },
      {
        "id": "s2",
        "label": "Desain Cross-Sectional & Tujuan",
        "layout": "compare",
        "start": 13.54,
        "end": 28.95,
        "points": [
          "Penelitian Deskriptif: Menghitung distribusi frekuensi, proporsi, rata-rata di satu kelompok; Tidak menguji hipotesis atau hubungan sebab-akibat",
          "Analitik Cross-Sectional: Menguji hubungan variabel bebas (X) dan terikat (Y); Faktor risiko dan outcome diukur simultan saat bersamaan"
        ]
      },
      {
        "id": "s3",
        "label": "Pohon Keputusan Uji Statistik",
        "layout": "diagram",
        "start": 28.95,
        "end": 43.17,
        "points": [
          "Nominal / Kategorik × Kategorik → Chi-Square (syarat expected count ≥5; jika tidak → Fisher Exact)",
          "Ordinal atau Numerik tidak normal → Korelasi Rank Spearman (rho)",
          "Numerik vs Numerik distribusi normal → Korelasi Pearson; beda mean 2 kelompok → T-test / Mann-Whitney"
        ]
      },
      {
        "id": "s4",
        "label": "5 Dimensi Kepuasan SERVQUAL",
        "layout": "cards",
        "start": 43.17,
        "end": 58.52,
        "points": [
          "Reliability (Keandalan) — Layanan tepat waktu, akurat, dan sesuai prosedur medis sejak awal",
          "Assurance (Jaminan) — Kompetensi, keramahan, dan rasa aman yang diberikan tenaga kesehatan",
          "Tangibles (Bukti Fisik) — Kebersihan ruang tunggu, kelengkapan alat medis, dan kerapian petugas",
          "Empathy (Empati) — Perhatian tulus dan komunikasi personal kepada setiap pasien",
          "Responsiveness (Daya Tanggap) — Kecepatan petugas merespons keluhan dan meminimalkan waktu tunggu"
        ]
      },
      {
        "id": "s5",
        "label": "Quiz Cepat: Pilih Uji Statistik",
        "layout": "quiz",
        "start": 58.52,
        "end": 83.71,
        "points": [
          "Hubungan tingkat pengetahuan (Baik / Cukup / Kurang) dengan kepatuhan minum OAT (Patuh / Tidak Patuh) pada 60 pasien. Kedua variabel berskala kategorik. Uji paling tepat?",
          "Kunci: Uji Chi-Square (Kai Kuadrat) — Kategorik × Kategorik (nominal/ordinal dikelompokkan dalam tabel silang) diuji dengan Chi-Square."
        ]
      },
      {
        "id": "s6",
        "label": "Checklist Jawaban 1 Menit",
        "layout": "summary",
        "start": 83.71,
        "end": 96.02,
        "points": [
          "Judul & Tujuan: sebutkan variabel X, Y, populasi, dan lokasi Puskesmas/RS",
          "Desain: analitik cross-sectional (paparan dan efek diukur satu waktu)",
          "Uji Statistik: sebutkan jenis data + alasan uji (Chi-Square vs Spearman)",
          "Hasil & Kesimpulan: nilai p (<0,05 bermakna), nilai r/OR, serta saran ke Puskesmas"
        ]
      }
    ],
    "summaryBullets": [
      "Desain Cross-Sectional mengukur paparan (risiko) dan outcome secara simultan pada satu titik waktu.",
      "Skala data menentukan uji: Kategorik × Kategorik → Chi-Square (atau Fisher Exact jika sel harapan <5); Ordinal / tidak normal → Spearman; Numerik normal → Pearson / T-Test.",
      "5 dimensi kepuasan pasien SERVQUAL (RATER): Reliability, Assurance, Tangibles, Empathy, Responsiveness."
    ],
    "transcript": [
      {
        "start": 0.75,
        "end": 12.79,
        "text": "Halo calon dokter, di modul pertama kita bedah pertanyaan pembuka favorit dr. Cindra dan dr. Ivone seputar karya tulis ilmiah, desain riset, uji statistik, dan kepuasan pasien."
      },
      {
        "start": 13.54,
        "end": 28.25,
        "text": "Jika ditanya kenapa memilih desain Cross-Sectional, jawab tegas karena variabel risiko dan efek diukur dalam satu waktu bersamaan, sehingga cepat, hemat biaya, dan langsung menguji hubungan antar variabel."
      },
      {
        "start": 28.95,
        "end": 42.42,
        "text": "Saat memilih uji statistik, cek skala datanya lebih dulu, bila kedua variabel kategorik gunakan Chi-Square, sedangkan bila datanya ordinal atau tidak normal gunakan uji korelasi Spearman."
      },
      {
        "start": 43.17,
        "end": 57.72,
        "text": "Untuk pertanyaan dr. Ivone tentang kepuasan pasien, hafalkan lima dimensi mutu pelayanan RATER, yaitu keandalan, jaminan, bukti fisik ruang dan alat, empati petugas, serta daya tanggap layanan."
      },
      {
        "start": 58.52,
        "end": 71.63,
        "text": "Waktunya kuis, bila Anda meneliti hubungan kategori pengetahuan terhadap kepatuhan minum obat tuberkulosis pada enam puluh pasien dengan tabel silang, uji statistik manakah yang tepat?"
      },
      {
        "start": 75.13,
        "end": 83.06,
        "text": "Jawabannya B, uji Chi-Square, karena variabel bebas dan variabel terikat sama sama berbentuk kategorik."
      },
      {
        "start": 83.71,
        "end": 95.12,
        "text": "Ingat rumus jawab satu menit di hadapan penguji, sebutkan tujuan, desain Cross-Sectional, alasan uji berdasarkan skala data, lalu tutup dengan nilai p dan saran bagi puskesmas."
      }
    ],
    "interactiveQuiz": [
      {
        "examiner": "dr. Cindra",
        "q": "Alasan paling tepat saat penguji bertanya mengapa penelitian Anda menggunakan desain Cross-Sectional adalah...",
        "options": [
          "Mengikuti subjek secara prospektif selama bertahun-tahun untuk mencari insidensi",
          "Mengukur variabel paparan dan efek secara bersamaan dalam satu waktu",
          "Membagi pasien ke kelompok intervensi dan kontrol secara acak",
          "Memilih kelompok kasus terlebih dahulu lalu menelusuri pajanan ke belakang"
        ],
        "answer": 1,
        "explain": "Cross-Sectional (potong lintang) mengamati faktor risiko/paparan dan outcome dalam satu waktu bersamaan."
      },
      {
        "examiner": "dr. Cindra",
        "q": "Kapan Anda wajib menggunakan uji korelasi Rank Spearman dibandingkan Pearson?",
        "options": [
          "Kedua variabel berskala rasio dan berdistribusi normal",
          "Kedua variabel nominal dikotomi dalam tabel 2×2",
          "Salah satu atau kedua variabel berskala ordinal atau numerik berdistribusi tidak normal",
          "Membandingkan rata-rata lebih dari dua kelompok normal"
        ],
        "answer": 2,
        "explain": "Spearman adalah korelasi non-parametrik untuk data ordinal atau numerik yang gagal uji normalitas."
      },
      {
        "examiner": "dr. Ivone",
        "q": "Pasien mengeluhkan ruang tunggu Puskesmas sempit dan pengap. Dalam dimensi SERVQUAL, keluhan ini termasuk domain...",
        "options": [
          "Empathy (Empati)",
          "Assurance (Jaminan)",
          "Responsiveness (Daya Tanggap)",
          "Tangibles (Bukti Fisik)"
        ],
        "answer": 3,
        "explain": "Fasilitas fisik, kebersihan ruangan, peralatan medis, dan penampilan petugas masuk dalam dimensi Tangibles."
      }
    ]
  },
  {
    "id": "v02-masalah-prioritas",
    "num": 2,
    "title": "Masalah Kesehatan vs Pelayanan & Prioritas (USG, PAHO, Fishbone)",
    "shortTitle": "Masalah & Prioritas",
    "subtitle": "Bedakan masalah kesehatan vs pelayanan dari profil PKM, hitung cakupan/kesenjangan, lalu prioritaskan dan cari akar masalah.",
    "examiners": [
      "dr. Ivone",
      "dr. Cindra"
    ],
    "highYield": true,
    "accent": "#0f766e",
    "duration": 96.01,
    "videoSrc": "videos/v02-masalah-prioritas.mp4",
    "posterSrc": "videos/posters/v02-masalah-prioritas.jpg",
    "vttSrc": "videos/vtt/v02-masalah-prioritas.vtt",
    "docLinks": [
      {
        "label": "High Yield Topik 2",
        "href": "#/doc/lisan-hy"
      },
      {
        "label": "Rumus Cakupan, USG & PAHO",
        "href": "#/rumus/cakupan"
      },
      {
        "label": "Bank Soal Profil PKM",
        "href": "#/doc/lisan-banksoal"
      }
    ],
    "segments": [
      {
        "id": "s1",
        "label": "Pembuka Profil Puskesmas",
        "layout": "title",
        "start": 0.75,
        "end": 12.41,
        "points": [
          "Kesehatan vs Pelayanan",
          "USG & PAHO",
          "Fishbone 5M"
        ]
      },
      {
        "id": "s2",
        "label": "Masalah Kesehatan vs Masalah Pelayanan",
        "layout": "compare",
        "start": 12.41,
        "end": 26.85,
        "points": [
          "Masalah Kesehatan (Community): Kejadian penyakit, kecacatan, atau kematian di populasi; Contoh: hipertensi nomor 1 di PKM, TB paru, diare, stunting",
          "Masalah Pelayanan Kesehatan (System): Kinerja program/akses/mutu faskes yang di bawah target SPM; Contoh: cakupan DPT-HB-Hib 3 hanya 68% (target 95%)"
        ]
      },
      {
        "id": "s3",
        "label": "Metode Prioritas: USG vs PAHO-CENDES",
        "layout": "formula",
        "start": 26.85,
        "end": 41.1,
        "points": [
          "USG = U + S + G  (Skor 1–5)   |   PAHO = M × S × V × C",
          "U / S / G: Urgency (mendesak waktu), Seriousness (dampak bahaya), Growth (cepat memburuk)",
          "M × S: Magnitude (banyak penduduk terdampak) × Severity (tingkat keparahan)",
          "V × C: Vulnerability (ada teknologi intervensi) × Community/Political Concern"
        ]
      },
      {
        "id": "s4",
        "label": "Diagram Akar Masalah: Fishbone 5M",
        "layout": "diagram",
        "start": 41.1,
        "end": 55.54,
        "points": [
          "Kepala Ikan = Masalah Prioritas spesifik (misal: Cakupan DPT-HB-Hib 3 masih 68%, target 95%)",
          "5 Tulang Utama (5M): Man (kader/nakes), Money (anggaran), Method (SOP/sweeping), Machine (rantai dingin/alat), Material/Environment (logistik/jarak)",
          "Ujung tulang terdalam = akar penyebab langsung yang menjadi sasaran rencana intervensi (POA)"
        ]
      },
      {
        "id": "s5",
        "label": "Quiz Cepat: Prioritas & Cakupan",
        "layout": "quiz",
        "start": 55.54,
        "end": 82.36,
        "points": [
          "Di Puskesmas Sukamaju, cakupan K4 ibu hamil 74% dari target 95%, sedangkan kasus Hipertensi menjadi peringkat 1 kunjungan poli. Manakah yang tergolong 'masalah pelayanan kesehatan'?",
          "Kunci: Rendahnya cakupan K4 yang menyisakan kesenjangan 21% — Kesenjangan cakupan K4 (74% vs target 95%) mencerminkan capaian kinerja pelayanan kesehatan yang belum memenuhi target."
        ]
      },
      {
        "id": "s6",
        "label": "Alur Siklus P1-P2-P3 Puskesmas",
        "layout": "summary",
        "start": 82.36,
        "end": 96.01,
        "points": [
          "1. Identifikasi masalah dari data Profil: pisahkan Masalah Kesehatan vs Pelayanan",
          "2. Hitung Cakupan = (Hasil / Sasaran) × 100% dan Kesenjangan = Target − Cakupan",
          "3. Prioritaskan masalah dengan matriks USG atau PAHO-CENDES",
          "4. Cari akar masalah dengan Fishbone 5M, susun POA & intervensi terukur"
        ]
      }
    ],
    "summaryBullets": [
      "Masalah Kesehatan = kesakitan/kematian di masyarakat (HT, TB, stunting). Masalah Pelayanan = kinerja/cakupan program < target (cakupan imunisasi/K4 kurang).",
      "Catatan pengarahan dosen (Ujian Tulis/Lisan): definisi khusus masalah kesehatan = penyakit akut & menular yang meningkat/berpotensi KLB (DBD, diare, pneumonia, COVID-19), bukan 10 penyakit terbanyak atau TB kronis yang stabil.",
      "Rumus Cakupan = (Hasil / Sasaran) × 100%; Kesenjangan = Target (%) − Pencapaian (%).",
      "Prioritas masalah: USG (U+S+G, penjumlahan skala 1–5) dan PAHO (M×S×V×C, perkalian). Akar masalah: Fishbone 5M (Man, Money, Method, Machine, Material/Env)."
    ],
    "transcript": [
      {
        "start": 0.75,
        "end": 11.66,
        "text": "Selamat datang di modul dua, dr. Ivone dan dr. Cindra sering menguji cara membedakan masalah kesehatan dari masalah pelayanan, serta menentukan prioritas dan akar masalahnya."
      },
      {
        "start": 12.41,
        "end": 26.1,
        "text": "Bedakan tegas, masalah kesehatan adalah sakitnya masyarakat seperti hipertensi atau stunting, sedangkan masalah pelayanan adalah kesenjangan capaian program terhadap target, misal imunisasi belum tercapai."
      },
      {
        "start": 26.85,
        "end": 40.35,
        "text": "Untuk memilih prioritas masalah dari profil puskesmas, gunakan penjumlahan urgensi keseriusan dan pertumbuhan pada metode USG, atau perkalian empat indikator pada metode paho."
      },
      {
        "start": 41.1,
        "end": 54.74,
        "text": "Setelah prioritas masalah ditemukan, petakan akar penyebabnya dengan diagram tulang ikan memakai lima aspek, yakni tenaga manusia, anggaran, metode kerja, sarana alat, dan lingkungan logistik."
      },
      {
        "start": 55.54,
        "end": 68.96,
        "text": "Kuis cepat, bila hipertensi peringkat pertama kunjungan poli sementara cakupan pemeriksaan ibu hamil baru tujuh puluh empat persen dari target sembilan puluh lima, manakah masalah pelayanannya?"
      },
      {
        "start": 72.46,
        "end": 81.71,
        "text": "Jawabannya B, kesenjangan cakupan pemeriksaan ibu hamil dua puluh satu persen, karena mencerminkan performa layanan puskesmas."
      },
      {
        "start": 82.36,
        "end": 95.11,
        "text": "Jadi alurnya runtut, pisahkan masalah kesehatan dan pelayanan, hitung cakupan serta kesenjangannya, tentukan prioritas lewat matriks skor, lalu telusuri akar masalah lewat tulang ikan."
      }
    ],
    "interactiveQuiz": [
      {
        "examiner": "dr. Ivone",
        "q": "Yang membedakan indikator V (Vulnerability) dalam metode prioritas PAHO-CENDES adalah penilaian terhadap...",
        "options": [
          "Seberapa besar jumlah penduduk yang terkena masalah tersebut",
          "Ada tidaknya teknologi dan intervensi efektif yang tersedia untuk mengatasinya",
          "Seberapa tinggi tingkat keparahan atau kefatalan penyakit",
          "Besarnya perhatian politis dan keresahan masyarakat"
        ],
        "answer": 1,
        "explain": "Vulnerability menilai apakah tersedia cara/teknologi intervensi yang efektif dan mampu dilaksanakan Puskesmas."
      },
      {
        "examiner": "dr. Cindra",
        "q": "Sasaran bayi di wilayah Puskesmas adalah 500 anak. Bayi yang mendapat imunisasi lengkap sebanyak 400 anak, sementara target SPM 95%. Berapa kesenjangan (gap) cakupannya?",
        "options": [
          "5%",
          "15%",
          "20%",
          "80%"
        ],
        "answer": 1,
        "explain": "Cakupan = 400/500 × 100% = 80%. Kesenjangan = Target 95% − Cakupan 80% = 15%."
      },
      {
        "examiner": "dr. Cindra",
        "q": "Kader Posyandu belum terlatih memplot KMS dan kurang memahami jadwal imunisasi kejar. Pada Fishbone, temuan ini masuk kategori...",
        "options": [
          "Money",
          "Machine",
          "Man",
          "Method"
        ],
        "answer": 2,
        "explain": "Kompetensi, jumlah, dan motivasi SDM (petugas kesehatan maupun kader) masuk kategori Man."
      }
    ]
  },
  {
    "id": "v03-pencegahan-promkes",
    "num": 3,
    "title": "3 Level Pencegahan, GERMAS & Prolanis",
    "shortTitle": "Pencegahan & Promkes",
    "subtitle": "Leavell & Clark (Primer-Sekunder-Tersier) beserta target sasaran, aplikasi pada Hipertensi & TB, 7 langkah GERMAS, dan pembiayaan Prolanis.",
    "examiners": [
      "dr. Ivone",
      "dr. Cindra",
      "dr. Dani"
    ],
    "highYield": true,
    "accent": "#059669",
    "duration": 94.32,
    "videoSrc": "videos/v03-pencegahan-promkes.mp4",
    "posterSrc": "videos/posters/v03-pencegahan-promkes.jpg",
    "vttSrc": "videos/vtt/v03-pencegahan-promkes.vtt",
    "docLinks": [
      {
        "label": "High Yield Topik 3",
        "href": "#/doc/lisan-hy"
      },
      {
        "label": "Catatan Lengkap §Promkes & §PTM",
        "href": "#/doc/lisan-lengkap"
      },
      {
        "label": "Bank Soal dr. Ivone",
        "href": "#/doc/lisan-banksoal"
      }
    ],
    "segments": [
      {
        "id": "s1",
        "label": "Pembuka Level Pencegahan",
        "layout": "title",
        "start": 0.75,
        "end": 12.84,
        "points": [
          "Primer–Sekunder–Tersier",
          "Hipertensi No. 1",
          "GERMAS & Prolanis"
        ]
      },
      {
        "id": "s2",
        "label": "Spektrum 3 Level Pencegahan (5 Tahap)",
        "layout": "diagram",
        "start": 12.84,
        "end": 27.45,
        "points": [
          "Primer (orang sehat/rentan): Health Promotion (edukasi gizi, GERMAS) & Specific Protection (imunisasi, kelambu, 3M+)",
          "Sekunder (sakit dini/tanpa gejala): Early Diagnosis & Prompt Treatment (skrining Posbindu, cek tensi, TCM TB, obat cepat)",
          "Tersier (sudah sakit menetap): Disability Limitation & Rehabilitation (Prolanis cegah stroke/CKD, fisioterapi)"
        ]
      },
      {
        "id": "s3",
        "label": "Contoh Nyata di Puskesmas: Hipertensi & DBD",
        "layout": "cards",
        "start": 27.45,
        "end": 42.65,
        "points": [
          "Cegah Sebelum Terjadi HT — Edukasi batasi garam <5 g/hari (1 sdt), aktivitas fisik 30 menit/hari, stop rokok, kampanye CERDIK & GERMAS",
          "Deteksi Dini & Obati Tepat — Skrining tekanan darah usia ≥15 tahun di Posbindu PTM & ILP Klaster 3, mulai obat antihipertensi segera",
          "Cegah Komplikasi Berat — Klub PROLANIS kontrol bulanan, senam rutin, pantau HbA1c/fungsi ginjal agar terhindar stroke & gagal ginjal",
          "Aplikasi 3 Level di DBD — Primer: 3M Plus & kelambu | Sekunder: tes NS1/RDT dini & rehidrasi | Tersier: tangani syok DBD di RS & cegah gagal organ"
        ]
      },
      {
        "id": "s4",
        "label": "GERMAS & Prolanis (Pembiayaan BPJS)",
        "layout": "compare",
        "start": 42.65,
        "end": 57.54,
        "points": [
          "GERMAS (7 Langkah Kunci): Individu, keluarga, masyarakat, sekolah, kantor & lintas sektor; Aktivitas fisik 30 mnt/hari, makan buah & sayur, cek kesehatan rutin",
          "PROLANIS (Program Penyakit Kronis): Khusus peserta JKN dengan Hipertensi & Diabetes Melitus tipe 2; Apakah pasien bayar? TIDAK — gratis, didanai BPJS Kesehatan"
        ]
      },
      {
        "id": "s5",
        "label": "Quiz Cepat: Level Pencegahan & Prolanis",
        "layout": "quiz",
        "start": 57.54,
        "end": 80.75,
        "points": [
          "Kegiatan pemeriksaan tekanan darah massal pada warga usia ≥15 tahun yang tampak sehat di Posbindu PTM tergolong dalam pencegahan level apa?",
          "Kunci: Pencegahan Sekunder (Early Diagnosis & Prompt Treatment) — Skrining atau deteksi dini kasus sebelum timbul komplikasi selalu masuk Pencegahan Sekunder."
        ]
      },
      {
        "id": "s6",
        "label": "Ringkasan Kunci Modul 3",
        "layout": "summary",
        "start": 80.75,
        "end": 94.32,
        "points": [
          "Ingat 3 Level (5 tahap): Primer (Promosi & Proteksi), Sekunder (Skrining & Terapi dini), Tersier (Cegah cacat & Rehabilitasi)",
          "Pemberian obat cepat dan skrining selalu masuk SEKUNDER, bukan Primer",
          "Sasaran GERMAS = seluruh komponen bangsa (individu, keluarga, komunitas, institusi)",
          "PROLANIS untuk peserta JKN HT/DM tipe 2: GRATIS, dibiayai BPJS Kesehatan"
        ]
      }
    ],
    "summaryBullets": [
      "Primer = orang sehat (Health Promotion + Specific Protection); Sekunder = fase awal/asimtomatik (Early Diagnosis + Prompt Treatment); Tersier = sudah sakit kronis (Disability Limitation + Rehabilitation).",
      "Pada Hipertensi: Primer (diet rendah garam, CERDIK, GERMAS), Sekunder (skrining Posbindu usia ≥15 thn + OAH), Tersier (Prolanis & cegah stroke/CKD).",
      "GERMAS menyasar seluruh lapisan masyarakat (bukan hanya orang sakit). PROLANIS gratis bagi peserta JKN HT/DM tipe 2 dan dibiayai BPJS Kesehatan."
    ],
    "transcript": [
      {
        "start": 0.75,
        "end": 12.09,
        "text": "Di modul tiga kita kupas konsep tiga level pencegahan penyakit yang selalu ditanya dr. Ivone dan dr. Cindra, beserta penerapannya pada hipertensi, germas, dan prolanis."
      },
      {
        "start": 12.84,
        "end": 26.7,
        "text": "Kunci menjawab level pencegahan ada pada sasarannya, primer bagi orang sehat lewat promosi dan proteksi, sekunder lewat skrining serta terapi dini, sedangkan tersier mencegah cacat dan rehabilitasi."
      },
      {
        "start": 27.45,
        "end": 41.9,
        "text": "Saat hipertensi terbanyak di puskesmas, program primernya edukasi rendah garam dan germas, sekundernya skrining tensi usia lima belas tahun ke atas di posbindu, dan tersiernya klub prolanis cegah stroke."
      },
      {
        "start": 42.65,
        "end": 56.79,
        "text": "Waspada dua pertanyaan dr. Ivone, sasaran germas adalah seluruh lapisan masyarakat serta lintas sektor bukan pasien saja, sedangkan peserta prolanis gratis karena dibiayai BPJS kesehatan."
      },
      {
        "start": 57.54,
        "end": 69.38,
        "text": "Kuis ujian lisan, ketika kader melakukan skrining tekanan darah pada warga usia lima belas tahun ke atas yang tampak sehat di posbindu, hal tersebut tergolong pencegahan tingkat apa?"
      },
      {
        "start": 72.88,
        "end": 80.1,
        "text": "Jawabannya B, pencegahan sekunder berupa deteksi dini, untuk menemukan kasus lebih awal sebelum bergejala berat."
      },
      {
        "start": 80.75,
        "end": 93.42,
        "text": "Pegangan utamanya mudah, ingat bahwa semua skrining dan diagnosis dini termasuk pencegahan sekunder, sementara prolanis untuk hipertensi dan diabetes gratis ditanggung BPJS kesehatan."
      }
    ],
    "interactiveQuiz": [
      {
        "examiner": "dr. Ivone",
        "q": "Siapa yang membiayai pemeriksaan laboratorium berkala dan senam rutin peserta Prolanis di FKTP?",
        "options": [
          "Pasien membayar iuran mandiri setiap hadir senam",
          "Ditanggung penuh oleh BPJS Kesehatan (gratis untuk peserta JKN aktif)",
          "Dibiayai oleh anggaran dana desa masing-masing RT",
          "Hanya ditanggung bila pasien sudah dirujuk ke rumah sakit tipe A"
        ],
        "answer": 1,
        "explain": "Prolanis merupakan program resmi BPJS Kesehatan untuk penderita HT/DM tipe 2 terdaftar FKTP sehingga peserta tidak dipungut biaya."
      },
      {
        "examiner": "dr. Cindra",
        "q": "Pemberian imunisasi BCG pada bayi baru lahir dan pembagian kelambu berinsektisida termasuk level pencegahan...",
        "options": [
          "Pencegahan Primer (Specific Protection)",
          "Pencegahan Primer (Health Promotion)",
          "Pencegahan Sekunder (Prompt Treatment)",
          "Pencegahan Tersier (Disability Limitation)"
        ],
        "answer": 0,
        "explain": "Imunisasi spesifik dan proteksi khusus (kelambu, APD, profilaksis) melindungi orang sehat dari agen penyakit → Primer tahap Specific Protection."
      },
      {
        "examiner": "dr. Ivone",
        "q": "Berikut yang BUKAN merupakan sasaran utama program GERMAS menurut Instruksi Presiden No. 1 Tahun 2017 adalah...",
        "options": [
          "Hanya ditujukan eksklusif bagi pasien rawat inap puskesmas",
          "Individu dan keluarga di tingkat rumah tangga",
          "Institusi pendidikan, tempat kerja, dan organisasi kemasyarakatan",
          "Kementerian, pemerintah daerah, serta lintas sektor"
        ],
        "answer": 0,
        "explain": "GERMAS bersifat nasional dan menyasar seluruh lapisan masyarakat sehat maupun berisiko beserta lintas sektor, bukan hanya pasien rawat inap."
      }
    ]
  },
  {
    "id": "v04-puskesmas-ilp",
    "num": 4,
    "title": "Puskesmas, Wilayah Kerja, ILP 5 Klaster & Seven Star Doctor",
    "shortTitle": "Puskesmas & ILP",
    "subtitle": "Luas cakupan wilayah & jejaring desa PKM, UKM vs UKP, arsitektur baru 5 Klaster ILP (termasuk Klaster 4 & 5), serta Seven Star Doctor.",
    "examiners": [
      "dr. Cindra",
      "dr. Ivone",
      "dr. Dani"
    ],
    "highYield": true,
    "accent": "#0284c7",
    "duration": 101.93,
    "videoSrc": "videos/v04-puskesmas-ilp.mp4",
    "posterSrc": "videos/posters/v04-puskesmas-ilp.jpg",
    "vttSrc": "videos/vtt/v04-puskesmas-ilp.vtt",
    "docLinks": [
      {
        "label": "High Yield Topik 16 (ILP & 7-Star)",
        "href": "#/doc/lisan-hy"
      },
      {
        "label": "Catatan Lengkap §Puskesmas",
        "href": "#/doc/lisan-lengkap"
      },
      {
        "label": "Bank Soal dr. Cindra",
        "href": "#/doc/lisan-banksoal"
      }
    ],
    "segments": [
      {
        "id": "s1",
        "label": "Pembuka Sistem Puskesmas Baru",
        "layout": "title",
        "start": 0.75,
        "end": 14.93,
        "points": [
          "Wilayah & Jejaring Desa",
          "5 Klaster ILP",
          "Seven Star Doctor"
        ]
      },
      {
        "id": "s2",
        "label": "Wilayah Kerja, UKM & UKP",
        "layout": "compare",
        "start": 14.93,
        "end": 29.18,
        "points": [
          "Wilayah Kerja & Jejaring PKM: Umumnya mencakup 1 kecamatan (atau sebagian di kota padat); Membina semua desa/kelurahan lewat Pustu, Polindes & Posyandu",
          "Kegiatan UKM vs UKP: UKM Esensial: Promkes, Kesling, KIA-KB, Gizi, P2P (masyarakat); UKM Pengembangan: Kes. Jiwa, Kerja/UKK, Olahraga, Lansia"
        ]
      },
      {
        "id": "s3",
        "label": "Arsitektur 5 Klaster ILP Puskesmas",
        "layout": "diagram",
        "start": 29.18,
        "end": 45.74,
        "points": [
          "Klaster 1 (Manajemen): ketatausahaan, SDM, keuangan, mutu & sistem informasi puskesmas",
          "Klaster 2 (Ibu & Anak): bumil, bersalin, nifas, bayi, balita, anak prasekolah & usia sekolah/remaja",
          "Klaster 3 (Usia Dewasa & Lansia): skrining PTM, usia produktif, kesehatan kerja & lansia",
          "Klaster 4 (Penanggulangan Penyakit Menular): surveilans epidemiologi, kewaspadaan dini, respon KLB & kesling",
          "Klaster 5 (Lintas Klaster): kegawatdaruratan, rawat inap, laboratorium & kefarmasian"
        ]
      },
      {
        "id": "s4",
        "label": "Seven Star Doctor",
        "layout": "cards",
        "start": 45.74,
        "end": 61.96,
        "points": [
          "Care Provider & Decision Maker — Pelayanan medis holistik-bio-psiko-sosial dan pilih terapi cost-effective berbasis bukti",
          "Communicator & Community Leader — Edukator empatik bagi pasien/keluarga serta penggerak program kesehatan di wilayah",
          "Manager — Mengelola tim multidisiplin, anggaran, logistik, dan siklus manajemen Puskesmas (P1–P2–P3)",
          "Researcher & Life-Long Learner — Meneliti masalah kesehatan lokal (KTI/profil PKM) & terus belajar sepanjang hayat"
        ]
      },
      {
        "id": "s5",
        "label": "Quiz Cepat: Klaster ILP Puskesmas",
        "layout": "quiz",
        "start": 61.96,
        "end": 87.62,
        "points": [
          "Petugas laboratorium, ruang farmasi, unit gawat darurat (IGD), dan rawat inap dalam sistem ILP Puskesmas masuk ke klaster mana?",
          "Kunci: Klaster 5 — Lintas Klaster — Pelayanan yang mendukung seluruh kelompok umur (IGD, rawat inap, lab, kefarmasian) berada pada Klaster 5 (Lintas Klaster)."
        ]
      },
      {
        "id": "s6",
        "label": "Ringkasan Puskesmas & ILP",
        "layout": "summary",
        "start": 87.62,
        "end": 101.93,
        "points": [
          "Wilayah PKM = 1 kecamatan (bisa sebagian jika padat), jejaring desa = Pustu, Polindes, Posyandu",
          "Klaster 1 (Manajemen), 2 (Ibu-Anak), 3 (Dewasa-Lansia), 4 (P2M + Surveilans + Kesling), 5 (Lintas Klaster)",
          "Tugas khusus Klaster 4: surveilans kewaspadaan dini, penyelidikan epidemiologi, kendali vektor & KLB",
          "Hafal lancar 7 peran Seven Star Doctor beserta contoh perannya sebagai dokter PKM"
        ]
      }
    ],
    "summaryBullets": [
      "Puskesmas melayani wilayah kerja 1 kecamatan (atau sebagian di wilayah padat) dan membina desa lewat Pustu, Polindes, dan Posyandu (UKM & UKP).",
      "5 Klaster ILP: (1) Manajemen, (2) Ibu & Anak, (3) Usia Dewasa & Lansia, (4) Penanggulangan Penyakit Menular & Kesling, (5) Lintas Klaster (IGD, Lab, Farmasi, Rawat Inap).",
      "Seven Star Doctor: Care provider, Decision maker, Communicator, Community leader, Manager + Researcher & Life-long learner."
    ],
    "transcript": [
      {
        "start": 0.75,
        "end": 14.18,
        "text": "Di modul empat kita pelajari wajah baru puskesmas era integrasi layanan primer yang kerap ditanya dr. Cindra dan dr. Ivone, mulai wilayah kerja, lima klaster, hingga dokter tujuh bintang."
      },
      {
        "start": 14.93,
        "end": 28.43,
        "text": "Wilayah kerja puskesmas mencakup satu kecamatan atau sebagian kecamatan yang padat, membina desa melalui puskesmas pembantu dan posyandu lewat upaya kesehatan masyarakat maupun perorangan."
      },
      {
        "start": 29.18,
        "end": 44.94,
        "text": "Pada sistem baru puskesmas, layanan dibagi lima klaster, satu manajemen, dua ibu dan anak, tiga dewasa dan lansia, empat penyakit menular dan surveilans, serta lima lintas klaster berisi laboratorium dan gawat darurat."
      },
      {
        "start": 45.74,
        "end": 61.21,
        "text": "Jangan lupa konsep dokter tujuh bintang, yakni pemberi asuhan medis, pengambil keputusan klinis, komunikator, pemimpin masyarakat, manajer puskesmas, ditambah peneliti serta pembelajar sepanjang hayat."
      },
      {
        "start": 61.96,
        "end": 74.53,
        "text": "Ayo uji pemahaman Anda, di era integrasi layanan primer saat ini, unit gawat darurat, rawat inap, laboratorium, dan farmasi tergabung di dalam klaster nomor berapa?"
      },
      {
        "start": 78.03,
        "end": 86.97,
        "text": "Jawabannya D, klaster lima atau lintas klaster, karena melayani kebutuhan penunjang dan kegawatdaruratan lintas semua usia."
      },
      {
        "start": 87.62,
        "end": 101.03,
        "text": "Ingat poin pembeda yang sering dikejar penguji, klaster empat bertanggung jawab pada surveilans dan penyakit menular, sedangkan klaster lima menangani gawat darurat, laboratorium, dan obat."
      }
    ],
    "interactiveQuiz": [
      {
        "examiner": "dr. Cindra",
        "q": "Tugas utama tim Klaster 4 pada sistem ILP Puskesmas mencakup kegiatan berikut, KECUALI...",
        "options": [
          "Surveilans epidemiologi penyakit potensial KLB (SKDR)",
          "Penyelidikan epidemiologi (PE) dan gerakan 3M Plus",
          "Penyehatan lingkungan dan pengawasan vektor penular",
          "Pelayanan pemeriksaan kehamilan (ANC 12T) trimester ketiga"
        ],
        "answer": 3,
        "explain": "ANC 12T ibu hamil adalah layanan Klaster 2 (Ibu & Anak), sedangkan Klaster 4 menangani P2M, surveilans, PE, dan kesling."
      },
      {
        "examiner": "dr. Cindra",
        "q": "Layanan pemeriksaan skrining Hipertensi dan Diabetes pada penduduk berusia 40 tahun dilaksanakan di klaster...",
        "options": [
          "Klaster 1",
          "Klaster 2",
          "Klaster 3",
          "Klaster 5"
        ],
        "answer": 2,
        "explain": "Klaster 3 membawahi siklus hidup Usia Dewasa (produktif) dan Lanjut Usia."
      },
      {
        "examiner": "dr. Ivone",
        "q": "Seorang dokter Puskesmas mengoordinasi jadwal sweeping kader, membagi tugas bidan desa, dan mengevaluasi anggaran BOK. Peran Seven Star Doctor yang dominan adalah...",
        "options": [
          "Manager",
          "Care Provider",
          "Researcher",
          "Life-Long Learner"
        ],
        "answer": 0,
        "explain": "Pengelolaan SDM tim, jadwal program, serta pengawasan sumber daya merupakan fungsi Manager."
      }
    ]
  },
  {
    "id": "v05-posyandu-skdn",
    "num": 5,
    "title": "Posyandu 5 Meja, Syarat Pembentukan & Indikator SKDN",
    "shortTitle": "Posyandu & SKDN",
    "subtitle": "Syarat & strata Posyandu, alur detail Meja 1–5 termasuk PF anak & ibu di Meja 5, serta 5 rumus indikator SKDN.",
    "examiners": [
      "dr. Cindra"
    ],
    "highYield": true,
    "accent": "#ea580c",
    "duration": 101.5,
    "videoSrc": "videos/v05-posyandu-skdn.mp4",
    "posterSrc": "videos/posters/v05-posyandu-skdn.jpg",
    "vttSrc": "videos/vtt/v05-posyandu-skdn.vtt",
    "docLinks": [
      {
        "label": "High Yield Topik 4 & 5",
        "href": "#/doc/lisan-hy"
      },
      {
        "label": "Rumus SKDN Lengkap",
        "href": "#/rumus/skdn"
      },
      {
        "label": "Bank Soal dr. Cindra",
        "href": "#/doc/lisan-banksoal"
      }
    ],
    "segments": [
      {
        "id": "s1",
        "label": "Pembuka Posyandu & SKDN",
        "layout": "title",
        "start": 0.75,
        "end": 14.87,
        "points": [
          "Syarat & Strata",
          "Alur 5 Meja Detail",
          "5 Rumus SKDN"
        ]
      },
      {
        "id": "s2",
        "label": "Syarat Pembentukan & Strata Posyandu",
        "layout": "cards",
        "start": 14.87,
        "end": 28.41,
        "points": [
          "Dari & Oleh Masyarakat — Inisiatif warga desa/RW melalui musyawarah masyarakat desa (MMD) dengan dukungan kepala desa",
          "Minimal 5 Kader Terlatih — Memiliki minimal 5 orang kader tetap yang siap melayani rutin setiap bulan di 5 meja",
          "Sasaran ~100 Balita — Melayani sekitar 80–120 balita atau setingkat 1 RW/dusun dengan lokasi mudah dijangkau",
          "4 Tingkat Kemandirian — Pratama → Madya → Purnama → Mandiri (dinilai dari frekuensi timbang, jumlah kader, D/S, program & dana sehat)"
        ]
      },
      {
        "id": "s3",
        "label": "Alur Lengkap 5 Meja Posyandu",
        "layout": "diagram",
        "start": 28.41,
        "end": 45.87,
        "points": [
          "Meja 1 Pendaftaran (Kader): catat identitas ibu-balita/sasaran baru, verifikasi buku KIA/KMS, isi register & beri kartu antre",
          "Meja 2 Penimbangan (Kader): ukur berat badan (dacin/timbangan injak/baby scale), panjang/tinggi badan & lingkar lengan/kepala",
          "Meja 3 Pencatatan (Kader): plot titik berat ke kurva KMS, tentukan status N (naik) atau T (tidak naik), catat ke buku KIA",
          "Meja 4 Penyuluhan (Kader): konseling gizi/PMT, ASI eksklusif, oralit diare, rujuk jika BGM atau 2T",
          "Meja 5 Pelayanan Nakes (Bidan/Dokter/Perawat): imunisasi, Vitamin A, KB, TTD, serta pemeriksaan fisik ibu (tensi, TFU, DJJ) & anak (suhu, sesak, konjungtiva pucat, tanda bahaya)"
        ]
      },
      {
        "id": "s4",
        "label": "Rumus & Makna Indikator SKDN",
        "layout": "formula",
        "start": 45.87,
        "end": 61.08,
        "points": [
          "K/S (Cakupan)  |  D/S (Partisipasi ≥80%)  |  N/D (Keberhasilan)  |  N/S (Efektivitas)",
          "S & K: S = Semua balita di wilayah Posyandu; K = Balita yang sudah memiliki KMS / Buku KIA (K/S)",
          "D / S: Balita yang Datang ditimbang dibagi Semua balita → ukur tingkat partisipasi masyarakat",
          "N / D: Balita yang Naik berat badannya (sesuai KBM) dibagi yang Datang → ukur keberhasilan penyuluhan/gizi"
        ]
      },
      {
        "id": "s5",
        "label": "Quiz Cepat: Meja Posyandu & SKDN",
        "layout": "quiz",
        "start": 61.08,
        "end": 87.8,
        "points": [
          "Di Posyandu Mawar ada 100 balita (S=100), 90 punya KMS (K=90), 75 datang ditimbang (D=75), dan 60 beratnya naik (N=60). Rasio manakah yang mengukur 'partisipasi masyarakat'?",
          "Kunci: D/S = 75% (Tingkat partisipasi masyarakat) — Partisipasi masyarakat dinilai dari persentase balita yang Datang ditimbang terhadap seluruh balita sasaran (D/S)."
        ]
      },
      {
        "id": "s6",
        "label": "Ringkasan Kunci Posyandu",
        "layout": "summary",
        "start": 87.8,
        "end": 101.5,
        "points": [
          "Meja 1–4 dikerjakan oleh KADER; Meja 5 wajib oleh TENAGA KESEHATAN (pelayanan & PF ibu-anak)",
          "Di Meja 1 jangan lupa sebut: catat identitas balita/ibu + cek buku KIA/KMS + catat register",
          "SKDN untuk Program Gizi: K/S cakupan, D/S partisipasi (target ≥80%), D/K kelangsungan, N/D keberhasilan, N/S efektivitas",
          "Era ILP: Posyandu melayani seluruh siklus hidup (ibu hamil sampai lansia), tetap berawal dari alur meja terstruktur"
        ]
      }
    ],
    "summaryBullets": [
      "Syarat Posyandu: UKBM inisiatif masyarakat, minimal 5 kader, sasaran ~100 balita per RW; 4 strata (Pratama, Madya, Purnama, Mandiri).",
      "5 Meja: (1) Pendaftaran, (2) Penimbangan & pengukuran, (3) Pencatatan/plot KMS, (4) Penyuluhan perorangan — oleh Kader; (5) Pelayanan kesehatan (imunisasi, KB, Vit A, PF ibu & balita) — oleh Nakes.",
      "SKDN (Program Gizi Balita): K/S = cakupan, D/S = partisipasi masyarakat (target ≥80%), D/K = kelangsungan, N/D = keberhasilan penimbangan, N/S = efektivitas program."
    ],
    "transcript": [
      {
        "start": 0.75,
        "end": 14.12,
        "text": "Masuk modul lima, topik kesayangan dr. Cindra meliputi syarat berdirinya posyandu, alur rinci lima meja hingga pemeriksaan fisik ibu anak, serta evaluasi gizi balita SKDN."
      },
      {
        "start": 14.87,
        "end": 27.66,
        "text": "Posyandu dibentuk lewat musyawarah warga melayani sekitar seratus balita per rukun warga, minimal lima kader terlatih, lokasi tetap, serta empat strata dari pratama sampai mandiri."
      },
      {
        "start": 28.41,
        "end": 45.07,
        "text": "Rincian lima meja, kader bertugas di meja satu pendaftaran identitas, dua penimbangan, tiga plot kurva naik atau tidak, dan empat penyuluhan, sedangkan meja lima tenaga kesehatan memberi imunisasi serta periksa fisik."
      },
      {
        "start": 45.87,
        "end": 60.33,
        "text": "Pada program gizi balita, indikator SKDN memantau dari es semua balita, ka punya buku sehat, de datang ditimbang, hingga en naik beratnya, di mana partisipasi diukur lewat de dibagi es."
      },
      {
        "start": 61.08,
        "end": 75.03,
        "text": "Saatnya kuis, dari seratus balita terdapat sembilan puluh memiliki buku catatan, tujuh puluh lima datang ditimbang, dan enam puluh naik berat badan, rasio mana yang menilai partisipasi warga?"
      },
      {
        "start": 78.53,
        "end": 87.15,
        "text": "Jawabannya B, rasio de dibagi es sebesar tujuh puluh lima persen, karena mengukur keaktifan warga hadir menimbang."
      },
      {
        "start": 87.8,
        "end": 100.6,
        "text": "Kunci jawab lancar di depan penguji, pastikan memisahkan meja satu sampai empat oleh kader dari meja lima oleh tenaga kesehatan, serta hafalkan arti tiap rasio SKDN."
      }
    ],
    "interactiveQuiz": [
      {
        "examiner": "dr. Cindra",
        "q": "Pada pelayanan Posyandu konvensional, di meja ke berapakah plot berat badan ke grafik KMS dan penentuan status N (naik) / T (tidak naik) dilakukan?",
        "options": [
          "Meja 1 (Pendaftaran)",
          "Meja 2 (Penimbangan)",
          "Meja 3 (Pencatatan)",
          "Meja 4 (Penyuluhan)"
        ],
        "answer": 2,
        "explain": "Meja 2 melakukan penimbangan BB dan pengukuran, lalu Meja 3 memindahkan angka ke kurva KMS dan menentukan status N/T."
      },
      {
        "examiner": "dr. Cindra",
        "q": "Pemeriksaan fisik ibu hamil (tekanan darah, tinggi fundus uteri, DJJ) dan penilaian derajat dehidrasi balita di Posyandu dilakukan di...",
        "options": [
          "Meja 1 oleh ketua kader",
          "Meja 4 saat penyuluhan kelompok",
          "Meja 5 oleh tenaga kesehatan (bidan/perawat/dokter)",
          "Tidak dilakukan sama sekali di Posyandu"
        ],
        "answer": 2,
        "explain": "Meja 5 merupakan pos layanan medis oleh tenaga kesehatan untuk imunisasi, KB, ANC ringkas, serta pemeriksaan fisik ibu dan anak."
      },
      {
        "examiner": "dr. Cindra",
        "q": "Jika rasio N/D rendah (hanya 45% anak yang ditimbang mengalami kenaikan BB), langkah evaluasi utama Puskesmas adalah memperbaiki kualitas...",
        "options": [
          "Pencetakan kartu pendaftaran di Meja 1",
          "Meja 4 (konseling gizi/ASI/PMT) dan skrining penyakit penyerta (diare, ISPA, TB)",
          "Strata kelengkapan kursi Posyandu",
          "Penghitungan ulang luas wilayah kecamatan"
        ],
        "answer": 1,
        "explain": "N/D mengukur keberhasilan intervensi gizi & kesehatan. Rendahnya N/D menunjukkan perlunya konseling gizi efektif, PMT, atau pelacakan infeksi penyerta."
      }
    ]
  },
  {
    "id": "v06-kms-stunting-gizi",
    "num": 6,
    "title": "KMS, Stunting, Roleplay Penyuluhan & Mikronutrien",
    "shortTitle": "KMS, Stunting & Gizi",
    "subtitle": "Sumbu & cara membaca KMS, jebakan 'apakah KMS mengukur stunting?', definisi TB/U <-2 SD, roleplay edukasi ibu, plus Fe, Vitamin A & Yodium.",
    "examiners": [
      "dr. Ivone"
    ],
    "highYield": true,
    "accent": "#16a34a",
    "duration": 99.18,
    "videoSrc": "videos/v06-kms-stunting-gizi.mp4",
    "posterSrc": "videos/posters/v06-kms-stunting-gizi.jpg",
    "vttSrc": "videos/vtt/v06-kms-stunting-gizi.vtt",
    "docLinks": [
      {
        "label": "High Yield Topik 5 & 14",
        "href": "#/doc/lisan-hy"
      },
      {
        "label": "Catatan Lengkap §Gizi",
        "href": "#/doc/lisan-lengkap"
      },
      {
        "label": "Bank Soal dr. Ivone",
        "href": "#/doc/lisan-banksoal"
      }
    ],
    "segments": [
      {
        "id": "s1",
        "label": "Pembuka KMS & Stunting",
        "layout": "title",
        "start": 0.75,
        "end": 13.87,
        "points": [
          "Kartu Menuju Sehat",
          "TB/U < -2 SD WHO",
          "Fe, Vit A & Yodium"
        ]
      },
      {
        "id": "s2",
        "label": "Anatomi Grafik KMS & Syarat Anak Sehat",
        "layout": "diagram",
        "start": 13.87,
        "end": 28.03,
        "points": [
          "Kepanjangan: Kartu Menuju Sehat (ada untuk Laki-laki biru & Perempuan pink, usia 0–60 bulan)",
          "Sumbu X (mendatar) = Umur anak (bulan) | Sumbu Y (tegak) = Berat Badan (kilogram)",
          "Syarat anak gizi baik/sehat: kurva BB naik (N) mengikuti pita hijau, mencapai Kenaikan Berat Badan Minimal (KBM), tidak memotong garis ke bawah & tidak di Bawah Garis Merah (BGM)"
        ]
      },
      {
        "id": "s3",
        "label": "Jebakan Penguji: KMS vs Stunting!",
        "layout": "compare",
        "start": 28.03,
        "end": 42.65,
        "points": [
          "KMS (Indeks BB/U): Hanya menilai Berat Badan menurut Umur (gizi kurang/buruk akut); Anak pendek tapi gemuk bisa tampak 'normal' di pita hijau KMS!",
          "STUNTING (Indeks TB/U atau PB/U): Gagal tumbuh akibat kurang gizi KRONIS + infeksi berulang di 1000 HPK; Diukur dengan Panjang Badan (<2 thn) atau Tinggi Badan (≥2 thn)"
        ]
      },
      {
        "id": "s4",
        "label": "Roleplay Penyuluhan Stunting & Mikronutrien",
        "layout": "roleplay",
        "start": 42.65,
        "end": 59.21,
        "points": [
          "Ibu Balita: Dok, anak saya beratnya naik di KMS, pendek sedikit kan keturunan orang tuanya...",
          "Dokter Muda: Ibu, pendek akibat stunting bukan sekadar keturunan, melainkan kurang gizi kronis & infeksi berulang. Mari perbanyak protein hewani (telur, ikan, daging), ASI/MP-ASI cukup, jaga sanitasi, dan rutin ukur tinggi badan di Posyandu.",
          "Vitamin A: Kapsul BIRU (6–11 bln, 100.000 IU, 1×/thn) & Kapsul MERAH (12–59 bln, 200.000 IU, Feb & Agt)",
          "Fe (Tablet Tambah Darah): minimal 90 tablet untuk ibu hamil & rutin 1×/minggu remaja putri cegah anemia",
          "Yodium: garam beryodium 30–80 ppm mencegah gondok (GAKY) dan gangguan perkembangan otak janin"
        ]
      },
      {
        "id": "s5",
        "label": "Quiz Cepat: KMS, Stunting & Vitamin A",
        "layout": "quiz",
        "start": 59.21,
        "end": 83.97,
        "points": [
          "Seorang bayi berusia 9 bulan datang ke Posyandu pada bulan Agustus. Dosis kapsul Vitamin A apa yang harus diberikan di Meja 5?",
          "Kunci: Kapsul Biru dosis 100.000 IU — Bayi usia 6–11 bulan mendapat 1× kapsul Biru 100.000 IU; balita usia 12–59 bulan mendapat kapsul Merah 200.000 IU setiap Februari dan Agustus."
        ]
      },
      {
        "id": "s6",
        "label": "Checklist Jawab Stunting & Gizi",
        "layout": "summary",
        "start": 83.97,
        "end": 99.18,
        "points": [
          "KMS = Kartu Menuju Sehat (X = umur bulan, Y = BB kg), syarat sehat = kurva N ikuti pita hijau & ≥ KBM",
          "Stunting = gagal tumbuh kronis + infeksi berulang 1000 HPK, diukur TB/U atau PB/U (< -2 SD WHO)",
          "Roleplay stunting: empati → singkirkan mitos genetik → protein hewani + MP-ASI + sanitasi + timbang/ukur rutin",
          "Ingat dosis Vitamin A (Biru 100rb 6–11 bln vs Merah 200rb 12–59 bln), Fe TTD, & garam beryodium"
        ]
      }
    ],
    "summaryBullets": [
      "KMS (Kartu Menuju Sehat): Sumbu X = Umur (bulan), Sumbu Y = Berat Badan (kg). Syarat anak sehat: BB naik ikuti pita hijau, capai KBM, tidak BGM.",
      "KMS TIDAK dapat mengukur stunting (hanya BB/U). Stunting diukur menggunakan TB/U atau PB/U < -2 SD standar WHO (kurang gizi kronis + infeksi berulang 1000 HPK).",
      "Mikronutrien: Vit A Biru 100.000 IU (6–11 bln) & Merah 200.000 IU (12–59 bln, Feb & Agt); Fe minimal 90 tablet ibu hamil; garam beryodium cegah GAKY."
    ],
    "transcript": [
      {
        "start": 0.75,
        "end": 13.12,
        "text": "Di modul enam kita bahas topik andalan dr. Ivone tentang tumbuh kembang balita, meliputi membaca kartu menuju sehat, mengapa tidak mengukur stunting, serta peran mikronutrien penting."
      },
      {
        "start": 13.87,
        "end": 27.28,
        "text": "Pada kartu menuju sehat, sumbu mendatar adalah umur bulan dan sumbu tegak adalah berat badan kilogram, anak sehat jika grafiknya naik ikuti pita hijau, capai kenaikan minimal, bukan di bawah garis merah."
      },
      {
        "start": 28.03,
        "end": 41.9,
        "text": "Waspadai jebakan penguji, kartu menuju sehat tidak mengukur stunting karena hanya memplot berat badan per umur, sedangkan stunting adalah gagal tumbuh kronis dengan tinggi badan kurang dari minus dua standar deviasi."
      },
      {
        "start": 42.65,
        "end": 58.46,
        "text": "Saat roleplay penyuluhan stunting, sampaikan empati bahwa pendek bukan sekadar keturunan, dorong protein hewani harian, jaga sanitasi, dan lengkapi mikronutrien zat besi, garam beryodium, serta Vitamin A."
      },
      {
        "start": 59.21,
        "end": 69.27,
        "text": "Kuis ujian lisan, seorang bayi berusia sembilan bulan datang ke posyandu pada bulan Agustus, kapsul Vitamin A warna dan dosis apakah yang tepat diberikan?"
      },
      {
        "start": 72.77,
        "end": 83.32,
        "text": "Jawabannya B, kapsul biru seratus ribu unit internasional untuk usia enam hingga sebelas bulan, sedangkan kapsul merah untuk usia satu sampai lima tahun."
      },
      {
        "start": 83.97,
        "end": 98.28,
        "text": "Ingat tiga poin utama, kartu menuju sehat memakai sumbu umur dan berat badan bukan untuk stunting, stunting diukur tinggi badan per umur kurang dari minus dua standar deviasi, dan edukasi protein hewani."
      }
    ],
    "interactiveQuiz": [
      {
        "examiner": "dr. Ivone",
        "q": "Mengapa grafik KMS tradisional tidak dapat dipakai sebagai alat utama penegakan diagnosis stunting?",
        "options": [
          "Karena KMS menggunakan sumbu tinggi badan per berat badan saja",
          "Karena KMS memplot Berat Badan terhadap Umur (BB/U), sedangkan stunting adalah Tinggi/Panjang Badan terhadap Umur (TB/U < -2 SD)",
          "Karena KMS hanya diperuntukkan bagi bayi usia di bawah 6 bulan",
          "Karena pita hijau pada KMS sudah merupakan batas stunting WHO"
        ],
        "answer": 1,
        "explain": "KMS menilai pertumbuhan berat badan (BB/U). Diagnosis stunting wajib mengukur PB/U (anak <2 thn) atau TB/U (anak ≥2 thn) dibandingkan standar Z-score WHO."
      },
      {
        "examiner": "dr. Ivone",
        "q": "Dua bulan berturut-turut garis grafik BB seorang balita pada KMS mendatar (T). Interpretasi paling tepat di Meja 3 adalah...",
        "options": [
          "Anak mengalami stunting berat",
          "Berat badan tidak naik sesuai KBM (status 2T) dan perlu konseling/rujukan gizi di Meja 4–5",
          "Anak sehat karena tidak berada di Bawah Garis Merah",
          "Cukup pulang tanpa tindakan karena BB tidak turun"
        ],
        "answer": 1,
        "explain": "Grafik mendatar atau menurun (gagal mencapai KBM) dikategorikan T (Tidak Naik); 2T berturut-turut wajib ditindaklanjuti konseling gizi & pelacakan infeksi/dirujuk."
      },
      {
        "examiner": "dr. Ivone",
        "q": "Dalam konseling ibu balita stunting di Puskesmas, pesan gizi paling spesifik untuk mengejar pertumbuhan linear (tinggi badan) di atas usia 6 bulan adalah...",
        "options": [
          "Menghentikan ASI secara mendadak dan mengganti dengan air tajin",
          "Mengutamakan asupan protein hewani adekuat setiap hari (telur, ikan, ayam, daging) selain ASI, sanitasi & pantau TB rutin",
          "Memberi suplemen vitamin C dosis tinggi tanpa mengubah pola makan",
          "Menunggu usia 5 tahun karena tinggi badan akan menyusul otomatis saat sekolah"
        ],
        "answer": 1,
        "explain": "Protein hewani kaya asam amino esensial dan zat besi/zink sangat krusial mencegah dan memulihkan stunting pada periode 1000 HPK."
      }
    ]
  },
  {
    "id": "v07-pak-hiperkes",
    "num": 7,
    "title": "7 Langkah Diagnosis PAK & Hiperkes",
    "shortTitle": "Diagnosis PAK & Hiperkes",
    "subtitle": "Urutan 7 Langkah Diagnosis Penyakit Akibat Kerja, alasan wajib menanya faktor individu, 2 aspek pencegahan PAK, dan ruang lingkup Hiperkes.",
    "examiners": [
      "dr. Ivone"
    ],
    "highYield": true,
    "accent": "#7c3aed",
    "duration": 100.1,
    "videoSrc": "videos/v07-pak-hiperkes.mp4",
    "posterSrc": "videos/posters/v07-pak-hiperkes.jpg",
    "vttSrc": "videos/vtt/v07-pak-hiperkes.vtt",
    "docLinks": [
      {
        "label": "High Yield Topik 6 (PAK)",
        "href": "#/doc/lisan-hy"
      },
      {
        "label": "Catatan Lengkap §PAK",
        "href": "#/doc/lisan-lengkap"
      },
      {
        "label": "Bank Soal dr. Ivone",
        "href": "#/doc/lisan-banksoal"
      }
    ],
    "segments": [
      {
        "id": "s1",
        "label": "Pembuka Penyakit Akibat Kerja",
        "layout": "title",
        "start": 0.75,
        "end": 15.7,
        "points": [
          "7 Langkah Okupasi",
          "Faktor Individu",
          "2 Aspek & Hiperkes"
        ]
      },
      {
        "id": "s2",
        "label": "Tangga 7 Langkah Diagnosis PAK",
        "layout": "diagram",
        "start": 15.7,
        "end": 31.2,
        "points": [
          "1. Tegakkan Diagnosis Klinis (anamnesis, PF, penunjang) | 2. Tentukan Pajanan di Tempat Kerja (fisik, kimia, biologi, ergonomi, psikososial)",
          "3. Buktikan Hubungan Pajanan & Diagnosis (evidence/literatur) | 4. Cek Besarnya Pajanan cukup atau tidak (durasi, dosis, NAB, APD)",
          "5. Tentukan Faktor Individu (genetik, atopi, rokok, komorbid) | 6. Singkirkan Faktor Luar Tempat Kerja (hobi, kerja sampingan)",
          "7. Tetapkan Diagnosis Okupasi: Penyakit Akibat Kerja (PAK), diperberat kerja, atau BUKAN PAK!"
        ]
      },
      {
        "id": "s3",
        "label": "Jebakan Penguji: Kenapa Tanya Faktor Individu?",
        "layout": "cards",
        "start": 31.2,
        "end": 46.23,
        "points": [
          "Kenapa Cek Faktor Individu? — Untuk memilah apakah penyakit murni dipicu pajanan kerja atau dominan karena atopi, genetik, merokok, maupun penyakit bawaan sehingga tidak salah klaim JKK!",
          "Pencegahan Medis (Pada Pekerja) — Pemeriksaan kesehatan awal (pra-kerja), berkala, dan khusus sesuai pajanan, rotasi kerja, edukasi serta kepatuhan APD",
          "Pencegahan Teknis (Lingkungan) — Hierarki pengendalian: Eliminasi → Substitusi → Rekayasa Teknik (ventilasi/perisai) → Administratif → terakhir APD",
          "Pengertian Hiperkes — Higiene Perusahaan & Kesehatan Kerja: ilmu melindungi pekerja dari bahaya lingkungan kerja agar sehat, selamat, dan produktif"
        ]
      },
      {
        "id": "s4",
        "label": "PAK vs Penyakit Terkait Kerja",
        "layout": "compare",
        "start": 46.23,
        "end": 60.84,
        "points": [
          "Penyakit Akibat Kerja (PAK): Disebabkan secara spesifik oleh pajanan di lingkungan pekerjaan; Contoh: tuli akibat bising pabrik (NIHL), asbestosis, silikosis, CTS repetitif",
          "Penyakit Terkait Kerja: Faktor di luar kerja turut dominan; kerja hanya salah satu pemicu/perberat; Contoh: Hipertensi atau DM tipe 2 yang diperberat stres kerja"
        ]
      },
      {
        "id": "s5",
        "label": "Quiz Cepat: 7 Langkah PAK & Hierarki Kontrol",
        "layout": "quiz",
        "start": 60.84,
        "end": 87.29,
        "points": [
          "Seorang pekerja tekstil datang dengan asma kronis. Setelah ditanya di Langkah 5, ia ternyata memiliki riwayat asma sejak kecil & alergi debu rumah berat sebelum bekerja. Tujuan langkah ini adalah...",
          "Kunci: Menentukan apakah faktor individu berperan dominan agar tidak salah menetapkan klaim PAK murni — Langkah 5 menilai kerentanan/faktor individu untuk membedakan PAK murni, penyakit yang diperberat kerja, atau penyakit umum non-kerja."
        ]
      },
      {
        "id": "s6",
        "label": "Ringkasan Modul 7",
        "layout": "summary",
        "start": 87.29,
        "end": 100.1,
        "points": [
          "Hafal urutan 7 Langkah PAK: Klinis → Pajanan Kerja → Hubungan → Besaran Pajanan → Faktor Individu → Faktor Luar Kerja → Diagnosis PAK",
          "Langkah 5 wajib ditanya untuk cegah misdiagnosis (pisahkan alergi/genetik/rokok vs efek pajanan)",
          "2 Aspek cegah PAK: Medis/Pekerja (MCU berkala) & Teknis/Lingkungan (Eliminasi→Substitusi→Engineering→Admin→APD)",
          "Hiperkes = Higiene Perusahaan & Kesehatan Kerja (kendalikan bahaya fisik, kimia, biologi, ergonomi, psikososial)"
        ]
      }
    ],
    "summaryBullets": [
      "7 Langkah Diagnosis PAK: (1) Klinis, (2) Pajanan tempat kerja, (3) Hubungan klinis–pajanan, (4) Besarnya pajanan, (5) Faktor individu, (6) Faktor luar tempat kerja, (7) Tetapkan PAK atau bukan.",
      "Langkah 5 (Faktor individu: atopi, genetik, merokok, komorbid) wajib ditanya untuk memilah penyebab asli agar tidak salah menetapkan klaim PAK.",
      "2 Aspek pencegahan PAK: Medis/Pekerja (MCU pra-kerja/berkala/khusus) dan Teknis/Lingkungan (Eliminasi → Substitusi → Rekayasa Teknik → Administratif → APD). Hiperkes = Higiene Perusahaan & Kesehatan Kerja."
    ],
    "transcript": [
      {
        "start": 0.75,
        "end": 14.95,
        "text": "Modul tujuh membahas materi wajib lulus dari dr. Ivone, yakni tujuh langkah diagnosis penyakit akibat kerja, alasan pentingnya faktor individu, dua aspek pencegahan, serta ruang lingkup hiperkes."
      },
      {
        "start": 15.7,
        "end": 30.4,
        "text": "Hafalkan tujuh langkah secara berurut, mulai diagnosis klinis, pajanan kerja, hubungan kausal, besaran dosis pajanan, faktor individu, faktor luar tempat kerja, lalu tetapkan diagnosis akhir."
      },
      {
        "start": 31.2,
        "end": 45.48,
        "text": "Langkah lima wajib menanyakan faktor individu agar dokter tidak salah mengklaim alergi bawaan atau merokok sebagai sakit kerja, dan pencegahannya mencakup aspek medis pekerja serta aspek teknis lingkungan."
      },
      {
        "start": 46.23,
        "end": 60.09,
        "text": "Bedakan penyakit akibat kerja yang disebabkan spesifik pajanan profesi untuk klaim jaminan kecelakaan kerja, dengan penyakit terkait kerja yang multifaktorial serta ditanggung BPJS kesehatan."
      },
      {
        "start": 60.84,
        "end": 74.36,
        "text": "Mari latihan kuis, seorang pekerja pabrik garmen mengalami serangan asma, tetapi pada langkah lima ditemukan riwayat alergi berat sejak kecil, apakah fungsi utama pertanyaan langkah lima tersebut?"
      },
      {
        "start": 77.86,
        "end": 86.64,
        "text": "Jawabannya B, memastikan apakah faktor individu berperan dominan sebelum menetapkan sakit akibat kerja agar klaimnya tepat."
      },
      {
        "start": 87.29,
        "end": 99.2,
        "text": "Mantapkan hafalan tujuh langkah diagnosis secara urut beserta hierarki pengendalian dari eliminasi hingga alat pelindung diri sebagai pilihan paling akhir dalam aspek teknis hiperkes."
      }
    ],
    "interactiveQuiz": [
      {
        "examiner": "dr. Ivone",
        "q": "Langkah ke-4 dalam 7 Langkah Diagnosis Penyakit Akibat Kerja menilai tentang...",
        "options": [
          "Riwayat alergi dan kebiasaan merokok pekerja",
          "Apakah besaran/dosis & lama pajanan di tempat kerja cukup untuk menimbulkan penyakit tersebut",
          "Hobi berkebun dan aktivitas pekerja di rumah",
          "Diagnosis banding penyakit infeksi di Puskesmas"
        ],
        "answer": 1,
        "explain": "Langkah 4 mengevaluasi cukup tidaknya besar pajanan secara kuantitatif (kadar di atas NAB, lama pajanan) maupun kualitatif (cara kerja, penggunaan APD)."
      },
      {
        "examiner": "dr. Ivone",
        "q": "Dalam hierarki pengendalian bahaya PAK (aspek teknis Hiperkes), langkah perlindungan yang paling efektif sekaligus paling atas adalah...",
        "options": [
          "Mengwajibkan masker kain bagi seluruh karyawan (APD)",
          "Mengurangi jam lembur karyawan (Administratif)",
          "Eliminasi sumber bahaya seluruhnya atau Substitusi dengan bahan lebih aman",
          "Memberi tunjangan uang susu tiap minggu"
        ],
        "answer": 2,
        "explain": "Urutan hierarki efektivitas pengendalian: Eliminasi > Substitusi > Rekayasa Teknik > Pengendalian Administratif > APD (paling akhir)."
      },
      {
        "examiner": "dr. Ivone",
        "q": "Seorang pekerja bengkel mengecat mobil di tempat kerja dan juga membuka jasa cat motor di rumahnya tanpa masker. Hal ini digali pada langkah ke...",
        "options": [
          "Langkah 2 — Identifikasi pajanan di tempat kerja",
          "Langkah 5 — Faktor individu",
          "Langkah 6 — Faktor lain di luar tempat kerja",
          "Langkah 7 — Penetapan PAK"
        ],
        "answer": 2,
        "explain": "Pekerjaan sampingan, hobi, maupun paparan polutan rumah tangga digali pada Langkah 6 (faktor di luar pekerjaan utama)."
      }
    ]
  },
  {
    "id": "v08-bpjs-sjsn",
    "num": 8,
    "title": "BPJS Kesehatan, BPJS Ketenagakerjaan & Sistem Pembiayaan",
    "shortTitle": "BPJS Kes & TK",
    "subtitle": "UU SJSN & tanggal lahir operasional BPJS Kes vs TK, 5 program BPJS TK (dan siapa yang membayar/tercover), plus pembiayaan Kapitasi vs INA-CBGs.",
    "examiners": [
      "dr. Ivone",
      "dr. Cindra"
    ],
    "highYield": true,
    "accent": "#0369a1",
    "duration": 105.13,
    "videoSrc": "videos/v08-bpjs-sjsn.mp4",
    "posterSrc": "videos/posters/v08-bpjs-sjsn.jpg",
    "vttSrc": "videos/vtt/v08-bpjs-sjsn.vtt",
    "docLinks": [
      {
        "label": "High Yield Topik 7 (BPJS/SJSN)",
        "href": "#/doc/lisan-hy"
      },
      {
        "label": "Catatan Lengkap §BPJS",
        "href": "#/doc/lisan-lengkap"
      },
      {
        "label": "Bank Soal dr. Ivone #1–#3",
        "href": "#/doc/lisan-banksoal"
      }
    ],
    "segments": [
      {
        "id": "s1",
        "label": "Pembuka Jaminan Sosial Nasional",
        "layout": "title",
        "start": 0.75,
        "end": 15.84,
        "points": [
          "1 Jan 2014 vs 1 Jul 2015",
          "5 Program BPJS TK",
          "Kapitasi & INA-CBGs"
        ]
      },
      {
        "id": "s2",
        "label": "Landasan SJSN & Pembiayaan JKN",
        "layout": "diagram",
        "start": 15.84,
        "end": 30.64,
        "points": [
          "UU SJSN No. 40/2004 (payung jaminan sosial) & UU BPJS No. 24/2011; BPJS Kes beroperasi 1 Januari 2014; BPJS TK penuh 1 Juli 2015",
          "FKTP (Puskesmas/Klinik Pratama): dibayar via KAPITASI (tarif tetap di muka per peserta terdaftar/bulan) + Non-Kapitasi (ANC, persalinan, KB MKJP)",
          "FKRTL (Rumah Sakit rujukan): dibayar via INA-CBGs (tarif paket berdasarkan kelompok diagnosis & tindakan medis)"
        ]
      },
      {
        "id": "s3",
        "label": "5 Program BPJS Ketenagakerjaan & Siapa Membiayai",
        "layout": "cards",
        "start": 30.64,
        "end": 47.66,
        "points": [
          "Jaminan Kecelakaan Kerja — Iuran murni Pemberi Kerja. KLAIM PENYAKIT AKIBAT KERJA (PAK) MASUK SINI!",
          "Kematian & Hari Tua — JKM dibayar pemberi kerja; JHT tabungan iuran patungan pemberi kerja + pekerja",
          "Pensiun & Kehilangan Kerja — JP patungan berkala; JKP rekomposisi iuran & APBN khusus peserta pekerja formal (PU)",
          "Tidak Semua Cover 5 Program! — Pekerja informal/BPU hanya mendapat JKK, JKM & opsional JHT (bukan JP atau JKP!)"
        ]
      },
      {
        "id": "s4",
        "label": "Dijamin vs Tidak Dijamin BPJS Kesehatan",
        "layout": "compare",
        "start": 47.66,
        "end": 63.1,
        "points": [
          "Dijamin BPJS Kesehatan: Pelayanan promotif, preventif, kuratif & rehabilitatif (termasuk PROLANIS); ANC, persalinan, KB, imunisasi dasar, rawat jalan & inap berjenjang",
          "TIDAK Dijamin (Dikecualikan): Tanpa prosedur rujukan (kecuali gawat darurat sejati!) atau luar faskes PKS; Tujuan estetika/kosmetik, meratakan gigi estetis, general MCU sukarela"
        ]
      },
      {
        "id": "s5",
        "label": "Quiz Cepat: BPJS Kesehatan & Ketenagakerjaan",
        "layout": "quiz",
        "start": 63.1,
        "end": 89.64,
        "points": [
          "Seorang pekerja pabrik formal resmi terdiagnosis Penyakit Akibat Kerja (tuli akibat bising pabrik). Melalui program manakah klaim kompensasi dan pengobatannya ditanggung?",
          "Kunci: Jaminan Kecelakaan Kerja (JKK) BPJS Ketenagakerjaan — PAK dan kecelakaan kerja ditanggung oleh program JKK BPJS Ketenagakerjaan (iuran pemberi kerja), sehingga dikecualikan dari JKN kecuali belum terdaftar."
        ]
      },
      {
        "id": "s6",
        "label": "Ringkasan Kunci JKN & SJSN",
        "layout": "summary",
        "start": 89.64,
        "end": 105.13,
        "points": [
          "Gunakan istilah 'Pembiayaan kesehatan' (sistem asuransi sosial berkesinambungan), BUKAN pembayaran per kedatangan",
          "FKTP/Puskesmas = Kapitasi (per jiwa/bulan) + Non-kapitasi | RS/FKRTL = tarif paket INA-CBGs",
          "BPJS Kes beroperasi 1 Jan 2014; BPJS TK penuh 1 Jul 2015 dengan 5 program (JKK, JKM, JHT, JP, JKP)",
          "PAK diklaim ke JKK (dibayar pemberi kerja); pekerja informal BPU hanya dapat JKK, JKM (±JHT)"
        ]
      }
    ],
    "summaryBullets": [
      "BPJS Kesehatan (beroperasi 1 Jan 2014) merupakan sistem PEMBIAYAAN berbasis asuransi sosial (bukan pembayaran out-of-pocket): Kapitasi & non-kapitasi di FKTP/PKM, INA-CBGs di RS.",
      "BPJS Ketenagakerjaan (beroperasi penuh 1 Jul 2015) punya 5 program: JKK (tempat klaim PAK, dibayar pemberi kerja), JKM, JHT, JP, dan JKP. Pekerja informal (BPU) tidak otomatis tercakup kelimanya (tidak ikut JP/JKP).",
      "Dasar hukum: UU SJSN No. 40/2004 dan UU BPJS No. 24/2011."
    ],
    "transcript": [
      {
        "start": 0.75,
        "end": 15.09,
        "text": "Di modul delapan kita pelajari tuntas pertanyaan dr. Ivone dan dr. Cindra tentang jaminan sosial, tanggal operasional kedua badan, lima program ketenagakerjaan, serta sistem pembiayaan kapitasi."
      },
      {
        "start": 15.84,
        "end": 29.89,
        "text": "BPJS kesehatan beroperasi sejak satu Januari dua ribu empat belas sebagai sistem pembiayaan bukan pembayaran jasa langsung, memakai dana kapitasi di puskesmas serta tarif paket INA-CBGs di rumah sakit."
      },
      {
        "start": 30.64,
        "end": 46.87,
        "text": "Badan ketenagakerjaan beroperasi penuh satu Juli dua ribu lima belas dengan lima program, kecelakaan kerja untuk sakit kerja, kematian, hari tua, pensiun, dan kehilangan kerja, khusus pekerja informal tidak otomatis menerima kelimanya."
      },
      {
        "start": 47.66,
        "end": 62.35,
        "text": "Layanan yang dikecualikan BPJS kesehatan meliputi tindakan tanpa rujukan kecuali gawat darurat, prosedur kosmetik, cek kesehatan sukarela tanpa indikasi, serta kecelakaan kerja yang ditanggung jaminan kerja."
      },
      {
        "start": 63.1,
        "end": 76.85,
        "text": "Sekarang kuis ujian lisan, seorang pekerja pabrik resmi terdiagnosis tuli akibat bising mesin sesuai tujuh langkah diagnosis kerja, program jaminan sosial manakah yang menanggung klaim pengobatannya?"
      },
      {
        "start": 80.35,
        "end": 88.99,
        "text": "Jawabannya C, jaminan kecelakaan kerja pada BPJS ketenagakerjaan yang iurannya dibayarkan penuh oleh pemberi kerja."
      },
      {
        "start": 89.64,
        "end": 104.23,
        "text": "Hafalkan kata kunci penentu nilai penuh, BPJS memakai sistem pembiayaan kapitasi di puskesmas dan INA-CBGs di rumah sakit, serta jaminan kecelakaan kerja untuk klaim penyakit akibat kerja."
      }
    ],
    "interactiveQuiz": [
      {
        "examiner": "dr. Ivone",
        "q": "Bagaimana mekanisme pembiayaan utama layanan poli rawat jalan reguler di Puskesmas (FKTP) oleh BPJS Kesehatan?",
        "options": [
          "Fee-for-service berdasarkan jumlah resep obat yang keluar",
          "Sistem Kapitasi (dibayar di muka per peserta terdaftar per bulan, sakit atau sehat)",
          "Sistem tarif paket INA-CBGs per diagnosis",
          "Pasien membayar tunai lalu diganti melalui klaim tahunan"
        ],
        "answer": 1,
        "explain": "FKTP (Puskesmas/Klinik Pratama) dibayar di muka setiap bulan lewat dana Kapitasi berdasarkan jumlah jiwa terdaftar, ditambah klaim Non-Kapitasi (ANC/persalinan/KB/Prolanis tertentu)."
      },
      {
        "examiner": "dr. Ivone",
        "q": "Tanggal berapakah BPJS Kesehatan dan BPJS Ketenagakerjaan masing-masing mulai beroperasi penuh?",
        "options": [
          "BPJS Kesehatan 17 Agustus 2013 & BPJS TK 1 Januari 2014",
          "BPJS Kesehatan 1 Januari 2014 & BPJS TK penuh 1 Juli 2015",
          "Keduanya serentak pada 24 November 2011",
          "BPJS Kesehatan 1 Juli 2015 & BPJS TK 1 Januari 2016"
        ],
        "answer": 1,
        "explain": "UU BPJS No. 24/2011 ditetapkan 25 Nov 2011; BPJS Kesehatan beroperasi 1 Januari 2014 dan BPJS TK (eks Jamsostek) beroperasi penuh 1 Juli 2015."
      },
      {
        "examiner": "dr. Ivone",
        "q": "Manakah pernyataan yang TEPAT mengenai pekerja sektor informal (Bukan Penerima Upah / BPU) pada kepesertaan BPJS Ketenagakerjaan?",
        "options": [
          "Otomatis terlindungi seluruh 5 program (JKK, JKM, JHT, JP, JKP)",
          "Hanya mengikuti JKK dan JKM (serta opsional JHT), tidak mendapat program JP dan JKP",
          "Sama sekali tidak diperbolehkan mendaftar BPJS Ketenagakerjaan",
          "Seluruh iurannya otomatis dibayar oleh pemerintah daerah"
        ],
        "answer": 1,
        "explain": "JP (Jaminan Pensiun) dan JKP (Jaminan Kehilangan Pekerjaan) hanya berlaku bagi pekerja formal Penerima Upah (PU). Pekerja BPU mengikuti JKK, JKM, dan opsional JHT."
      }
    ]
  },
  {
    "id": "v09-demografi-statistik",
    "num": 9,
    "title": "Piramida Penduduk, Bonus Demografi & Statistik Vital",
    "shortTitle": "Demografi & Statistik",
    "subtitle": "3 jenis piramida & ketakutan ageing population Indonesia, baca grafik & rumus ASFR/ASDR/IMR/CFR, plus jebakan Insidensi vs Prevalensi hari ini.",
    "examiners": [
      "dr. Ivone",
      "dr. Cindra"
    ],
    "highYield": true,
    "accent": "#9333ea",
    "duration": 103.39,
    "videoSrc": "videos/v09-demografi-statistik.mp4",
    "posterSrc": "videos/posters/v09-demografi-statistik.jpg",
    "vttSrc": "videos/vtt/v09-demografi-statistik.vtt",
    "docLinks": [
      {
        "label": "High Yield Topik 13",
        "href": "#/doc/lisan-hy"
      },
      {
        "label": "Kalkulator & Rumus Statistik Vital",
        "href": "#/rumus/asfr"
      },
      {
        "label": "Bank Soal dr. Ivone & dr. Cindra",
        "href": "#/doc/lisan-banksoal"
      }
    ],
    "segments": [
      {
        "id": "s1",
        "label": "Pembuka Demografi & Epidemiologi",
        "layout": "title",
        "start": 0.75,
        "end": 15.24,
        "points": [
          "3 Piramida Penduduk",
          "ASFR, ASDR & IMR",
          "Insidensi vs Prevalensi"
        ]
      },
      {
        "id": "s2",
        "label": "3 Bentuk Piramida & Ketakutan Indonesia",
        "layout": "diagram",
        "start": 15.24,
        "end": 31.71,
        "points": [
          "Ekspansif (Muda / Segitiga alas lebar): kelahiran & kematian tinggi, pertumbuhan cepat (negara berkembang)",
          "Stasioner (Dewasa / Granat merata bawah–tengah): angka kelahiran ≈ kematian, pertumbuhan penduduk nol (penduduk usia produktif & lansia seimbang)",
          "Konstruktif (Tua / Nisan alas sempit): kelahiran sangat rendah, usia lansia membengkak (contoh Jepang/Eropa)",
          "Ketakutan Indonesia: Bonus Demografi (rasio ketergantungan rendah) berakhir menjadi 'Ageing Population' — menua sebelum kaya/produktif!"
        ]
      },
      {
        "id": "s3",
        "label": "Rumus Statistik Vital Wajib Hafal",
        "layout": "formula",
        "start": 31.71,
        "end": 44.74,
        "points": [
          "ASFR = (Lahir Ibu Umur X / Wanita Umur X) × 1.000   |   ASDR = (Mati Klp X / Penduduk Klp X) × 1.000",
          "CBR & CDR: Kasar: (Lahir atau Mati total / Penduduk pertengahan tahun) × 1.000",
          "ASFR & TFR: ASFR per kelompok umur 5-tahunan ibu (15–49); TFR = 5 × Σ ASFR / 1.000",
          "IMR & CFR: IMR = (Mati bayi <1 thn / Lahir Hidup) × 1.000; CFR = (Mati krn penyakit X / Kasus X) × 100%"
        ]
      },
      {
        "id": "s4",
        "label": "Jebakan dr. Cindra: Insidensi vs Prevalensi Hari Ini",
        "layout": "compare",
        "start": 44.74,
        "end": 60.56,
        "points": [
          "Insidensi (Hanya Kasus BARU): Jumlah KASUS BARU yang muncul pada periode waktu tertentu; Penyebut: hanya populasi berisiko (yang belum sakit sebelumnya)",
          "Prevalensi (LAMA + BARU): Total seluruh kasus aktif (kasus LAMA yang masih sakit + kasus BARU); Penyebut: total seluruh penduduk pada titik/periode waktu itu"
        ]
      },
      {
        "id": "s5",
        "label": "Quiz Cepat: ASDR & Prevalensi",
        "layout": "quiz",
        "start": 60.56,
        "end": 89.1,
        "points": [
          "Di Kecamatan A ada 400 penderita Hipertensi lama yang masih berobat. Hari ini di poli Puskesmas terdiagnosis 10 orang penderita Hipertensi baru dari 10.000 warga. Berapakah angka INSIDENSI hari ini?",
          "Kunci: 10 kasus baru dari populasi berisiko (9.600 penduduk bebas HT) — Insidensi hanya menghitung 10 kasus BARU dan penyebutnya adalah populasi berisiko yang belum sakit (10.000 − 400 = 9.600). Sedangkan 410/10.000 adalah Prevalensi titik hari ini."
        ]
      },
      {
        "id": "s6",
        "label": "Ringkasan Demografi & Statistik",
        "layout": "summary",
        "start": 89.1,
        "end": 103.39,
        "points": [
          "Piramida Stasioner = fertilitas & mortalitas rendah/seimbang → pertumbuhan penduduk mendekati nol",
          "Ketakutan Indonesia: puncak Bonus Demografi berlalu → masuk Ageing Population sebelum sejahtera",
          "ASFR/ASDR wajib pakai penyebut kelompok umur spesifik X dikali 1.000; CFR pakai kasus penyakit X dikali 100%",
          "Insidensi = kasus BARU saja (/populasi berisiko); Prevalensi = kasus LAMA + BARU (/total penduduk)"
        ]
      }
    ],
    "summaryBullets": [
      "3 Piramida: Ekspansif (muda/tumbuh), Stasioner (seimbang/tumbuh nol), Konstruktif (tua/menyusut). Ketakutan Indonesia pasca-Bonus Demografi adalah ageing population sebelum menjadi negara maju.",
      "Rumus Statistik Vital: ASFR = (lahir hidup ibu umur X / wanita umur X) × 1.000; ASDR = (mati kelompok X / penduduk kelompok X) × 1.000; CFR = (mati / kasus) × 100%.",
      "Insidensi = kasus BARU / populasi berisiko; Prevalensi = (kasus LAMA + BARU) / total populasi (P = I × D)."
    ],
    "transcript": [
      {
        "start": 0.75,
        "end": 14.49,
        "text": "Selamat datang di modul sembilan, dr. Ivone kerap menguji baca piramida penduduk dan bonus demografi, sementara dr. Cindra suka mengecek rumus angka spesifik serta perbedaan insidensi dan prevalensi."
      },
      {
        "start": 15.24,
        "end": 30.91,
        "text": "Tiga bentuk piramida meliputi ekspansif bermakna lahir tinggi, stasioner bermakna lahir mati seimbang pertumbuhan nol, serta konstruktif penduduk tua dominan, ketakutan Indonesia ialah menua sebelum kaya pasca bonus demografi."
      },
      {
        "start": 31.71,
        "end": 43.99,
        "text": "Saat membaca grafik untuk menghitung angka kelahiran atau kematian spesifik umur, selalu bagi kejadian pada kelompok usia tertentu dengan jumlah penduduk kelompok usia tersebut lalu kalikan seribu."
      },
      {
        "start": 44.74,
        "end": 59.81,
        "text": "Jangan terjebak pertanyaan insidensi hari ini versus prevalensi hari ini, insidensi hanya menghitung kasus baru pada penduduk berisiko, sedangkan prevalensi menjumlahkan seluruh kasus lama dan baru yang masih sakit."
      },
      {
        "start": 60.56,
        "end": 74.79,
        "text": "Waktunya kuis, ada empat ratus pasien hipertensi lama di kecamatan berpenduduk sepuluh ribu jiwa dan hari ini muncul sepuluh pasien baru, berapakah pembilang serta penyebut untuk angka insidensi hari ini?"
      },
      {
        "start": 78.29,
        "end": 88.45,
        "text": "Jawabannya C, pembilangnya hanya sepuluh kasus baru dan penyebutnya sembilan ribu enam ratus penduduk yang belum sakit, bukan seluruh sepuluh ribu jiwa."
      },
      {
        "start": 89.1,
        "end": 102.49,
        "text": "Ingat tiga poin utama modul sembilan, arti piramida stasioner beserta bahaya populasi menua, rumus angka spesifik per seribu penduduk kelompok tersebut, dan insidensi hanya untuk kasus baru."
      }
    ],
    "interactiveQuiz": [
      {
        "examiner": "dr. Ivone",
        "q": "Apa kekhawatiran demografi terbesar Indonesia setelah fase Bonus Demografi berakhir di sekitar tahun 2035–2045?",
        "options": [
          "Ledakan angka kelahiran bayi melampaui kapasitas sekolah dasar",
          "Terjadinya Ageing Population (beban lansia tinggi & PTM berat) sebelum pendapatan per kapita cukup tinggi ('getting old before getting rich')",
          "Piramida penduduk kembali ke bentuk ekspansif dengan alas sangat lebar",
          "Rasio ketergantungan menurun hingga nol persen secara permanen"
        ],
        "answer": 1,
        "explain": "Jika usia produktif saat Bonus Demografi gagal diserap lapangan kerja berkualitas, Indonesia akan menanggung beban populasi lansia dan penyakit degeneratif tanpa modal tabungan nasional cukup."
      },
      {
        "examiner": "dr. Ivone",
        "q": "Untuk menghitung ASFR (Age-Specific Fertility Rate) kelompok wanita usia 25–29 tahun di suatu kecamatan, pembilang dan penyebutnya berturut-turut adalah...",
        "options": [
          "Total lahir hidup seluruh ibu dibagi total penduduk kecamatan × 1.000",
          "Jumlah lahir hidup dari ibu usia 25–29 thn dibagi jumlah seluruh wanita usia 25–29 thn × 1.000",
          "Jumlah kehamilan semua wanita dibagi wanita usia 15–49 thn × 100%",
          "Jumlah bayi meninggal usia 0–1 tahun dibagi lahir hidup × 1.000"
        ],
        "answer": 1,
        "explain": "ASFR selalu memfokuskan lahir hidup pada rentang umur ibu X terhadap populasi wanita di rentang umur X yang sama dikali 1.000."
      },
      {
        "examiner": "dr. Cindra",
        "q": "Rumus ASDR (Age-Specific Death Rate) pada penduduk usia 60–64 tahun dikalikan dengan konstanta...",
        "options": [
          "100%",
          "1.000",
          "10.000",
          "100.000"
        ],
        "answer": 1,
        "explain": "CDR, CBR, GFR, ASFR, ASDR, dan IMR menggunakan konstanta per 1.000, sedangkan MMR/AKI dan CNR menggunakan per 100.000."
      }
    ]
  },
  {
    "id": "v10-tb-p2m-klb",
    "num": 10,
    "title": "TB (CDR, CNR, TSR), DBD (3M+), KLB vs Wabah & P2M",
    "shortTitle": "TB, DBD & KLB/Wabah",
    "subtitle": "Rumus CDR, CNR & TSR ≥90% sebagai indikator keberhasilan TB, 3 level pencegahan TB/DBD, surveilans P2M, plus KLB vs Wabah.",
    "examiners": [
      "dr. Cindra",
      "dr. Ivone",
      "dr. Dani"
    ],
    "highYield": true,
    "accent": "#dc2626",
    "duration": 103.63,
    "videoSrc": "videos/v10-tb-p2m-klb.mp4",
    "posterSrc": "videos/posters/v10-tb-p2m-klb.jpg",
    "vttSrc": "videos/vtt/v10-tb-p2m-klb.vtt",
    "docLinks": [
      {
        "label": "High Yield Topik 8, 11 & 15",
        "href": "#/doc/lisan-hy"
      },
      {
        "label": "Rumus TB (CDR, CNR, TSR)",
        "href": "#/rumus/tsr"
      },
      {
        "label": "Catatan Lengkap §P2M & §Epid",
        "href": "#/doc/lisan-lengkap"
      }
    ],
    "segments": [
      {
        "id": "s1",
        "label": "Pembuka TB, DBD & KLB",
        "layout": "title",
        "start": 0.75,
        "end": 16.9,
        "points": [
          "CDR, CNR & TSR ≥90%",
          "3M+ & ABJ ≥95%",
          "KLB vs Wabah"
        ]
      },
      {
        "id": "s2",
        "label": "Kaskade Indikator TB: CDR, CNR & TSR",
        "layout": "diagram",
        "start": 16.9,
        "end": 32.85,
        "points": [
          "CDR (Case Detection Rate) = (Kasus TB baru ditemukan / Estimasi insidensi kasus di wilayah) × 100% → ukur jangkauan skrining",
          "CNR (Case Notification Rate) = (Jumlah semua kasus TB tercatat / Jumlah penduduk) × 100.000 → laju notifikasi per 100 ribu jiwa",
          "Cure Rate = (Pasien terkonfirmasi sembuh bakteriologis / Kasus diobati terkonfirmasi) × 100%",
          "TSR (Treatment Success Rate — Indikator Utama Keberhasilan!) = ((Sembuh + Pengobatan Lengkap) / Semua kasus diobati) × 100% (Target ≥90%)"
        ]
      },
      {
        "id": "s3",
        "label": "3 Level Pencegahan TB & DBD (3M Plus, ABJ ≥95%)",
        "layout": "cards",
        "start": 32.85,
        "end": 48.09,
        "points": [
          "Pencegahan TB Lengkap — Primer: BCG, etika batuk, ventilasi cahaya | Sekunder: investigasi kontak, tes TCM, TPT & OAT dini | Tersier: PMO cegah putus obat & TB-RO",
          "PSN 3M Plus & ABJ ≥95% — Menguras, Menutup, Mendaur ulang + larvasida/kelambu/ikan. PE & fogging fokus bila ada jentik + kasus sekunder (bukan fogging massal!)",
          "POPM Kaki Gajah — Pemberian Obat Pencegahan Massal 1×/tahun selama ≥5 tahun berturut-turut di daerah endemis (DEC + Albendazol)",
          "ABCDE + VCT + ARV — Edukasi ABCDE, skrining tes dini VCT/TIPK bumil-TB-populasi kunci, serta terapi ARV rutin seumur hidup (U=U)"
        ]
      },
      {
        "id": "s4",
        "label": "Surveilans Epidemiologi: KLB vs Wabah",
        "layout": "compare",
        "start": 48.09,
        "end": 63.73,
        "points": [
          "KLB (Kejadian Luar Biasa): Timbulnya atau meningkatnya kejadian kesakitan/kematian bermakna; Contoh kriteria: penyakit baru muncul, naik ≥2× periode sblmnya, CFR naik ≥50%",
          "WABAH (Skala Lebih Luas & Berat): Kejadian berjangkitnya penyakit menular dengan jumlah korban jauh lebih besar & cepat; Berdampak luas ke sosial, ekonomi, lintas wilayah/negara"
        ]
      },
      {
        "id": "s5",
        "label": "Quiz Cepat: Indikator TB TSR vs CNR",
        "layout": "quiz",
        "start": 63.73,
        "end": 87.9,
        "points": [
          "Dari 100 pasien TB baru yang memulai pengobatan OAT: 72 dinyatakan Sembuh, 18 Pengobatan Lengkap, 6 Putus Berobat (Loss to Follow Up), dan 4 Meninggal. Berapa TSR dan apakah memenuhi target?",
          "Kunci: TSR 90% — Memenuhi target nasional (Sembuh 72 + Lengkap 18 = 90 / 100) — TSR menjumlahkan pasien Sembuh (72) + Pengobatan Lengkap (18) = 90 dari 100 pasien diobati (90%), pas mencapai target minimal nasional ≥90%."
        ]
      },
      {
        "id": "s6",
        "label": "Ringkasan TB, DBD & Surveilans",
        "layout": "summary",
        "start": 87.9,
        "end": 103.63,
        "points": [
          "Bedakan: CDR (/estimasi kasus), CNR (/100.000 penduduk), Cure Rate (sembuh bakteriologis), TSR (Sembuh+Lengkap / diobati, ≥90%)",
          "Indikator KEBERHASILAN pengobatan TB utama = TSR (Treatment Success Rate)",
          "DBD: 3M Plus prioritas utama (target ABJ ≥95%), fogging hanya fokus pasca PE positif",
          "KLB (Permenkes 1501/2010, Kadinkes/Pemda) vs Wabah (UU 4/1984, Menteri Kesehatan)"
        ]
      }
    ],
    "summaryBullets": [
      "Indikator TB: CDR (ditemukan/estimasi), CNR (ternotifikasi per 100.000 penduduk), Cure Rate, dan TSR = (Sembuh + Pengobatan Lengkap) / diobati × 100% (target nasional ≥90%).",
      "DBD: PSN 3M Plus + target ABJ ≥95%, lakukan PE sebelum fogging fokus. Filariasis: POPM tahunan ≥5 thn. HIV: ABCDE + VCT/TIPK + ARV.",
      "KLB (7 kriteria Permenkes 1501/2010, misal naik ≥2× atau penyakit baru; ditetapkan Kadinkes/Kepala Daerah) vs Wabah (UU 4/1984, skala luas, ditetapkan Menteri Kesehatan)."
    ],
    "transcript": [
      {
        "start": 0.75,
        "end": 16.15,
        "text": "Di modul sepuluh kita kuasai indikator program tuberkulosis yang selalu diuji dr. Cindra dan dr. Ivone, yakni CDR, CNR, tingkat keberhasilan terapi, demam berdarah, serta kejadian luar biasa."
      },
      {
        "start": 16.9,
        "end": 32.05,
        "text": "Indikator keberhasilan terapi tuberkulosis adalah tingkat sukses pengobatan minimal sembilan puluh persen, yakni pasien sembuh ditambah pengobatan lengkap dibagi kasus diobati, sedang notifikasi dihitung per seratus ribu jiwa."
      },
      {
        "start": 32.85,
        "end": 47.34,
        "text": "Pada demam berdarah, kunci utamanya pemberantasan sarang nyamuk 3M Plus target bebas jentik sembilan puluh lima persen, sedangkan pengasapan fokus baru dilakukan sesudah penyelidikan epidemiologi positif."
      },
      {
        "start": 48.09,
        "end": 62.98,
        "text": "Jangan tertukar kejadian luar biasa dengan wabah, kejadian luar biasa ditetapkan kepala dinas kesehatan atau kepala daerah saat kasus naik dua kali lipat, sedangkan status wabah ditetapkan oleh Menteri Kesehatan."
      },
      {
        "start": 63.73,
        "end": 76.42,
        "text": "Kuis hitung cepat, dari seratus pasien tuberkulosis yang diobati, tujuh puluh dua dinyatakan sembuh dan delapan belas pengobatan lengkap, berapakah angka keberhasilan pengobatannya?"
      },
      {
        "start": 79.92,
        "end": 87.25,
        "text": "Jawabannya B, sembilan puluh persen hasil sembuh ditambah pengobatan lengkap, sehingga tepat memenuhi target nasional."
      },
      {
        "start": 87.9,
        "end": 102.73,
        "text": "Kunci jawab mantap di ujian lisan, pisahkan indikator penemuan kasus dari keberhasilan pengobatan tuberkulosis sembilan puluh persen, utamakan 3M Plus untuk demam berdarah, serta kuasai syarat kejadian luar biasa."
      }
    ],
    "interactiveQuiz": [
      {
        "examiner": "dr. Cindra",
        "q": "Yang termasuk pembilang dalam rumus CNR (Case Notification Rate) Tuberkulosis dan pengali konstantanya adalah...",
        "options": [
          "Kasus sembuh saja dikali 100%",
          "Semua kasus TB yang ditemukan dan tercatat (ternotifikasi) dibagi jumlah penduduk × 100.000",
          "Estimasi kasus dibagi luas wilayah × 1.000",
          "Kasus putus obat dibagi jumlah kader PMO × 100%"
        ],
        "answer": 1,
        "explain": "CNR mengukur laju pelaporan semua kasus TB yang diobati dan tercatat per 100.000 penduduk di wilayah tersebut."
      },
      {
        "examiner": "dr. Cindra",
        "q": "Di sebuah desa ditemukan 1 kasus penderita DBD dirawat di RS. Apa tindakan tepat pertama tim Klaster 4 Puskesmas sebelum memutuskan fogging?",
        "options": [
          "Langsung melakukan fogging massal 1 kecamatan keesokan harinya",
          "Melakukan Penyelidikan Epidemiologi (PE) radius 100 meter memeriksa penderita panas lain & jentik Aedes",
          "Membagikan antibiotik profilaksis ke sekolah dasar terdekat",
          "Menetapkan status Wabah Nasional"
        ],
        "answer": 1,
        "explain": "Fogging fokus hanya dilakukan bila hasil PE menemukan kasus tambahan/demam tanpa sebab ≥3 orang atau Angka Jentik positif ≥5% di rumah sekitar."
      },
      {
        "examiner": "dr. Ivone",
        "q": "Munculnya 1 kasus baru Polio atau Difteri di sebuah kabupaten yang selama ini bebas kasus tersebut langsung memenuhi kriteria penetapan...",
        "options": [
          "Penyakit endemis biasa",
          "Kejadian Luar Biasa (KLB)",
          "Wabah Nasional otomatis oleh Lurah",
          "Prolanis khusus anak"
        ],
        "answer": 1,
        "explain": "Timbulnya suatu penyakit menular tertentu yang sebelumnya tidak ada atau tidak dikenal di suatu daerah termasuk salah satu dari 7 kriteria KLB."
      }
    ]
  },
  {
    "id": "v11-diare-kesling",
    "num": 11,
    "title": "Diare (LINTAS, 4F, Roleplay) & Kesling (Jamban & Rumah Sehat)",
    "shortTitle": "Diare & Kesling",
    "subtitle": "5 pilar LINTAS Diare, kapan ke Puskesmas vs rawat rumah, jalur 4F, roleplay edukasi ibu bayi 5 bulan, dan rumus syarat Jamban Sehat.",
    "examiners": [
      "dr. Ivone",
      "dr. Dani"
    ],
    "highYield": true,
    "accent": "#0891b2",
    "duration": 100.19,
    "videoSrc": "videos/v11-diare-kesling.mp4",
    "posterSrc": "videos/posters/v11-diare-kesling.jpg",
    "vttSrc": "videos/vtt/v11-diare-kesling.vtt",
    "docLinks": [
      {
        "label": "High Yield Topik 10 & 12",
        "href": "#/doc/lisan-hy"
      },
      {
        "label": "Rumus Jamban & Rumah Sehat",
        "href": "#/rumus/jamban"
      },
      {
        "label": "Bank Soal dr. Ivone #1 & #2",
        "href": "#/doc/lisan-banksoal"
      }
    ],
    "segments": [
      {
        "id": "s1",
        "label": "Pembuka Diare & Sanitasi",
        "layout": "title",
        "start": 0.75,
        "end": 15.28,
        "points": [
          "5 Pilar LINTAS",
          "Transmisi 4F",
          "Jamban ≥10m & Rumah Sehat"
        ]
      },
      {
        "id": "s2",
        "label": "5 Pilar LINTAS Diare & Kapan ke Puskesmas",
        "layout": "steps",
        "start": 15.28,
        "end": 30.37,
        "points": [
          "1. Oralit (Rehidrasi): Ganti cairan & elektrolit (Rencana A di rumah tanpa dehidrasi: 50–100 ml/BAB untuk <1 thn; 100–200 ml untuk 1–5 thn)",
          "2. Zinc 10 Hari Penuh: Bayi <6 bln: 10 mg/hari; ≥6 bln: 20 mg/hari — wajib habis 10 hari meski diare sudah mampet!",
          "3. Teruskan ASI & Makan: Jangan puasakan anak! ASI lebih sering mencegah malnutrisi dan mempercepat regenerasi mukosa usus",
          "4. Antibiotik Selektif: HANYA jika indikasi jelas seperti diare berdarah (disentri) atau suspek kolera, bukan antibiotik rutin",
          "5. Nasihat Kapan Kembali (Kapan Harus ke PKM!): Di Posyandu nilai: kesadaran, mata cekung, rasa haus, turgor kulit! Segera ke PKM jika dehidrasi, demam tinggi, muntah terus, BAB darah, atau malas menyusu"
        ]
      },
      {
        "id": "s3",
        "label": "Roleplay Edukasi Ibu Bayi 5 Bulan Diare",
        "layout": "roleplay",
        "start": 30.37,
        "end": 44.76,
        "points": [
          "Ibu Pasien: Dok, bayi saya umur 5 bulan mencret cair 4× sejak pagi, haruskah langsung opname dan stop ASI biar perutnya istirahat?",
          "Dokter Muda: Ibu tenang dulu, anak masih sadar, matanya tidak cekung dan mau menyusu kuat, jadi aman dirawat di rumah. Teruskan ASI lebih sering, beri oralit sedikit-sedikit tiap habis BAB, berikan zink setengah tablet sepuluh miligram sekali sehari selama sepuluh hari penuh, dan segera ke Puskesmas bila lemas, malas menyusu, muntah terus, atau BAB berdarah.",
          "Usia 5 bulan = BELUM MP-ASI (ASI eksklusif lebih sering!), dosis Zinc = 10 mg/hari (½ tablet 20 mg) × 10 hari dilarutkan ASI/air matang",
          "Jalur penularan diare 4F: Fluids (air), Fingers (tangan kotor), Flies (lalat), Fields/Food (tanah/makanan tercemar)"
        ]
      },
      {
        "id": "s4",
        "label": "Diagram 4F + Syarat & Rumus Jamban Sehat",
        "layout": "diagram",
        "start": 44.76,
        "end": 58.09,
        "points": [
          "Jalur 4F diare: Fluids (air minum), Fingers (cuci tangan pakai sabun), Flies (lalat vektor), Fields/Food (tanah & sanitasi makanan)",
          "Syarat Jamban Sehat: tipe leher angsa tertutup, jarak tangki septik ≥10 meter dari sumur/sumber air bersih, tidak mencemari tanah/air, mudah dibersihkan & bebas bau/lalat",
          "Cara hitung Cakupan Jamban = (KK yang mengakses jamban sehat / Total KK wilayah) × 100%",
          "Syarat Rumah Sehat: ventilasi ≥10% luas lantai, pencahayaan alami cukup, kepadatan hunian ≥8 m²/orang, air bersih terlindung & kedap air"
        ]
      },
      {
        "id": "s5",
        "label": "Quiz Cepat: Dosis Zinc Bayi 5 Bulan & Jamban",
        "layout": "quiz",
        "start": 58.09,
        "end": 84.85,
        "points": [
          "Bayi usia 5 bulan mengalami diare cair 5×/hari tanpa tanda dehidrasi dan hari ke-3 BAB sudah memadat. Berapa dosis dan lama pemberian Zinc yang harus tetap dijalankan ibu?",
          "Kunci: 10 mg sekali sehari dilanjutkan hingga genap 10 hari — Untuk bayi <6 bulan dosis Zinc 10 mg/hari, dan WAJIB diberikan genap 10 hari penuh untuk regenerasi epitel usus & cegah diare berulang."
        ]
      },
      {
        "id": "s6",
        "label": "Ringkasan Modul 11",
        "layout": "summary",
        "start": 84.85,
        "end": 100.19,
        "points": [
          "5 Pilar LINTAS: Oralit, Zinc 10 hari (<6 bln 10 mg, ≥6 bln 20 mg), ASI/makan terus, Antibiotik selektif, Nasihat tanda bahaya",
          "Tidak selalu langsung ke Puskesmas — tanpa dehidrasi dirawat di rumah; segera bawa bila mata cekung/letargis/muntah terus/BAB darah",
          "Penularan 4F: Fluids, Fingers, Flies, Fields/Food — diputus lewat CTPS, air matang & Jamban Sehat",
          "Jamban sehat: leher angsa + jarak tangki septik ≥10 m dari sumber air; cakupan dihitung per KK"
        ]
      }
    ],
    "summaryBullets": [
      "LINTAS Diare: (1) Oralit, (2) Zinc 10 hari (<6 bln 10 mg/hr; ≥6 bln 20 mg/hr), (3) Teruskan ASI/makan, (4) Antibiotik selektif, (5) Nasihat tanda bahaya.",
      "Di Posyandu nilai derajat dehidrasi (kesadaran, mata cekung, rasa haus, turgor); tanpa dehidrasi dirawat di rumah, rujuk ke Puskesmas jika ada tanda dehidrasi/bahaya. Penularan lewat 4F (Fluids, Fingers, Flies, Fields/Food).",
      "Jamban Sehat: leher angsa, septic tank ≥10 m dari sumur/air bersih, tidak mencemari tanah/air, bebas vektor. Cakupan = (KK berjamban sehat / Total KK) × 100%."
    ],
    "transcript": [
      {
        "start": 0.75,
        "end": 14.53,
        "text": "Di modul sebelas kita bahas soal praktik lapangan dr. Ivone mengenai lima pilar lintas diare, jalur penularan 4F, simulasi edukasi ibu bayi lima bulan, hingga syarat jamban sehat."
      },
      {
        "start": 15.28,
        "end": 29.62,
        "text": "Lima pilar tuntas diare terdiri dari oralit, tablet zink sepuluh hari penuh walau diare membaik, teruskan air susu ibu dan makan, antibiotik selektif, serta edukasi tanda bahaya untuk segera ke puskesmas."
      },
      {
        "start": 30.37,
        "end": 44.01,
        "text": "Saat roleplay ibu bayi lima bulan diare tanpa dehidrasi, tenangkan ibu bahwa bisa dirawat di rumah, lanjutkan air susu ibu lebih sering, beri oralit tiap buang air, dan zink sepuluh miligram sepuluh hari."
      },
      {
        "start": 44.76,
        "end": 57.34,
        "text": "Untuk memutus rantai 4F, jamban sehat wajib memakai leher angsa dengan tangki septik minimal sepuluh meter dari sumber air bersih, dan cakupannya dihitung terhadap total kepala keluarga."
      },
      {
        "start": 58.09,
        "end": 71.49,
        "text": "Waktunya kuis, seorang bayi berusia lima bulan diare tanpa dehidrasi dan buang air besarnya sudah normal pada hari ketiga, bagaimanakah aturan dosis serta lama pemberian zink yang tetap dijelaskan ke ibu?"
      },
      {
        "start": 74.99,
        "end": 84.2,
        "text": "Jawabannya B, tetap diberikan sepuluh miligram sekali sehari sampai genap sepuluh hari penuh untuk memulihkan lapisan mukosa usus."
      },
      {
        "start": 84.85,
        "end": 99.29,
        "text": "Ingat lengkap paketnya, kuasai lima pilar lintas diare termasuk dosis zink khusus bayi di bawah enam bulan, hafalkan empat jalur penularan, serta syarat jarak tangki septik sepuluh meter dari sumber air."
      }
    ],
    "interactiveQuiz": [
      {
        "examiner": "dr. Ivone",
        "q": "Pada jalur transmisi penularan diare '4F', komponen manakah yang paling langsung dicegah oleh gerakan Cuci Tangan Pakai Sabun (CTPS) sebelum menyiapkan susu/makanan?",
        "options": [
          "Fluids",
          "Fingers",
          "Flies",
          "Fields"
        ],
        "answer": 1,
        "explain": "4F terdiri dari Fluids (air), Fingers (tangan/jari), Flies (lalat), dan Fields/Food. CTPS memutus jalur kontaminasi lewat Fingers."
      },
      {
        "examiner": "dr. Ivone",
        "q": "Dalam standar Kesehatan Lingkungan, jarak aman minimal antara lubang penampungan tinja / septic tank Jamban Sehat dengan sumber air bersih (sumur) adalah...",
        "options": [
          "2 meter",
          "5 meter",
          "10 meter",
          "25 meter"
        ],
        "answer": 2,
        "explain": "Tangki septik / resapan wajib berjarak minimal 10 meter dari sumur/sumber air bersih untuk mencegah rembesan kontaminasi bakteri tinja (E. coli)."
      },
      {
        "examiner": "dr. Ivone",
        "q": "Manakah tanda pada anak diare yang merupakan indikasi mutlak ibu harus segera membawa balita dari rumah atau Posyandu ke Puskesmas/IGD?",
        "options": [
          "Anak masih sadar aktif dan mau menyusu kuat seperti biasa",
          "Anak tampak sangat haus atau malah malas minum/lemas, mata cekung, cubitan kulit kembali lambat, atau BAB berdarah",
          "BAB baru berlangsung 2 kali hari ini tanpa muntah",
          "Ibu baru saja memberikan satu gelas oralit pertama"
        ],
        "answer": 1,
        "explain": "Adanya tanda dehidrasi sedang/berat (letargis, mata cekung, malas minum, turgor lambat), muntah persisten, atau BAB darah merupakan tanda bahaya rujukan."
      }
    ]
  },
  {
    "id": "v12-kia-kb-imunisasi",
    "num": 12,
    "title": "AKI (KIA), KB, Imunisasi Dasar & Catch-Up Immunization",
    "shortTitle": "KIA, KB & Imunisasi",
    "subtitle": "Definisi & rumus AKI/MMR, penyebab & cegah 4T/3 Terlambat, studi kasus DPT-HB-Hib 3 kurang jika jadi Kepala PKM, dan Catch-Up Immunization.",
    "examiners": [
      "dr. Ivone",
      "dr. Cindra"
    ],
    "highYield": true,
    "accent": "#db2777",
    "duration": 98.87,
    "videoSrc": "videos/v12-kia-kb-imunisasi.mp4",
    "posterSrc": "videos/posters/v12-kia-kb-imunisasi.jpg",
    "vttSrc": "videos/vtt/v12-kia-kb-imunisasi.vtt",
    "docLinks": [
      {
        "label": "High Yield Topik 9 (AKI/KIA)",
        "href": "#/doc/lisan-hy"
      },
      {
        "label": "Rumus MMR / AKI & UCI",
        "href": "#/rumus/mmr"
      },
      {
        "label": "Bank Soal dr. Ivone #3 & Cindra #3",
        "href": "#/doc/lisan-banksoal"
      }
    ],
    "segments": [
      {
        "id": "s1",
        "label": "Pembuka KIA, KB & Imunisasi",
        "layout": "title",
        "start": 0.75,
        "end": 14.42,
        "points": [
          "Rumus AKI/MMR",
          "4T & 3 Terlambat",
          "DPT3 & Catch-Up"
        ]
      },
      {
        "id": "s2",
        "label": "Definisi, Rumus & Pencegahan AKI",
        "layout": "formula",
        "start": 14.42,
        "end": 29.57,
        "points": [
          "AKI = (Kematian Ibu Hamil, Salin, s.d. 42 Hari Nifas / Jumlah Kelahiran Hidup) × 100.000",
          "ANC 6× (TM1 1×, TM2 2×, TM3 3×) & 12T: Deteksi dini risiko tinggi kehamilan (min. 2× oleh dokter, 10T lama + USG dokter & skrining jiwa)",
          "Hindari 4T: Terlalu muda (<20 th), Terlalu tua (>35 th), Terlalu dekat (<2 th), Terlalu banyak (>3 anak) → atasi via KB MKJP (IUD/Implan)",
          "Cegah 3 Terlambat: Terlambat ambil keputusan → terlambat rujuk/transport → terlambat ditangani di PKM PONED / RS PONEK"
        ]
      },
      {
        "id": "s3",
        "label": "Skenario Kapus: DPT-HB-Hib 3 Kurang & Catch-Up",
        "layout": "diagram",
        "start": 29.57,
        "end": 44.66,
        "points": [
          "Langkah 1 (Evaluasi PWS-KIA): validasi data sasaran, hitung tingkat drop-out (DO DPT1→DPT3 >10%), analisis Fishbone (takut demam KIPI / jadwal posyandu bentrok / stok vaksin)",
          "Langkah 2 (Intervensi Kapus): jadwalkan Sweeping & DOFU (Drop-Out Follow Up) bersama bidan desa & kader, buka posyandu sore/akhir pekan (backlog fighting), serta edukasi KIPI ringan aman dengan parasetamol",
          "Catch-Up Immunization (Imunisasi Kejar): melengkapi dosis tertinggal pada anak yang terlambat sampai batas usia kejar — PRINSIP EMAS: TIDAK PERLU MENGULANG DARI DOSIS SATU, langsung lanjutkan sesuai interval minimal!"
        ]
      },
      {
        "id": "s4",
        "label": "Imunisasi Dasar Lengkap, UCI & Pilihan KB",
        "layout": "compare",
        "start": 44.66,
        "end": 59.34,
        "points": [
          "Imunisasi Dasar Lengkap & UCI: HB0 (<24 jam), BCG & OPV1 (1 bln), DPT-HB-Hib 1-3 & Polio (2, 3, 4 bln + IPV); Campak-Rubela (MR) usia 9 bulan + booster DPT-MR di baduta 18 bln",
          "KB & Kontrasepsi MKJP: MKJP (Jangka Panjang efektif): IUD (AKDR), Implan, MOW & MOP; Non-MKJP: Pil, Suntik (1 atau 3 bln), Kondom — tingkat drop-out lebih tinggi"
        ]
      },
      {
        "id": "s5",
        "label": "Quiz Cepat: Catch-Up Immunization & AKI",
        "layout": "quiz",
        "start": 59.34,
        "end": 85.82,
        "points": [
          "Seorang bayi berusia 7 bulan baru menerima DPT-HB-Hib dosis ke-1 saat usia 2 bulan dan belum sempat dosis ke-2 maupun ke-3 karena ibunya khawatir demam. Tindakan imunisasi kejar (catch-up) yang benar adalah...",
          "Kunci: Langsung melanjutkan DPT-HB-Hib dosis 2 sekarang tanpa mengulang dari awal (tetap perhatikan interval min. 4 minggu ke dosis 3) — Aturan emas Catch-Up Immunization (WHO/Kemenkes): jangan pernah mengulang seri dari awal meski terlambat berbulan-bulan — lanjutkan ke dosis berikutnya dengan jarak interval minimal."
        ]
      },
      {
        "id": "s6",
        "label": "Penutup Seluruh Modul Ujian Lisan",
        "layout": "summary",
        "start": 85.82,
        "end": 98.87,
        "points": [
          "AKI = kematian ibu hamil/salin/≤42 hari nifas akibat obstetri per 100.000 Kelahiran Hidup",
          "Cegah AKI: ANC 6× (TM1 1×, TM2 2×, TM3 3×) & 12T, persalinan nakes di faskes, cegah 4T (KB MKJP) & 3 Terlambat (PONED/PONEK)",
          "DPT-HB-Hib 3 kurang: evaluasi PWS-KIA → Sweeping & DOFU + Backlog Fighting + edukasi KIPI ringan",
          "Catch-Up Immunization: TIDAK mengulang dari dosis 1; lanjutkan dosis tertinggal sesuai interval"
        ]
      }
    ],
    "summaryBullets": [
      "AKI (MMR): kematian perempuan selama hamil, bersalin, atau s.d. 42 hari pascasalin akibat komplikasi kehamilan/penanganannya (bukan kecelakaan) per 100.000 Kelahiran Hidup.",
      "Cegah AKI: ANC 6× (TM1 1×, TM2 2×, TM3 3×) & 12T (10T lama + USG dokter & skrining jiwa), persalinan faskes oleh nakes, cegah 4T (KB MKJP: IUD, Implan, MOW, MOP) & cegah 3 Terlambat (PONED PKM & PONEK RS).",
      "Jika cakupan DPT-HB-Hib 3 kurang → Kepala Puskesmas melakukan validasi data & analisis drop-out, sweeping/DOFU kader-bidan, backlog fighting, edukasi KIPI, serta Catch-Up Immunization (lanjutkan dosis tanpa mengulang dari awal)."
    ],
    "transcript": [
      {
        "start": 0.75,
        "end": 13.67,
        "text": "Di modul penutup kita pelajari pertanyaan krusial dr. Cindra tentang definisi serta pencegahan angka kematian ibu, dan skenario dr. Ivone tentang rendahnya imunisasi serta imunisasi kejar."
      },
      {
        "start": 14.42,
        "end": 28.77,
        "text": "Angka kematian ibu adalah kematian saat hamil sampai empat puluh dua hari nifas akibat obstetrik per seratus ribu lahir hidup, dicegah melalui periksa hamil rutin, mencegah empat terlalu, serta tiga terlambat."
      },
      {
        "start": 29.57,
        "end": 43.86,
        "text": "Saat cakupan DPT-HB-Hib 3 kurang, sebagai kepala puskesmas evaluasi data, jalankan pelacakan sasaran beserta edukasi demam ringan pasca suntik, lalu beri imunisasi kejar tanpa mengulang dari dosis awal."
      },
      {
        "start": 44.66,
        "end": 58.59,
        "text": "Pastikan target cakupan imunisasi merata di minimal delapan puluh persen desa, serta dorong pemakaian kontrasepsi jangka panjang seperti implan dan spiral guna mencegah kehamilan risiko tinggi empat terlalu."
      },
      {
        "start": 59.34,
        "end": 72.63,
        "text": "Kuis terakhir untuk menguji penguasaan materi, seorang bayi tujuh bulan terlambat imunisasi setelah baru menerima dosis pertama saat umur dua bulan, apakah langkah imunisasi kejar yang paling benar?"
      },
      {
        "start": 76.13,
        "end": 85.17,
        "text": "Jawabannya B, langsung lanjutkan dosis kedua tanpa perlu mengulang dari dosis pertama, sambil menjaga jarak minimal antar dosis."
      },
      {
        "start": 85.82,
        "end": 97.97,
        "text": "Luar biasa, kedua belas modul ujian lisan ilmu kesehatan masyarakat telah rampung, jangan lupa kerjakan kuis interaktif di bawah pemutar video dan semoga sukses meraih nilai maksimal."
      }
    ],
    "interactiveQuiz": [
      {
        "examiner": "dr. Ivone",
        "q": "Yang TIDAK termasuk dalam definisi Angka Kematian Ibu (AKI) walaupun terjadi saat ibu sedang hamil trimester kedua adalah...",
        "options": [
          "Kematian akibat perdarahan hebat setelah melahirkan hari ke-2",
          "Kematian akibat kejang eklampsia pada usia kehamilan 32 minggu",
          "Kematian akibat sepsis nifas pada hari ke-20 pascasalin",
          "Kematian akibat kecelakaan lalu lintas murni (trauma non-obstetri)"
        ],
        "answer": 3,
        "explain": "Definisi AKI hanya mencakup kematian akibat sebab terkait atau diperberat kehamilan/persalinan/penanganannya sampai 42 hari nifas, bukan akibat kecelakaan/insidental."
      },
      {
        "examiner": "dr. Cindra",
        "q": "Manakah urutan '3 Terlambat' yang menyebabkan kematian ibu paling sering dicegah lewat sistem rujukan Puskesmas PONED dan RS PONEK?",
        "options": [
          "Terlambat menimbang, terlambat mencatat KMS, terlambat KB",
          "Terlambat mengambil keputusan di keluarga → terlambat tiba di fasilitas rujukan → terlambat mendapat penanganan adekuat di faskes",
          "Terlambat imunisasi TT → terlambat makan sayur → terlambat senam hamil",
          "Terlambat mendaftar BPJS → terlambat antre apotek → terlambat pulang"
        ],
        "answer": 1,
        "explain": "Model 3 Delays (Thaddeus & Maine): terlambat memutuskan mencari pertolongan, terlambat mencapai faskes (transportasi/geografi), dan terlambat mendapat tata laksana tepat di fasilitas."
      },
      {
        "examiner": "dr. Ivone",
        "q": "Orang tua balita menolak membawa anaknya untuk imunisasi DPT-HB-Hib 3 karena dosis 2 sebelumnya memicu demam ringan satu hari. Langkah paling tepat Kepala Puskesmas adalah...",
        "options": [
          "Menghapus anak tersebut dari sasaran PWS-KIA agar cakupan tampak naik",
          "Memberi konseling bahwa demam ringan merupakan reaksi KIPI wajar tanda antibodi terbentuk (bisa diatasi kompres/parasetamol) & jadwalkan DOFU",
          "Memulai ulang imunisasi dari dosis pertama setelah usia 2 tahun",
          "Mengganti semua vaksin anak dengan antibiotik oral"
        ],
        "answer": 1,
        "explain": "Edukasi KIPI ringan + Drop-Out Follow Up (DOFU) serta sweeping langsung menuntaskan keraguan orang tua dan mengejar ketertinggalan imunisasi."
      }
    ]
  }
];
