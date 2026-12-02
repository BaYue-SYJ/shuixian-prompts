/* 详情页「返回画廊」回归：必须回到该条目的分类，而不是无参数的画廊首页
   ① 直接打开链接（无 referrer）→ 落到该分类
   ② 从画廊跳进来（有 referrer）→ 退回上一页，仍带分类
   ③ 同类推荐 / 面包屑的分类链接也带参数 */
const p = require('puppeteer-core');
const BASE = 'http://127.0.0.1:8140/';
let pass = 0, fail = 0;
const ok = (c, m, x) => { if (c) { pass++; console.log('  OK   ' + m); } else { fail++; console.log('  FAIL ' + m + (x ? '  → ' + x : '')); } };

(async () => {
  const b = await p.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: 'new', args: ['--no-sandbox', '--hide-scrollbars', '--no-proxy-server'],
  });

  const pg = await b.newPage();
  await pg.setViewport({ width: 1440, height: 1000 });
  await pg.goto(BASE + 'gallery.html', { waitUntil: 'networkidle2', timeout: 90000 });
  await new Promise(r => setTimeout(r, 2800));

  // 取一条有明确子分类的条目
  const t = await pg.evaluate(() => {
    const s = window.App.ALL.find(x => x.category === '美食产品海报')
           || window.App.ALL.find(x => x.category && window.App.D.majors.some(m => m.subs.some(sb => sb.name === x.category)));
    return s ? { id: s.id, cat: s.category } : null;
  });
  ok(!!t, '取到一条带子分类的条目：' + (t && t.cat));
  if (!t) { await b.close(); process.exit(1); }

  /* ① 直接打开（无 referrer），点返回应落到分类页 */
  await pg.goto(BASE + 'detail.html?id=' + t.id, { waitUntil: 'networkidle2', timeout: 90000 });
  await new Promise(r => setTimeout(r, 2200));
  const href = await pg.evaluate(() => {
    const a = document.querySelector('#backToGallery');
    return a ? a.getAttribute('href') : '';
  });
  ok(href.indexOf(encodeURIComponent(t.cat)) > -1, '返回链接指向该分类：' + href);

  await pg.click('#backToGallery');
  await new Promise(r => setTimeout(r, 3000));
  const landed = await pg.evaluate(() => ({
    url: decodeURIComponent(location.href),
    count: (document.querySelector('#resultCount') || {}).textContent || '',
    active: (document.querySelector('#filterGroup button.active') || {}).textContent || '',
  }));
  ok(landed.url.indexOf('cat=') > -1, '落回画廊时带 cat 参数', landed.url);
  ok(landed.active.indexOf(t.cat) > -1, '该分类处于选中态：' + landed.active);
  const catTotal = await pg.evaluate(name => window.App.ALL.filter(x => x.category === name).length, t.cat);
  ok(landed.count.replace(/\D/g, '') === String(catTotal), `结果数与分类条目数一致（${catTotal}）`, landed.count);

  /* ② 带 referrer 进入（模拟从画廊点过来），返回应退回上一页 */
  const ref = BASE + 'gallery.html?cat=' + encodeURIComponent(t.cat);
  await pg.goto(BASE + 'detail.html?id=' + t.id, { waitUntil: 'networkidle2', referer: ref, timeout: 90000 });
  await new Promise(r => setTimeout(r, 2200));
  await pg.click('#backToGallery');
  await new Promise(r => setTimeout(r, 2500));
  const backUrl = await pg.evaluate(() => decodeURIComponent(location.href));
  ok(/gallery\.html/.test(backUrl) && backUrl.indexOf('cat=') > -1, '从画廊进来时退回原分类页', backUrl);

  /* ③ 面包屑 / 同类推荐链接也带参数 */
  await pg.goto(BASE + 'detail.html?id=' + t.id, { waitUntil: 'networkidle2', timeout: 90000 });
  await new Promise(r => setTimeout(r, 2200));
  const crumbs = await pg.evaluate(() => ({
    crumb: [...document.querySelectorAll('.lb-crumb a')].map(a => a.getAttribute('href')),
    more: (document.querySelector('#moreCat') || {}).getAttribute ? document.querySelector('#moreCat').getAttribute('href') : '',
  }));
  ok(crumbs.crumb.some(h => h && h.indexOf('cat=') > -1), '面包屑分类链接带 cat 参数', JSON.stringify(crumbs.crumb));
  ok((crumbs.more || '').indexOf('cat=') > -1, '「查看更多」链接带 cat 参数', crumbs.more);

  /* ④ 随机种子：返回后排列必须一模一样（不再重新洗牌） */
  const ids5 = () => pg.evaluate(() => [...document.querySelectorAll('#grid .card')].map(c => +c.dataset.id).slice(0, 5));

  await pg.goto(BASE + 'gallery.html?cat=' + encodeURIComponent(t.cat), { waitUntil: 'networkidle2', timeout: 90000 });
  await new Promise(r => setTimeout(r, 3000));
  const firstOrder = await ids5();
  const urlWithSeed = await pg.evaluate(() => location.href);
  ok(/[?&]seed=\d+/.test(urlWithSeed), '进画廊后 URL 自动带上 seed', urlWithSeed);

  const cardHref = await pg.evaluate(() => document.querySelector('#grid .card a.thumb').getAttribute('href'));
  ok(/seed=\d+/.test(cardHref), '卡片链接带 seed：' + cardHref);

  await pg.goto(BASE + cardHref, { waitUntil: 'networkidle2', timeout: 90000 });
  await new Promise(r => setTimeout(r, 2200));
  const backHref = await pg.evaluate(() => document.querySelector('#backToGallery').getAttribute('href'));
  ok(/seed=\d+/.test(backHref) && backHref.indexOf(encodeURIComponent(t.cat)) > -1, '返回链接同时带 cat + seed');

  await pg.click('#backToGallery');
  await new Promise(r => setTimeout(r, 3200));
  const backOrder = await ids5();
  ok(firstOrder.join() === backOrder.join(), '返回后前 5 条顺序与进入前完全一致',
     firstOrder.join() + ' → ' + backOrder.join());

  await pg.reload({ waitUntil: 'networkidle2' });
  await new Promise(r => setTimeout(r, 3000));
  const reloadOrder = await ids5();
  ok(firstOrder.join() === reloadOrder.join(), '同 URL 刷新后顺序依旧不变', reloadOrder.join());

  /* ⑤ 点「随机」应该换一批（种子重播） */
  const beforeSeed = await pg.evaluate(() => new URLSearchParams(location.search).get('seed'));
  await pg.select('#sortSel', 'latest');
  await new Promise(r => setTimeout(r, 800));
  await pg.select('#sortSel', 'random');
  await new Promise(r => setTimeout(r, 1500));
  const afterSeed = await pg.evaluate(() => new URLSearchParams(location.search).get('seed'));
  ok(afterSeed !== beforeSeed, '切换「随机」会重播种子（' + beforeSeed + ' → ' + afterSeed + '）');

  await b.close();
  console.log('\n结果：' + pass + ' PASS / ' + fail + ' FAIL');
  process.exit(fail ? 1 : 0);
})();
