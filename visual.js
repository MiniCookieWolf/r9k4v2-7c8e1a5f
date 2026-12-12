/* Bantuan visual Hafalan: simbol (emoji) per kata kunci, gambaran mental (scene) per langkah, dan diagram kecil.
   Simbol & gambar hanya alat bantu mengingat; di "Cek 100%" dan ujian, petunjuk disembunyikan. */
'use strict';

// [kata kunci (regex, huruf kecil), simbol]; urutan menentukan prioritas.
const HF_SYMBOLS = [
  [/kematian ibu|\baki\b|\bmmr\b/, '🤰⚰️'], [/kematian bayi|\bimr\b|\bakb\b|\bakn\b/, '👶⚰️'],
  [/kematian|meninggal|mortalitas|\bcdr\b/, '⚰️'], [/kelahiran|lahir|fertilitas|\bcbr\b|\bgfr\b|asfr|\btfr\b/, '🐣'],
  [/ibu hamil|bumil|hamil|\banc\b|10t|12t/, '🤰'], [/nifas|menyusui|\basi\b|\bimd\b/, '🤱'], [/neonat|bayi|\bbbl\b/, '👶'],
  [/balita|anak/, '🧒'], [/remaja|rematri/, '🧑'], [/lansia|lanjut usia|≥ 65|65 tahun/, '👴'],
  [/laki-laki|pria/, '👨'], [/perempuan|wanita|\bwus\b/, '👩'], [/penduduk|populasi|masyarakat/, '👥'],
  [/kasus baru|insidensi|incidence/, '🆕'], [/prevalensi|lama \+ baru|kasus lama/, '🛁'],
  [/piramida|ekspansif|konstriktif|stasioner/, '🔺'], [/dependency|bonus demografi/, '⚖️'], [/sex ratio/, '⚥'],
  [/morbiditas|kesakitan|sakit/, '🤒'], [/migrasi/, '🧳'], [/fekunditas/, '🌱'],
  [/(?<!ukur )\btb\b(?!\/)|tuberkulosis|\bbta\b|dahak|paru/, '🫁'], [/\bdots\b/, '🎯'], [/\boat\b|obat|tablet|2rhze|rifampisin|isoniazid|etambutol/, '💊'],
  [/\bpmo\b|pengawas/, '👀'], [/\btcm\b|tes cepat|bakteriologis|mikroskop/, '🔬'], [/investigasi kontak|kontak serumah|indeks/, '🏠🔍'],
  [/aktif/, '🚶‍♂️🏠'], [/pasif/, '🏥🚶'], [/\btpt\b|pencegahan tb/, '🛡️'], [/missing/, '❓'],
  [/sembuh|cure|kesembuhan/, '✅'], [/lengkap|\btsr\b/, '🏁'], [/kambuh|relaps/, '🔁'], [/putus|lost/, '✂️'],
  [/estimasi|perkiraan/, '🔮'], [/\bcnr\b|tercatat/, '📝'], [/target/, '🎯'], [/sasaran/, '👥'], [/cakupan|pencapaian/, '📊'],
  [/kesenjangan|negatif|minus/, '📉'],
  [/sentinel/, '🚨'], [/\bktd\b|cedera/, '🤕'], [/\bknc\b|nyaris/, '😮‍💨'], [/\bktc\b|tidak cedera/, '🙂'], [/\bkpc\b|potensial/, '⚠️'],
  [/identifikasi|identitas/, '🪪'], [/komunikasi|sbar|tbak/, '🗣️'], [/\blasa\b|high.alert|elektrolit/, '💊⚠️'],
  [/operasi|pembedahan|\bmow\b|\bmop\b|vasektomi|tubektomi/, '✂️'], [/jatuh/, '🤕'], [/hand hygiene|cuci tangan|sabun|aseptik|risiko infeksi/, '🧼'],
  [/lapor|\brca\b|grading/, '📝'], [/disclosure|jujur/, '🤝'],
  [/\bklb\b|kejadian luar biasa/, '🚨'], [/wabah|pandemi/, '🌍'], [/endemik|endemi/, '📍'], [/sporadik/, '✳️'],
  [/inkubasi/, '⏱️'], [/menular|penularan|infeksi/, '🦠'], [/akut/, '⚡'], [/\bdbd\b|nyamuk|jentik|3m|\babj\b/, '🦟'], [/diare/, '🚽'],
  [/pneumonia|\bispa\b/, '😷'], [/\bhiv\b|abcde|kondom/, '🎗️'], [/leptospir|banjir/, '🐀'],
  [/imunisasi|vaksin|hb0|\bbcg\b|dpt|\bmr\b|\bopv\b|\bipv\b|\bpcv\b|\buci\b|tetanus|\btd\b/, '💉'],
  [/vitamin a|\bkva\b|buta senja|keratomalasia|kapsul/, '🥕'], [/\bfe\b|besi|anemia|\bttd\b|tablet tambah darah/, '🩸'],
  [/yodium|gaky|gondok|kretin|garam/, '🧂'], [/stunting|pendek|tb\/u|pb\/u|\blila\b|tinggi badan|panjang badan/, '📏'],
  [/\bkms\b|grafik|bb\/u|garis merah|\bbgm\b/, '📈'], [/timbang|penimbangan|berat badan/, '⚖️'], [/gizi|1000 hpk|pangan/, '🥗'],
  [/posyandu|meja/, '🏘️'], [/kader/, '🙋'], [/bidan/, '👩‍⚕️'], [/puskesmas|klaster|\bilp\b|layanan primer/, '🏥'],
  [/rumah sakit|\bponek\b/, '🏨'], [/\bponed\b|rujuk/, '🚑'], [/\bdesa\b/, '🏡'], [/\brw\b|\bkk\b/, '🏘️'],
  [/radius|luas wilayah|π/, '📐'], [/kepadatan|pemukiman/, '🏙️'], [/family size/, '👨‍👩‍👧'], [/jarak|jalan/, '🛣️'],
  [/\bkb\b|keluarga berencana|kontrasepsi|mkjp|iud|implan|\bmal\b|amenore/, '🛡️'], [/\bpus\b|pasangan usia subur/, '💑'],
  [/folio|tulis|jawaban/, '📄'], [/laptop/, '💻'], [/open book/, '📖'], [/random|acak/, '🎲'],
  [/\busg\b|urgency|seriousness|growth/, '🔥'], [/\bpaho\b|magnitude|severity|vulnerability/, '✖️'],
  [/fishbone|tulang ikan|akar masalah|ishikawa/, '🐟'], [/\bpoa\b|\bruk\b|rencana/, '🗓️'], [/alternatif|pemecahan/, '🔀'],
  [/dana|anggaran|biaya|cost/, '💰'], [/metode/, '📋'], [/sarana/, '🧰'], [/lingkungan|sanitasi|air bersih/, '🌳'], [/manusia/, '🧍'],
  [/pendidikan|\bsma\b|\bsmp\b|perguruan/, '🎓'], [/ukbm|posbindu|poskestren/, '🤝'],
  [/bpjs|\bjkn\b|iuran|\bpbi\b/, '💳'], [/kapitasi/, '🧾'], [/ina-cbg|inacbg/, '🏨🧾'], [/nirlaba/, '🚫💰'], [/portabilitas/, '🧳'],
  [/gotong royong/, '🤝'], [/\bkris\b|kelas/, '🛏️'], [/wajib/, '📌'],
  [/germas|aktivitas fisik|olahraga/, '🏃'], [/sayur|buah/, '🥦'], [/rokok|merokok/, '🚭'], [/jamban/, '🚽'], [/phbs/, '🧹'],
  [/pencegahan primer|health promotion|specific protection|cerdik/, '🛡️'], [/sekunder|early diagnosis|skrining|deteksi dini/, '🔎'],
  [/tersier|disability|rehabilit|prolanis/, '🦽'], [/\bpatuh\b/, '📅'], [/\bdm\b|diabetes|gula darah/, '🍬'],
  [/safe motherhood/, '🤰🛡️'], [/persalinan|melahirkan/, '🤰'],
  [/\bpak\b|penyakit akibat kerja|pajanan|pekerja|pekerjaan/, '👷'], [/bising|\bdba\b|nihl|notch|audiogram|telinga/, '🔊'],
  [/getaran|vibration/, '📳'], [/suhu|panas/, '🌡️'], [/debu|kapas|bisinosis/, '🌫️'], [/psikososial|stres|panik/, '😰'],
  [/\bapd\b|alat pelindung/, '🦺'], [/eliminasi/, '🗑️'], [/substitusi/, '🔄'], [/administratif|rotasi|\bsop\b/, '📋'], [/\bjkk\b/, '💳👷'],
  [/five star|seven star|star doctor/, '⭐'], [/care provider/, '🩺'], [/decision maker/, '⚖️'], [/communicator/, '🗣️'],
  [/community leader|leader/, '🧭'], [/manager/, '📋'], [/researcher/, '🔬'], [/imtaq|iman/, '🙏'],
  [/surveilans|\bskdr\b|ewars/, '📡'], [/penyelidikan/, '🕵️'], [/wajib urut|urutan|langkah/, '🪜']
];

