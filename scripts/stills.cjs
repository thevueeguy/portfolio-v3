// Usage: npm run build, serve out/ (e.g. python3 -m http.server 4330 -d out), then
//   node scripts/stills.cjs http://localhost:4330 <png-dir>
// and convert the PNGs to public/stills/<world>/<kind>-<theme>.webp (max 960px).
// Render each world's 3D objects (light + dark) to transparent PNGs, using the
// real scene in touch mode so every object draws into its own canvas.
const { chromium } = require('playwright');
const fs = require('fs');
const base = process.argv[2], out = process.argv[3];
const worlds = (process.argv[4] || 'sora,rakugaki,hanabi').split(',');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
  for (const w of worlds) for (const th of ['light', 'dark']) {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 900 }, deviceScaleFactor: 1.5, isMobile: true, hasTouch: true, reducedMotion: 'no-preference' });
    await ctx.addInitScript((th) => {
      localStorage.setItem('theme', th); localStorage.setItem('sound', 'off');
      sessionStorage.setItem('music-hint', '1');
      const orig = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (type, attrs) {
        if (/webgl/.test(type)) attrs = Object.assign({}, attrs, { preserveDrawingBuffer: true });
        return orig.call(this, type, attrs);
      };
    }, th);
    const p = await ctx.newPage();
    const errs = []; p.on('pageerror', (e) => errs.push(e.message));
    await p.goto(base + (w === 'rakugaki' ? '/' : `/${w}/`), { waitUntil: 'networkidle' });
    await p.waitForTimeout(2500);
    const kinds = await p.$$eval('[data-kind]', (els) => els.map((e) => e.dataset.kind));
    for (const k of kinds) {
      const el = p.locator(`[data-kind="${k}"]`).first();
      if (k === 'hero') await p.evaluate(() => window.scrollTo(0, 0));
      else await el.evaluate((e) => { const r = e.getBoundingClientRect(); window.scrollBy(0, r.top + r.height / 2 - innerHeight / 2); });
      await p.waitForTimeout(3500);
      const data = await el.evaluate((e) => { const c = e.querySelector('canvas'); return c ? c.toDataURL('image/png') : null; });
      if (!data) { console.log(w, th, k, 'NO CANVAS'); continue; }
      fs.mkdirSync(`${out}/${w}`, { recursive: true });
      fs.writeFileSync(`${out}/${w}/${k}-${th}.png`, Buffer.from(data.split(',')[1], 'base64'));
      console.log(w, th, k, 'ok');
    }
    if (errs.length) console.log('errors', w, th, errs.slice(0, 3));
    await ctx.close();
  }
  await b.close();
})();
