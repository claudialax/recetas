// Guarda la app en el dispositivo para que se abra sin conexión.
// Las recetas las guarda y sincroniza Firebase; aquí solo están los archivos de la app.
const CACHE = 'recetas-3';
const SDK = 'https://www.gstatic.com/firebasejs/13.5.1/';
const APP = ['./', 'index.html', 'config.js', 'manifest.json', 'imagenes/icono-192.png', 'imagenes/icono-512.png', 'imagenes/mesa-movil.webp', 'imagenes/mesa-pc.webp'];
const LIB = ['firebase-app.js', 'firebase-auth.js', 'firebase-firestore.js'].map(f => SDK + f);

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll([...APP.map(u => new Request(u, { cache: 'reload' })), ...LIB])).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('recetas-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});

const guarda = async (req, res) => {
  if (res.ok || res.type === 'opaque') await (await caches.open(CACHE)).put(req, res.clone());
  return res;
};

// Archivos de la app: la versión nueva si hay buena conexión; si no, la guardada.
async function primeroRed(req) {
  const guardada = () => caches.match(req, { ignoreSearch: true });
  const red = fetch(req).then(res => guarda(req, res));
  red.catch(() => {});
  try {
    return await Promise.race([red, new Promise((_, mal) => setTimeout(mal, 3000))]);
  } catch {
    return (await guardada()) || red;
  }
}

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (u.origin === location.origin) e.respondWith(primeroRed(e.request));
  else if (u.href.startsWith(SDK) || u.host === 'fonts.gstatic.com' || u.host === 'fonts.googleapis.com')
    e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => guarda(e.request, res))));
});
