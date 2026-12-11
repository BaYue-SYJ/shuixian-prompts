/* =========================================================
   水仙 · 提示词花园 — service worker
   策略：
     · 安装时预缓存「应用外壳」+ 轻量数据（list/meta/categories/pinyin）
     · 数据 JSON：network-first（在线取最新，离线回落缓存）
     · css/js/components/images：cache-first（资源都带 ?v=，可安全长缓存）
     · 导航请求：network-first，离线回落 index.html
     · R2 图片：cache-first 并按条数修剪，避免无限膨胀
   更新：改动静态资源后递增 CACHE 版本号即可触发换新
   ========================================================= */
const VERSION = 'sx-v76';
const SHELL = VERSION + '-shell';
const DATA = VERSION + '-data';
const IMG = 'sx-img-v1';          // 图片缓存不跟版本走：发版不该让用户重下几百张图
const IMG_MAX = 1500;               // 缓存更多图：随机排序每次抽到的图不同，上限太小会反复重下

const PRECACHE = [
  './',
  './index.html',
  './gallery.html',
  './search.html',
  './detail.html',
  './favorites.html',
  './about.html',
  './sponsor.html',
  './submit.html',
  './404.html',
  './manifest.webmanifest',
  './images/icon-192.png',
  './images/icon-512.png',
  './images/wechat-qr.jpg',
  './css/base.css?v=76',
  './css/features.css?v=76',
  './js/i18n.js?v=76',
  './js/base.js?v=76',
  './js/features.js?v=76',
  './components/header.html?v=76',
  './components/footer.html?v=76',
  './components/lightbox.html?v=76',
  './components/modals.html?v=76',
  // 数据文件不进预缓存：入口请求带 ?v= 版本串，由运行时 DATA 缓存（network-first）负责
];

self.addEventListener('install', e => {
  e.waitUntil((async () => {
    const c = await caches.open(SHELL);
    // 逐条容错：个别文件失败不影响整体安装
    await Promise.all(PRECACHE.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => null)));
    self.skipWaiting();
  })());
});

self.addEventListener('activate', e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    // 只清过期的 shell/data；IMG 为固定名，跨版本保留
  await Promise.all(keys.filter(k => ![SHELL, DATA, IMG].includes(k)).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', e => {
  if (e.data === 'SKIP_WAITING') self.skipWaiting();
});

async function trim(cacheName, max) {
  const c = await caches.open(cacheName);
  const keys = await c.keys();
  if (keys.length <= max) return;
  for (const k of keys.slice(0, keys.length - max)) await c.delete(k);
}

async function networkFirst(req, cacheName) {
  const c = await caches.open(cacheName);
  try {
    const res = await fetch(req);
    if (res && res.ok) c.put(req, res.clone());
    return res;
  } catch (err) {
    const hit = await c.match(req, { ignoreSearch: false });
    if (hit) return hit;
    const loose = await c.match(req, { ignoreSearch: true });
    if (loose) return loose;
    throw err;
  }
}

async function cacheFirst(req, cacheName, trimMax) {
  const c = await caches.open(cacheName);
  const hit = await c.match(req);
  if (hit) return hit;
  const res = await fetch(req);
  if (res && (res.ok || res.type === 'opaque')) {
    c.put(req, res.clone()).then(() => { if (trimMax) trim(cacheName, trimMax); }).catch(() => {});
  }
  return res;
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // 导航请求：优先网络，离线回落首页
  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      try {
        const res = await fetch(req);
        const c = await caches.open(SHELL);
        c.put(req, res.clone()).catch(() => {});
        return res;
      } catch (err) {
        const c = await caches.open(SHELL);
        return (await c.match(req)) || (await c.match('./index.html')) || Response.error();
      }
    })());
    return;
  }

  // R2 图床
  if (url.hostname === 'r2.qqsrc.com') {
    e.respondWith(cacheFirst(req, IMG, IMG_MAX).catch(() => Response.error()));
    return;
  }

  // 站内资源
  if (url.origin === location.origin) {
    if (/\/data\/.*\.json$/.test(url.pathname)) {
      e.respondWith(networkFirst(req, DATA).catch(() => Response.error()));
      return;
    }
    if (/\.(css|js|png|jpe?g|webp|gif|svg|woff2?|ttf|ico)$/.test(url.pathname) || /\/components\//.test(url.pathname)) {
      e.respondWith(cacheFirst(req, SHELL).catch(() => Response.error()));
      return;
    }
  }
});
