// Een groot gegevensbestand (> 64 kB) moet gewoon synchroniseren (HB-15: fetch keepalive faalt boven 64 kB).
const { chromium, launchOptions, ok, ROOT } = require('./helpers.js');
const { createMock } = require('./mock-github.js');
(async () => {
  const b = await chromium.launch(launchOptions());
  const gh = createMock(); const REPO = 'arwinvdh/test-data', TOKEN = 'github_pat_testtoken_0123456789';
  const ctx = await b.newContext({ viewport: { width: 390, height: 800 } });
  await ctx.route(u => !/^(file:|https:\/\/api\.github\.com)/.test(u.href), r => r.abort());
  await ctx.route('https://api.github.com/**', r => gh.handle(r));
  await ctx.addInitScript(([repo, token]) => localStorage.setItem('gh-sync-config', JSON.stringify({ repo, token })), [REPO, TOKEN]);
  const p = await ctx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(e.message));
  await p.goto(ROOT + 'projecten.html'); await p.waitForTimeout(500);
  const res = await p.evaluate(async () => {
    const s = window.GhSync.create('groot.json');
    await s.pull();
    await s.doc('a/1').set({ tekst: 'x'.repeat(100000) });
    try { await s.flush(); return 'ok'; } catch (e) { return 'fout: ' + e.message; }
  });
  ok(res === 'ok', 'flush van een bestand van 100 kB lukt (' + res + ')');
  const r = gh.read('data/groot.json');
  ok(r && r.docs['a/1'] && r.docs['a/1'].tekst.length === 100000, 'het grote bestand staat volledig in de repo');
  ok(p.errs.length === 0, 'geen scriptfouten ' + p.errs.join('|'));
  await b.close();
})();
