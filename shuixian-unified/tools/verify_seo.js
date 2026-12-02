/* SEO 基础回归：每页 description / canonical / og / twitter / robots / 详情页动态 meta
   以及组件宿主（headerHost / footerHost）只注入一份 */
const p = require('puppeteer-core');
const BASE = 'http://127.0.0.1:8140/';
let pass = 0, fail = 0;
const ok = (c, m, x) => { if (c) { pass++; console.log('  OK   ' + m); } else { fail++; console.log('  FAIL ' + m + (x ? '  → ' + x : '')); } };

const PAGES = ['index.html', 'gallery.html', 'search.html', 'favorites.html', 'about.html', 'submit.html', 'sponsor.html', '404.html'];

(async () => {
  const b = await p.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: 'new', args: ['--no-sandbox', '--hide-scrollbars', '--no-proxy-server', '--incognito'],
  });

  /* ① 静态页：meta 齐全 */
  const pg = await b.newPage();
  await pg.setCacheEnabled(false);
  await pg.setViewport({ width: 1440, height: 900 });
  let allOk = true, missing = [];
  for (const f of PAGES) {
    await pg.goto(BASE + f, { waitUntil: 'domcontentloaded', timeout: 90000 });
    const m = await pg.evaluate(() => ({
      desc: (document.querySelector('meta[name="description"]') || {}).content || '',
      can: (document.querySelector('link[rel="canonical"]') || {}).href || '',
      og: (document.querySelector('meta[property="og:image"]') || {}).content || '',
      tw: (document.querySelector('meta[name="twitter:card"]') || {}).content || '',
      title: document.title,
    }));
    const bad = [];
    if (m.desc.length < 10) bad.push('description');
    if (!m.can) bad.push('canonical');
    if (!/og-cover\.png/.test(m.og)) bad.push('og:image');
    if (m.tw !== 'summary_large_image') bad.push('twitter:card');
    if (bad.length) { allOk = false; missing.push(f + ':' + bad.join('/')); }
  }
  ok(allOk, PAGES.length + ' 个静态页 meta 齐全', missing.join(' | '));

  /* ② 封面图可加载 */
  const cover = await pg.evaluate(() => new Promise(res => {
    const i = new Image();
    i.onload = () => res({ ok: true, w: i.naturalWidth, h: i.naturalHeight });
    i.onerror = () => res({ ok: false });
    i.src = '/images/og-cover.png';
  }));
  ok(cover.ok && cover.w === 1200 && cover.h === 630, '分享封面 1200×630 可加载');

  /* ③ robots.txt */
  const rb = await pg.evaluate(async () => {
    try { const r = await fetch('/robots.txt'); return { s: r.status, t: await r.text() }; } catch (e) { return { s: 0, t: '' }; }
  });
  ok(rb.s === 200 && /Sitemap|Allow/i.test(rb.t), 'robots.txt 可访问且规则可读');

  /* ④ 详情页：title / description / og 跟着条目走 */
  const id1 = await pg.evaluate(async () => {
    const d = await fetch('data/list.part1.json?v=' + (window.App ? App.ASSET_VERSION : '')).then(r => r.json()).catch(() => []);
    return d.length ? d[0].id : null;
  });
  await pg.goto(BASE + 'detail.html?id=' + id1, { waitUntil: 'domcontentloaded', timeout: 90000 });
  await new Promise(r => setTimeout(r, 3000));
  const d1 = await pg.evaluate(() => ({
    title: document.title,
    ogTitle: (document.querySelector('meta[property="og:title"]') || {}).content || '',
    desc: (document.querySelector('meta[name="description"]') || {}).content || '',
    ogImg: (document.querySelector('meta[property="og:image"]') || {}).content || '',
    can: (document.querySelector('link[rel="canonical"]') || {}).href || '',
  }));
  ok(d1.title.indexOf('详情 ·') !== 0, '详情页 title 跟条目走：' + d1.title.slice(0, 20));
  ok(d1.ogTitle === d1.title, 'og:title 与 title 一致');
  ok(d1.desc.length > 15, 'description 有实质内容（' + d1.desc.length + ' 字）');
  ok(/r2\.qqsrc\.com\/images\//.test(d1.ogImg), 'og:image 指向该条图片');
  ok(/detail\.html\?id=\d+/.test(d1.can), 'canonical 指向本条');

  /* ⑤ 组件注入：宿主存在且不重复 */
  const hosts = await pg.evaluate(() => ({
    nav: document.querySelectorAll('.sx-nav').length,
    foot: document.querySelectorAll('.sx-footer').length,
    navIn: !!document.querySelector('#headerHost .sx-nav'),
    footIn: !!document.querySelector('#footerHost .sx-footer'),
  }));
  ok(hosts.nav === 1 && hosts.foot === 1, '导航/页脚各一份（无重复注入）');
  ok(hosts.navIn && hosts.footIn, '组件注入在 #headerHost / #footerHost 内');

  await pg.close();
  await b.close();
  console.log('\n结果：' + pass + ' PASS / ' + fail + ' FAIL');
  process.exit(fail ? 1 : 0);
})();
