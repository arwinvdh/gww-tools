// Een onleesbaar of leeg bestand in de repo wordt nooit overschreven (HB-01, A-02).
const { chromium, launchOptions, ok, ROOT } = require('./helpers.js');
const { createMock } = require('./mock-github.js');
(async () => {
  const b = await chromium.launch(launchOptions());
  const gh = createMock(); const REPO = 'arwinvdh/test-data', TOKEN = 'github_pat_testtoken_0123456789';
  const b64 = (s) => Buffer.from(s).toString('base64');
  gh.files['data/kapot.json'] = { content: b64('dit is geen json {'), sha: 'aaa' };
  gh.files['data/leeg.json'] = { content: '', sha: 'bbb' };
  const ctx = await b.newContext({ viewport: { width: 390, height: 800 } });
  await ctx.route(u => !/^(file:|https:\/\/api\.github\.com)/.test(u.href), r => r.abort());
  await ctx.route('https://api.github.com/**', r => gh.handle(r));
  await ctx.addInitScript(([repo, token]) => localStorage.setItem('gh-sync-config', JSON.stringify({ repo, token })), [REPO, TOKEN]);
  const p = await ctx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(e.message));
  await p.goto(ROOT + 'projecten.html'); await p.waitForTimeout(500);
  for (const f of ['kapot.json', 'leeg.json']) {
    const before = gh.files['data/' + f].sha;
    const res = await p.evaluate(async (f) => {
      const s = window.GhSync.create(f);
      try { await s.doc('a/1').set({ t: 1 }); await s.flush(); return 'geen fout'; } catch (e) { return 'fout'; }
    }, f);
    await p.waitForTimeout(2500); // de uitgestelde schrijfactie (2 s) mag ook niets doen
    ok(res === 'fout', f + ': laden geeft een fout in plaats van een leeg bestand');
    ok(gh.files['data/' + f].sha === before && !gh.log.slice(-5).some(l => l.startsWith('PUT') && l.includes(f)), f + ': niet overschreven');
  }
  ok(/niet te lezen/.test(await p.evaluate(() => new Promise(r => window.GhSync.onStatus(s => s.msg && r(s.msg))))), 'de gebruiker krijgt een duidelijke melding');
  // opslag vol bij Projecten/Logboek: geen stille mislukking
  ok(p.errs.length === 0, 'geen scriptfouten ' + p.errs.join('|'));
  await b.close();
})();
