// جامعہ امتحانی سافٹ ویئر — سروس ورکر (آف لائن سپورٹ)
/* 📴 MD#263 (مالک کا حکم — «ایک بار نیٹ پر کھل جائے تو پھر ہر وقت آف لائن کھلے»):
   • صفحہ: نیٹ کا جواب 2 سیکنڈ میں نہ آئے (ڈیٹا آن مگر پیکج ختم / صرف واٹس ایپ پیکج) تو فون میں محفوظ ایپ فوراً؛ نیا صفحہ پیچھے آ جائے تو اگلی بار
   • نیا ورژن تبھی لگے جب ایپ پوری محفوظ ہو جائے (ورنہ پرانی محفوظ ایپ ویسی رہتی ہے)
   • خط / تصویریں الگ پکے ڈبے STATIC میں — ہر اپڈیٹ پر دوبارہ ڈاؤن لوڈ نہیں۔ ان میں سے کوئی فائل بدلیں تو STATIC کا نمبر بڑھائیں */
const CACHE_NAME = 'jamia-hifz-cache-MD#274';
const STATIC = 'jamia-hifz-static-1';
const APP = './index.html';
const CORE_ASSETS = [APP, './poster.js', './manifest.json'];   /* ان کے بغیر ایپ نہیں چلتی */
const STATIC_ASSETS = [
  './logo.png',
  './icon-192.png',
  './ui/emblem.png', './ui/home-bot.jpg', './ui/h-sabaq.png', './ui/h-sabqi.png', './ui/h-manzil.png', './ui/h-att.png', './ui/h-stu.png', './ui/h-rep.png', './ui/h-out.png', './ui/h-help.png', './ui/lock-top.jpg', './ui/lock-bot.jpg', './ui/lock-l.jpg', './ui/lock-r.jpg',
  './ui/i-sabaq.png', './ui/i-sabqi.png', './ui/i-manzil.png', './ui/i-att.png', './ui/i-stu.png', './ui/i-rep.png',
  './fonts/DecoType_Thuluth_Regular.ttf',
  './fonts/Jameel_Noori_Nastaleeq.woff',
  './fonts/Jameel_Noori_Nastaleeq_Kasheeda.ttf',   /* رپورٹوں کے عنوان — آف لائن پرنٹ میں بھی */
  'https://fonts.googleapis.com/css2?family=Noto+Naskh+Arabic:wght@400;500;600;700&display=swap',
  /* رپورٹ کی PDF / تصویر آف لائن بھی بنے */
  'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js',
  'https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js'
];
const good = (r) => r && (r.ok || r.type === 'opaque');
const later = (ms) => new Promise((_, no) => setTimeout(() => no(new Error('slow')), ms));
const isStatic = (u) => /\/(ui|fonts)\/|\/(logo|icon-\d+)\.png$/.test(u.pathname) || u.hostname === 'cdnjs.cloudflare.com';

