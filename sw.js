/* Service worker Belajar IKM — offline + pembaruan. Naikkan VERSION setiap rilis. */
const VERSION = '1.11.0';
const CACHE = 'belajar-ikm-' + VERSION;
const CORE = [
  './', 'index.html', 'app.css?v=1.11.0', 'glossary.js?v=1.11.0', 'formulas.js?v=1.11.0', 'tts.js?v=1.11.0', 'hafalan.js?v=1.11.0', 'visual.js?v=1.11.0', 'videos.js?v=1.11.0', 'ri.js?v=1.11.0', 'app.js?v=1.11.0', 'manifest.webmanifest', 'icon.svg', 'icon-192.png', 'icon-512.png',
  'content/panduan.md', 'content/posttest-hy.md', 'content/posttest-lengkap.md', 'content/tulis-hy.md', 'content/tulis-lengkap.md',
  'content/tulis-template.md', 'content/lisan-hy.md', 'content/lisan-lengkap.md', 'content/lisan-banksoal.md',
  'https://cdn.jsdelivr.net/npm/marked@12.0.2/marked.min.js'
];
self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(CORE)));
});
self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('belajar-ikm-') && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('message', (e) => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  // video: langsung dari jaringan (range request untuk seek; tidak disimpan offline agar cache kecil)
  if (req.headers.has('range') || /\.(mp4|webm|vtt)(\?|$)/i.test(req.url)) return;
  // cache-first, lalu simpan respons baru (gambar template ikut tersimpan saat dibuka)
  e.respondWith(caches.match(req, { ignoreSearch: true }).then((hit) => hit || fetch(req).then((res) => {
    if (res.ok && (new URL(req.url).origin === location.origin || req.url.includes('cdn.jsdelivr.net'))) {
      const copy = res.clone(); caches.open(CACHE).then((c) => c.put(req, copy));
    }
    return res;
  }).catch(() => caches.match('index.html'))));
});
