// Offline support: keeps a copy of the game on the phone so it runs with no signal.
// Bump the version number whenever the game files change, so phones pick up the update.
const CACHE = 'little-kitchen-v7';
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon-180.png", "./icon-512.png", "./img/art/bacon.svg", "./img/art/basket.svg", "./img/art/chef.svg", "./img/art/coin.svg", "./img/art/cow.svg", "./img/art/curry_rice.svg", "./img/art/gift.svg", "./img/art/grill.svg", "./img/art/hamburger.svg", "./img/art/hen.svg", "./img/art/hot_dog.svg", "./img/art/lock.svg", "./img/art/p_amara.svg", "./img/art/p_grandpa.svg", "./img/art/p_ivy.svg", "./img/art/p_kenji.svg", "./img/art/p_leo.svg", "./img/art/p_mia.svg", "./img/art/p_nana.svg", "./img/art/p_omar.svg", "./img/art/p_sam.svg", "./img/art/p_zoe.svg", "./img/art/pan.svg", "./img/art/pancakes.svg", "./img/art/pot.svg", "./img/art/pot_of_food.svg", "./img/art/sandwich.svg", "./img/art/scene.svg", "./img/art/spaghetti.svg", "./img/art/taco.svg", "./img/art/tap.svg", "./img/art/waffle.svg", "./img/food/bacon.png", "./img/food/baguette.png", "./img/food/bread.png", "./img/food/butter.png", "./img/food/carrot.png", "./img/food/cheese.png", "./img/food/cheese_wheel.png", "./img/food/coffee.png", "./img/food/cream.png", "./img/food/croissant.png", "./img/food/dough.png", "./img/food/drumstick.png", "./img/food/egg.png", "./img/food/egg_pair.png", "./img/food/flour.png", "./img/food/jam.png", "./img/food/jammy_egg.png", "./img/food/leaf.png", "./img/food/lemonade.png", "./img/food/lettuce.png", "./img/food/lime.png", "./img/food/mango.png", "./img/food/milk.png", "./img/food/milk_bottle.png", "./img/food/muffin.png", "./img/food/orange.png", "./img/food/orange_juice.png", "./img/food/pear.png", "./img/food/peppers.png", "./img/food/pumpkin.png", "./img/food/roast_chicken.png", "./img/food/sausage.png", "./img/food/smoothie.png", "./img/food/steak.png", "./img/food/tomato.png", "./img/food/water.png", "./img/package.webp", "./img/shopping_cart.webp", "./img/sparkles.webp", "./img/star.webp"];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Serve from the phone first (works underground), refresh the copy in the background when online.
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request, { ignoreSearch: true }).then(hit => {
      const net = fetch(e.request).then(res => {
        if (res && res.ok && new URL(e.request.url).origin === location.origin) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      }).catch(() => hit);
      return hit || net;
    })
  );
});