// Gambaran mental per langkah: satu adegan yang mengikat fakta-faktanya. d = diagram opsional.
const HF_SCENES = {
  vs1: { s: '📒 Bayangkan buku catatan desa dengan 4 kolom stempel: 🐣 lahir · ⚰️ mati · 🤒 sakit · 🧳 pindah. Bayi baru lahir dicap “HIDUP” bila 🫁 bernapas + ❤️ jantung berdetak.' },
  vs2: { s: '🐣 Semua rumus fertilitas = TELUR dibagi KERANJANG ×1.000. CBR: keranjang = seluruh penduduk (kasar). GFR: keranjang = hanya wanita 15–49. ASFR: keranjang per umur (7 laci, 15–19 sampai 45–49). TFR = 5 × jumlah laci ÷ 1.000.' },
  vs3: { s: '⚰️ Pintu keluar penduduk. Pintu kecil 👶 IMR (<1 th) & AKN (≤28 hari) dijaga ×1.000. Pintu besar 🤰 MMR dijaga ×100.000 dan hanya untuk sebab kehamilan sampai 42 hari. 🚗 Kecelakaan tidak boleh lewat pintu MMR.' },
  vs4: { s: '🛁 Bak mandi: air keran yang baru masuk = INSIDENSI 🆕, air yang sudah ada di bak = PREVALENSI (lama + baru). Lubang pembuangan = sembuh/meninggal. Bak penuh bila keran deras atau sakitnya lama (P ≈ I × D).', d: 'bathtub' },
  vs5: { s: '🔺 Tiga bentuk tumpeng: lebar di bawah = EKSPANSIF (banyak bayi), mengecil di bawah = KONSTRIKTIF (kelahiran turun), lurus seperti tiang = STASIONER. Laki-laki selalu di kiri 👨, perempuan di kanan 👩.', d: 'pyramid' },
  vs6: { s: '🧮 Pola tetap: angka kejadian ÷ angka keranjang × konstanta. Tulis rumus → masukkan angka → hasil + kalimat “terdapat … per …”.' },
  tb1: { s: '🎯 Lima jari tangan DOTS: 👍 komitmen politis · ☝️ diagnosis mikroskopis/TCM · 🖕(tengah) pengobatan diawasi PMO · 💍 obat (OAT) selalu tersedia · 🤙 kelingking mencatat & melapor.', d: 'hand' },
  tb2: { s: '🫁 Kartu status pasien: “BARU” bila minum OAT < 28 butir. “KAMBUH” 🔁 bila dulu sembuh lalu kena lagi. “PUTUS” ✂️ bila berhenti 2 bulan. Diagnosis pakai TCM 🔬 dulu.' },
  tb3: { s: '💊 Dua babak film: babak 1 (2 bulan) 4 pemain RHZE, babak 2 (4 bulan) 2 pemain RH. Kontrol dahak di menit ke-2, ke-5, ke-6. Efek samping: H = kaki kesemutan 🦶, E = mata 👁️, R = pipis merah 🔴.' },
  tb4: { s: '🏥🚶 PASIF: pasien yang datang sendiri ke puskesmas. 🚶‍♂️🏠 AKTIF: petugas yang mengetuk pintu rumah, mulai dari rumah pasien indeks, memeriksa kontak serumah, dan memberi TPT 🛡️ ke yang sehat.', d: 'activepassive' },
  tb5: { s: '🎯 Papan skor TB: CDR (ditemukan ÷ perkiraan) ≥ 90 · TSR (sembuh + lengkap) ≥ 90 · Cure rate (sembuh saja) ≥ 85 · CNR per 100.000 penduduk.' },
  tb6: { s: '🔮 Perkiraan kasus dulu (insidens ÷ 100.000 × penduduk), baru bandingkan yang ditemukan. TSR menghitung 🏁 lengkap juga; cure rate hanya ✅ sembuh.' },
  ps1: { s: '🎢 Tangga keparahan: ⚠️ KPC (bahaya tapi belum terjadi) → 😮‍💨 KNC (hampir kena) → 🙂 KTC (kena tapi aman) → 🤕 KTD (cedera) → 🚨 SENTINEL (mati/cacat).', d: 'ladder' },
  ps2: { s: '🏨 Enam pintu kamar rawat: 🪪 cek identitas · 🗣️ bicara jelas · 💊⚠️ obat waspada · ✂️ operasi tepat sisi · 🧼 cuci tangan · 🤕 cegah jatuh.' },
  ps3: { s: '🖐️ Lima momen cuci tangan = 2 SEBELUM (pasien, tindakan aseptik) + 3 SESUDAH. LASA = obat “kembar” rupa & suara. SBAR/TBaK: bicara → ulang baca → konfirmasi.' },
  ps4: { s: '📝 Jam pasir 2×24 jam untuk lapor. Lampu insiden: biru → hijau → kuning → merah. Kuning/merah/sentinel masuk ruang investigasi RCA 🔍 (≤ 45 hari). Ke keluarga: buka kartu (open disclosure).' },
  ps5: { s: '🩸 Darah tertukar & meninggal = sirene 🚨 SENTINEL. Jatuh memar = 🤕 KTD. Obat salah masuk tapi aman = 🙂 KTC. Ketahuan sebelum diberikan = 😮‍💨 KNC.' },
  kia1: { s: '🤰 Enam kunjungan seperti jadwal 1-2-3 (TM1 satu, TM2 dua, TM3 tiga: naik satu tiap trimester), dua di antaranya ke dokter 🩺. Lengan diukur 📏 < 23,5 = KEK. 90 butir 🩸 TTD. 12T (terbaru) = 10T lama + 📺 USG + 🧠 skrining jiwa.' },
  kia2: { s: '🚑 Tiga pembunuh ibu: 🩸 perdarahan, 🤯 hipertensi/eklampsia, 🦠 infeksi. 4 TERLALU (muda, tua, dekat, banyak) & 3 TERLAMBAT (memutuskan, sampai, ditolong).' },
  kia3: { s: '🛡️ KB jangka panjang = barang yang “dipasang/dioperasi”: IUD, implan, MOW ✂️, MOP ✂️. IUD tembaga = 🥉 Cu membunuh sperma. MAL = 🤱 ASI eksklusif + bayi < 6 bln + belum haid.' },
  kia4: { s: '💉 Kalender bayi: lahir (<24 jam) HB0 → 1 bln BCG → 2-3-4 bln DPT-HB-Hib → 9 bln MR. Desa “UCI” bila 80% bayi lengkap.', d: 'calendar' },
  kia5: { s: '🥕 Kapsul BIRU untuk bayi kecil (6–11 bln, 100.000 IU), MERAH untuk balita & ibu nifas (200.000 IU). Dibagi di bulan 🌸 Februari & 🇮🇩 Agustus.' },
  klb1: { s: '🚨 KLB = alarm di gedung pemda (kepala daerah, boleh tidak menular). 🌍 Wabah = alarm di kementerian (Menkes, harus menular & meluas).' },
  klb2: { s: '7️⃣ Tujuh alarm KLB: 🆕 penyakit baru · 📈 naik 3 periode · ✖️2 dibanding sebelumnya · ✖️2 rata-rata bulanan tahun lalu · ✖️2 rata-rata tahunan · ⚰️ CFR naik 50% · ✖️2 proporsi kasus baru.' },
  klb3: { s: '⏱️ Stopwatch KLB: berhenti setelah 2 × masa inkubasi terpanjang tanpa kasus baru. Laporan W1 dikirim < 24 jam. Detektif 🕵️ (PE) mencari orang–tempat–waktu.' },
  klb4: { s: '🗺️ ✳️ Sporadik = bintik acak, 📍 endemik = selalu di situ, 🚨 epidemi/KLB = melonjak, 🌍 pandemi = lintas negara. Difteri 1 kasus saja sudah KLB.' },
  pak1: { s: '👷 PAK = penyakit dari pekerjaan atau tempat kerja. Penyebab tunggal (asbes, silika) = occupational. Banyak faktor (LBP) = work-related. Dibayar BPJS TK lewat JKK 💳.' },
  pak2: { s: '🪜 DiPaHub-BF-PaDi-Di = 7 anak tangga: Diagnosis klinis → Pajanan → Hubungan → Besar pajanan → Faktor individu → Pajanan di luar kerja → Diagnosis PAK.', d: 'stairs7' },
  pak3: { s: '🏭 Pabrik bising 🔊 85 dBA (8 jam) → telinga “takik” 4.000 Hz. Bor bergetar 📳 → jari putih. Pabrik kapas 🌫️ → sesak tiap Senin (bisinosis). Target jualan 😰 → psikososial.' },
  pak4: { s: '🔻 Corong pengendalian (paling efektif di atas): 🗑️ eliminasi → 🔄 substitusi → 🔧 rekayasa teknik → 📋 administratif → 🦺 APD (pilihan terakhir).', d: 'funnel' },
  ta1: { s: '📖 Ujian “open book” 3 jam ⏳ di kertas FOLIO bergaris 📄, profil random 🎲 dibaca di laptop 💻. Folio tidak dipresentasikan, tapi dibawa penguji ke ujian lisan.' },
  ta2: { s: '🚂 Kereta 5 gerbong: 📊 analisis data → 📉 masalah pelayanan & kesehatan → 🔥 USG → 🐟 fishbone → 🗓️ POA.', d: 'train' },
  tg1: { s: '📐 Jangka di peta: jari-jari < 3 km = optimal, < 5 km = efektif. Tiap desa 🏡 satu bidan 👩‍⚕️, tiap RW 🏘️ satu posyandu.', d: 'radius' },
  tg2: { s: '🏙️ Bruto = penduduk ÷ seluruh tanah, netto = penduduk ÷ tanah yang dihuni saja. Satu puskesmas ±30.000 jiwa. Family size ±4 👨‍👩‍👧‍👦 (≤ 4 → KB berhasil).' },
  tg3: { s: '🏘️ Satu posyandu cukup untuk 120 KK · 100 balita · 700 penduduk. PUS 💑 = sasaran KB & imunisasi Td.' },
  tg4: { s: '🎓 Tangga pendidikan: SD–SMP = rendah, SMA–PT = tinggi. Posyandu tertinggi = MANDIRI. Posbindu/posyandu/pos UKK = UKBM 🤝.' },
  tg5: { s: '🧮 Radius √(L ÷ 3,14) · kepadatan = jiwa ÷ km² · family size = jiwa ÷ KK · posyandu = KK ÷ 120 (bulatkan ke atas).' },
  tm1: { s: '📊 Gelas cakupan diisi sampai garis target 🎯. Kurang dari garis = kesenjangan NEGATIF 📉 = masalah pelayanan. Target tak tertulis → anggap 100%.', d: 'gap' },
  tm2: { s: '🚨 Masalah kesehatan = kebakaran ⚡ (akut, menular, cepat naik, bisa KLB): DBD 🦟, diare 🚽, pneumonia 😷, COVID. TB 🫁 = bara kronis, bukan kebakaran. Gastritis/flu biasa dari “10 besar” ✖️ bukan.' },
  tm3: { s: '🧾 Sasaran komplikasi: ibu hamil × 20%, bayi × 15%. Cakupan > 100%? Sasaran cuma 🔮 perkiraan, ada pasien luar wilayah, atau tercatat dobel.' },
  tu1: { s: '🔥 USG = api: Urgency (sudah membakar?), Seriousness (seberapa parah?), Growth (akan menjalar?). Skor 1–5 DIJUMLAH ➕. PAHO skor 1–10 DIKALI ✖️.' },
  tu2: { s: '🐟 Ikan dengan 5 tulang: 🧍 Manusia · 📋 Metode · 🧰 Sarana · 💰 Dana · 🌳 Lingkungan. Kepalanya = masalah prioritas.', d: 'fishbone' },
  tu3: { s: '🗺️ Dari tulang ikan ke peta perjalanan: penyebab → 🔀 alternatif → 🥇 pemecahan terpilih (M×I×V÷Cost) → 🗓️ POA (kegiatan, tujuan, sasaran, PJ, mitra, waktu, dana, indikator).' },
  lf1: { s: '📄 Penguji membuka foliomu. Siapkan 4 kartu jawaban: 📉 kesenjangan cakupan–target, 🔥 alasan USG, 📊 cara hitung cakupan, 🚨 masalah kesehatan berpotensi KLB.' },
  lp1: { s: '🏥 Gedung 5 lantai: 1️⃣ manajemen (kantor) · 2️⃣ ibu & anak 🤰🧒 · 3️⃣ dewasa & lansia 🧑👴 · 4️⃣ penyakit menular 🦠 · 5️⃣ lintas klaster (UGD, farmasi, lab).', d: 'building' },
  lp2: { s: '🏘️ Lima meja berjajar: 1 📝 daftar → 2 ⚖️ timbang → 3 📈 catat KMS → 4 🗣️ penyuluhan → 5 🩺 pelayanan (meja nakes).', d: 'tables' },
  lp3: { s: '📈 KMS = grafik berat menurut umur: garis naik di pita hijau = N (sehat). Tidak naik 2× atau jatuh di bawah garis merah = 🚑 rujuk. Tinggi badan tidak ada → stunting tak terbaca di KMS.', d: 'kms' },
  lg1: { s: '📏 Anak di bawah garis −2 SD (TB/U) = stunting, di bawah −3 SD = sangat pendek. 1000 HPK = dari 🤰 hamil sampai 🎂 ulang tahun ke-2. Spesifik 30% (kesehatan), sensitif 70% (air, pangan, sanitasi).' },
  lg2: { s: '🥕 Kurang vitamin A = senja jadi gelap 🌆 → kornea meleleh (keratomalasia). 🩸 Kurang Fe = anemia. 🧂 Kurang yodium = gondok & kretin → pakai garam beryodium.' },
  lc1: { s: '🪜 Tangga 5 anak tangga: 1 promosi kesehatan · 2 proteksi spesifik = PRIMER 🛡️ · 3 diagnosis & pengobatan dini = SEKUNDER 🔎 · 4 batasi cacat · 5 rehabilitasi = TERSIER 🦽.', d: 'prevention' },
  lc2: { s: '🍬 DM: 🛡️ CERDIK untuk yang sehat → 🔎 cek gula di Posbindu → 🦽 Prolanis (dibayar BPJS) & rawat kaki. Penyandang PTM ingat PATUH 📅.' },
  lb1: { s: '💳 Kartu BPJS punya 3 asas (kemanusiaan, manfaat, keadilan sosial). Tak cari untung 🚫💰 (nirlaba), bisa dibawa pindah 🧳 (portabilitas), saling bantu 🤝 (gotong royong), wajib 📌. Kelas → KRIS 🛏️.' },
  lb2: { s: '💳 PBI = iuran dibayar negara. Pekerja 5% (4% kantor + 1% diri). Puskesmas dibayar 🧾 kapitasi (per kepala), RS dibayar 🏨 INA-CBGs (per paket diagnosis).' },
  lk1: { s: '🤰🛡️ Empat tiang Safe Motherhood: KB · ANC · persalinan bersih & aman · pelayanan obstetri esensial. 12T diurutkan dari timbang → tekanan darah → LILA → TFU → DJJ → Td → TTD → lab → tatalaksana → temu wicara → 📺 USG → 🧠 skrining jiwa (dua terakhir = tambahan dari 10T lama).' },
  lk2: { s: '🛡️ MKJP = IUD, implan, MOW, MOP (tahan lama). Non-MKJP = pil, suntik, kondom. IUD polos = benda asing 🪨; IUD medicated = 🥉 tembaga (spermisida) atau hormon LNG.' },
  ll1: { s: '🚨 Tujuh alarm KLB, cukup satu yang berbunyi. Alarm dimatikan setelah 2 × masa inkubasi tanpa kasus. Pemda: KLB; Menkes: wabah.' },
  ll2: { s: '🏃 Germas 3 utama: 🩺 cek kesehatan · 🥦 sayur-buah · 🏃 aktivitas fisik. 🦟 3M Plus: menguras, menutup, mendaur ulang + ikan. 🎗️ HIV: A-B-C-D-E.' },
  ll3: { s: '🏠 Rumah PHBS 10 kamar: 👩‍⚕️ lahir di nakes · 🤱 ASI · ⚖️ timbang · 🧼 cuci tangan · 💧 air bersih · 🚽 jamban · 🦟 jentik · 🥦 sayur · 🏃 olahraga · 🚭 tanpa rokok.' },
  lx1: { s: '🚨 Sentinel = KTD terberat. 6 SKP = 6 pintu kamar. 🪜 7 anak tangga diagnosis PAK. 🦺 APD selalu pilihan terakhir.' },
  lx2: { s: '⭐ Bintang 5 jari: 🩺 care provider · ⚖️ decision maker · 🗣️ communicator · 🧭 community leader · 📋 manager. +2 Indonesia: 🔬 researcher & 🙏 IMTAQ.', d: 'star' }
};

