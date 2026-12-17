// Offline support: keeps a copy of the game on the phone so it runs with no signal.
// Bump the version number whenever the game files change, so phones pick up the update.
const CACHE = 'little-kitchen-v3';
const FILES = ["./", "./index.html", "./manifest.webmanifest", "./icon-180.png", "./icon-512.png", "./img/avocado.webp", "./img/bacon.webp", "./img/bagel.webp", "./img/baguette_bread.webp", "./img/basket.webp", "./img/bear.webp", "./img/boy.webp", "./img/bread.webp", "./img/bubble_tea.webp", "./img/butter.webp", "./img/cat_face.webp", "./img/cheese_wedge.webp", "./img/cherries.webp", "./img/chicken.webp", "./img/coin.webp", "./img/cook.webp", "./img/cooking.webp", "./img/cow.webp", "./img/croissant.webp", "./img/cucumber.webp", "./img/cup_with_straw.webp", "./img/curry_rice.webp", "./img/cut_of_meat.webp", "./img/dog_face.webp", "./img/droplet.webp", "./img/egg.webp", "./img/fire.webp", "./img/flatbread.webp", "./img/fondue.webp", "./img/fox.webp", "./img/girl.webp", "./img/glass_of_milk.webp", "./img/grapes.webp", "./img/green_salad.webp", "./img/hamburger.webp", "./img/hamster.webp", "./img/hot_beverage.webp", "./img/hot_dog.webp", "./img/ice.webp", "./img/ice_cream.webp", "./img/koala.webp", "./img/leafy_green.webp", "./img/lemon.webp", "./img/locked.webp", "./img/man.webp", "./img/meat_on_bone.webp", "./img/nest_with_eggs.webp", "./img/old_man.webp", "./img/old_woman.webp", "./img/package.webp", "./img/pancakes.webp", "./img/panda.webp", "./img/peach.webp", "./img/person.webp", "./img/pot_of_food.webp", "./img/potable_water.webp", "./img/poultry_leg.webp", "./img/pretzel.webp", "./img/rabbit_face.webp", "./img/sandwich.webp", "./img/seedling.webp", "./img/sheaf_of_rice.webp", "./img/shopping_cart.webp", "./img/soft_ice_cream.webp", "./img/spaghetti.webp", "./img/sparkles.webp", "./img/star.webp", "./img/strawberry.webp", "./img/taco.webp", "./img/teacup_without_handle.webp", "./img/tomato.webp", "./img/tropical_drink.webp", "./img/waffle.webp", "./img/watermelon.webp", "./img/woman.webp", "./img/wrapped_gift.webp"];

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
