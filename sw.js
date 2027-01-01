/* 사회랑 놀자 서비스워커
   - 같은 주소(아이디.github.io)에 다른 놀자 앱이 함께 있어도 서로 건드리지 않게
     저장소 이름은 'society-'로 시작하고, 옛 저장소를 지울 때도 'society-'로 시작하는 것만 지워요.
   - 화면(index.html)은 인터넷이 되면 새로 받아 오고(최대 4초 기다림), 안 되면 저장해 둔 것을 써요.
   - 새 버전은 기다렸다가 화면의 [바꾸기]를 누르면 바꿔요. */
const CACHE = 'society-v27.01.02.01.05';
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-maskable-512.png', 'icons/apple-touch-icon.png', 'icons/favicon-48.png', 'splash/0e0802.webp', 'splash/3a54d9.webp', 'splash/86d3ba.webp', 'splash/a17b00.webp', 'splash/a2860e.webp', 'splash/d4d744.webp', 'splash/d871f6.webp', 'splash/dongle.woff2'];
// 그림과 소리. 파일을 더하거나 빼면 이 목록도 고쳐요. 같은 이름으로 바꾸기만 하면 고치지 않아도 돼요
const MEDIA = ["licenses/ofl-dongle.txt", "friends/bear-1.webp", "friends/bear-2.webp", "friends/bear-3.webp", "friends/bear-4.webp", "friends/bear-4n.webp", "friends/bear-5.webp", "friends/cat-1.webp", "friends/cat-2.webp", "friends/cat-3.webp", "friends/cat-4.webp", "friends/cat-4n.webp", "friends/cat-5.webp", "friends/chicken-1.webp", "friends/chicken-2.webp", "friends/chicken-3.webp", "friends/chicken-4.webp", "friends/chicken-4n.webp", "friends/chicken-5.webp", "friends/dino-1.webp", "friends/dino-2.webp", "friends/dino-3.webp", "friends/dino-4.webp", "friends/dino-4n.webp", "friends/dino-5.webp", "friends/dog-1.webp", "friends/dog-2.webp", "friends/dog-3.webp", "friends/dog-4.webp", "friends/dog-4n.webp", "friends/dog-5.webp", "friends/dragon-1.webp", "friends/dragon-2.webp", "friends/dragon-3.webp", "friends/dragon-4.webp", "friends/dragon-4n.webp", "friends/dragon-5.webp", "friends/frog-1.webp", "friends/frog-2.webp", "friends/frog-3.webp", "friends/frog-4.webp", "friends/frog-4n.webp", "friends/frog-5.webp", "friends/horse-1.webp", "friends/horse-2.webp", "friends/horse-3.webp", "friends/horse-4.webp", "friends/horse-4n.webp", "friends/horse-5.webp", "friends/monkey-1.webp", "friends/monkey-2.webp", "friends/monkey-3.webp", "friends/monkey-4.webp", "friends/monkey-4n.webp", "friends/monkey-5.webp", "friends/mouse-1.webp", "friends/mouse-2.webp", "friends/mouse-3.webp", "friends/mouse-4.webp", "friends/mouse-4n.webp", "friends/mouse-5.webp", "friends/ox-1.webp", "friends/ox-2.webp", "friends/ox-3.webp", "friends/ox-4.webp", "friends/ox-4n.webp", "friends/ox-5.webp", "friends/penguin-1.webp", "friends/penguin-2.webp", "friends/penguin-3.webp", "friends/penguin-4.webp", "friends/penguin-4n.webp", "friends/penguin-5.webp", "friends/pig-1.webp", "friends/pig-2.webp", "friends/pig-3.webp", "friends/pig-4.webp", "friends/pig-4n.webp", "friends/pig-5.webp", "friends/rabbit-1.webp", "friends/rabbit-2.webp", "friends/rabbit-3.webp", "friends/rabbit-4.webp", "friends/rabbit-4n.webp", "friends/rabbit-5.webp", "friends/sheep-1.webp", "friends/sheep-2.webp", "friends/sheep-3.webp", "friends/sheep-4.webp", "friends/sheep-4n.webp", "friends/sheep-5.webp", "friends/snake-1.webp", "friends/snake-2.webp", "friends/snake-3.webp", "friends/snake-4.webp", "friends/snake-4n.webp", "friends/snake-5.webp", "friends/tiger-1.webp", "friends/tiger-2.webp", "friends/tiger-3.webp", "friends/tiger-4.webp", "friends/tiger-4n.webp", "friends/tiger-5.webp", "friends/turtle-1.webp", "friends/turtle-2.webp", "friends/turtle-3.webp", "friends/turtle-4.webp", "friends/turtle-4n.webp", "friends/turtle-5.webp", "img/abacus.webp", "img/adhesive-bandage.webp", "img/ambulance.webp", "img/anger-symbol.webp", "img/angry-face.webp", "img/artist-palette.webp", "img/artist.webp", "img/astronaut.webp", "img/automobile.webp", "img/axe.webp", "img/backpack.webp", "img/balance-scale.webp", "img/balloon.webp", "img/ballot-box-with-ballot.webp", "img/battery.webp", "img/beach-with-umbrella.webp", "img/bell.webp", "img/bicycle.webp", "img/books.webp", "img/bread.webp", "img/broom.webp", "img/bus-stop.webp", "img/bus.webp", "img/bust-in-silhouette.webp", "img/busts-in-silhouette.webp", "img/cactus.webp", "img/camera.webp", "img/candy.webp", "img/canned-food.webp", "img/card-index-dividers.webp", "img/chair.webp", "img/check-mark-button.webp", "img/cityscape.webp", "img/clapper-board.webp", "img/clapping-hands.webp", "img/classical-building.webp", "img/clipboard.webp", "img/cloud-with-rain.webp", "img/coat.webp", "img/coin.webp", "img/compass.webp", "img/construction-worker.webp", "img/convenience-store.webp", "img/cook.webp", "img/cooked-rice.webp", "img/cooking.webp", "img/couch-and-lamp.webp", "img/cow.webp", "img/crayon.webp", "img/crown.webp", "img/crying-face.webp", "img/cup-with-straw.webp", "img/curry-rice.webp", "img/deciduous-tree.webp", "img/delivery-truck.webp", "img/disappointed-face.webp", "img/dog-face.webp", "img/dog.webp", "img/door.webp", "img/droplet.webp", "img/ear.webp", "img/electric-plug.webp", "img/elevator.webp", "img/eyes.webp", "img/face-with-tongue.webp", "img/factory.webp", "img/farmer.webp", "img/fearful-face.webp", "img/fire-engine.webp", "img/fire-extinguisher.webp", "img/fire.webp", "img/firefighter.webp", "img/fish.webp", "img/fishing-pole.webp", "img/flushed-face.webp", "img/folded-hands.webp", "img/footprints.webp", "img/fork-and-knife-with-plate.webp", "img/fork-and-knife.webp", "img/framed-picture.webp", "img/game-die.webp", "img/glass-of-milk.webp", "img/globe-showing-asia-australia.webp", "img/glowing-star.webp", "img/graduation-cap.webp", "img/green-book.webp", "img/green-salad.webp", "img/guide-dog.webp", "img/hammer-and-wrench.webp", "img/hammer.webp", "img/handshake.webp", "img/health-worker.webp", "img/hibiscus.webp", "img/high-voltage.webp", "img/hospital.webp", "img/hourglass-not-done.webp", "img/house.webp", "img/ice-cream.webp", "img/jar.webp", "img/judge.webp", "img/kitchen-knife.webp", "img/kite.webp", "img/lab-coat.webp", "img/ladder.webp", "img/laptop.webp", "img/leafy-green.webp", "img/light-bulb.webp", "img/lion.webp", "img/litter-in-bin-sign.webp", "img/locked.webp", "img/magnifying-glass-tilted-left.webp", "img/man-firefighter.webp", "img/manual-wheelchair.webp", "img/mechanic.webp", "img/megaphone.webp", "img/memo.webp", "img/metro.webp", "img/microphone.webp", "img/microscope.webp", "img/mobile-phone.webp", "img/motorway.webp", "img/musical-notes.webp", "img/name-badge.webp", "img/national-park.webp", "img/newspaper.webp", "img/no-entry.webp", "img/no-mobile-phones.webp", "img/non-potable-water.webp", "img/notebook.webp", "img/office-building.webp", "img/old-woman.webp", "img/oncoming-bus.webp", "img/open-book.webp", "img/open-mailbox-with-raised-flag.webp", "img/orange-book.webp", "img/package.webp", "img/pencil.webp", "img/people-holding-hands.webp", "img/people-hugging.webp", "img/person-raising-hand.webp", "img/person-running.webp", "img/pill.webp", "img/pilot.webp", "img/pizza.webp", "img/playground-slide.webp", "img/pleading-face.webp", "img/police-car-light.webp", "img/police-car.webp", "img/police-officer.webp", "img/postbox.webp", "img/pot-of-food.webp", "img/potable-water.webp", "img/potted-plant.webp", "img/purse.webp", "img/pushpin.webp", "img/puzzle-piece.webp", "img/radio.webp", "img/rainbow.webp", "img/raised-hand.webp", "img/raising-hands.webp", "img/recycling-symbol.webp", "img/red-apple.webp", "img/red-heart.webp", "img/rescue-workers-helmet.webp", "img/robot.webp", "img/roll-of-paper.webp", "img/running-shoe.webp", "img/sailboat.webp", "img/scarf.webp", "img/school.webp", "img/scientist.webp", "img/scissors.webp", "img/scroll.webp", "img/seedling.webp", "img/sheaf-of-rice.webp", "img/shield.webp", "img/shower.webp", "img/singer.webp", "img/slightly-smiling-face.webp", "img/smiling-face-with-smiling-eyes.webp", "img/smiling-face-with-sunglasses.webp", "img/soap.webp", "img/soccer-ball.webp", "img/sparkles.webp", "img/speaker-high-volume.webp", "img/speech-balloon.webp", "img/spiral-calendar.webp", "img/spiral-notepad.webp", "img/sport-utility-vehicle.webp", "img/star-struck.webp", "img/stethoscope.webp", "img/studio-microphone.webp", "img/sun.webp", "img/sunflower.webp", "img/syringe.webp", "img/t-shirt.webp", "img/taegeukgi.webp", "img/teacher.webp", "img/teapot.webp", "img/teddy-bear.webp", "img/telephone.webp", "img/television.webp", "img/thermometer.webp", "img/thinking-face.webp", "img/thought-balloon.webp", "img/thread.webp", "img/thumbs-up.webp", "img/toilet.webp", "img/tomato.webp", "img/toothbrush.webp", "img/tractor.webp", "img/trophy.webp", "img/two-hearts.webp", "img/umbrella.webp", "img/vertical-traffic-light.webp", "img/video-game.webp", "img/warning.webp", "img/water-wave.webp", "img/waving-hand.webp", "img/wheelchair-symbol.webp", "img/wind-face.webp", "img/woman.webp", "img/womans-sandal.webp", "img/world-map.webp", "img/wrapped-gift.webp", "img/wrench.webp", "licenses/apache-2.0.txt", "snd/fx-0.wav", "snd/fx-1.wav", "snd/fx-2.wav", "snd/fx-5.wav", "snd/fx-7.wav", "snd/fx-start.wav"];
const checked = new Set();

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => {
    await c.addAll(CORE.map(f => new Request(f, { cache: 'reload' })));
    // 그림과 소리는 옛 저장소에 있으면 옮겨 쓰고, 없는 것만 여섯 개씩 받아요. 몇 개가 빠져도 앱은 설치돼요
    const left = [...MEDIA], old = (await caches.keys()).filter(k => k.startsWith('society-') && k !== CACHE);
    await Promise.all(Array.from({ length: 6 }, async () => {
      for (let f; (f = left.pop());) try {
        let hit; for (const k of old) hit = hit || await caches.match(new URL(f, self.registration.scope).href, { cacheName: k });
        if (hit) await c.put(f, hit); else await c.add(new Request(f, { cache: 'reload' }));
      } catch (err) {}
    }));
  }));
});
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('society-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== location.origin || !url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  const isPage = req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html');
  if (isPage) {
    e.respondWith((async () => {
      const cache = await caches.open(CACHE);
      try {
        const net = await Promise.race([fetch(req.url, { cache: 'no-store' }), new Promise((_, no) => setTimeout(() => no(new Error('느림')), 4000))]);
        if (net && net.ok) { cache.put('index.html', net.clone()); return net; }
        throw new Error('실패');
      } catch (err) {
        return (await cache.match('index.html')) || (await cache.match('./')) || Response.error();
      }
    })());
    return;
  }
  // 그림과 소리: 저장본을 바로 쓰고 뒤에서 새 파일을 받아 둬요. 파일만 바꿔 올려도 다음에 켤 때 바뀌어요
  if (/\/(friends|img|snd)\//.test(url.pathname) && !checked.has(url.pathname)) {
    checked.add(url.pathname);
    e.waitUntil(fetch(req.url, { cache: 'no-cache' }).then(async res => { if (res.ok) await (await caches.open(CACHE)).put(req.url, res); }).catch(() => checked.delete(url.pathname)));
  }
  e.respondWith(caches.match(req, { cacheName: CACHE }).then(hit => hit || fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  })));
});
