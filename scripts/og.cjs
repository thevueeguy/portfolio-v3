// Share cards: each world's hero at 1200x630, light theme, without the corner dock.
// Usage: npm run build, serve out/ (python3 -m http.server 4330 -d out), then
//   node scripts/og.cjs http://localhost:4330 public/og
const { chromium } = require('playwright');
const [, , base, out] = process.argv;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const w of ['sora', 'rakugaki', 'hanabi']) {
    const p = await b.newPage({ viewport: { width: 1520, height: 798 }, deviceScaleFactor: 1200 / 1520 });
    await p.addInitScript(() => { localStorage.setItem('theme', 'light'); sessionStorage.setItem('intro', '1'); });
    await p.goto(base + (w === 'rakugaki' ? '/' : `/${w}/`), { waitUntil: 'networkidle' });
    await p.addStyleTag({ content: '[class$="_dock"]{display:none!important}' });
    await p.waitForTimeout(4000);
    await p.screenshot({ path: `${out}/${w}.jpg`, type: 'jpeg', quality: 86 });
    await p.close();
  }
  await b.close();
})();
