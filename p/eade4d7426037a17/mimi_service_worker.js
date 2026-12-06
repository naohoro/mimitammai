// Bump cache version whenever bundled code/assets change.
const CACHE = 'mimi-offline-v15';
const FILES = [
  "assets/assets/images/logo_th_c_text.png",
  "assets/assets/images/part_mimi_home.png",
  "assets/assets/images/part_mimi_listen.png",
  "assets/assets/images/part_mimi_talk.png",
  "assets/assets/images/part_mimi_think.png",
  "assets/assets/images/part_mimi_cheer.png",
  "assets/assets/images/part_mimi_reward.png",
  "assets/assets/images/part_daddy.png",
  "assets/assets/images/part_papa.png",
  "assets/assets/images/part_chest.png",
  "assets/assets/images/part_controller.png",
  "assets/assets/images/part_chicken.png",
  "assets/assets/images/part_sparkle_large.png",
  "assets/assets/images/part_sparkle_small.png",
  "assets/assets/images/part_rays.png",
  "assets/assets/images/part_star.png",

  "assets/assets/data/japanese_words.json",
  "assets/assets/images/papa_cutout.png",
  "assets/assets/images/papa_wave_cutout.png",
  "assets/assets/pictures/see_you.png",
  "assets/assets/pictures/itadakimasu.png",
  "assets/assets/pictures/yummy.png",
  "assets/assets/pictures/great.png",
  "assets/assets/pictures/sorry.png",
  "assets/assets/pictures/okay.png",
  "assets/assets/pictures/cute.png",
  "assets/assets/pictures/yes.png",
  "assets/assets/pictures/no.png",
  "assets/assets/pictures/itte_kimasu.png",

  "assets/assets/data/jaek_luuk.json",
  "./",
  "index.html",
  "main.dart.js",
  "flutter_bootstrap.js",
  "flutter.js",
  "manifest.json",
  "favicon.png",
  "assets/AssetManifest.bin",
  "assets/AssetManifest.bin.json",
  "assets/FontManifest.json",
  "assets/shaders/ink_sparkle.frag",
  "assets/shaders/stretch_effect.frag",
  "assets/packages/material_ui/shaders/ink_sparkle.frag",
  "assets/fonts/MaterialIcons-Regular.otf",
  "canvaskit/canvaskit.js",
  "canvaskit/canvaskit.wasm",
  "canvaskit/chromium/canvaskit.js",
  "canvaskit/chromium/canvaskit.wasm",
  "assets/assets/images/mimi_indoor_v1.png",
  "assets/assets/images/uncle_sloth_v1.png",
  "assets/assets/images/logo_th_a_h.png",
  "assets/assets/images/bg_house_inside_v1.png",
  "assets/assets/images/bg_house_garden_v2.png",
  "assets/assets/pictures/happy.png",
  "assets/assets/pictures/mouth.png",
  "assets/assets/pictures/three.png",
  "assets/assets/pictures/thank_you.png",
  "assets/assets/pictures/sad.png",
  "assets/assets/pictures/yellow.png",
  "assets/assets/pictures/motorbike.png",
  "assets/assets/pictures/bird.png",
  "assets/assets/pictures/mango.png",
  "assets/assets/pictures/two.png",
  "assets/assets/pictures/four.png",
  "assets/assets/pictures/hand.png",
  "assets/assets/pictures/sleepy.png",
  "assets/assets/pictures/hands.png",
  "assets/assets/pictures/bye-bye.png",
  "assets/assets/pictures/sloth.png",
  "assets/assets/pictures/green.png",
  "assets/assets/pictures/rice.png",
  "assets/assets/pictures/five.png",
  "assets/assets/pictures/water.png",
  "assets/assets/pictures/hello.png",
  "assets/assets/pictures/one.png",
  "assets/assets/pictures/outfit.png",
  "assets/assets/pictures/car.png",
  "assets/assets/pictures/decoration.png",
  "assets/assets/pictures/hot.png",
  "assets/assets/pictures/sun.png",
  "assets/assets/pictures/eyes.png",
  "assets/assets/pictures/tuk-tuk.png",
  "assets/assets/pictures/sticker.png",
  "assets/assets/pictures/red.png",
  "assets/assets/pictures/rain.png",
  "assets/assets/pictures/crocodile.png",
  "assets/assets/fonts/Mitr-SemiBold.ttf",
  "assets/assets/fonts/MimiLesson.ttf",
  "assets/assets/data/thai_letters.json",
  "assets/assets/audio/voice/manifest.json",
  "icons/Icon-192.png",
  "icons/Icon-512.png",
  "icons/Icon-maskable-192.png",
  "icons/Icon-maskable-512.png"
];
// cache:'reload' skips the 10-min HTTP cache; otherwise a new CACHE can store old code.
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(FILES.map(f => new Request(f, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('mimi-offline-') && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;
  event.respondWith(caches.open(CACHE).then(async cache => {
    const cached = await cache.match(event.request, {ignoreSearch: true});
    if (cached) return cached;
    const response = await fetch(event.request);
    if (response.status === 200 && url.pathname.includes("/assets/assets/audio/voice/")) {
      try {
        await cache.put(event.request, response.clone());
      } catch (_) {
        // Playback still works when browser storage is full or unavailable.
      }
    }
    return response;
  }));
});
