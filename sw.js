// Réseau d'abord (pour avoir la dernière version), copie enregistrée si pas de connexion
const CACHE = 'labo-si-vr-4';
const FICHIERS = ['./', 'index.html', 'evaluations.html', 'reducteur.html', 'menu.html', 'ascenseur.html', 'echo.html', 'essuie.html', 'pince.html', 'poutre.html', 'frottement.html', 'equilibreuse.html', 'moteur.html', 'drone.html', 'manifest.webmanifest', 'icone-192.png', 'icone-512.png'];
self.addEventListener('install', (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FICHIERS)).then(() => self.skipWaiting())));
self.addEventListener('activate', (e) => e.waitUntil(caches.keys().then((k) => Promise.all(k.filter((x) => x.startsWith('labo-si-vr') && x !== CACHE).map((x) => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), copie = await c.match(e.request, { ignoreSearch: true });
    const reseau = fetch(e.request).then((r) => { if (r.ok) c.put(e.request, r.clone()); return r; });
    if (!copie) return reseau;
    reseau.catch(() => {});
    return Promise.race([reseau, new Promise((ok) => setTimeout(() => ok(copie), 3000))]).catch(() => copie);
  })());
});
