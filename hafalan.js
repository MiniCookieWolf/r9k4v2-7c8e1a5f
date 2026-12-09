/* Hafalan Posttest — jalur hafalan linear.
   Struktur: MODUL → LANGKAH (5–7 fakta kecil) → Uji Modul → Ujian Akhir.
   Item: p = soal dengan "___" untuk bagian yang harus diingat,
         a = jawaban (a[0] ditampilkan; sisanya variasi yang juga benar),
         keys = (opsional) semua kata kunci ini harus ada → untuk jawaban daftar (urutan bebas),
         num/tol = (opsional) jawaban angka dengan toleransi,
         n = catatan setelah menjawab. */
'use strict';
const HAFALAN = [
  // =============================================================== 1. VITAL STATISTIK (kisi-kisi dr. Cindra)
  { id: 'vs', title: 'Vital Statistik', tag: 'Kisi-kisi dr. Cindra', color: '#c2570c', units: [
    { id: 'vs1', t: 'Konsep dasar statistik vital', items: [
      { id: 'vs1a', p: 'Statistik vital mencatat peristiwa vital: kelahiran (fertilitas), kematian (mortalitas), kesakitan (___), dan migrasi.', a: ['morbiditas'] },
      { id: 'vs1b', p: 'Lahir hidup = bayi lahir berapa pun usia kehamilannya, menunjukkan tanda kehidupan: bernapas, ___, denyut tali pusat, gerakan otot.', a: ['denyut jantung', 'detak jantung'] },
      { id: 'vs1c', p: 'Lahir mati = janin usia kehamilan ≥ ___ minggu tanpa tanda kehidupan.', a: ['28'], num: 28 },
      { id: 'vs1d', p: 'Fertilitas = hasil reproduksi nyata (bayi lahir hidup); kemampuan biologis untuk bereproduksi disebut ___.', a: ['fekunditas'] },
      { id: 'vs1e', p: 'Penyebut (pembagi) AKI dan AKB sama-sama jumlah ___.', a: ['kelahiran hidup', 'KH', 'lahir hidup'], n: 'Bukan jumlah ibu hamil, bukan jumlah penduduk.' }
    ] },
    { id: 'vs2', t: 'Rumus fertilitas: CBR, GFR, ASFR, TFR', items: [
      { id: 'vs2a', p: 'CBR = jumlah kelahiran hidup 1 tahun ÷ jumlah ___ × 1.000.', a: ['penduduk pertengahan tahun'], keys: ['penduduk', 'pertengahan'] },
      { id: 'vs2b', p: 'GFR = kelahiran hidup ÷ jumlah perempuan usia ___ tahun × 1.000.', a: ['15–49', '15-49', '15 sampai 49'], keys: ['15', '49'] },
      { id: 'vs2c', p: 'ASFR₁ adalah kelompok umur ibu ___ tahun.', a: ['15–19', '15-19'], keys: ['15', '19'] },
      { id: 'vs2d', p: 'ASFR₇ adalah kelompok umur ibu ___ tahun.', a: ['45–49', '45-49'], keys: ['45', '49'] },
      { id: 'vs2e', p: 'TFR = ___ × jumlah ASFR₁₋₇ ÷ 1.000.', a: ['5', 'lima'], num: 5, n: 'Dikali 5 karena tiap kelompok umur 5 tahun.' },
      { id: 'vs2f', p: 'Klasifikasi CBR: < 20 rendah, 20–30 sedang, > ___ tinggi (per 1.000).', a: ['30'], num: 30 }
    ] },
    { id: 'vs3', t: 'Rumus mortalitas: CDR, IMR, AKN, MMR, CFR', items: [
      { id: 'vs3a', p: 'IMR (AKB) = kematian bayi usia < ___ tahun ÷ kelahiran hidup × 1.000.', a: ['1', 'satu'], num: 1, n: 'Bayi = 0–11 bulan.' },
      { id: 'vs3b', p: 'AKN (neonatal) = kematian bayi usia 0–___ hari per 1.000 KH.', a: ['28'], num: 28 },
      { id: 'vs3c', p: 'Konstanta (k) MMR/AKI adalah ___.', a: ['100.000', '100000', '100 000'], num: 100000 },
      { id: 'vs3d', p: 'Kematian ibu dihitung selama hamil, bersalin, dan nifas sampai ___ hari.', a: ['42'], num: 42 },
      { id: 'vs3e', p: 'Kematian ibu hamil karena kecelakaan lalu lintas atau DBD ___ dihitung dalam MMR.', a: ['tidak', 'tidak boleh'], n: 'Hanya sebab obstetri (perdarahan, eklampsia, infeksi nifas, abortus, KET).' },
      { id: 'vs3f', p: 'CFR = jumlah kematian akibat penyakit ÷ jumlah ___ penyakit tersebut × 100%.', a: ['penderita'] }
    ] },
    { id: 'vs4', t: 'Morbiditas: insidensi vs prevalensi', items: [
      { id: 'vs4a', p: 'Insidensi menghitung kasus ___ saja.', a: ['baru'] },
      { id: 'vs4b', p: 'Prevalensi menghitung kasus ___ + baru.', a: ['lama'] },
      { id: 'vs4c', p: 'Penyebut insidensi = populasi ___ (penduduk dikurangi yang sudah sakit).', a: ['berisiko', 'at risk'] },
      { id: 'vs4d', p: 'Hubungan prevalensi dan insidensi: P ≈ I × ___.', a: ['D', 'durasi', 'lama sakit'] },
      { id: 'vs4e', p: 'Insidensi pada periode terbatas saat KLB (mis. keracunan makanan) disebut ___.', a: ['attack rate', 'AR'] },
      { id: 'vs4f', p: 'Insidensi berguna untuk menilai risiko & etiologi; prevalensi berguna untuk menilai ___ dan perencanaan layanan.', a: ['beban penyakit', 'besar masalah', 'beban'], keys: ['beban'] }
    ] },
    { id: 'vs5', t: 'Demografi & piramida penduduk', items: [
      { id: 'vs5a', p: 'Dependency ratio = (penduduk 0–14 + ≥ 65 tahun) ÷ penduduk ___ tahun × 100.', a: ['15–64', '15-64'], keys: ['15', '64'] },
      { id: 'vs5b', p: 'Dependency ratio < ___ menandakan masa bonus demografi.', a: ['50'], num: 50 },
      { id: 'vs5c', p: 'Sex ratio = jumlah laki-laki ÷ jumlah ___ × 100.', a: ['perempuan', 'wanita'] },
      { id: 'vs5d', p: 'Piramida berdasar lebar (CBR & CDR tinggi, penduduk muda) disebut piramida ___.', a: ['ekspansif'] },
      { id: 'vs5e', p: 'Piramida yang dasarnya menyempit (fertilitas turun cepat) disebut ___.', a: ['konstriktif'] },
      { id: 'vs5f', p: 'Pada piramida penduduk, laki-laki digambar di sisi ___.', a: ['kiri'] }
    ] },
    { id: 'vs6', t: 'Hitung cepat statistik vital', items: [
      { id: 'vs6a', p: 'KH 650, penduduk 32.740. CBR = ___ per 1.000 (2 desimal).', a: ['19,85'], num: 19.85, tol: 0.05 },
      { id: 'vs6b', p: 'Kematian bayi 7, KH 650. IMR = ___ per 1.000 KH (2 desimal).', a: ['10,77'], num: 10.77, tol: 0.05 },
      { id: 'vs6c', p: 'Kematian ibu (sebab obstetri) 2, KH 650. MMR = ___ per 100.000 KH (bulatkan).', a: ['308'], num: 307.7, tol: 1 },
      { id: 'vs6d', p: 'Jumlah ASFR₁₋₇ = 566,03. TFR = ___ (2 desimal).', a: ['2,83'], num: 2.83, tol: 0.02 },
      { id: 'vs6e', p: 'Kasus baru TB 20; penduduk 30.000; sudah sakit 110. Insidensi = ___ per 10.000 (2 desimal).', a: ['6,69'], num: 6.69, tol: 0.03, n: '20 ÷ (30.000 − 110) × 10.000.' },
      { id: 'vs6f', p: 'Penduduk 0–14 = 25.000; ≥ 65 = 5.000; 15–64 = 60.000. Dependency ratio = ___.', a: ['50'], num: 50, tol: 0.1 }
    ] }
  ] },

  // =============================================================== 2. DOTS & PROGRAM TB (kisi-kisi dr. Cindra)
  { id: 'tb', title: 'DOTS & Program TB Nasional', tag: 'Kisi-kisi dr. Cindra', color: '#c2570c', units: [
    { id: 'tb1', t: 'Strategi DOTS (5 komponen)', items: [
      { id: 'tb1a', p: 'DOTS komponen 1: ___ politis (termasuk pendanaan).', a: ['komitmen'] },
      { id: 'tb1b', p: 'DOTS komponen 2: diagnosis ___ yang bermutu (kini TCM).', a: ['bakteriologis', 'mikroskopis'] },
      { id: 'tb1c', p: 'DOTS komponen 3: pengobatan standar dengan pengawasan langsung oleh ___.', a: ['PMO', 'pengawas menelan obat', 'pengawas minum obat'] },
      { id: 'tb1d', p: 'DOTS komponen 4: jaminan ketersediaan ___.', a: ['OAT', 'obat', 'obat anti tuberkulosis'] },
      { id: 'tb1e', p: 'DOTS komponen 5: sistem ___ dan pelaporan baku (kini SITB).', a: ['pencatatan'] }
    ] },
    { id: 'tb2', t: 'Klasifikasi pasien TB', items: [
      { id: 'tb2a', p: 'Pasien baru TB = belum pernah minum OAT atau minum OAT < ___ dosis (< 1 bulan).', a: ['28'], num: 28 },
      { id: 'tb2b', p: 'Pernah sembuh/pengobatan lengkap lalu didiagnosis TB lagi = kasus ___.', a: ['kambuh', 'relaps'] },
      { id: 'tb2c', p: 'Putus berobat (lost to follow-up) = tidak minum OAT ≥ ___ bulan berturut-turut.', a: ['2', 'dua'], num: 2 },
      { id: 'tb2d', p: 'Pemeriksaan diagnosis TB yang diprioritaskan: ___ (juga mendeteksi resistansi rifampisin).', a: ['TCM', 'tes cepat molekuler'] },
      { id: 'tb2e', p: 'Berdasar lokasi anatomi, TB dibagi TB paru dan TB ___.', a: ['ekstra paru', 'ekstraparu'] }
    ] },
    { id: 'tb3', t: 'Pengobatan, follow-up & PMO', items: [
      { id: 'tb3a', p: 'Paduan TB sensitif obat dewasa: ___.', a: ['2RHZE/4RH', '2RHZE 4RH', '2HRZE/4HR', '2HRZE 4HR'], keys: ['2rhze', '4rh'] },
      { id: 'tb3b', p: 'Fase intensif berlangsung ___ bulan.', a: ['2', 'dua'], num: 2 },
      { id: 'tb3c', p: 'Pemeriksaan dahak follow-up: akhir bulan ke-2, ke-___, dan akhir pengobatan (ke-6).', a: ['5', 'lima'], num: 5 },
      { id: 'tb3d', p: 'Efek samping isoniazid (H) yang dicegah dengan vitamin B6: ___.', a: ['neuropati perifer', 'neuropati'], keys: ['neuropati'] },
      { id: 'tb3e', p: 'Efek samping etambutol (E): gangguan penglihatan / ___.', a: ['neuritis optik', 'buta warna'], keys: ['optik'] },
      { id: 'tb3f', p: 'Rifampisin membuat urin dan air mata berwarna ___.', a: ['merah', 'oranye', 'merah-oranye'] }
    ] },
    { id: 'tb4', t: 'Penemuan kasus & investigasi kontak', items: [
      { id: 'tb4a', p: 'Penemuan kasus ___ = pasien bergejala datang sendiri ke faskes.', a: ['pasif', 'pasif intensif'], keys: ['pasif'] },
      { id: 'tb4b', p: 'Penemuan kasus ___ = petugas/kader turun mencari kasus di masyarakat (mis. investigasi kontak).', a: ['aktif', 'aktif masif'], keys: ['aktif'] },
      { id: 'tb4c', p: 'Investigasi kontak dimulai dari kasus ___, lalu mendata kontak serumah & kontak erat.', a: ['indeks'] },
      { id: 'tb4d', p: 'Kontak yang tidak sakit TB diberi ___ (mis. 3HP atau 6H).', a: ['TPT', 'terapi pencegahan TB', 'terapi pencegahan tuberkulosis'] },
      { id: 'tb4e', p: 'TOSS TBC = Temukan, Obati ___ TBC.', a: ['Sampai Sembuh'], keys: ['sampai', 'sembuh'] },
      { id: 'tb4f', p: 'Kasus TB yang ada di masyarakat tapi tidak tercatat di program disebut ___.', a: ['missing cases', 'missing case'], keys: ['missing'] }
    ] },
    { id: 'tb5', t: 'Indikator program TB', items: [
      { id: 'tb5a', p: 'CDR (treatment coverage) = kasus TB ditemukan & diobati ÷ ___ × 100%.', a: ['estimasi kasus TB', 'perkiraan kasus'], keys: ['estimasi'] },
      { id: 'tb5b', p: 'Estimasi kasus TB = angka insidens ÷ 100.000 × jumlah ___.', a: ['penduduk'] },
      { id: 'tb5c', p: 'Target CDR/treatment coverage: ≥ ___%.', a: ['90'], num: 90 },
      { id: 'tb5d', p: 'CNR dihitung per ___ penduduk.', a: ['100.000', '100000'], num: 100000 },
      { id: 'tb5e', p: 'Target cure rate (angka kesembuhan): ≥ ___%.', a: ['85'], num: 85 },
      { id: 'tb5f', p: 'TSR = (sembuh + pengobatan ___) ÷ pasien diobati × 100%, target ≥ 90%.', a: ['lengkap'] }
    ] },
    { id: 'tb6', t: 'Hitung cepat indikator TB', items: [
      { id: 'tb6a', p: 'Insidens 387/100.000; penduduk 80.000. Estimasi kasus TB = ___ (1 desimal).', a: ['309,6'], num: 309.6, tol: 0.5 },
      { id: 'tb6b', p: 'Ditemukan 155 kasus; estimasi 458. CDR = ___% (1 desimal).', a: ['33,8'], num: 33.8, tol: 0.2 },
      { id: 'tb6c', p: '155 kasus TB; penduduk 120.000. CNR = ___ per 100.000 (bulatkan).', a: ['129'], num: 129.2, tol: 1 },
      { id: 'tb6d', p: '100 pasien baru BTA(+) diobati: 78 sembuh, 10 lengkap. TSR = ___%.', a: ['88'], num: 88, tol: 0.1 },
      { id: 'tb6e', p: 'Dari data yang sama, cure rate = ___%.', a: ['78'], num: 78, tol: 0.1, n: 'Hanya yang sembuh: 78 ÷ 100.' }
    ] }
  ] },

  // =============================================================== 3. PATIENT SAFETY (dr. July Ivone)
  { id: 'ps', title: 'Patient Safety', tag: 'dr. July Ivone', color: '#7a3fb3', units: [
    { id: 'ps1', t: 'Jenis insiden keselamatan pasien', items: [
      { id: 'ps1a', p: 'Kondisi berpotensi cedera, belum ada insiden (mis. ventilator rusak belum dipakai) = ___.', a: ['KPC', 'kondisi potensial cedera'] },
      { id: 'ps1b', p: 'Insiden belum terpapar ke pasien (obat salah disadari sebelum diberikan) = ___.', a: ['KNC', 'kejadian nyaris cedera'] },
      { id: 'ps1c', p: 'Insiden sudah terpapar ke pasien tetapi tidak menimbulkan cedera = ___.', a: ['KTC', 'kejadian tidak cedera'] },
      { id: 'ps1d', p: 'Insiden yang mengakibatkan cedera pada pasien = ___.', a: ['KTD', 'kejadian tidak diharapkan'] },
      { id: 'ps1e', p: 'KTD yang mengakibatkan kematian atau cedera serius/permanen = kejadian ___.', a: ['sentinel'] }
    ] },
    { id: 'ps2', t: '6 Sasaran Keselamatan Pasien (SKP)', items: [
      { id: 'ps2a', p: 'SKP 1: ketepatan ___ pasien (minimal 2 identitas, bukan nomor kamar).', a: ['identifikasi'] },
      { id: 'ps2b', p: 'SKP 2: peningkatan ___ efektif (SBAR, TBaK).', a: ['komunikasi'] },
      { id: 'ps2c', p: 'SKP 3: peningkatan keamanan obat yang perlu ___ (high-alert, LASA, elektrolit pekat).', a: ['diwaspadai', 'high alert'] },
      { id: 'ps2d', p: 'SKP 4: kepastian tepat lokasi, tepat prosedur, tepat pasien ___.', a: ['operasi', 'pembedahan'] },
      { id: 'ps2e', p: 'SKP 5: pengurangan risiko ___ terkait pelayanan kesehatan (hand hygiene).', a: ['infeksi'] },
      { id: 'ps2f', p: 'SKP 6: pengurangan risiko pasien ___.', a: ['jatuh'] }
    ] },
    { id: 'ps3', t: 'Cuci tangan, obat & komunikasi', items: [
      { id: 'ps3a', p: '5 momen cuci tangan WHO: ___ sebelum dan 3 sesudah.', a: ['2', 'dua'], num: 2 },
      { id: 'ps3b', p: 'Dua momen "sebelum": sebelum kontak pasien dan sebelum tindakan ___.', a: ['aseptik', 'aseptic'] },
      { id: 'ps3c', p: 'LASA = Look-Alike ___-Alike (obat yang rupa/ucapannya mirip).', a: ['Sound'] },
      { id: 'ps3d', p: 'Prinsip 5R pemberian obat: right patient, drug, dose, route, ___.', a: ['time', 'waktu'] },
      { id: 'ps3e', p: 'TBaK (perintah lisan/telepon) = Tulis, Baca kembali, ___.', a: ['Konfirmasi'] },
      { id: 'ps3f', p: 'SBAR = Situation, Background, Assessment, ___.', a: ['Recommendation', 'rekomendasi'] }
    ] },
    { id: 'ps4', t: 'Pelaporan & penanganan insiden', items: [
      { id: 'ps4a', p: 'Laporan insiden internal ke Tim Keselamatan Pasien paling lambat ___ jam.', a: ['2×24', '2x24', '48'], keys: ['24'] },
      { id: 'ps4b', p: 'Grading risiko insiden memakai 4 warna: biru, hijau, kuning, dan ___.', a: ['merah'] },
      { id: 'ps4c', p: 'Insiden kuning, merah, dan sentinel dianalisis dengan ___ (≤ 45 hari).', a: ['RCA', 'root cause analysis'] },
      { id: 'ps4d', p: 'Menjelaskan insiden kepada pasien/keluarga secara jujur & terbuka disebut open ___.', a: ['disclosure'] },
      { id: 'ps4e', p: 'Dasar hukum keselamatan pasien: PMK Nomor ___ Tahun 2017.', a: ['11'], num: 11 }
    ] },
    { id: 'ps5', t: 'Kasus: tentukan jenis insiden', items: [
      { id: 'ps5a', p: 'Label sampel darah tertukar → transfusi inkompatibel → pasien meninggal. Jenis insiden: ___.', a: ['sentinel', 'kejadian sentinel'], n: 'SKP 1 (identifikasi). Wajib RCA.' },
      { id: 'ps5b', p: 'Pasien jatuh karena pagar tempat tidur lupa dipasang, memar ringan. Jenis insiden: ___.', a: ['KTD'], n: 'Ada cedera tapi tidak fatal/permanen → KTD, SKP 6.' },
      { id: 'ps5c', p: 'KCl pekat masuk 10 cc menggantikan NaCl 0,9%, pasien tanpa gejala. Jenis insiden: ___.', a: ['KTC'], n: 'Sudah terpapar, tidak cedera. SKP 3.' },
      { id: 'ps5d', p: 'Apoteker sadar obat dua pasien tertukar sebelum diserahkan. Jenis insiden: ___.', a: ['KNC'] },
      { id: 'ps5e', p: 'Bayi tertukar di klinik bersalin. Jenis insiden: ___.', a: ['sentinel', 'kejadian sentinel'] }
    ] }
  ] },

  // =============================================================== 4. KIA, KB, IMUNISASI (dr. Dani)
  { id: 'kia', title: 'KIA, KB & Imunisasi', tag: 'dr. Dani', color: '#1f5fae', units: [
    { id: 'kia1', t: 'ANC & 10T', items: [
      { id: 'kia1a', p: 'ANC minimal ___ kali selama kehamilan (standar terbaru).', a: ['6', 'enam'], num: 6 },
      { id: 'kia1b', p: 'Pembagian ANC: trimester 1 = 2x, trimester 2 = 1x, trimester 3 = ___x.', a: ['3', 'tiga'], num: 3 },
      { id: 'kia1c', p: 'Minimal ___ kali ANC diperiksa oleh dokter.', a: ['2', 'dua'], num: 2 },
      { id: 'kia1d', p: 'Ibu hamil KEK bila LILA < ___ cm.', a: ['23,5', '23.5'], num: 23.5, tol: 0.01 },
      { id: 'kia1e', p: 'Tablet tambah darah untuk ibu hamil minimal ___ tablet selama kehamilan.', a: ['90'], num: 90 },
      { id: 'kia1f', p: '12T = 10T ditambah USG oleh dokter dan skrining kesehatan ___.', a: ['jiwa', 'mental'] }
    ] },
    { id: 'kia2', t: 'Kematian ibu, nifas & neonatus', items: [
      { id: 'kia2a', p: '3 penyebab langsung kematian ibu tersering: perdarahan, hipertensi dalam kehamilan/eklampsia, dan ___.', a: ['infeksi'] },
      { id: 'kia2b', p: '4 Terlalu: terlalu muda, terlalu tua, terlalu dekat, terlalu ___.', a: ['banyak'] },
      { id: 'kia2c', p: '3 Terlambat: terlambat mengenali & memutuskan, terlambat mencapai fasilitas, terlambat mendapat ___.', a: ['pertolongan', 'penanganan'] },
      { id: 'kia2d', p: 'Kunjungan nifas (KF) dilakukan ___ kali (s.d. 42 hari).', a: ['4', 'empat'], num: 4 },
      { id: 'kia2e', p: 'KN1 dilakukan pada usia 6–___ jam.', a: ['48'], num: 48 },
      { id: 'kia2f', p: 'PONED ada di puskesmas; pelayanan obstetri neonatal emergensi komprehensif di RS disebut ___.', a: ['PONEK'] }
    ] },
    { id: 'kia3', t: 'Keluarga Berencana', items: [
      { id: 'kia3a', p: 'MKJP = IUD, implan, MOW, dan ___.', a: ['MOP', 'vasektomi'] },
      { id: 'kia3b', p: 'IUD medicated Cu bekerja karena ion tembaga bersifat ___.', a: ['spermisidal', 'spermisida'], keys: ['spermisid'] },
      { id: 'kia3c', p: 'MAL efektif bila ASI eksklusif & sering, bayi < ___ bulan, dan ibu belum haid.', a: ['6', 'enam'], num: 6 },
      { id: 'kia3d', p: 'Kontrasepsi darurat: levonorgestrel 1,5 mg diminum ≤ ___ jam setelah senggama.', a: ['72'], num: 72 },
      { id: 'kia3e', p: 'Kontrasepsi darurat paling efektif: IUD Cu dipasang ≤ ___ hari.', a: ['5', 'lima'], num: 5 },
      { id: 'kia3f', p: 'Langkah konseling KB: SATU ___.', a: ['TUJU'] }
    ] },
    { id: 'kia4', t: 'Jadwal imunisasi', items: [
      { id: 'kia4a', p: 'HB0 diberikan < ___ jam setelah lahir.', a: ['24'], num: 24 },
      { id: 'kia4b', p: 'BCG dan OPV1 diberikan pada usia ___ bulan.', a: ['1', 'satu'], num: 1 },
      { id: 'kia4c', p: 'DPT-HB-Hib 1, 2, 3 diberikan pada usia 2, 3, dan ___ bulan.', a: ['4', 'empat'], num: 4 },
      { id: 'kia4d', p: 'MR diberikan pada usia ___ bulan dan diulang 18 bulan.', a: ['9', 'sembilan'], num: 9 },
      { id: 'kia4e', p: 'Desa UCI = ≥ ___% bayi mendapat imunisasi dasar lengkap.', a: ['80'], num: 80 },
      { id: 'kia4f', p: 'Status imunisasi tetanus T5 memberi perlindungan ≥ ___ tahun.', a: ['25'], num: 25 }
    ] },
    { id: 'kia5', t: 'Vitamin A & suplementasi', items: [
      { id: 'kia5a', p: 'Kapsul vitamin A biru (100.000 IU) untuk bayi usia 6–___ bulan.', a: ['11'], num: 11 },
      { id: 'kia5b', p: 'Kapsul merah berisi ___ IU untuk balita 12–59 bulan.', a: ['200.000', '200000'], num: 200000 },
      { id: 'kia5c', p: 'Vitamin A dibagikan pada bulan Februari dan ___.', a: ['Agustus'] },
      { id: 'kia5d', p: 'Ibu nifas mendapat ___ kapsul vitamin A merah.', a: ['2', 'dua'], num: 2 },
      { id: 'kia5e', p: 'Isi TTD: 60 mg besi + ___ mcg asam folat.', a: ['400'], num: 400 },
      { id: 'kia5f', p: 'Remaja putri minum TTD 1 tablet setiap ___.', a: ['minggu', 'pekan'] }
    ] }
  ] },

  // =============================================================== 5. KLB & WABAH (dr. Dani)
  { id: 'klb', title: 'KLB & Wabah', tag: 'dr. Dani', color: '#1f5fae', units: [
    { id: 'klb1', t: 'KLB vs wabah', items: [
      { id: 'klb1a', p: 'KLB ditetapkan oleh kepala ___ (bupati/wali kota/gubernur).', a: ['daerah'] },
      { id: 'klb1b', p: 'Wabah ditetapkan oleh Menteri ___.', a: ['Kesehatan'] },
      { id: 'klb1c', p: 'KLB ___ harus penyakit menular (mis. keracunan makanan bisa KLB).', a: ['tidak'] },
      { id: 'klb1d', p: 'Wabah = peningkatan KLB penyakit ___ yang menyebar cepat dan luas.', a: ['menular'] },
      { id: 'klb1e', p: 'Suatu kejadian dinyatakan KLB bila memenuhi minimal ___ dari 7 kriteria.', a: ['1', 'satu'], num: 1 }
    ] },
    { id: 'klb2', t: '7 kriteria KLB', items: [
      { id: 'klb2a', p: 'Kriteria 1: timbul penyakit menular yang sebelumnya ___ atau tidak dikenal di daerah itu.', a: ['tidak ada'], keys: ['tidak', 'ada'] },
      { id: 'klb2b', p: 'Kriteria 2: kesakitan meningkat terus-menerus ___ kurun waktu berturut-turut.', a: ['3', 'tiga'], num: 3 },
      { id: 'klb2c', p: 'Kriteria 3: kesakitan meningkat ≥ ___ kali dibanding periode sebelumnya.', a: ['2', 'dua'], num: 2 },
      { id: 'klb2d', p: 'Kriteria 4: penderita baru dalam 1 bulan ≥ 2 kali rata-rata per bulan tahun ___.', a: ['sebelumnya', 'lalu'] },
      { id: 'klb2e', p: 'Kriteria 6: CFR naik ≥ ___% dibanding periode sebelumnya.', a: ['50'], num: 50 },
      { id: 'klb2f', p: 'Kriteria 7: ___ penderita baru naik ≥ 2 kali dibanding periode sebelumnya.', a: ['proporsi'] }
    ] },
    { id: 'klb3', t: 'Penanggulangan & akhir KLB', items: [
      { id: 'klb3a', p: 'KLB dinyatakan berakhir bila tidak ada kasus baru selama ___ × masa inkubasi terpanjang.', a: ['2', 'dua'], num: 2 },
      { id: 'klb3b', p: 'Laporan W1 (laporan KLB) dikirim ≤ ___ jam.', a: ['24'], num: 24 },
      { id: 'klb3c', p: 'Investigasi saat KLB untuk mencari sumber & cara penularan disebut ___ epidemiologi.', a: ['penyelidikan'] },
      { id: 'klb3d', p: 'Sistem surveilans mingguan untuk deteksi dini KLB: ___.', a: ['SKDR', 'EWARS'] },
      { id: 'klb3e', p: 'Langkah PE: verifikasi diagnosis → definisi kasus → cari kasus tambahan → deskripsi orang-tempat-___.', a: ['waktu'] }
    ] },
    { id: 'klb4', t: 'Pola sebaran & kasus', items: [
      { id: 'klb4a', p: 'Penyakit yang menetap di wilayah tertentu disebut ___.', a: ['endemik', 'endemi'] },
      { id: 'klb4b', p: 'Penyebaran insidental dan tidak merata disebut ___.', a: ['sporadik'] },
      { id: 'klb4c', p: 'Epidemi yang menyebar lintas negara/benua disebut ___.', a: ['pandemi', 'pandemik'] },
      { id: 'klb4d', p: 'Leptospirosis: 1 kasus bulan lalu → 2 kasus bulan ini. Statusnya ___.', a: ['KLB'], n: 'Naik ≥ 2× periode sebelumnya; belum wabah karena belum menyebar luas.' },
      { id: 'klb4e', p: 'Difteri: ditemukan 1 kasus saja sudah dinyatakan ___.', a: ['KLB'] }
    ] }
  ] },

  // =============================================================== 6. PENYAKIT AKIBAT KERJA (dr. July Ivone)
  { id: 'pak', title: 'Penyakit Akibat Kerja', tag: 'dr. July Ivone', color: '#7a3fb3', units: [
    { id: 'pak1', t: 'Definisi & jenis PAK', items: [
      { id: 'pak1a', p: 'PAK = penyakit yang disebabkan oleh pekerjaan dan/atau ___ kerja.', a: ['lingkungan'] },
      { id: 'pak1b', p: 'Penyakit dengan penyebab tunggal spesifik dari pekerjaan (asbestosis, silikosis) = ___ disease.', a: ['occupational'] },
      { id: 'pak1c', p: 'Penyakit multifaktor yang diperberat pekerjaan (LBP, hipertensi) = ___-related disease.', a: ['work'] },
      { id: 'pak1d', p: 'PAK dijamin BPJS Ketenagakerjaan melalui program ___.', a: ['JKK', 'jaminan kecelakaan kerja'] },
      { id: 'pak1e', p: 'Daftar PAK diatur dalam Perpres Nomor ___ Tahun 2019.', a: ['7', 'tujuh'], num: 7 }
    ] },
    { id: 'pak2', t: '7 langkah diagnosis PAK (DiPaHub BF PaDi Di)', items: [
      { id: 'pak2a', p: 'Langkah 1 diagnosis PAK: tentukan diagnosis ___.', a: ['klinis'] },
      { id: 'pak2b', p: 'Langkah 2: tentukan ___ yang dialami di tempat kerja.', a: ['pajanan'] },
      { id: 'pak2c', p: 'Langkah 3: tentukan ___ antara pajanan dan penyakit.', a: ['hubungan'] },
      { id: 'pak2d', p: 'Langkah 4: tentukan apakah ___ pajanan cukup (dosis, durasi, intensitas).', a: ['besar', 'besarnya'] },
      { id: 'pak2e', p: 'Langkah 5: tentukan peran faktor ___ (atopi, merokok, genetik).', a: ['individu'] },
      { id: 'pak2f', p: 'Langkah 6: cari faktor/pajanan lain di ___ pekerjaan.', a: ['luar'] },
      { id: 'pak2g', p: 'Langkah 7: tegakkan diagnosis ___.', a: ['PAK', 'penyakit akibat kerja'] }
    ] },
    { id: 'pak3', t: 'Bahaya kerja & penyakitnya', items: [
      { id: 'pak3a', p: 'NAB kebisingan: ___ dBA untuk 8 jam kerja per hari.', a: ['85'], num: 85 },
      { id: 'pak3b', p: 'NIHL khas menunjukkan takik (notch) audiogram pada frekuensi ___ Hz.', a: ['4.000', '4000'], num: 4000 },
      { id: 'pak3c', p: 'Pekerja tekstil kapas sesak tiap hari Senin = ___.', a: ['bisinosis'] },
      { id: 'pak3d', p: 'Getaran alat tangan menyebabkan vibration white ___.', a: ['finger'] },
      { id: 'pak3e', p: 'NAB suhu lingkungan kerja: 21–___ °C.', a: ['30'], num: 30 },
      { id: 'pak3f', p: 'Golongan bahaya untuk serangan panik karena target penjualan: bahaya ___.', a: ['psikososial'] }
    ] },
    { id: 'pak4', t: 'Pengendalian & pencegahan PAK', items: [
      { id: 'pak4a', p: 'Hierarki pengendalian paling atas (paling efektif): ___.', a: ['eliminasi'] },
      { id: 'pak4b', p: 'Urutan hierarki: eliminasi → ___ → rekayasa teknik → administratif → APD.', a: ['substitusi'] },
      { id: 'pak4c', p: 'Lapis terakhir hierarki pengendalian: ___.', a: ['APD', 'alat pelindung diri'] },
      { id: 'pak4d', p: 'Rotasi kerja, SOP, dan MCU berkala termasuk pengendalian ___.', a: ['administratif'] },
      { id: 'pak4e', p: 'Pencegahan sekunder PAK: MCU pra-kerja dan ___ (deteksi dini).', a: ['berkala', 'periodik'] },
      { id: 'pak4f', p: 'Pencegahan tersier: rehabilitasi, return to work, dan penilaian ___ kerja.', a: ['laik', 'layak'] }
    ] }
  ] }
];
