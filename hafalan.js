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
      { id: 'vs2f', p: 'Klasifikasi CBR: < 20 rendah, 20–30 sedang, > ___ tinggi (per 1.000).', a: ['30'], num: 30 },
      { id: 'vs2z1', p: 'Rumus CBR: ___', a: ['CBR = jumlah kelahiran hidup 1 tahun ÷ jumlah penduduk pertengahan tahun × 1.000'], z: ['CBR', '=', 'jumlah kelahiran hidup 1 tahun', '÷', 'jumlah penduduk pertengahan tahun', '× 1.000'], keys: ['kelahiran', 'penduduk', '1000'] },
      { id: 'vs2z2', p: 'Rumus TFR: ___', a: ['TFR = 5 × jumlah ASFR₁ sampai ASFR₇ ÷ 1.000'], z: ['TFR', '=', '5', '×', 'jumlah ASFR₁ sampai ASFR₇', '÷', '1.000'], keys: ['5', 'asfr', '1000'] },
    ] },
    { id: 'vs3', t: 'Rumus mortalitas: CDR, IMR, AKN, MMR, CFR', items: [
      { id: 'vs3a', p: 'IMR (AKB) = kematian bayi usia < ___ tahun ÷ kelahiran hidup × 1.000.', a: ['1', 'satu'], num: 1, n: 'Bayi = 0–11 bulan.' },
      { id: 'vs3b', p: 'AKN (neonatal) = kematian bayi usia 0–___ hari per 1.000 KH.', a: ['28'], num: 28 },
      { id: 'vs3c', p: 'Konstanta (k) MMR/AKI adalah ___.', a: ['100.000', '100000', '100 000'], num: 100000 },
      { id: 'vs3d', p: 'Kematian ibu dihitung selama hamil, bersalin, dan nifas sampai ___ hari.', a: ['42'], num: 42 },
      { id: 'vs3e', p: 'Kematian ibu hamil karena kecelakaan lalu lintas atau DBD ___ dihitung dalam MMR.', a: ['tidak', 'tidak boleh'], n: 'Hanya sebab obstetri (perdarahan, eklampsia, infeksi nifas, abortus, KET).' },
      { id: 'vs3f', p: 'CFR = jumlah kematian akibat penyakit ÷ jumlah ___ penyakit tersebut × 100%.', a: ['penderita'] },
      { id: 'vs3z1', p: 'Rumus IMR: ___', a: ['IMR = kematian bayi < 1 tahun ÷ kelahiran hidup × 1.000'], z: ['IMR', '=', 'kematian bayi < 1 tahun', '÷', 'kelahiran hidup', '× 1.000'], keys: ['bayi', 'kelahiran hidup', '1000'] },
      { id: 'vs3z2', p: 'Rumus MMR: ___', a: ['MMR = kematian ibu (hamil, bersalin, nifas 42 hari) ÷ kelahiran hidup × 100.000'], z: ['MMR', '=', 'kematian ibu (hamil, bersalin, nifas 42 hari)', '÷', 'kelahiran hidup', '× 100.000'], keys: ['ibu', 'kelahiran hidup', '100000'] },
    ] },
    { id: 'vs4', t: 'Morbiditas: insidensi vs prevalensi', items: [
      { id: 'vs4a', p: 'Insidensi menghitung kasus ___ saja.', a: ['baru'] },
      { id: 'vs4b', p: 'Prevalensi menghitung kasus ___ + baru.', a: ['lama'] },
      { id: 'vs4c', p: 'Penyebut insidensi = populasi ___ (penduduk dikurangi yang sudah sakit).', a: ['berisiko', 'at risk'] },
      { id: 'vs4d', p: 'Hubungan prevalensi dan insidensi: P ≈ I × ___.', a: ['D', 'durasi', 'lama sakit'] },
      { id: 'vs4e', p: 'Insidensi pada periode terbatas saat KLB (mis. keracunan makanan) disebut ___.', a: ['attack rate', 'AR'] },
      { id: 'vs4f', p: 'Insidensi berguna untuk menilai risiko & etiologi; prevalensi berguna untuk menilai ___ dan perencanaan layanan.', a: ['beban penyakit', 'besar masalah', 'beban'], keys: ['beban'] },
      { id: 'vs4z1', p: 'Rumus insidensi: ___', a: ['Insidensi = jumlah kasus baru ÷ populasi berisiko × k'], z: ['Insidensi', '=', 'jumlah kasus baru', '÷', 'populasi berisiko', '× k'], keys: ['baru', 'berisiko'] },
      { id: 'vs4z2', p: 'Rumus prevalensi: ___', a: ['Prevalensi = kasus lama + kasus baru ÷ jumlah populasi × k'], z: ['Prevalensi', '=', 'kasus lama + kasus baru', '÷', 'jumlah populasi', '× k'], keys: ['lama', 'baru', 'populasi'] },
    ] },
    { id: 'vs5', t: 'Demografi & piramida penduduk', items: [
      { id: 'vs5a', p: 'Dependency ratio = (penduduk 0–14 + ≥ 65 tahun) ÷ penduduk ___ tahun × 100.', a: ['15–64', '15-64'], keys: ['15', '64'] },
      { id: 'vs5b', p: 'Dependency ratio < ___ menandakan masa bonus demografi.', a: ['50'], num: 50 },
      { id: 'vs5c', p: 'Sex ratio = jumlah laki-laki ÷ jumlah ___ × 100.', a: ['perempuan', 'wanita'] },
      { id: 'vs5d', p: 'Piramida berdasar lebar (CBR & CDR tinggi, penduduk muda) disebut piramida ___.', a: ['ekspansif'] },
      { id: 'vs5e', p: 'Piramida yang dasarnya menyempit (fertilitas turun cepat) disebut ___.', a: ['konstriktif'] },
      { id: 'vs5f', p: 'Pada piramida penduduk, laki-laki digambar di sisi ___.', a: ['kiri'] },
      { id: 'vs5z1', p: 'Rumus dependency ratio: ___', a: ['DR = (penduduk 0–14 th + ≥ 65 th) ÷ penduduk 15–64 th × 100'], z: ['DR', '=', '(penduduk 0–14 th + ≥ 65 th)', '÷', 'penduduk 15–64 th', '× 100'], keys: ['14', '65', '64', '100'] },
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
      { id: 'tb5f', p: 'TSR = (sembuh + pengobatan ___) ÷ pasien diobati × 100%, target ≥ 90%.', a: ['lengkap'] },
      { id: 'tb5z1', p: 'Rumus CDR TB: ___', a: ['CDR = kasus TB ditemukan & diobati ÷ estimasi kasus TB × 100%'], z: ['CDR', '=', 'kasus TB ditemukan & diobati', '÷', 'estimasi kasus TB', '× 100%'], keys: ['ditemukan', 'estimasi'] },
      { id: 'tb5z2', p: 'Rumus TSR: ___', a: ['TSR = (sembuh + pengobatan lengkap) ÷ pasien TB diobati × 100%'], z: ['TSR', '=', '(sembuh + pengobatan lengkap)', '÷', 'pasien TB diobati', '× 100%'], keys: ['sembuh', 'lengkap', 'diobati'] },
      { id: 'tb5z3', p: 'Rumus CNR: ___', a: ['CNR = semua kasus TB tercatat ÷ jumlah penduduk × 100.000'], z: ['CNR', '=', 'semua kasus TB tercatat', '÷', 'jumlah penduduk', '× 100.000'], keys: ['tercatat', 'penduduk', '100000'] },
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
    { id: 'kia1', t: 'ANC & 12T', items: [
      { id: 'kia1a', p: 'ANC minimal ___ kali selama kehamilan (standar terbaru).', a: ['6', 'enam'], num: 6 },
      { id: 'kia1b', p: 'Pembagian ANC: trimester 1 = 2x, trimester 2 = 1x, trimester 3 = ___x.', a: ['3', 'tiga'], num: 3 },
      { id: 'kia1c', p: 'Minimal ___ kali ANC diperiksa oleh dokter.', a: ['2', 'dua'], num: 2 },
      { id: 'kia1d', p: 'Ibu hamil KEK bila LILA < ___ cm.', a: ['23,5', '23.5'], num: 23.5, tol: 0.01 },
      { id: 'kia1e', p: 'Tablet tambah darah untuk ibu hamil minimal ___ tablet selama kehamilan.', a: ['90'], num: 90 },
      { id: 'kia1f', p: '12T (standar terbaru) = 10T lama ditambah USG oleh dokter dan skrining kesehatan ___.', a: ['jiwa', 'mental'] }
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

// =====================================================================================
// UJIAN TULIS — analisis profil puskesmas (urutan sesuai pengarahan dosen)
// =====================================================================================
const HAFALAN_TULIS = [
  { id: 't-alur', title: 'Aturan & Alur Ujian Tulis', tag: 'Pengarahan dosen', color: '#1f5fae', units: [
    { id: 'ta1', t: 'Teknis ujian tulis', items: [
      { id: 'ta1a', p: 'Ujian tulis bersifat open book dan berlangsung selama ___ jam.', a: ['3', 'tiga'], num: 3 },
      { id: 'ta1b', p: 'Jawaban ditulis tangan di kertas ___ bergaris (bukan kertas SOCA).', a: ['folio'] },
      { id: 'ta1c', p: 'Profil puskesmas dibagikan lewat WA, jadi sebaiknya dibaca di ___.', a: ['laptop'] },
      { id: 'ta1d', p: 'Profil yang dikerjakan dipilih secara ___ sesuai pembimbing, bukan profil puskesmas sendiri.', a: ['random', 'acak'] },
      { id: 'ta1e', p: 'Hasil folio ___ dipresentasikan; dinilai pembimbing lalu dibawa penguji saat ujian lisan.', a: ['tidak'] },
      { id: 'ta1f', p: 'Format penulisan sama seperti Lokakarya IKM Blok ___.', a: ['27–28', '27-28', '27 28'], keys: ['27', '28'] }
    ] },
    { id: 'ta2', t: 'Urutan analisis (wajib urut)', items: [
      { id: 'ta2z', p: 'Urutan analisis profil: ___', a: ['Analisis data → masalah pelayanan & masalah kesehatan → prioritas USG → akar masalah fishbone → rencana penyelesaian POA'],
        z: ['Analisis data', '→ masalah pelayanan & masalah kesehatan', '→ prioritas USG', '→ akar masalah fishbone', '→ rencana penyelesaian POA'], keys: ['data', 'usg', 'fishbone', 'poa'] },
      { id: 'ta2a', p: 'Langkah 1: analisis ___ (geografi, demografi, sosek, data khusus).', a: ['data'] },
      { id: 'ta2b', p: 'Masalah pelayanan diprioritaskan dengan metode ___.', a: ['USG'] },
      { id: 'ta2c', p: 'Akar masalah dicari dengan diagram ___ (Ishikawa).', a: ['fishbone', 'tulang ikan'] },
      { id: 'ta2d', p: 'Rencana penyelesaian masalah ditulis dalam bentuk ___ (atau RUK).', a: ['POA', 'plan of action'] },
      { id: 'ta2e', p: 'Data yang tidak ada di profil: tulis rumusnya lalu "tidak ___ dalam profil".', a: ['tercantum'] }
    ] }
  ] },
  { id: 't-geo', title: 'Data Geografi & Demografi', tag: 'Analisis data', color: '#1f5fae', units: [
    { id: 'tg1', t: 'Geografi: radius, bidan, posyandu', items: [
      { id: 'tg1z', p: 'Rumus radius wilayah kerja: ___', a: ['r = √(luas wilayah ÷ π)'], z: ['r', '=', '√(', 'luas wilayah', '÷', 'π', ')'], keys: ['luas', 'π'] },
      { id: 'tg1a', p: 'Radius < 3 km (L < 28,5 km²) termasuk kategori ___.', a: ['optimal'] },
      { id: 'tg1b', p: 'Radius < 5 km (L < 78,5 km²) termasuk kategori ___.', a: ['efektif'] },
      { id: 'tg1c', p: 'Standar bidan desa: 1 bidan untuk 1 ___.', a: ['desa'] },
      { id: 'tg1d', p: 'Standar posyandu: 1 posyandu untuk 1 ___.', a: ['RW'] },
      { id: 'tg1e', p: 'Jarak puskesmas ke kota/RS dianalisis untuk menilai waktu ___ dan distribusi obat.', a: ['rujukan'] }
    ] },
    { id: 'tg2', t: 'Demografi: kepadatan, KK, family size', items: [
      { id: 'tg2a', p: 'Idealnya 1 puskesmas melayani ±___ penduduk.', a: ['30.000', '30000'], num: 30000 },
      { id: 'tg2z1', p: 'Rumus kepadatan bruto: ___', a: ['kepadatan bruto = jumlah penduduk ÷ luas wilayah'], z: ['kepadatan bruto', '=', 'jumlah penduduk', '÷', 'luas wilayah'], keys: ['penduduk', 'wilayah'] },
      { id: 'tg2z2', p: 'Rumus kepadatan netto: ___', a: ['kepadatan netto = jumlah penduduk ÷ luas pemukiman'], z: ['kepadatan netto', '=', 'jumlah penduduk', '÷', 'luas pemukiman'], keys: ['penduduk', 'pemukiman'] },
      { id: 'tg2b', p: 'Kepadatan netto < ___ jiwa/km² dianggap tidak padat (template).', a: ['5.000', '5000'], num: 5000 },
      { id: 'tg2z3', p: 'Rumus family size: ___', a: ['family size = jumlah penduduk ÷ jumlah KK'], z: ['family size', '=', 'jumlah penduduk', '÷', 'jumlah KK'], keys: ['penduduk', 'kk'] },
      { id: 'tg2c', p: 'Family size ideal ±___ jiwa per KK; di bawahnya → program KB berhasil.', a: ['4', 'empat'], num: 4 }
    ] },
    { id: 'tg3', t: 'Kebutuhan posyandu & sasaran', items: [
      { id: 'tg3a', p: '1 posyandu idealnya untuk ___ KK.', a: ['120'], num: 120 },
      { id: 'tg3b', p: '1 posyandu idealnya untuk ___ balita.', a: ['100'], num: 100 },
      { id: 'tg3c', p: '1 posyandu idealnya untuk ___ penduduk.', a: ['700'], num: 700 },
      { id: 'tg3d', p: 'Jumlah PUS penting sebagai sasaran program KB dan imunisasi ___.', a: ['Td', 'TT', 'tetanus'] },
      { id: 'tg3e', p: 'Hitung kebutuhan posyandu memakai posyandu ___, bukan posyandu lansia/remaja.', a: ['balita'] }
    ] },
    { id: 'tg4', t: 'Sosial-ekonomi & data khusus', items: [
      { id: 'tg4a', p: 'Pendidikan rendah = tidak tamat SD + tamat SD + tamat ___.', a: ['SMP'] },
      { id: 'tg4b', p: 'Pendidikan tinggi = tamat SMA + tamat ___.', a: ['perguruan tinggi', 'universitas', 'PT'] },
      { id: 'tg4c', p: 'Mayoritas berpendidikan rendah → penyuluhan harus sederhana, visual, dan melibatkan ___.', a: ['kader', 'tokoh masyarakat'] },
      { id: 'tg4d', p: 'Posyandu dengan cakupan kegiatan > 50% dan dana sehat ≥ 50% KK berstrata ___.', a: ['mandiri'] },
      { id: 'tg4e', p: 'Posbindu, posyandu, poskestren, dan pos UKK termasuk ___ (upaya kesehatan bersumber daya masyarakat).', a: ['UKBM'] }
    ] },
    { id: 'tg5', t: 'Hitung cepat data profil', items: [
      { id: 'tg5a', p: 'Luas 34,93 km². Radius = ___ km (2 desimal).', a: ['3,33'], num: 3.33, tol: 0.02 },
      { id: 'tg5b', p: 'Radius 3,33 km termasuk kategori ___.', a: ['efektif'] },
      { id: 'tg5c', p: 'Penduduk 69.197; luas 34,93 km². Kepadatan bruto = ___ jiwa/km² (bulatkan).', a: ['1.981', '1981'], num: 1981, tol: 1 },
      { id: 'tg5d', p: 'Penduduk 69.197; KK 20.843. Family size = ___ (2 desimal).', a: ['3,32'], num: 3.32, tol: 0.01 },
      { id: 'tg5e', p: 'KK 20.843 → posyandu dibutuhkan = ___ (bulatkan ke atas).', a: ['174'], num: 174, tol: 0.4 }
    ] }
  ] },
  { id: 't-masalah', title: 'Masalah Pelayanan & Masalah Kesehatan', tag: 'Inti penilaian', color: '#1f5fae', units: [
    { id: 'tm1', t: 'Masalah pelayanan kesehatan', items: [
      { id: 'tm1a', p: 'Masalah pelayanan kesehatan = ___ antara cakupan dan target (cakupan tidak mencapai target).', a: ['kesenjangan'] },
      { id: 'tm1z1', p: 'Rumus cakupan: ___', a: ['cakupan = pencapaian ÷ sasaran × 100%'], z: ['cakupan', '=', 'pencapaian', '÷', 'sasaran', '× 100%'], keys: ['pencapaian', 'sasaran', '100'] },
      { id: 'tm1z2', p: 'Rumus kesenjangan: ___', a: ['kesenjangan = cakupan − target'], z: ['kesenjangan', '=', 'cakupan', '−', 'target'], keys: ['cakupan', 'target'] },
      { id: 'tm1b', p: 'Kesenjangan bernilai ___ berarti ada masalah pelayanan kesehatan.', a: ['negatif', 'minus'] },
      { id: 'tm1c', p: 'Bila target tidak tercantum di profil, pakai target ___%.', a: ['100'], num: 100 },
      { id: 'tm1d', p: 'Jangan tertukar: target = harapan, ___ = kenyataan/hasil, sasaran = populasi yang dituju.', a: ['cakupan'] }
    ] },
    { id: 'tm2', t: 'Masalah kesehatan (definisi dosen)', items: [
      { id: 'tm2a', p: 'Masalah kesehatan = penyakit ___ dan menular yang angka kejadian/kematiannya meningkat.', a: ['akut'] },
      { id: 'tm2b', p: 'Masalah kesehatan adalah penyakit yang berpotensi menjadi ___.', a: ['KLB', 'kejadian luar biasa'] },
      { id: 'tm2c', p: 'Contoh masalah kesehatan: DBD, ___, pneumonia, COVID-19.', a: ['diare'] },
      { id: 'tm2d', p: 'Masalah kesehatan ___ dipilih dari 10 penyakit terbanyak (gastritis, common cold).', a: ['tidak', 'bukan'] },
      { id: 'tm2e', p: 'TB ___ termasuk masalah kesehatan karena kronis & stabil (tanpa lonjakan mendadak).', a: ['tidak', 'bukan'] },
      { id: 'tm2f', p: 'Bila profil tidak menunjukkan lonjakan penyakit seperti itu, tulis "tidak ada masalah ___".', a: ['kesehatan'] }
    ] },
    { id: 'tm3', t: 'Sasaran khusus & jebakan cakupan', items: [
      { id: 'tm3a', p: 'Sasaran penanganan komplikasi kebidanan = ___% × jumlah ibu hamil.', a: ['20'], num: 20 },
      { id: 'tm3b', p: 'Sasaran penanganan komplikasi neonatus = ___% × jumlah bayi.', a: ['15'], num: 15 },
      { id: 'tm3c', p: 'Cakupan > 100% bisa terjadi karena sasaran berupa ___ (proyeksi), pasien luar wilayah, atau pencatatan ganda.', a: ['estimasi', 'perkiraan'] },
      { id: 'tm3d', p: 'Cakupan K4: 410 dilayani dari 503 sasaran = ___% (1 desimal).', a: ['81,5'], num: 81.5, tol: 0.1 },
      { id: 'tm3e', p: 'Cakupan 81,5% dengan target 100% → kesenjangan = ___%.', a: ['-18,5', '−18,5'], num: -18.5, tol: 0.1 }
    ] }
  ] },
  { id: 't-usg', title: 'USG, Fishbone & POA', tag: 'Prioritas → solusi', color: '#1f5fae', units: [
    { id: 'tu1', t: 'Metode USG (& PAHO)', items: [
      { id: 'tu1a', p: 'U pada USG = ___: seberapa mendesak harus ditangani.', a: ['Urgency'] },
      { id: 'tu1b', p: 'S pada USG = ___: seberapa serius dampaknya.', a: ['Seriousness'] },
      { id: 'tu1c', p: 'G pada USG = ___: seberapa cepat memburuk bila dibiarkan.', a: ['Growth'] },
      { id: 'tu1z', p: 'Rumus total USG: ___', a: ['Total USG = U + S + G (skor 1–5)'], z: ['Total USG', '=', 'U', '+', 'S', '+', 'G', '(skor 1–5)'], keys: ['u', 's', 'g'] },
      { id: 'tu1z2', p: 'Rumus total PAHO: ___', a: ['Total PAHO = M × S × V × C (skor 1–10)'], z: ['Total PAHO', '=', 'M', '×', 'S', '×', 'V', '×', 'C', '(skor 1–10)'], keys: ['m', 's', 'v', 'c'] },
      { id: 'tu1d', p: 'USG skornya dijumlah; PAHO skornya ___.', a: ['dikali', 'dikalikan'] }
    ] },
    { id: 'tu2', t: 'Fishbone (akar masalah)', items: [
      { id: 'tu2z', p: '5 tulang fishbone: ___', a: ['Manusia, Metode, Sarana, Dana, Lingkungan'], z: ['Manusia', 'Metode', 'Sarana', 'Dana', 'Lingkungan'], keys: ['manusia', 'metode', 'sarana', 'dana', 'lingkungan'] },
      { id: 'tu2a', p: 'Kepala ikan pada fishbone diisi masalah ___ yang terpilih dari USG.', a: ['prioritas', 'pelayanan'] },
      { id: 'tu2b', p: 'Pengetahuan ibu kurang atau kader terbatas termasuk tulang ___.', a: ['manusia'] },
      { id: 'tu2c', p: 'Anggaran promosi atau pelatihan terbatas termasuk tulang ___.', a: ['dana'] },
      { id: 'tu2d', p: 'Budaya setempat atau akses jalan sulit termasuk tulang ___.', a: ['lingkungan'] }
    ] },
    { id: 'tu3', t: 'Dari fishbone ke POA', items: [
      { id: 'tu3z', p: 'Alur setelah prioritas: ___', a: ['Prioritas masalah → penyebab (fishbone) → alternatif penyelesaian → pemecahan terpilih → POA/RUK'],
        z: ['Prioritas masalah', '→ penyebab (fishbone)', '→ alternatif penyelesaian', '→ pemecahan terpilih', '→ POA/RUK'], keys: ['fishbone', 'alternatif', 'terpilih', 'poa'] },
      { id: 'tu3z2', p: 'Rumus pemilihan alternatif: ___', a: ['Prioritas = (M × I × V) ÷ C'], z: ['Prioritas', '=', '(M × I × V)', '÷', 'C'], keys: ['m', 'i', 'v', 'c'] },
      { id: 'tu3a', p: 'Pada rumus MIV/C, huruf C adalah ___ (biaya).', a: ['cost'] },
      { id: 'tu3b', p: 'Isi POA minimal: kegiatan, tujuan, sasaran, penanggung jawab, mitra, waktu pelaksanaan, anggaran, dan ___.', a: ['indikator', 'evaluasi'] },
      { id: 'tu3c', p: 'Evaluasi POA dinilai dari indikator input, proses, output, dan ___.', a: ['outcome'] }
    ] }
  ] }
];

// =====================================================================================
// UJIAN LISAN — pembuka dari folio + topik IKM umum yang disebut dosen
// =====================================================================================
const HAFALAN_LISAN = [
  { id: 'l-folio', title: 'Pembuka: Pertahankan Folio', tag: 'Pertanyaan pertama penguji', color: '#7a3fb3', units: [
    { id: 'lf1', t: 'Jawaban baku pembuka', items: [
      { id: 'lf1a', p: 'Penguji membaca lembar ___ hasil ujian tulis, lalu tanya-jawab dari situ.', a: ['folio'] },
      { id: 'lf1b', p: 'Masalah pelayanan kesehatan = kesenjangan antara cakupan dan ___.', a: ['target'] },
      { id: 'lf1c', p: 'Alasan memilih masalah pelayanan tertentu: skor ___ tertinggi.', a: ['USG'] },
      { id: 'lf1d', p: 'Setiap masalah pelayanan yang disebut harus bisa dijelaskan cara hitung ___-nya.', a: ['cakupan'] },
      { id: 'lf1e', p: 'Masalah kesehatan = penyakit akut menular yang meningkat dan berpotensi ___.', a: ['KLB'] },
      { id: 'lf1f', p: 'Jawab hanya yang bisa kamu ___ (jangan menyebut masalah yang tidak bisa dihitung).', a: ['pertanggungjawabkan', 'pertanggung jawabkan'], keys: ['pertanggung'] }
    ] }
  ] },
  { id: 'l-pkm', title: 'Puskesmas, Klaster & Posyandu', tag: 'Pengalaman di lapangan', color: '#7a3fb3', units: [
    { id: 'lp1', t: 'Sistem klaster puskesmas (ILP)', items: [
      { id: 'lp1a', p: 'Klaster 1 = ___.', a: ['manajemen'] },
      { id: 'lp1b', p: 'Klaster 2 = ibu dan ___.', a: ['anak'] },
      { id: 'lp1c', p: 'Klaster 3 = usia dewasa dan ___.', a: ['lansia', 'lanjut usia'] },
      { id: 'lp1d', p: 'Klaster 4 = penanggulangan penyakit ___ (termasuk surveilans & kesling).', a: ['menular'] },
      { id: 'lp1e', p: 'Klaster 5 = lintas ___ (gawat darurat, farmasi, laboratorium).', a: ['klaster'] },
      { id: 'lp1f', p: 'Klaster puskesmas adalah bagian dari Transformasi Layanan Primer: Integrasi Layanan ___ (ILP).', a: ['Primer'] }
    ] },
    { id: 'lp2', t: 'Posyandu: syarat & 5 meja', items: [
      { id: 'lp2z', p: 'Urutan 5 meja posyandu: ___', a: ['Pendaftaran → Penimbangan → Pencatatan → Penyuluhan → Pelayanan kesehatan'],
        z: ['Meja 1 Pendaftaran', 'Meja 2 Penimbangan', 'Meja 3 Pencatatan (KMS)', 'Meja 4 Penyuluhan', 'Meja 5 Pelayanan kesehatan'], keys: ['pendaftaran', 'penimbangan', 'pencatatan', 'penyuluhan', 'pelayanan'] },
      { id: 'lp2a', p: 'Meja 1–4 dilaksanakan oleh kader, meja 5 oleh ___.', a: ['tenaga kesehatan', 'nakes', 'petugas kesehatan'], keys: ['kesehatan'] },
      { id: 'lp2b', p: 'Posyandu adalah UKBM yang dikelola dari, oleh, untuk, dan ___ masyarakat.', a: ['bersama'] },
      { id: 'lp2c', p: 'Strata posyandu dari terendah: pratama → madya → ___ → mandiri.', a: ['purnama'] },
      { id: 'lp2d', p: 'Posyandu pratama: kegiatan belum rutin dan kader kurang dari ___ orang.', a: ['5', 'lima'], num: 5 }
    ] },
    { id: 'lp3', t: 'KMS & status gizi', items: [
      { id: 'lp3a', p: 'KMS memuat kurva berat badan menurut ___ (BB/U).', a: ['umur', 'usia'] },
      { id: 'lp3b', p: 'Sumbu X KMS = umur (bulan); sumbu Y = ___.', a: ['berat badan', 'BB'] },
      { id: 'lp3c', p: 'Garis pertumbuhan naik mengikuti pita/kenaikan ≥ KBM diberi kode ___.', a: ['N', 'naik'] },
      { id: 'lp3d', p: 'Tidak naik 2× berturut-turut atau di bawah garis merah (BGM) → ___ ke puskesmas.', a: ['rujuk', 'dirujuk'] },
      { id: 'lp3e', p: 'KMS ___ bisa menilai stunting karena hanya memuat BB/U.', a: ['tidak'] }
    ] }
  ] },
  { id: 'l-gizi', title: 'Gizi, Stunting & Defisiensi', tag: 'Isu utama Indonesia', color: '#7a3fb3', units: [
    { id: 'lg1', t: 'Stunting & 1000 HPK', items: [
      { id: 'lg1a', p: 'Stunting = panjang/tinggi badan menurut umur (PB/U atau TB/U) < −___ SD.', a: ['2', 'dua'], num: 2 },
      { id: 'lg1b', p: 'Sangat pendek (severely stunted) = TB/U < −___ SD.', a: ['3', 'tiga'], num: 3 },
      { id: 'lg1c', p: '1000 HPK = sejak kehamilan sampai anak berusia ___ tahun.', a: ['2', 'dua'], num: 2 },
      { id: 'lg1d', p: 'Intervensi gizi ___ = langsung oleh sektor kesehatan (TTD, ASI, MP-ASI, imunisasi).', a: ['spesifik'] },
      { id: 'lg1e', p: 'Intervensi gizi ___ = tidak langsung oleh sektor non-kesehatan (air bersih, sanitasi, pangan).', a: ['sensitif'] },
      { id: 'lg1f', p: 'Porsi kontribusi: spesifik ±30%, sensitif ±___%.', a: ['70'], num: 70 }
    ] },
    { id: 'lg2', t: 'Defisiensi vitamin A, Fe, yodium', items: [
      { id: 'lg2a', p: 'Gejala awal kekurangan vitamin A: buta ___ (XN).', a: ['senja'] },
      { id: 'lg2b', p: 'Kekurangan vitamin A berat merusak kornea mata: ___ (X3).', a: ['keratomalasia'] },
      { id: 'lg2c', p: 'Pencegahan KVA: kapsul vitamin A bulan Februari dan ___.', a: ['Agustus'] },
      { id: 'lg2d', p: 'Defisiensi Fe menyebabkan ___ gizi besi.', a: ['anemia'] },
      { id: 'lg2e', p: 'Defisiensi yodium menyebabkan GAKY, misalnya gondok dan ___ (kerdil, keterbelakangan).', a: ['kretin', 'kretinisme'] },
      { id: 'lg2f', p: 'Pencegahan GAKY utama: konsumsi garam ___.', a: ['beryodium'] }
    ] }
  ] },
  { id: 'l-cegah', title: 'Five Level of Prevention', tag: 'dr. Ivonne', color: '#7a3fb3', units: [
    { id: 'lc1', t: '5 level Leavell & Clark', items: [
      { id: 'lc1z', p: 'Urutan 5 level pencegahan: ___', a: ['Health promotion → Specific protection → Early diagnosis & prompt treatment → Disability limitation → Rehabilitation'],
        z: ['Health promotion', 'Specific protection', 'Early diagnosis & prompt treatment', 'Disability limitation', 'Rehabilitation'], keys: ['promotion', 'protection', 'diagnosis', 'disability', 'rehabilitation'] },
      { id: 'lc1a', p: 'Pencegahan primer = health promotion + specific ___.', a: ['protection'] },
      { id: 'lc1b', p: 'Pencegahan sekunder = early diagnosis & ___ treatment.', a: ['prompt'] },
      { id: 'lc1c', p: 'Pencegahan tersier = disability limitation + ___.', a: ['rehabilitation', 'rehabilitasi'] },
      { id: 'lc1d', p: 'Sasaran pencegahan primer: orang yang ___ / berisiko (belum sakit).', a: ['sehat'] }
    ] },
    { id: 'lc2', t: 'Implementasi pada DM', items: [
      { id: 'lc2a', p: 'Primer DM: edukasi ___ (cek kesehatan, enyahkan rokok, rajin aktivitas, diet, istirahat, kelola stres).', a: ['CERDIK'] },
      { id: 'lc2b', p: 'Sekunder DM: skrining gula darah di ___ / posyandu ILP, lalu terapi dini.', a: ['Posbindu'] },
      { id: 'lc2c', p: 'Tersier DM: ___ (program BPJS untuk DM tipe 2 & hipertensi), perawatan kaki diabetik.', a: ['Prolanis'] },
      { id: 'lc2d', p: 'Untuk penyandang PTM dipakai pesan ___ (periksa rutin, atasi, tetap diet, upayakan aktivitas, hindari rokok).', a: ['PATUH'] },
      { id: 'lc2e', p: 'Prolanis dibiayai oleh ___.', a: ['BPJS Kesehatan', 'BPJS'] }
    ] }
  ] },
  { id: 'l-bpjs', title: 'BPJS Kesehatan / JKN', tag: 'dr. Dani', color: '#7a3fb3', units: [
    { id: 'lb1', t: 'Asas, prinsip & kelas', items: [
      { id: 'lb1z', p: '3 asas SJSN: ___', a: ['kemanusiaan, manfaat, keadilan sosial'], z: ['Kemanusiaan', 'Manfaat', 'Keadilan sosial'], keys: ['kemanusiaan', 'manfaat', 'keadilan'] },
      { id: 'lb1a', p: 'Prinsip ___: tidak mencari keuntungan.', a: ['nirlaba'] },
      { id: 'lb1b', p: 'Prinsip ___: jaminan tetap berlaku walau pindah kerja/domisili.', a: ['portabilitas'] },
      { id: 'lb1c', p: 'Prinsip ___: yang mampu membantu yang kurang mampu, yang sehat membantu yang sakit.', a: ['gotong royong', 'kegotongroyongan'], keys: ['gotong'] },
      { id: 'lb1d', p: 'Prinsip kepesertaan bersifat ___.', a: ['wajib'] },
      { id: 'lb1e', p: 'Kelas rawat 1/2/3 bertahap diganti ___ (Kelas Rawat Inap Standar).', a: ['KRIS'] }
    ] },
    { id: 'lb2', t: 'Peserta & pembayaran', items: [
      { id: 'lb2a', p: 'Peserta yang iurannya dibayar pemerintah = ___.', a: ['PBI', 'penerima bantuan iuran'] },
      { id: 'lb2b', p: 'Iuran pekerja penerima upah: 5% (4% pemberi kerja + ___% pekerja).', a: ['1', 'satu'], num: 1 },
      { id: 'lb2c', p: 'BPJS membayar puskesmas/FKTP dengan sistem ___.', a: ['kapitasi'] },
      { id: 'lb2d', p: 'BPJS membayar rumah sakit dengan sistem ___.', a: ['INA-CBGs', 'INA CBG', 'INACBGs'], keys: ['ina'] },
      { id: 'lb2e', p: 'Dasar hukum BPJS: UU Nomor ___ Tahun 2011.', a: ['24'], num: 24 }
    ] }
  ] },
  { id: 'l-kia', title: 'Safe Motherhood, ANC & KB', tag: 'dr. Dani', color: '#7a3fb3', units: [
    { id: 'lk1', t: 'Safe Motherhood & 12T', items: [
      { id: 'lk1z', p: '4 pilar Safe Motherhood: ___', a: ['KB, ANC, persalinan bersih & aman, pelayanan obstetri esensial'], z: ['Keluarga Berencana', 'Pelayanan antenatal (ANC)', 'Persalinan bersih & aman', 'Pelayanan obstetri esensial'], keys: ['berencana', 'antenatal', 'persalinan', 'obstetri'] },
      { id: 'lk1a', p: '12T: timbang BB & ukur TB, ukur tekanan ___, ukur LILA, ukur TFU, …', a: ['darah'] },
      { id: 'lk1b', p: '12T: tentukan presentasi janin & ___ (denyut jantung janin).', a: ['DJJ'] },
      { id: 'lk1c', p: '12T: skrining status imunisasi ___ dan beri bila perlu.', a: ['tetanus', 'Td', 'TT'] },
      { id: 'lk1d', p: '12T: beri tablet tambah darah minimal ___ tablet.', a: ['90'], num: 90 },
      { id: 'lk1e', p: '12T poin ke-9 & ke-10: tatalaksana kasus dan ___ (konseling).', a: ['temu wicara'] },
      { id: 'lk1f', p: '2 poin terakhir 12T (tambahan dari 10T lama): USG oleh dokter + skrining kesehatan ___.', a: ['jiwa', 'kesehatan jiwa'], keys: ['jiwa'] },
      { id: 'lk1y', p: 'Urutan 12T ANC: ___', a: ['timbang BB & ukur TB, tekanan darah, LILA, TFU, presentasi & DJJ, imunisasi Td, TTD 90 tablet, tes lab, tatalaksana kasus, temu wicara, USG, skrining jiwa'], z: ['Timbang BB & ukur TB', 'Tekanan darah', 'LILA (status gizi)', 'TFU', 'Presentasi janin & DJJ', 'Skrining/imunisasi Td', 'TTD ≥ 90 tablet', 'Tes laboratorium', 'Tatalaksana kasus', 'Temu wicara (konseling)', 'USG oleh dokter', 'Skrining kesehatan jiwa'], keys: ['timbang', 'tekanan', 'lila', 'tfu', 'djj', 'td', 'ttd', 'lab', 'tatalaksana', 'temu wicara', 'usg', 'jiwa'] }
    ] },
    { id: 'lk2', t: 'KB: MKJP & IUD', items: [
      { id: 'lk2z', p: 'Metode MKJP: ___', a: ['IUD, implan, MOW, MOP'], z: ['IUD', 'Implan', 'MOW (tubektomi)', 'MOP (vasektomi)'], keys: ['iud', 'implan', 'mow', 'mop'] },
      { id: 'lk2a', p: 'Non-MKJP: pil, suntik, dan ___.', a: ['kondom'] },
      { id: 'lk2b', p: 'IUD non-medicated (inert) bekerja lewat reaksi ___ di endometrium.', a: ['benda asing'] },
      { id: 'lk2c', p: 'IUD medicated mengandung tembaga (Cu) atau hormon ___ (LNG).', a: ['levonorgestrel'] },
      { id: 'lk2d', p: 'Ion Cu pada IUD bersifat ___ (mengganggu sperma).', a: ['spermisidal', 'spermisida'], keys: ['spermisid'] },
      { id: 'lk2e', p: 'IUD Cu-T 380A dapat dipakai sampai ±___ tahun.', a: ['10', 'sepuluh'], num: 10 }
    ] }
  ] },
  { id: 'l-klb', title: 'KLB, Germas, PHBS & Pencegahan Populer', tag: 'Sering keluar', color: '#7a3fb3', units: [
    { id: 'll1', t: 'KLB: kriteria & kapan dihentikan', items: [
      { id: 'll1a', p: 'Kriteria KLB ada ___ (cukup memenuhi satu).', a: ['7', 'tujuh'], num: 7 },
      { id: 'll1b', p: 'KLB dihentikan bila tidak ada kasus baru selama 2 × masa ___ terpanjang.', a: ['inkubasi'] },
      { id: 'll1c', p: 'Kenaikan kesakitan ≥ ___ kali dibanding periode sebelumnya = kriteria KLB.', a: ['2', 'dua'], num: 2 },
      { id: 'll1d', p: 'KLB ditetapkan kepala daerah; wabah ditetapkan ___.', a: ['Menteri Kesehatan', 'Menkes'], keys: ['men'] }
    ] },
    { id: 'll2', t: 'Germas, 3M Plus, HIV ABCDE', items: [
      { id: 'll2z', p: '3 kegiatan utama Germas: ___', a: ['cek kesehatan rutin, makan sayur & buah, aktivitas fisik'], z: ['Cek kesehatan rutin', 'Makan sayur & buah', 'Aktivitas fisik'], keys: ['cek', 'sayur', 'aktivitas'] },
      { id: 'll2z2', p: '3M Plus DBD: ___', a: ['Menguras, Menutup, Mendaur ulang + Plus'], z: ['Menguras', 'Menutup', 'Mendaur ulang', '+ Plus (ikan, larvasida, kelambu, repelen)'], keys: ['menguras', 'menutup', 'daur'] },
      { id: 'll2z3', p: 'Pencegahan HIV ABCDE: ___', a: ['Abstinence, Be faithful, Condom, Don\'t use drugs, Education'], z: ['Abstinence', 'Be faithful', 'Condom', "Don't use drugs", 'Education'], keys: ['abstinence', 'faithful', 'condom', 'drugs', 'education'] },
      { id: 'll2a', p: 'Plus pada 3M Plus contohnya memelihara ikan pemakan ___.', a: ['jentik'] },
      { id: 'll2b', p: 'Target angka bebas jentik (ABJ) ≥ ___%.', a: ['95'], num: 95 }
    ] },
    { id: 'll3', t: 'PHBS rumah tangga (10 indikator)', items: [
      { id: 'll3a', p: 'PHBS 1: persalinan ditolong ___.', a: ['tenaga kesehatan', 'nakes'], keys: ['kesehatan'] },
      { id: 'll3b', p: 'PHBS 2: memberi ASI ___.', a: ['eksklusif'] },
      { id: 'll3c', p: 'PHBS 3: menimbang balita setiap ___.', a: ['bulan'] },
      { id: 'll3d', p: 'PHBS 4–6: cuci tangan pakai sabun, memakai air bersih, memakai ___ sehat.', a: ['jamban'] },
      { id: 'll3e', p: 'PHBS 7–9: memberantas jentik, makan buah & sayur, melakukan ___ setiap hari.', a: ['aktivitas fisik'], keys: ['aktivitas'] },
      { id: 'll3f', p: 'PHBS 10: tidak ___ di dalam rumah.', a: ['merokok'] }
    ] }
  ] },
  { id: 'l-ps', title: 'Patient Safety, PAK & Five Star Doctor', tag: 'dr. Ivonne & dr. Dani', color: '#7a3fb3', units: [
    { id: 'lx1', t: 'Patient safety & PAK (ulang cepat)', items: [
      { id: 'lx1a', p: 'KTD yang menyebabkan kematian/cedera serius = kejadian ___.', a: ['sentinel'] },
      { id: 'lx1b', p: 'Sasaran keselamatan pasien ada ___ (SKP).', a: ['6', 'enam'], num: 6 },
      { id: 'lx1z', p: '7 langkah diagnosis PAK: ___', a: ['Diagnosis klinis → Pajanan → Hubungan → Besar pajanan → Faktor individu → Pajanan di luar kerja → Diagnosis PAK'],
        z: ['Diagnosis klinis', 'Pajanan di tempat kerja', 'Hubungan pajanan-penyakit', 'Besar pajanan', 'Faktor individu', 'Pajanan di luar kerja', 'Diagnosis PAK'], keys: ['klinis', 'pajanan', 'hubungan', 'individu', 'pak'] },
      { id: 'lx1c', p: 'Lapis terakhir hierarki pengendalian bahaya kerja: ___.', a: ['APD'] }
    ] },
    { id: 'lx2', t: 'Five Star Doctor (+2 Indonesia)', items: [
      { id: 'lx2z', p: 'Five Star Doctor (WHO): ___', a: ['Care provider, Decision maker, Communicator, Community leader, Manager'],
        z: ['Care provider', 'Decision maker', 'Communicator', 'Community leader', 'Manager'], keys: ['care', 'decision', 'communicator', 'leader', 'manager'] },
      { id: 'lx2a', p: 'Dokter sebagai pemberi layanan = care ___.', a: ['provider'] },
      { id: 'lx2b', p: 'Dokter yang memimpin & memberdayakan masyarakat = community ___.', a: ['leader'] },
      { id: 'lx2c', p: 'Tambahan Indonesia (Seven Star Doctor) menurut catatan: researcher dan ___ (iman & takwa).', a: ['IMTAQ', 'iman dan takwa', 'iman & takwa'], keys: ['iman'] }
    ] }
  ] }
];

// Tiga jalur hafalan, urut sesuai jadwal ujian.
const HAFALAN_TRACKS = [
  { id: 'posttest', exam: 'posttest', title: 'Posttest', modules: HAFALAN, color: '#c2570c' },
  { id: 'tulis', exam: 'tulis', title: 'Ujian Tulis', modules: HAFALAN_TULIS, color: '#1f5fae' },
  { id: 'lisan', exam: 'lisan', title: 'Ujian Lisan', modules: HAFALAN_LISAN, color: '#7a3fb3' }
];
