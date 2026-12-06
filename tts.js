/* Belajar IKM — TTS ringan & natural (Web Speech API + narator penjelasan IKM). */
'use strict';

window.IKM_TTS = (() => {
  const synth = typeof window !== 'undefined' && 'speechSynthesis' in window ? window.speechSynthesis : null;
  const supported = !!(synth && typeof SpeechSynthesisUtterance !== 'undefined');

  const STORE_KEY = 'ikm.tts';
  const RATES = [0.85, 1.0, 1.15, 1.3, 1.5];
  const DEFAULT_CFG = { rate: 1.0, mode: 'explain', voiceURI: '', autoNext: true };
  let cfg = Object.assign({}, DEFAULT_CFG, loadCfg());

  function loadCfg() {
    try { return JSON.parse(localStorage.getItem(STORE_KEY) || '{}'); } catch (e) { return {}; }
  }
  function saveCfg() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(cfg)); } catch (e) {}
  }

  /* ================= Peringkat suara natural Bahasa Indonesia ================= */
  let cachedVoices = [];
  function rankVoice(v) {
    const lang = (v.lang || '').toLowerCase();
    const name = (v.name || '').toLowerCase();
    let score = 0;
    if (lang === 'id-id' || lang === 'id_id') score += 120;
    else if (lang.startsWith('id')) score += 100;
    else if (lang.startsWith('ms')) score += 30;
    if (/natural|neural|online/.test(name)) score += 55;
    if (/gadis|ardi/.test(name)) score += 20;
    if (/google/.test(name)) score += 40;
    if (/enhanced|premium|damayanti|siri/.test(name)) score += 30;
    if (v.default && lang.startsWith('id')) score += 5;
    return score;
  }
  function refreshVoices() {
    if (!supported) return [];
    const list = synth.getVoices() || [];
    if (list.length) {
      cachedVoices = list.slice().sort((a, b) => rankVoice(b) - rankVoice(a) || a.name.localeCompare(b.name));
    }
    return cachedVoices;
  }
  if (supported) {
    refreshVoices();
    if ('onvoiceschanged' in synth) synth.addEventListener('voiceschanged', () => { refreshVoices(); emit(); });
    setTimeout(() => { if (!cachedVoices.length) { refreshVoices(); emit(); } }, 350);
  }
  function getIndonesianVoices() {
    const all = refreshVoices();
    return all.filter((v) => /^id\b/i.test(v.lang || ''));
  }
  function pickVoice() {
    const all = refreshVoices();
    if (!all.length) return null;
    if (cfg.voiceURI) {
      const hit = all.find((v) => v.voiceURI === cfg.voiceURI);
      if (hit) return hit;
    }
    const idList = getIndonesianVoices();
    return idList[0] || all[0];
  }
  function voiceBadge(v) {
    if (!v) return '';
    const n = (v.name || '').toLowerCase();
    if (/natural|neural|online/.test(n)) return 'Natural';
    if (/google/.test(n)) return 'Google';
    if (/enhanced|premium/.test(n)) return 'Enhanced';
    return v.localService ? 'Lokal' : 'Online';
  }

  /* ================= Pembersih & narator teks medis IKM ================= */
  // Singkatan yang sangat umum / tidak perlu dijabarkan ulang dalam kalimat.
  const SKIP_EXPAND = new Set([
    'RS', 'SD', 'SMP', 'SMA', 'PT', 'TK', 'RW', 'RT', 'HP', 'WA', 'KK', 'UU', 'RI', 'PP', 'PMK', 'KMK',
    'TB', 'BB', 'TD', 'KB', 'IM', 'SC', 'IV', 'ID', 'OR', 'RR', 'CI', 'HB', 'Hb', 'DM', 'HT', 'UV', 'AC',
    'WHO', 'BPS', 'IDI', 'KIA', 'IKM', 'HIV', 'AIDS', 'DBD', 'ISPA', 'BPJS', 'JKN', 'ASI', 'ANC', 'KMS',
    'K1', 'K2', 'K3', 'K4', 'K5', 'K6', 'T1', 'T2', 'T3', 'T4', 'T5', 'TM1', 'TM2', 'TM3', 'Fe1', 'Fe3',
    'KN1', 'KN2', 'KN3', 'KF1', 'KF2', 'KF3', 'KF4', 'OPV1', 'OPV2', 'OPV3', 'OPV4', 'IPV1', 'IPV2',
    'PCV1', 'PCV2', 'PCV3', 'RV1', 'RV2', 'RV3', 'MR2', 'HB0', 'A', 'B', 'C', 'D', 'E'
  ]);

  // Frasa majemuk diganti sebelum ekspansi kamus agar PB/U, TB/U, dll. terbaca utuh.
  const PRE_PHRASES = [
    [/\bPB-TB\/U\b/g, 'panjang atau tinggi badan menurut umur'],
    [/\bBB\/PB-TB\b/g, 'berat badan menurut panjang atau tinggi badan'],
    [/\bPB\/U\b/g, 'panjang badan menurut umur'],
    [/\bTB\/U\b/g, 'tinggi badan menurut umur'],
    [/\bBB\/U\b/g, 'berat badan menurut umur'],
    [/\bBB\/PB\b/g, 'berat badan menurut panjang badan'],
    [/\bBB\/TB\b/g, 'berat badan menurut tinggi badan'],
    [/\bIMT\/U\b/g, 'indeks massa tubuh menurut umur']
  ];

  const SHORTHANDS = [
    [/❌/g, ' Kesalahan yang sering terjadi: '],
    [/✅/g, ' Yang benar: '],
    [/⚠️/g, ' Perhatian: '],
    [/🆕/g, ' Pembaruan terbaru: '],
    [/[⭐★☐☑✓✗🎉·•]/g, ' '],
    [/\(\s*lihat\s+0[0-3][abc]?[^)]*\)/gi, ''],
    [/\b0[0-3][abc]?\s+(?:TOP\s?\d+|§[\wÀ-ÿ.]+)/g, ''],
    [/§\s*/g, 'bagian '],
    [/…|\.{3}/g, ' sekian '],
    [/\bs\/d\b|\bs\.d\./gi, ' sampai dengan '],
    [/(\d)\s*[–—-]\s*(\d)/g, '$1 sampai $2'],
    [/(\d)\s*x\b/gi, '$1 kali'],
    [/(\d+(?:[.,]\d+)?)\s*\/\s*(\d+(?:[.,]\d+)?)/g, '$1 per $2'],
    [/\s*&\s*/g, ' dan '],
    [/\bvs\.?\b/gi, 'dibanding'],
    [/\s*\+\s*/g, ' ditambah '],
    [/\s*→\s*/g, ', lalu '],
    [/\s*›\s*/g, ', kemudian '],
    [/\s*≥\s*/g, ' minimal '],
    [/\s*≤\s*/g, ' maksimal '],
    [/\s*>\s*/g, ' lebih dari '],
    [/\s*<\s*/g, ' kurang dari '],
    [/\s*±\s*/g, ' sekitar '],
    [/\s*≈\s*/g, ' kurang lebih '],
    [/\s*÷\s*/g, ' dibagi '],
    [/\s*×\s*/g, ' dikali '],
    [/\s*=\s*/g, ' sama dengan '],
    [/[−-]\s*(\d)/g, ' minus $1'],
    [/\s+−\s+/g, ' dikurangi '],
    [/‰/g, ' per seribu '],
    [/\bkm²\b/g, 'kilometer persegi'],
    [/\bm²\b/g, 'meter persegi'],
    [/\bg\/dL\b/g, 'gram per desiliter'],
    [/\bmg\/kgBB\b/g, 'miligram per kilogram berat badan'],
    [/\bmL\/kgBB\b/g, 'mililiter per kilogram berat badan'],
    [/\bmcg\b/g, 'mikrogram'],
    [/\bmdpl\b/g, 'meter di atas permukaan laut'],
    [/\b(\d+)\s*SD\b/g, '$1 standar deviasi'],
    [/\bDr\.\s*dr\./g, 'Doktor dokter'],
    [/\bdr\./g, 'dokter'],
    [/\bmin\.\s*/gi, 'minimal '],
    [/\bmaks\.\s*/gi, 'maksimal '],
    [/\bmis\.\s*/gi, 'misalnya '],
    [/\bdll\.?/gi, 'dan lain-lain'],
    [/\bdsb\.?/gi, 'dan sebagainya'],
    [/\btsb\b/gi, 'tersebut'],
    [/\bttg\b/gi, 'tentang'],
    [/\byg\b/gi, 'yang'],
    [/\bdgn\b/gi, 'dengan'],
    [/\bgol\.\s*/gi, 'golongan '],
    [/\bbln\b/gi, 'bulan'],
    [/\bthn?\b/gi, 'tahun'],
    [/\bmgg\b/gi, 'minggu'],
    [/\bhlm\.?\b/gi, 'halaman'],
    [/\borg\b/gi, 'orang'],
    [/\btab\b/gi, 'tablet'],
    [/\bkab\/prov\b/gi, 'kabupaten atau provinsi'],
    [/\bkab\/kota\b/gi, 'kabupaten atau kota'],
    [/\bprov\b/gi, 'provinsi'],
    [/\bkab\b/gi, 'kabupaten'],
    [/\bbumil\b/gi, 'ibu hamil'],
    [/\bbulin\b/gi, 'ibu bersalin'],
    [/\bbusui\b/gi, 'ibu menyusui'],
    [/\bbuteki\b/gi, 'ibu meneteki'],
    [/\brematri\b/gi, 'remaja putri'],
    [/\bcatin\b/gi, 'calon pengantin'],
    [/\bfasyankes\b|\bfaskes\b/gi, 'fasilitas kesehatan'],
    [/\bnakes\b/gi, 'tenaga kesehatan'],
    [/\bkapus\b/gi, 'kepala puskesmas'],
    [/\bRp\s*/g, 'rupiah ']
  ];

  function expandGlossaryInSpeech(text, seenAbbr) {
    const G = typeof window.GLOSSARY !== 'undefined' ? window.GLOSSARY : null;
    if (!G) return text;
    // Cari singkatan huruf besar/khusus yang ada di kamus dan belum dijabarkan.
    return text.replace(/(?<![A-Za-z0-9])([A-Z][A-Za-z0-9-]{1,12})(?![A-Za-z0-9])/g, (tok, _g1, offset, full) => {
      if (SKIP_EXPAND.has(tok) || seenAbbr.has(tok)) return tok;
      const entry = G[tok];
      if (!entry || !entry[0]) return tok;
      // Lewati bila teks tepat sesudahnya sudah membuka tanda kurung penjelas.
      const after = full.slice(offset + tok.length, offset + tok.length + 5);
      if (/^\s*\(/.test(after)) { seenAbbr.add(tok); return tok; }
      // Lewati bila kepanjangan sudah muncul di dekatnya.
      const fullClean = entry[0].split('/')[0].trim();
      if (full.toLowerCase().includes(fullClean.toLowerCase())) { seenAbbr.add(tok); return tok; }
      seenAbbr.add(tok);
      return `${tok}, yaitu ${fullClean},`;
    });
  }

  function cleanForSpeech(raw, mode, seenAbbr) {
    if (!raw) return '';
    let s = String(raw).replace(/\s+/g, ' ').trim();
    if (!s) return '';
    for (const [re, rep] of PRE_PHRASES) s = s.replace(re, rep);
    if (mode === 'explain' && seenAbbr) s = expandGlossaryInSpeech(s, seenAbbr);
    for (const [re, rep] of SHORTHANDS) s = s.replace(re, rep);
    // Ubah garis miring antar kata (mis. "promotif/preventif") menjadi "atau".
    s = s.replace(/([A-Za-zÀ-ÿ]{2,})\s*\/\s*([A-Za-zÀ-ÿ]{2,})/g, '$1 atau $2');
    s = s.replace(/\s+([,.;:?!)])/g, '$1').replace(/\(\s+/g, '(')
      .replace(/,\s*([.;:?!\)])/g, '$1').replace(/,{2,}/g, ',').replace(/\.{2,}/g, '.').replace(/\s+/g, ' ').trim();
    return s;
  }

  function splitSentences(text, maxLen = 175) {
    if (!text) return [];
    const out = [];
    const parts = text.split(/(?<=[.!?])\s+|(?<=;)\s+/);
    for (let part of parts) {
      part = part.trim();
      if (!part) continue;
      if (part.length <= maxLen) { out.push(part); continue; }
      // Pecah lagi pada koma atau titik dua agar tidak pernah memicu bug jeda 15 detik Chrome.
      const clauses = part.split(/(?<=[,:])\s+/);
      let buf = '';
      for (const cl of clauses) {
        if (!buf) { buf = cl; }
        else if ((buf.length + 1 + cl.length) <= maxLen) { buf += ' ' + cl; }
        else { out.push(buf.trim()); buf = cl; }
      }
      if (buf) out.push(buf.trim());
    }
    return out;
  }

  function addChunks(chunks, el, text, mode, seenAbbr) {
    const cleaned = cleanForSpeech(text, mode, seenAbbr);
    if (!cleaned || cleaned.length < 2) return;
    for (const seg of splitSentences(cleaned)) {
      chunks.push({ text: seg, el });
    }
  }

  function narrateTable(table, chunks, mode, seenAbbr) {
    const headers = [...table.querySelectorAll('thead th')].map((th) => th.textContent.trim());
    const rows = [...table.querySelectorAll('tbody tr')];
    const allRows = rows.length ? rows : [...table.querySelectorAll('tr')].slice(headers.length ? 1 : 0);
    for (const tr of allRows) {
      const cells = [...tr.querySelectorAll('td, th')].map((td) => td.textContent.trim());
      if (!cells.length) continue;
      const pieces = [];
      cells.forEach((val, idx) => {
        if (!val || val === '—' || val === '-') return;
        const h = (headers[idx] || '').trim();
        if (h === '#' || h === '→' || h === 'No') return;
        // Lewati kolom pointer rujukan kode dokumen.
        if (/^0[0-3][abc]?\s+/.test(val)) return;
        if (h && idx > 0) pieces.push(`${h}: ${val}`);
        else if (h && cells.length > 2) pieces.push(`${h} ${val}`);
        else pieces.push(val);
      });
      if (pieces.length) addChunks(chunks, tr, pieces.join('. ') + '.', mode, seenAbbr);
    }
  }

  function buildChunksFromRoot(root, title, mode, opts = {}) {
    const chunks = [];
    const seenAbbr = new Set();
    if (title) {
      const cleanTitle = cleanForSpeech(title, 'read', null);
      const intro = opts.introPrefix != null
        ? opts.introPrefix + cleanTitle + '.'
        : (mode === 'explain' ? `Bagian ini membahas tentang ${cleanTitle}.` : `${cleanTitle}.`);
      chunks.push({ text: intro, el: opts.titleEl || null });
    }
    if (!root) return chunks;

    const walk = (node) => {
      for (const child of node.children) {
        if (child.hidden || child.classList.contains('tblhint') || child.classList.contains('secfoot')) continue;
        const tag = child.tagName;
        if (tag === 'H3' || tag === 'H4') {
          const prefix = mode === 'explain' ? 'Subtopik: ' : '';
          addChunks(chunks, child, prefix + child.textContent, mode, seenAbbr);
        } else if (tag === 'P') {
          addChunks(chunks, child, child.textContent, mode, seenAbbr);
        } else if (tag === 'BLOCKQUOTE') {
          const prefix = mode === 'explain' ? 'Catatan penting: ' : '';
          addChunks(chunks, child, prefix + child.textContent, mode, seenAbbr);
        } else if (tag === 'UL' || tag === 'OL') {
          for (const li of child.children) {
            if (li.tagName !== 'LI') continue;
            // Baca teks langsung pada <li>, lalu telusuri sub-daftar bila ada.
            let direct = '';
            const nested = [];
            for (const n of li.childNodes) {
              if (n.nodeType === 1 && (n.tagName === 'UL' || n.tagName === 'OL' || n.classList.contains('tbl'))) nested.push(n);
              else direct += n.textContent || '';
            }
            if (direct.trim()) addChunks(chunks, li, direct, mode, seenAbbr);
            for (const sub of nested) {
              if (sub.classList.contains('tbl')) { const tb = sub.querySelector('table'); if (tb) narrateTable(tb, chunks, mode, seenAbbr); }
              else walk(sub);
            }
          }
        } else if (child.classList.contains('tbl')) {
          const tb = child.querySelector('table');
          if (tb) narrateTable(tb, chunks, mode, seenAbbr);
        } else if (tag === 'TABLE') {
          narrateTable(child, chunks, mode, seenAbbr);
        } else if (tag === 'PRE') {
          const prefix = mode === 'explain' ? 'Urutan alurnya adalah: ' : '';
          addChunks(chunks, child, prefix + child.textContent, mode, seenAbbr);
        } else if (tag === 'DIV' || tag === 'SECTION' || tag === 'ARTICLE') {
          walk(child);
        }
      }
    };
    walk(root);
    return chunks;
  }

  function buildFormulaChunks(f) {
    const chunks = [];
    const seen = new Set();
    const mode = cfg.mode;
    const eqText = f.alt
      ? f.alt
      : `${f.lhs} sama dengan ${f.num}, dibagi ${f.den}${f.k ? ', ' + f.k : ''}`;
    addChunks(chunks, null, `Penjelasan rumus ${f.name}.`, 'read', null);
    addChunks(chunks, null, `Rumusnya adalah: ${eqText}.`, 'read', null);
    if (f.def) addChunks(chunks, null, `Artinya, ${f.def}.`, mode, seen);
    if (f.interp) addChunks(chunks, null, `Kalimat kesimpulan bakunya: ${f.interp}.`, mode, seen);
    if (f.ex) addChunks(chunks, null, `Contoh perhitungannya: ${f.ex}.`, mode, seen);
    if (f.std) addChunks(chunks, null, `Standar atau targetnya: ${f.std}.`, mode, seen);
    if (f.notes && f.notes.length) {
      addChunks(chunks, null, 'Hal yang perlu diperhatikan: ' + f.notes.join('. ') + '.', mode, seen);
    }
    return chunks;
  }

  /* ================= State pemutar & kontrol ================= */
  let state = 'idle'; // 'idle' | 'playing' | 'paused'
  let chunks = [];
  let idx = 0;
  let runId = 0;
  let meta = { title: '', docId: null, slug: null, secEl: null, kind: null, sourceFn: null };
  let activeEl = null;
  let onNextSecCb = null;
  const listeners = new Set();

  function emit() {
    const snap = getState();
    listeners.forEach((fn) => { try { fn(snap); } catch (e) {} });
  }
  function clearHighlight() {
    if (activeEl) { activeEl.classList.remove('tts-active'); activeEl = null; }
  }
  function highlightEl(el) {
    clearHighlight();
    if (!el || !document.contains(el)) return;
    activeEl = el;
    el.classList.add('tts-active');
    const r = el.getBoundingClientRect();
    const vh = window.innerHeight;
    if (r.top < 72 || r.bottom > vh - 160) {
      const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
    }
  }

  function speakCurrent(myRun) {
    if (!supported || myRun !== runId) return;
    if (idx >= chunks.length) {
      clearHighlight();
      if (cfg.autoNext && meta.kind === 'section' && meta.secEl && typeof onNextSecCb === 'function') {
        const nextStarted = onNextSecCb(meta.secEl);
        if (nextStarted) return;
      }
      state = 'idle';
      emit();
      return;
    }
    const item = chunks[idx];
    highlightEl(item.el);
    state = 'playing';
    emit();

    const u = new SpeechSynthesisUtterance(item.text);
    const v = pickVoice();
    if (v) { u.voice = v; u.lang = v.lang || 'id-ID'; }
    else u.lang = 'id-ID';
    u.rate = cfg.rate;
    u.pitch = 1.0;

    u.onend = () => {
      if (myRun !== runId || state !== 'playing') return;
      idx++;
      speakCurrent(myRun);
    };
    u.onerror = (ev) => {
      if (myRun !== runId) return;
      if (ev && (ev.error === 'interrupted' || ev.error === 'canceled')) return;
      // Lewati satu segmen bila gagal dan lanjutkan segmen berikutnya.
      idx++;
      if (idx < chunks.length) speakCurrent(myRun);
      else stop();
    };
    synth.speak(u);
  }

  function startPlayback(newChunks, newMeta) {
    if (!supported) return false;
    if (!newChunks || !newChunks.length) return false;
    runId++;
    synth.cancel();
    clearHighlight();
    chunks = newChunks;
    idx = 0;
    meta = Object.assign({ title: '', docId: null, slug: null, secEl: null, kind: null, sourceFn: null }, newMeta);
    state = 'playing';
    const myRun = runId;
    // Sedikit jeda 30ms setelah cancel() menghindari bug audio terpotong di Chrome/Safari.
    setTimeout(() => speakCurrent(myRun), 30);
    return true;
  }

  function speakSection(secEl, title, docId, slug) {
    if (!supported || !secEl) return false;
    const mdRoot = secEl.querySelector('.body .md');
    const build = () => buildChunksFromRoot(mdRoot, title, cfg.mode, { titleEl: secEl.querySelector('header') });
    const list = build();
    return startPlayback(list, { title, docId, slug, secEl, kind: 'section', sourceFn: build });
  }

  function speakElement(el, title, introPrefix) {
    if (!supported || !el) return false;
    const build = () => buildChunksFromRoot(el, title, cfg.mode, { introPrefix });
    const list = build();
    return startPlayback(list, { title, kind: 'custom', sourceFn: build });
  }

  function speakFormula(f) {
    if (!supported || !f) return false;
    const build = () => buildFormulaChunks(f);
    return startPlayback(build(), { title: 'Rumus: ' + f.name, kind: 'formula', sourceFn: build });
  }

  function speakSample() {
    if (!supported) return false;
    const sample = [
      { text: 'Halo! Ini contoh suara narator Belajar IKM. Bagian ini membantu menjelaskan catatan ujian secara ringkas dan jelas.', el: null }
    ];
    return startPlayback(sample, { title: 'Tes suara narator', kind: 'sample' });
  }

  function pause() {
    if (!supported || state !== 'playing') return;
    runId++;
    synth.cancel();
    state = 'paused';
    emit();
  }

  function resume() {
    if (!supported || state !== 'paused' || !chunks.length) return;
    runId++;
    synth.cancel();
    state = 'playing';
    const myRun = runId;
    setTimeout(() => speakCurrent(myRun), 30);
  }

  function togglePlay() {
    if (state === 'playing') pause();
    else if (state === 'paused') resume();
  }

  function jump(delta) {
    if (!supported || !chunks.length) return;
    const nextIdx = Math.max(0, Math.min(chunks.length - 1, idx + delta));
    idx = nextIdx;
    if (state === 'playing') {
      runId++;
      synth.cancel();
      const myRun = runId;
      setTimeout(() => speakCurrent(myRun), 30);
    } else {
      highlightEl(chunks[idx] && chunks[idx].el);
      emit();
    }
  }

  function stop() {
    runId++;
    if (supported) synth.cancel();
    clearHighlight();
    state = 'idle';
    chunks = [];
    idx = 0;
    meta = { title: '', docId: null, slug: null, secEl: null, kind: null, sourceFn: null };
    emit();
  }

  function setConfig(patch) {
    const modeChanged = patch.mode && patch.mode !== cfg.mode;
    const voiceOrRateChanged = (patch.rate != null && patch.rate !== cfg.rate) || (patch.voiceURI != null && patch.voiceURI !== cfg.voiceURI);
    Object.assign(cfg, patch);
    saveCfg();
    if (modeChanged && state !== 'idle' && typeof meta.sourceFn === 'function') {
      const ratio = chunks.length ? idx / chunks.length : 0;
      const rebuilt = meta.sourceFn();
      if (rebuilt.length) {
        chunks = rebuilt;
        idx = Math.min(rebuilt.length - 1, Math.floor(ratio * rebuilt.length));
      }
    }
    if ((modeChanged || voiceOrRateChanged) && state === 'playing') {
      runId++;
      synth.cancel();
      const myRun = runId;
      setTimeout(() => speakCurrent(myRun), 30);
    } else {
      emit();
    }
  }

  function cycleRate() {
    const i = RATES.indexOf(cfg.rate);
    const next = RATES[(i + 1) % RATES.length];
    setConfig({ rate: next });
    return next;
  }

  function getState() {
    const v = pickVoice();
    return {
      supported,
      state,
      idx,
      total: chunks.length,
      pct: chunks.length ? Math.round(((idx + 1) / chunks.length) * 100) : 0,
      title: meta.title,
      docId: meta.docId,
      slug: meta.slug,
      kind: meta.kind,
      cfg: Object.assign({}, cfg),
      voice: v ? { name: v.name, lang: v.lang, voiceURI: v.voiceURI, badge: voiceBadge(v) } : null,
      voices: refreshVoices().map((x) => ({ name: x.name, lang: x.lang, voiceURI: x.voiceURI, isId: /^id\b/i.test(x.lang || ''), badge: voiceBadge(x) })),
      hasIdVoice: getIndonesianVoices().length > 0
    };
  }

  if (typeof window !== 'undefined') {
    window.addEventListener('beforeunload', () => { if (supported) synth.cancel(); });
  }

  return {
    supported,
    RATES,
    speakSection,
    speakElement,
    speakFormula,
    speakSample,
    pause,
    resume,
    togglePlay,
    prev: () => jump(-1),
    next: () => jump(1),
    stop,
    setConfig,
    cycleRate,
    getState,
    onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },
    setNextSectionHandler(fn) { onNextSecCb = fn; }
  };
})();
