/* 首屏性能回归：提示词正文（约 4 MB）不再阻塞开屏，改为按需加载
   ① 首屏只拉 list，prompts 请求数 = 0，卡片快速出现
   ② 直接开灯箱也能拿到正文（内部按需拉）
   ③ 搜索框 focus 触发全文加载
   ④ 收藏页同样不拉全文
   ⑤ 数据请求带 ?v= 版本串（配合 immutable 长缓存） */
const p = require('puppeteer-core');
const BASE = 'http://127.0.0.1:8140/';
let pass = 0, fail = 0;
const ok = (c, m, x) => { if (c) { pass++; console.log('  OK   ' + m); } else { fail++; console.log('  FAIL ' + m + (x ? '  → ' + x : '')); } };

const isFull = u => /prompts\.part/.test(u);

(async () => {
  const b = await p.launch({
    executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
    headless: 'new', args: ['--no-sandbox', '--hide-scrollbars', '--no-proxy-server'],
  });

  /* ① 首屏：只拉 list */
  const pg = await b.newPage();
  let fullReq = 0, listReq = 0, dataNoVer = 0;
  pg.on('request', r => {
    const u = r.url();
    if (isFull(u)) fullReq++;
    else if (/list\.part/.test(u)) listReq++;
    if (/\/data\/[\w.\-]+\.json$/.test(u)) dataNoVer++;      // 没带 ?v= 的数据请求
  });
  const t0 = Date.now();
  await pg.goto(BASE + 'gallery.html', { waitUntil: 'domcontentloaded', timeout: 120000 });
  await pg.waitForSelector('#grid .card', { timeout: 60000 });
  const tCard = Date.now() - t0;

  ok(listReq === 3, '首屏请求 3 个 list 分片（' + listReq + '）');
  ok(fullReq === 0, '首屏没有请求 prompts 正文（' + fullReq + ' 次）');
  ok(dataNoVer === 0, '数据请求都带了 ?v= 版本串（无版本 ' + dataNoVer + ' 个）');
  ok(tCard < 5000, '首屏卡片出现耗时 ' + tCard + 'ms（< 5s）');

  /* ② 直接开灯箱（不碰搜索框）也要有正文 —— 正文是按需拉的，给它最多 20 秒 */
  await pg.evaluate(() => document.querySelector('#grid .card').click());
  let lbLen = 0;
  for (let i = 0; i < 20; i++) {
    await new Promise(r => setTimeout(r, 1000));
    lbLen = await pg.evaluate(() => {
      const el = document.querySelector('.lb-prompt') || document.querySelector('#lbPrompt');
      return el ? el.textContent.trim().length : 0;
    });
    if (lbLen > 20) break;
  }
  ok(lbLen > 20, '不开搜索也能在灯箱里看到正文（' + lbLen + ' 字）');
  await pg.close();

  /* ③ 搜索框 focus 触发全文 */
  const pg2 = await b.newPage();
  let full2 = 0;
  pg2.on('request', r => { if (isFull(r.url())) full2++; });
  await pg2.goto(BASE + 'gallery.html', { waitUntil: 'domcontentloaded', timeout: 120000 });
  await pg2.waitForSelector('#grid .card', { timeout: 60000 });
  ok(full2 === 0, '搜索框未交互前不拉正文');
  await pg2.focus('#galSearch');
  await new Promise(r => setTimeout(r, 2500));
  ok(full2 > 0, '点搜索框后按需拉正文（' + full2 + ' 个请求）');
  await pg2.close();

  /* ④ 收藏页 */
  const pg3 = await b.newPage();
  let full3 = 0;
  pg3.on('request', r => { if (isFull(r.url())) full3++; });
  await pg3.goto(BASE + 'favorites.html', { waitUntil: 'networkidle2', timeout: 90000 });
  await new Promise(r => setTimeout(r, 1200));
  ok(full3 === 0, '收藏页不拉正文（' + full3 + ' 次）');
  await pg3.close();

  await b.close();
  console.log('\n结果：' + pass + ' PASS / ' + fail + ' FAIL');
  process.exit(fail ? 1 : 0);
})();
