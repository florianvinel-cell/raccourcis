// Généré par scripts/hors-connexion.ts : ne pas modifier.
// L'adresse github.io est partagée avec d'autres apps : on ne touche qu'aux caches « formes- ».
const CACHE = 'formes-a061db561d5b'
const FILES = ["./","assets/BitmapFont-DaEHfjev.js","assets/CanvasPool-CcZdtjVw.js","assets/CanvasRenderer-N-H0Q9-a.js","assets/Filter-BGARK6I8.js","assets/RenderTargetSystem-C-7dW3-8.js","assets/WebGLRenderer-D3Q21f6S.js","assets/WebGPURenderer-CMZ1oM5Z.js","assets/bois-Dhh0NUrm.webp","assets/browserAll-C7YsMOEd.js","assets/canvasUtils-Bcbe7Tcc.js","assets/cerisier-0-Dk1uSiXt.webp","assets/cerisier-1-Cuk17BON.webp","assets/cerisier-2-BogqNPtV.webp","assets/cerisier-3-DRmuqU0G.webp","assets/cerisier-4-jxY1cC-p.webp","assets/engine-CS5vcqc5.js","assets/erable-0-DKFWC7uZ.webp","assets/erable-1-BJa0FA0C.webp","assets/erable-2-D0I7a7lU.webp","assets/erable-3-BNvOF6PP.webp","assets/erable-4-DOWW-_jf.webp","assets/fond-paysage-jour-787WpJnd.webp","assets/fond-paysage-nuit-DYCGf3XQ.webp","assets/fond-portrait-jour-Cfx4U5TL.webp","assets/fond-portrait-nuit-CogV-g14.webp","assets/getTexelRangeBoxes-DXok_xPR.js","assets/index-D5C8rtDp.css","assets/index-DdQg50F7.js","assets/init-CoyrutNN.js","assets/lampion-CyIL8z9E.webp","assets/lanterne-DHFf7wv5.webp","assets/noto-music-music-400-normal-uMth1ETl.woff2","assets/papier-CJphitdJ.webp","assets/pin-0-BGZEvyUV.webp","assets/pin-1-D5SOpiOI.webp","assets/pin-2-BKoI0TMA.webp","assets/pin-3-BMRB0nqG.webp","assets/pin-4-zUEIMh48.webp","assets/pin-C9J5KdPY.webp","assets/source-sans-3-latin-400-normal-Dfnijtoo.woff2","assets/source-sans-3-latin-600-normal-G9FW7GkB.woff2","assets/source-serif-4-latin-600-normal-XZYI04eB.woff2","assets/webworkerAll-C5HVx0ox.js","icones/icone-192.png","icones/icone-512.png","manifest.webmanifest","piano/v13/A1.ogg","piano/v13/A2.ogg","piano/v13/A3.ogg","piano/v13/A4.ogg","piano/v13/A5.ogg","piano/v13/C2.ogg","piano/v13/C3.ogg","piano/v13/C4.ogg","piano/v13/C5.ogg","piano/v13/Ds2.ogg","piano/v13/Ds3.ogg","piano/v13/Ds4.ogg","piano/v13/Ds5.ogg","piano/v13/Fs2.ogg","piano/v13/Fs3.ogg","piano/v13/Fs4.ogg","piano/v13/Fs5.ogg","piano/v3/A1.ogg","piano/v3/A2.ogg","piano/v3/A3.ogg","piano/v3/A4.ogg","piano/v3/A5.ogg","piano/v3/C2.ogg","piano/v3/C3.ogg","piano/v3/C4.ogg","piano/v3/C5.ogg","piano/v3/Ds2.ogg","piano/v3/Ds3.ogg","piano/v3/Ds4.ogg","piano/v3/Ds5.ogg","piano/v3/Fs2.ogg","piano/v3/Fs3.ogg","piano/v3/Fs4.ogg","piano/v3/Fs5.ogg","piano/v6/A1.ogg","piano/v6/A2.ogg","piano/v6/A3.ogg","piano/v6/A4.ogg","piano/v6/A5.ogg","piano/v6/C2.ogg","piano/v6/C3.ogg","piano/v6/C4.ogg","piano/v6/C5.ogg","piano/v6/Ds2.ogg","piano/v6/Ds3.ogg","piano/v6/Ds4.ogg","piano/v6/Ds5.ogg","piano/v6/Fs2.ogg","piano/v6/Fs3.ogg","piano/v6/Fs4.ogg","piano/v6/Fs5.ogg","piano/v9/A1.ogg","piano/v9/A2.ogg","piano/v9/A3.ogg","piano/v9/A4.ogg","piano/v9/A5.ogg","piano/v9/C2.ogg","piano/v9/C3.ogg","piano/v9/C4.ogg","piano/v9/C5.ogg","piano/v9/Ds2.ogg","piano/v9/Ds3.ogg","piano/v9/Ds4.ogg","piano/v9/Ds5.ogg","piano/v9/Fs2.ogg","piano/v9/Fs3.ogg","piano/v9/Fs4.ogg","piano/v9/Fs5.ogg"]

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