self.addEventListener('install', (event) => {
  /* کوئی ایک بھی ناکام ہو تو نیا ورژن نہ لگے — پرانا چلتا رہے، اگلی بار پھر کوشش */
  event.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(CORE_ASSETS.map((u) => new Request(u, { cache: 'no-cache' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const olds = (await caches.keys()).filter((k) => k.startsWith('jamia-hifz-cache-') && k !== CACHE_NAME);   /* 🛡️ صرف اپنے پرانے کیش */
    /* پرانے ڈبے کے خط / تصویریں پکے ڈبے میں منتقل، پھر پرانا ڈبہ حذف */
    try {
      const st = await caches.open(STATIC);
      for (const k of olds) { const c = await caches.open(k); for (const q of await c.keys()) { if (isStatic(new URL(q.url)) && !(await st.match(q))) { const r = await c.match(q); if (good(r)) await st.put(q, r); } } }
    } catch (e) {}
    await Promise.all(olds.map((k) => caches.delete(k)));
    await self.clients.claim();
  })());
});

/* ایپ کھلنے پر صفحہ 'warm' بھیجتا ہے: جو خط / تصویر ابھی محفوظ نہیں، ایک ایک کر کے (نیٹ کٹ جائے تو اگلی بار وہیں سے آگے) */
let warming = null;
async function warm() {
  const st = await caches.open(STATIC);
  for (const u of STATIC_ASSETS) {
    try { if (await st.match(u)) continue; const r = await fetch(new Request(u, /^https/.test(u) ? { mode: 'no-cors' } : {})); if (good(r)) await st.put(u, r); } catch (e) { return; }
  }
}
self.addEventListener('message', (event) => {
  if (event.data === 'warm') { warming = warming || warm().catch(() => {}).then(() => { warming = null; }); event.waitUntil(warming); }
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (req.cache === 'no-store' || url.searchParams.has('aupd') || /\/sw\.js$/.test(url.pathname)) return;   /* نیا ورژن دیکھنے والی درخواستیں ہمیشہ سیدھی نیٹ سے — کبھی کیش نہیں (ignoreSearch پرانا دے دیتا ہے) */
  /* ہیلپ ڈیسک (#33): pbtcodelabs-pbt.github.io/help/ کی فائلیں (widget.js) کبھی کیش نہیں — ہر ایپ میں نیا بٹن فوراً؛ نیٹ اٹکا ہو تو ایپ کو نہ روکے */
  if (url.hostname === 'pbtcodelabs-pbt.github.io' && url.pathname.startsWith('/help/')) {
    if (req.destination === 'script') event.respondWith(Promise.race([fetch(req), later(8000)]).catch(() => Response.error()));
    return;
  }
  /* MD2311MO039: آن لائن ڈیٹا (فائربیس، سرور) کبھی کیش نہیں — ورنہ پرانا جواب (جڑے موبائل، مدت) دکھتا رہتا ہے */
  if ((/(^|\.)googleapis\.com$|(^|\.)workers\.dev$/.test(url.hostname) && url.hostname !== 'fonts.googleapis.com') || (url.origin !== self.location.origin && /^(127\.0\.0\.1|localhost)$/.test(url.hostname))) return;

  if (req.mode === 'navigate' || (req.headers.get('accept') || '').includes('text/html')) {
    const isApp = url.origin === self.location.origin && /\/(index\.html)?$/.test(url.pathname);
    const key = isApp ? APP : url.pathname;
    const net = fetch(req).then(async (res) => {
      if (res.ok && !res.redirected) { const copy = res.clone(); try { await (await caches.open(CACHE_NAME)).put(key, copy); } catch (e) {} }
      return res;
    });
    event.waitUntil(net.catch(() => {}));
    event.respondWith((async () => {
      const saved = await caches.match(key);
      if (!saved) return net.catch(async () => (await caches.match(APP)) || Response.error());
      try { const r = await Promise.race([net, later(2000)]); return r.ok ? r : saved; } catch (e) { return saved; }
    })());
    return;
  }

  /* باقی فائلیں: پہلے فون میں محفوظ، ورنہ نیٹ (حد 20 سیکنڈ؛ باہر کی فائل 4 سیکنڈ تاکہ صفحہ نہ رکے) */
  event.respondWith((async () => {
    const cached = await caches.match(req, { ignoreSearch: url.origin === self.location.origin });
    if (cached) return cached;
    const net = fetch(req).then(async (res) => {
      if (good(res)) { const copy = res.clone(); try { await (await caches.open(isStatic(url) || url.hostname.startsWith('fonts.') ? STATIC : CACHE_NAME)).put(req, copy); } catch (e) {} }
      return res;
    });
    event.waitUntil(net.catch(() => {}));
    return Promise.race([net, later(url.origin === self.location.origin ? 20000 : 4000)]).catch(() => Response.error());
  })());
});
