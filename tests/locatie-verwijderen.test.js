// Locatie delen: een project verwijderen gaat zonder bevestigingsvraag, met "Ongedaan maken" in een melding.
// Controleert ook dat ongedaan maken de verwijdering in de gesynchroniseerde repo overschrijft (geen grafsteen die wint).
const { chromium, ROOT, LEAFLET_JS, LEAFLET_CSS, launchOptions, ok } = require('./helpers.js');
const { createMock } = require('./mock-github.js');
(async () => {
  const b = await chromium.launch(launchOptions());
  const gh = createMock(), REPO = 'arwinvdh/locatie-data', TOKEN = 'github_pat_testtoken_0123456789';
  const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  await ctx.route(u => !/^(file:|https:\/\/api\.github\.com)/.test(u.href), r => r.abort());
  await ctx.route('**/leaflet.min.*', r => r.fulfill({ path: r.request().url().endsWith('.js') ? LEAFLET_JS : LEAFLET_CSS }));
  await ctx.route('https://api.github.com/**', r => gh.handle(r));
  const p = await ctx.newPage(); p.errs = []; p.on('pageerror', e => p.errs.push(e.message));
  let dialogs = 0; p.on('dialog', d => { dialogs++; d.dismiss(); });
  await ctx.addInitScript(() => { if (localStorage.getItem('__s')) return; localStorage.setItem('__s', '1');
    localStorage.setItem('locdelen.projects', JSON.stringify([
      { nr: 'IB1', name: 'Eerste', addr: 'Domplein 1', lat: 52.09, lon: 5.12, ts: 1000 },
      { nr: 'IB2', name: 'Tweede', addr: 'Neude 2', lat: 52.093, lon: 5.116, ts: 2000 }])); });
  await p.goto(ROOT + 'index.html'); await p.waitForTimeout(700);
  const list = () => p.evaluate(() => JSON.parse(localStorage.getItem('locdelen.projects') || '[]').map(x => x.nr));
  const dels = p.locator('.proj .btn.danger');
  if (!(await dels.first().isVisible().catch(() => false))) await p.evaluate(() => document.querySelectorAll('details').forEach(d => { if (d.querySelector('.proj')) d.open = true; }));
  ok(await dels.count() === 2, 'twee projecten in de lijst');

  await dels.nth(0).click(); await p.waitForTimeout(300);
  ok(dialogs === 0, 'verwijderen toont geen bevestigingsvraag');
  ok((await list()).join() === 'IB2', 'project is direct weg uit de lijst');
  const toast = p.locator('#toast');
  ok(await toast.isVisible() && /Eerste/.test(await toast.textContent()) && await toast.locator('button', { hasText: 'Ongedaan maken' }).count() === 1, 'melding noemt het project en biedt Ongedaan maken');
  const bx = await toast.locator('button').boundingBox();
  ok(bx.height >= 44 - 0.5, 'Ongedaan maken is minstens 44px hoog (' + Math.round(bx.height) + ')');
  await toast.locator('button').click(); await p.waitForTimeout(300);
  ok((await list()).join() === 'IB1,IB2' && await toast.isHidden(), 'ongedaan maken zet het project terug op dezelfde plek');
  ok(await dels.count() === 2, 'lijst toont weer twee projecten');

  // zonder ongedaan maken: melding verdwijnt zelf, project blijft weg
  await dels.nth(1).click(); await p.waitForTimeout(7600);
  ok((await list()).join() === 'IB1' && await toast.isHidden(), 'zonder ongedaan maken verdwijnt de melding en blijft het project weg');

  // met synchronisatie: verwijderen en direct terugzetten laat het project in de repo staan
  await p.click('#gear'); await p.fill('#gh-repo', REPO); await p.fill('#gh-token', TOKEN);
  // na het verbinden herlaadt de pagina zichzelf: wacht daarop (onder belasting duurt dat langer dan een vaste pauze)
  await Promise.all([p.waitForEvent('load', { timeout: 15000 }), p.click('#gh-go')]); await p.waitForTimeout(800);
  await p.keyboard.press('Escape').catch(() => {});
  await p.evaluate(() => document.querySelectorAll('details').forEach(d => { if (d.querySelector('.proj')) d.open = true; }));
  await p.evaluate(() => window.GhSync.syncNow());
  const docs = () => (gh.read('data/locatie.json') || { docs: {} }).docs;
  // wachten op de repo met een lus in plaats van een vaste pauze: onder belasting duurt synchroniseren langer
  const until = async (fn) => { for (let i = 0; i < 40 && !fn(); i++) await p.waitForTimeout(250); return fn(); };
  ok(await until(() => Object.keys(docs()).some(k => k.startsWith('projects/'))), 'project staat in de repo');
  await p.locator('.proj .btn.danger').first().click(); await p.waitForTimeout(300);
  await p.locator('#toast button').click(); await p.waitForTimeout(300);
  await p.evaluate(() => window.GhSync.syncNow());
  const live = () => Object.entries(docs()).filter(([k, d]) => k.startsWith('projects/') && !d.__del);
  await until(() => live().length === 1); await p.waitForTimeout(500);
  ok(live().length === 1 && (await list()).join() === 'IB1', 'na ongedaan maken staat het project levend in de repo en lokaal');
  ok(p.errs.length === 0, 'geen scriptfouten ' + p.errs.join('; '));
  await b.close();
})().catch((e) => { console.log('FOUT script: ' + e.message); process.exit(1); });
