/* 分类清理回归：New-OM / New-SFW / New欧美 已并入正式分类（2026-12-10 数据更新）
   验证点：数据里不再出现这三类、meta 与数据一致、左栏首屏没有残留入口 */
const p = require('puppeteer-core');
const BASE = 'http://127.0.0.1:8140/';
let pass = 0, fail = 0;
const ok = (c, m, x) => { if (c) { pass++; console.log('  OK   ' + m); } else { fail++; console.log('  FAIL ' + m + (x ? '  → ' + x : '')); } };

const OLD = ['New-OM', 'New-SFW', 'New欧美'];

(async () => {
  const b = await p.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: 'new', args: ['--no-sandbox', '--hide-scrollbars', '--no-proxy-server', '--incognito'],
  });
  const pg = await b.newPage();
  const errs = [];
  pg.on('pageerror', e => errs.push(String(e)));
  await pg.setCacheEnabled(false);
  await pg.setViewport({ width: 1440, height: 900 });

  await pg.goto(BASE + 'gallery.html', { waitUntil: 'networkidle2', timeout: 120000 });
  await new Promise(r => setTimeout(r, 2500));

  const d = await pg.evaluate(async (oldCats) => {
    const meta = await fetch('data/meta.json').then(r => r.json());
    const cats = [...new Set(App.ALL.map(x => x.category))];
    const dup = {
      inData: cats.filter(c => oldCats.includes(c)),
      inMeta: meta.majors.filter(m => oldCats.includes(m.name)).map(m => m.name),
      inMetaSubs: meta.majors.flatMap(m => (m.subs || []).map(s => s.name)).filter(c => oldCats.includes(c)),
    };
    return {
      total: App.ALL.length, metaTotal: meta.total,
      majors: meta.majors.map(m => m.name),
      subCount: meta.subCount,
      dup,
      railText: (document.querySelector('#filterRail') || {}).textContent || '',
    };
  }, OLD);

  ok(d.dup.inData.length === 0, '数据里没有 New 系列分类', d.dup.inData.join(','));
  ok(d.dup.inMeta.length === 0, 'meta 大类里没有 New 系列', d.dup.inMeta.join(','));
  ok(d.dup.inMetaSubs.length === 0, 'meta 子类里没有 New 系列', d.dup.inMetaSubs.join(','));
  ok(d.total === d.metaTotal, `条目数与 meta 一致（${d.total}）`, `App ${d.total} / meta ${d.metaTotal}`);
  ok(d.majors.length === 12, `大类 12 个（实际 ${d.majors.length}）`, d.majors.join(','));
  ok(!OLD.some(c => d.railText.includes(c)), '左栏不出现 New 系列入口');

  // 合并后应仍在正式分类里（抽查几个原 New 系列条目是否被重新归类）
  const moved = await pg.evaluate(() => {
    const hits = App.ALL.filter(x => ['随手拍', '大凶美女', '不漏诱惑'].includes(x.category));
    return { n: hits.length, sample: hits.slice(0, 3).map(x => x.category + '/' + (x.title || '').slice(0, 10)) };
  });
  ok(errs.length === 0, '全程无 JS 报错', errs.slice(0, 2).join(' | '));
  ok(moved.n > 0, `原 New 系列条目已归入正式分类（随手拍/大凶美女/不漏诱惑 共 ${moved.n} 条）`);

  await pg.close();
  await b.close();
  console.log('\n结果：' + pass + ' PASS / ' + fail + ' FAIL');
  process.exit(fail ? 1 : 0);
})();