// ---------- Diagram kecil (SVG inline, warna mengikuti tema) ----------
const _t = (x, y, s, o = {}) => `<text x="${x}" y="${y}" font-size="${o.fs || 11}" text-anchor="${o.a || 'middle'}" ${o.b ? 'font-weight="700"' : ''} fill="${o.c || 'var(--ink)'}">${s}</text>`;
const _svg = (w, h, body, label) => `<svg class="hfdiag" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const HF_DIAGRAMS = {
  pyramid() {
    const shape = (x, rows, name) => rows.map((w, i) => `<rect x="${x + 50 - w / 2}" y="${10 + i * 14}" width="${w}" height="11" rx="2" fill="var(--accent)" opacity="${0.45 + i * 0.1}"/>`).join('') + _t(x + 50, 98, name, { b: 1 });
    return _svg(330, 112, shape(0, [14, 26, 40, 56, 72, 90], 'Ekspansif') + shape(115, [30, 44, 56, 62, 58, 48], 'Konstriktif') + shape(230, [44, 54, 58, 60, 60, 60], 'Stasioner')
      + _t(8, 108, '👨 L kiri', { a: 'start', fs: 10, c: 'var(--ink-3)' }) + _t(322, 108, 'P kanan 👩', { a: 'end', fs: 10, c: 'var(--ink-3)' }), 'Tiga bentuk piramida penduduk');
  },
  bathtub() {
    return _svg(320, 130, `<path d="M70 20v18" stroke="var(--ink-2)" stroke-width="6" stroke-linecap="round"/><path d="M60 18h30" stroke="var(--ink-2)" stroke-width="6" stroke-linecap="round"/>
      <path d="M78 40q0 18 0 22" stroke="var(--tulis)" stroke-width="4" stroke-dasharray="4 4"/>
      <path d="M40 60h240v34a16 16 0 0 1-16 16H56a16 16 0 0 1-16-16z" fill="none" stroke="var(--ink-2)" stroke-width="3"/>
      <path d="M43 74h234v20a13 13 0 0 1-13 13H56a13 13 0 0 1-13-13z" fill="var(--tulis)" opacity=".35"/>
      <path d="M250 110v14" stroke="var(--danger)" stroke-width="4" stroke-dasharray="3 3"/>`
      + _t(120, 24, 'Keran = INSIDENSI (kasus baru)', { a: 'start', b: 1, c: 'var(--tulis)' }) + _t(160, 92, 'Air dalam bak = PREVALENSI (lama + baru)', { b: 1 })
      + _t(200, 126, 'Buangan = sembuh / meninggal', { a: 'end', fs: 10, c: 'var(--danger)' }), 'Analogi bak mandi insidensi dan prevalensi');
  },
  fishbone() {
    const bones = [['Manusia', 70, 1], ['Metode', 150, 1], ['Sarana', 230, 1], ['Dana', 110, -1], ['Lingkungan', 190, -1]];
    return _svg(330, 130, `<path d="M20 65h250" stroke="var(--ink-2)" stroke-width="3"/><path d="M270 45l45 20-45 20z" fill="var(--accent)"/>`
      + bones.map(([n, x, d]) => `<path d="M${x} ${65 - d * 42}l30 ${d * 42}" stroke="var(--ink-2)" stroke-width="2"/>` + _t(x - 2, d > 0 ? 16 : 122, n, { b: 1, fs: 11 })).join('')
      + _t(292, 58, 'Masalah', { fs: 9, c: 'var(--accent-ink)', b: 1 }), 'Diagram fishbone lima tulang');
  },
  tables() {
    const L = ['Daftar', 'Timbang', 'Catat KMS', 'Penyuluhan', 'Pelayanan'];
    return _svg(330, 90, L.map((n, i) => `<rect x="${6 + i * 65}" y="22" width="56" height="34" rx="6" fill="${i === 4 ? 'var(--ok-soft)' : 'var(--surface-2)'}" stroke="${i === 4 ? 'var(--ok)' : 'var(--line)'}"/>` + _t(34 + i * 65, 44, 'Meja ' + (i + 1), { b: 1, fs: 10 }) + _t(34 + i * 65, 72, n, { fs: 9.5 })).join('')
      + _t(110, 14, 'Kader (meja 1–4)', { fs: 10, c: 'var(--ink-3)' }) + _t(298, 14, 'Nakes', { fs: 10, c: 'var(--ok)', b: 1 }), 'Lima meja posyandu');
  },
  prevention() {
    const L = [['Promosi kesehatan', 'var(--ok)'], ['Proteksi spesifik', 'var(--ok)'], ['Diagnosis & obat dini', 'var(--tulis)'], ['Batasi cacat', 'var(--post)'], ['Rehabilitasi', 'var(--post)']];
    return _svg(330, 140, L.map(([n, c], i) => `<rect x="${10 + i * 40}" y="${110 - i * 22}" width="${320 - 10 - i * 40}" height="20" rx="4" fill="${c}" opacity=".3"/>` + _t(16 + i * 40, 124 - i * 22, (i + 1) + '. ' + n, { a: 'start', fs: 10.5, b: 1 })).join('')
      + _t(322, 124, 'PRIMER', { a: 'end', fs: 9, c: 'var(--ok)', b: 1 }) + _t(322, 80, 'SEKUNDER', { a: 'end', fs: 9, c: 'var(--tulis)', b: 1 }) + _t(322, 36, 'TERSIER', { a: 'end', fs: 9, c: 'var(--post)', b: 1 }), 'Tangga lima level pencegahan');
  },
  kms() {
    return _svg(320, 130, `<rect x="40" y="10" width="270" height="95" fill="var(--surface-2)"/>
      <path d="M40 100 C110 60 200 40 310 28 L310 58 C200 70 110 88 40 104z" fill="var(--ok)" opacity=".35"/>
      <path d="M40 108 C110 92 200 80 310 72" stroke="var(--danger)" stroke-width="2" fill="none"/>
      <path d="M40 10v95h270" stroke="var(--ink-2)" stroke-width="1.5" fill="none"/>
      <path d="M60 96 L100 84 L140 74 L180 66" stroke="var(--accent)" stroke-width="2.5" fill="none"/><circle cx="180" cy="66" r="3.5" fill="var(--accent)"/>`
      + _t(175, 124, 'Sumbu X = umur (bulan)', { fs: 10 }) + _t(14, 60, 'BB', { fs: 10, b: 1 }) + _t(240, 46, 'pita hijau = naik (N)', { fs: 9.5, c: 'var(--ok)', b: 1 }) + _t(250, 92, 'garis merah (BGM) → rujuk', { fs: 9.5, c: 'var(--danger)' }), 'Grafik KMS berat badan menurut umur');
  },
  radius() {
    return _svg(300, 120, `<circle cx="80" cy="60" r="48" fill="var(--accent-soft)" stroke="var(--accent)"/><path d="M80 60h48" stroke="var(--ink)" stroke-width="2"/><circle cx="80" cy="60" r="4" fill="var(--danger)"/>`
      + _t(104, 54, 'r', { b: 1 }) + _t(150, 40, 'r = √(L ÷ π)', { a: 'start', b: 1, fs: 13 }) + _t(150, 64, '< 3 km → optimal', { a: 'start', fs: 11, c: 'var(--ok)' }) + _t(150, 84, '< 5 km → efektif', { a: 'start', fs: 11, c: 'var(--tulis)' }) + _t(150, 104, '≥ 5 km → kurang efektif', { a: 'start', fs: 11, c: 'var(--danger)' }), 'Radius wilayah kerja');
  },
  gap() {
    return _svg(300, 120, `<rect x="40" y="20" width="60" height="85" fill="var(--surface-2)" stroke="var(--line)"/><rect x="40" y="36" width="60" height="69" fill="var(--tulis)" opacity=".5"/>
      <path d="M30 20h85" stroke="var(--ok)" stroke-width="2.5" stroke-dasharray="5 3"/><path d="M108 20v16" stroke="var(--danger)" stroke-width="3"/>`
      + _t(122, 24, 'Target 100% 🎯', { a: 'start', fs: 11, c: 'var(--ok)', b: 1 }) + _t(122, 44, 'Cakupan 81,5% 📊', { a: 'start', fs: 11, b: 1 }) + _t(122, 66, 'Kesenjangan = −18,5% 📉', { a: 'start', fs: 11, c: 'var(--danger)', b: 1 })
      + _t(122, 88, '(−) = masalah pelayanan', { a: 'start', fs: 10.5 }) + _t(70, 117, 'cakupan = pencapaian ÷ sasaran', { fs: 9.5, c: 'var(--ink-3)' }), 'Kesenjangan cakupan dan target');
  },
  ladder() {
    const L = [['KPC', '⚠️'], ['KNC', '😮‍💨'], ['KTC', '🙂'], ['KTD', '🤕'], ['Sentinel', '🚨']];
    return _svg(330, 90, L.map(([n, e], i) => `<rect x="${6 + i * 65}" y="${60 - i * 11}" width="58" height="${24 + i * 11}" rx="5" fill="var(--danger)" opacity="${0.15 + i * 0.15}"/>` + _t(35 + i * 65, 52 - i * 11, e, { fs: 15 }) + _t(35 + i * 65, 80, n, { b: 1, fs: 10.5 })).join(''), 'Tangga keparahan insiden');
  },
  funnel() {
    const L = ['Eliminasi', 'Substitusi', 'Rekayasa teknik', 'Administratif', 'APD'];
    return _svg(300, 130, L.map((n, i) => `<rect x="${20 + i * 22}" y="${8 + i * 24}" width="${260 - i * 44}" height="20" rx="4" fill="var(--accent)" opacity="${0.75 - i * 0.12}"/>` + _t(150, 22 + i * 24, n, { b: 1, fs: 11, c: i < 2 ? 'var(--accent-ink)' : 'var(--ink)' })).join(''), 'Hierarki pengendalian bahaya kerja');
  },
  stairs7() {
    const L = ['Dx klinis', 'Pajanan', 'Hubungan', 'Besar', 'Faktor ind.', 'Di luar kerja', 'Dx PAK'];
    return _svg(330, 120, L.map((n, i) => `<rect x="${4 + i * 46}" y="${96 - i * 13}" width="44" height="${20 + i * 13}" rx="3" fill="var(--lisan)" opacity="${0.2 + i * 0.1}"/>` + _t(26 + i * 46, 90 - i * 13, (i + 1), { b: 1, fs: 12 }) + _t(26 + i * 46, 116, n, { fs: 8 })).join(''), 'Tujuh langkah diagnosis PAK');
  },
  train() {
    const L = ['Data', 'Masalah', 'USG', 'Fishbone', 'POA'];
    return _svg(330, 70, L.map((n, i) => `<rect x="${4 + i * 65}" y="18" width="58" height="30" rx="7" fill="var(--tulis)" opacity=".35"/><circle cx="${18 + i * 65}" cy="52" r="5" fill="var(--ink-2)"/><circle cx="${50 + i * 65}" cy="52" r="5" fill="var(--ink-2)"/>` + _t(33 + i * 65, 37, n, { b: 1, fs: 10.5 }) + (i < 4 ? _t(65 + i * 65, 36, '→', { fs: 12 }) : '')).join(''), 'Kereta alur analisis');
  },
  building() {
    const L = ['5 Lintas klaster', '4 Penyakit menular', '3 Dewasa & lansia', '2 Ibu & anak', '1 Manajemen'];
    return _svg(260, 140, L.map((n, i) => `<rect x="50" y="${8 + i * 25}" width="160" height="22" rx="3" fill="var(--accent)" opacity="${0.2 + (4 - i) * 0.1}"/>` + _t(130, 23 + i * 25, n, { b: 1, fs: 11 })).join(''), 'Gedung lima klaster puskesmas');
  },
  hand() {
    const L = ['Komitmen', 'Diagnosis', 'PMO', 'Obat', 'Catat'];
    return _svg(300, 100, L.map((n, i) => `<rect x="${20 + i * 54}" y="${20 + Math.abs(2 - i) * 8}" width="36" height="${60 - Math.abs(2 - i) * 8}" rx="16" fill="var(--post)" opacity=".35"/>` + _t(38 + i * 54, 96, n, { fs: 10, b: 1 })).join(''), 'Lima jari DOTS');
  },
  activepassive() {
    return _svg(320, 90, _t(80, 22, 'PASIF', { b: 1, c: 'var(--tulis)' }) + _t(80, 50, '🧍 → 🏥', { fs: 22 }) + _t(80, 76, 'pasien datang sendiri', { fs: 10 })
      + _t(240, 22, 'AKTIF', { b: 1, c: 'var(--ok)' }) + _t(240, 50, '🧑‍⚕️ → 🏠', { fs: 22 }) + _t(240, 76, 'petugas mencari ke rumah', { fs: 10 }), 'Penemuan kasus aktif dan pasif');
  },
  calendar() {
    const L = [['< 24 jam', 'HB0'], ['1 bln', 'BCG'], ['2-3-4 bln', 'DPT-HB-Hib'], ['9 bln', 'MR']];
    return _svg(320, 80, `<path d="M20 40h280" stroke="var(--line)" stroke-width="3"/>` + L.map(([w, v], i) => `<circle cx="${40 + i * 80}" cy="40" r="8" fill="var(--accent)"/>` + _t(40 + i * 80, 22, w, { fs: 10, c: 'var(--ink-3)' }) + _t(40 + i * 80, 66, v, { b: 1, fs: 11 })).join(''), 'Jadwal imunisasi dasar');
  },
  star() {
    const L = ['Care provider', 'Decision maker', 'Communicator', 'Community leader', 'Manager'];
    const pts = L.map((_, i) => { const a = -Math.PI / 2 + i * 2 * Math.PI / 5; return [160 + 48 * Math.cos(a), 66 + 48 * Math.sin(a)]; });
    return _svg(320, 140, `<polygon points="${pts.map((p, i) => pts[(i * 2) % 5].join(',')).join(' ')}" fill="var(--post)" opacity=".35" stroke="var(--post)"/>`
      + L.map((n, i) => { const [x, y] = pts[i]; return _t(x + (x > 165 ? 10 : x < 155 ? -10 : 0), y + (y < 40 ? -6 : 14), n, { fs: 10, b: 1, a: x > 165 ? 'start' : x < 155 ? 'end' : 'middle' }); }).join(''), 'Five Star Doctor');
  }
};

// Ambil simbol untuk teks (maks n, tanpa duplikat). Kata kunci dari jawaban didahulukan.
function hfSymbolsFor(text, first, n = 3) {
  const out = []; const seen = new Set();
  const scan = (t) => { const s = String(t || '').toLowerCase(); for (const [re, e] of HF_SYMBOLS) { if (out.length >= n) return; if (re.test(s) && !seen.has(e)) { seen.add(e); out.push(e); } } };
  scan(first); scan(text);
  return out;
}
