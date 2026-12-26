// Généré par scripts/hors-connexion.ts : ne pas modifier.
// L'adresse github.io est partagée avec d'autres apps : on ne touche qu'aux caches « formes- ».
const CACHE = 'formes-b8142fa155c4'
const FILES = ["./","assets/BitmapFont-DHkhf_v4.js","assets/CanvasPool-D6GzpcGT.js","assets/CanvasRenderer-C1I4sji5.js","assets/RenderTargetSystem-DHY3Uheu.js","assets/WebGLRenderer-B7w1-lu2.js","assets/WebGPURenderer-CwEuNvJa.js","assets/bougainvillier-879zR9ig.webp","assets/browserAll-CUD41Gmr.js","assets/canvasUtils-C8C4kDFf.js","assets/engine-CRLHii3r.js","assets/feuillu-DD8Wc3-v.webp","assets/fuji-lac-Dq0GEwEc.webp","assets/fuji-rouge-CbAsYkoz.webp","assets/genevrier-droit-D4CR1z9E.webp","assets/genevrier-mUfFw4gd.webp","assets/genevrier-penche-zBwmuThA.webp","assets/getTexelRangeBoxes-qb9ZlKyl.js","assets/index-B7mYrl5z.css","assets/index-BncItIML.js","assets/init-DhO7neyj.js","assets/lune-BmGhPKy-.webp","assets/oies-DYrJ_BIJ.webp","assets/orme-DCZ2C_Jx.webp","assets/pin-blanc-Ds_Gtlt3.webp","assets/pin-noir-_UwZyhKq.webp","assets/pont-BNI7Qpsw.webp","assets/shippori-mincho-latin-600-normal-DVJ9Zh1W.woff2","assets/surugadai-DVyH-DVb.webp","assets/webworkerAll-C1E5B-fz.js","assets/zen-kaku-gothic-new-latin-400-normal-COacxzKX.woff2","assets/zen-kaku-gothic-new-latin-500-normal-CocjLpDK.woff2","assets/zen-kaku-gothic-new-latin-700-normal-u06lpsvr.woff2","icones/icone-192.png","icones/icone-512.png","manifest.webmanifest","piano/v13/A1.ogg","piano/v13/A2.ogg","piano/v13/A3.ogg","piano/v13/A4.ogg","piano/v13/A5.ogg","piano/v13/C2.ogg","piano/v13/C3.ogg","piano/v13/C4.ogg","piano/v13/C5.ogg","piano/v13/Ds2.ogg","piano/v13/Ds3.ogg","piano/v13/Ds4.ogg","piano/v13/Ds5.ogg","piano/v13/Fs2.ogg","piano/v13/Fs3.ogg","piano/v13/Fs4.ogg","piano/v13/Fs5.ogg","piano/v3/A1.ogg","piano/v3/A2.ogg","piano/v3/A3.ogg","piano/v3/A4.ogg","piano/v3/A5.ogg","piano/v3/C2.ogg","piano/v3/C3.ogg","piano/v3/C4.ogg","piano/v3/C5.ogg","piano/v3/Ds2.ogg","piano/v3/Ds3.ogg","piano/v3/Ds4.ogg","piano/v3/Ds5.ogg","piano/v3/Fs2.ogg","piano/v3/Fs3.ogg","piano/v3/Fs4.ogg","piano/v3/Fs5.ogg","piano/v6/A1.ogg","piano/v6/A2.ogg","piano/v6/A3.ogg","piano/v6/A4.ogg","piano/v6/A5.ogg","piano/v6/C2.ogg","piano/v6/C3.ogg","piano/v6/C4.ogg","piano/v6/C5.ogg","piano/v6/Ds2.ogg","piano/v6/Ds3.ogg","piano/v6/Ds4.ogg","piano/v6/Ds5.ogg","piano/v6/Fs2.ogg","piano/v6/Fs3.ogg","piano/v6/Fs4.ogg","piano/v6/Fs5.ogg","piano/v9/A1.ogg","piano/v9/A2.ogg","piano/v9/A3.ogg","piano/v9/A4.ogg","piano/v9/A5.ogg","piano/v9/C2.ogg","piano/v9/C3.ogg","piano/v9/C4.ogg","piano/v9/C5.ogg","piano/v9/Ds2.ogg","piano/v9/Ds3.ogg","piano/v9/Ds4.ogg","piano/v9/Ds5.ogg","piano/v9/Fs2.ogg","piano/v9/Fs3.ogg","piano/v9/Fs4.ogg","piano/v9/Fs5.ogg"]

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((cache) => cache.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))))
})

self.addEventListener('message', (event) => {
  if (event.data === 'update') self.skipWaiting()
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((names) => Promise.all(names.filter((n) => n.startsWith('formes-') && n !== CACHE).map((n) => caches.delete(n))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return
  event.respondWith(
    caches.open(CACHE)
      .then((cache) => cache.match(request.mode === 'navigate' ? './' : request, { ignoreSearch: true, ignoreVary: true }))
      .then((hit) => hit || fetch(request)),
  )
})
