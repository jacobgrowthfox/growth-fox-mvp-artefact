// DIS cards check: runs the three Decision Intelligence System fixtures through the renderer (app/ui/dis-cards.js)
// in headless Chromium and checks what each card shows, that every number printed comes from figures[].display,
// and that approve / reject / defer write a well-formed `decision`. Run from the repo root:  node tools/dis-test.js
// Uses the Playwright that is pre-installed in Claude Code cloud sessions, like tools/smoke.js.
const http = require('http');
const fs = require('fs');
const path = require('path');
const { chromium } = require('playwright');
const fixtures = require('./dis-fixtures');

const ROOT = path.join(__dirname, '..', 'app');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css' };
const wrap = body => `<!doctype html><html><head><meta charset=utf8><meta name=viewport content="width=device-width,initial-scale=1"></head><body>${body}</body></html>`;
const FILES = fs.readdirSync(fixtures.DIR).filter(f => f.endsWith('.json')).sort();
const FIX = Object.fromEntries(FILES.map(f => [f.replace(/\.json$/, '').replace(/[^\w-]/g, '_'), JSON.parse(fs.readFileSync(path.join(fixtures.DIR, f), 'utf8'))]));

let passed = 0, failed = 0;
function expect(name, ok, detail) {
  if (ok) { passed++; return; }
  failed++; console.log(`  FAIL ${name}${detail ? `: ${detail}` : ''}`);
}

// 1. The page's copy of the fixtures matches the JSON files copied from DIS
expect('app/data/dis-fixtures.js is up to date with tools/fixtures/dis/*.json', fs.readFileSync(fixtures.OUT, 'utf8') === fixtures.build(), 'run node tools/dis-fixtures.js');

const server = http.createServer((req, res) => {
  const rel = decodeURIComponent(req.url.split('?')[0].split('#')[0]).replace(/^\/+/, '') || 'index.html';
  const file = path.join(ROOT, rel);
  if (!file.startsWith(ROOT) || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  let body = fs.readFileSync(file, 'utf8');
  if (rel === 'index.html') body = wrap(body);
  res.writeHead(200, { 'Content-Type': `${TYPES[path.extname(file)] || 'text/plain'}; charset=utf-8` });
  res.end(body);
});

server.listen(0, '127.0.0.1', async () => {
  const url = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await ctx.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  const settle = () => page.waitForTimeout(80);
  try {
    // 2. Off by default: no DIS cards, no legacy label
    await page.goto(url + '#recs', { waitUntil: 'load' }); await settle();
    expect('flag is off by default', await page.locator('.dis-rec').count() === 0);
    expect('legacy cards are not labelled while the flag is off', await page.locator('.rec .chip', { hasText: /^Legacy$/ }).count() === 0);

    // 3. Turn it on
    await page.evaluate(() => { location.hash = '#flag/dis/on'; }); await settle();
    expect('#flag/dis/on lands on All actions', (await page.evaluate(() => location.hash)) === '#recs');
    expect('three DIS cards render', await page.locator('.dis-rec').count() === 3);
    expect('legacy cards are labelled "Legacy"', await page.locator('.rec:not(.dis-rec) .chip', { hasText: /^Legacy$/ }).count() > 0);

    // Open every collapsible part, so the checks below see everything the card can show
    await page.evaluate(() => { document.querySelectorAll('.dis-rec .why-h[aria-expanded="false"]').forEach(b => b.click()); });
    await settle();
    await page.evaluate(() => { document.querySelectorAll('.dis-rec details').forEach(d => { d.open = true; }); });

    for (const [key, rec] of Object.entries(FIX)) {
      const card = page.locator(`#dis-${key}`);
      const has = async (sel, text) => (await card.locator(sel, text ? { hasText: text } : {}).count()) > 0;
      const N = `${key}:`;
      expect(`${N} renders`, await card.count() === 1);
      // Text keeps its places
      const t = rec.text;
      expect(`${N} headline or title is the heading`, (await card.locator('h3').innerText()).trim() === (t.headline || t.title));
      if (t.headline) expect(`${N} title is the insight line`, await has('.rec-ins', t.title));
      for (const f of ['observe', 'means', 'hypothesis', 'expect']) if (t[f]) expect(`${N} ${f} in the analysis`, await has('.why-b', t[f]));
      expect(`${N} action in the to-do`, await has('.todo', t.action));
      if (t.success) expect(`${N} success line`, await has('.success', t.success));

      // Numbers: strip every figure display, then nothing numeric may be left outside the raw-field spots
      const text = await card.evaluate(el => {
        const c = el.cloneNode(true);
        c.querySelectorAll('code, svg, .asof, .meta, blockquote, .dis-figlist small, .statusline, .sr').forEach(n => n.remove());
        c.querySelectorAll('summary').forEach(s => { s.textContent = s.textContent.replace(/· \d+ independent sources?/, ''); });
        return c.textContent;
      });
      let rest = text;
      for (const d of rec.figures.map(f => f.display).sort((a, b) => b.length - a.length)) rest = rest.split(d).join(' ');
      const stray = rest.match(/\d[\d.,]*/g);
      expect(`${N} every number printed is a figure display`, !stray, stray && stray.join(', '));

      // State, reasons, impact, approval
      const fired = rec.state === 'fired';
      const approve = card.locator('.rec-foot button', { hasText: 'Approve' });
      expect(`${N} approve is ${fired ? 'enabled' : 'disabled'}`, (await approve.isDisabled()) === !fired);
      if (!fired) {
        for (const r of rec.reasons) expect(`${N} shows reason ${r.code}`, await has('.dis-state', r.detail));
        expect(`${N} no impact figure`, !(await card.locator('.outcome .v:not(.inv)').count()));
      } else if (rec.impact && rec.impact.low) {
        const lo = rec.figures.find(f => f.id === rec.impact.low).display;
        expect(`${N} impact shows its figure display`, (await card.locator('.outcome .v').innerText()).includes(lo));
      }
      if (fired && rec.confidence) {
        const cls = { high: 'strong', medium: 'moderate', low: 'investigate' }[rec.confidence.level];
        expect(`${N} confidence ${rec.confidence.level} uses the ${cls} style`, await has(`.conf.${cls}`));
      }
      // Why this fired: every condition and parameter, with the parameter's basis
      for (const cd of rec.conditions) expect(`${N} condition ${cd.id}`, await has('.dis-expr', cd.expression));
      for (const p of rec.parameters) {
        if (!p.figure) expect(`${N} unresolved ${p.name} says it isn't set`, await has('.dis-list li', /isn’t set/));
        else {
          const lbl = { house_policy: 'GrowthFox policy', account_calibrated: 'Calibrated from this account', client_profile: 'Client override' }[p.resolved_from];
          expect(`${N} ${p.name} labelled "${lbl}"`, await has('.dis-list .chip', lbl));
        }
      }
      // Prerequisites: open ones link to their recommendation
      for (const p of rec.prerequisites) if (p.status !== 'satisfied' && p.recommendation_id)
        expect(`${N} prerequisite ${p.action_id} links to ${p.recommendation_id}`, await card.locator(`[data-act="dis-goto"][data-rec="${p.recommendation_id}"]`).count() === 1);
      // Evidence
      const n = rec.provenance.independent_source_count;
      expect(`${N} shows "${n} independent source${n === 1 ? '' : 's'}"`, await has('summary', `${n} independent source${n === 1 ? '' : 's'}`));
      expect(`${N} every excerpt`, (await card.locator('.dis-ev blockquote').count()) === rec.provenance.evidence.length);
      const links = rec.provenance.evidence.filter(e => e.timestamp_url).length;
      expect(`${N} a link per timestamped excerpt`, (await card.locator('.dis-ev a[href^="https://"]').count()) === links);
      expect(`${N} often-rejected flag ${rec.review.often_rejected ? 'shown' : 'hidden'}`, (await has('.chip', 'Often rejected')) === rec.review.often_rejected);
      if (rec.as_of.conversions_settled === false) expect(`${N} settlement note`, await has('.caveat', rec.as_of.settlement_note));
    }

    // Often rejected: flip the flag on a copy in the page and re-render that card
    const flagged = await page.evaluate(() => { const it = disItems()[0]; it.rec.review = Object.assign({}, it.rec.review, { often_rejected: true }); return disCard(it).includes('Often rejected'); });
    expect('often_rejected: true shows a visible flag', flagged);

    // 4. Decisions
    const keys = Object.keys(FIX);
    const fired = keys.find(k => FIX[k].state === 'fired'), unknown = keys.find(k => FIX[k].state === 'unknown'), blocked = keys.find(k => FIX[k].state === 'blocked');
    await page.locator(`#dis-${fired} .rec-foot button`, { hasText: 'Approve' }).click(); await settle();
    await page.locator(`#dis-${unknown} .rec-foot button`, { hasText: 'Defer' }).click(); await settle();
    await page.locator(`#dis-${blocked} .rec-foot button`, { hasText: 'Reject' }).click(); await settle();
    await page.locator(`#dis-${blocked} form[data-form="dis-reject"] input[name="reason"]`).fill('Client already accepts current volume');
    await page.locator(`#dis-${blocked} form[data-form="dis-reject"] button[type="submit"]`).click(); await settle();
    const docs = await page.evaluate(() => disExportDocs());
    const stored = await page.evaluate(() => JSON.parse(localStorage.getItem('gf.dis.decisions') || '{}'));
    const want = { [fired]: 'approved', [unknown]: 'deferred', [blocked]: 'rejected' };
    keys.forEach((k, i) => {
      const d = docs[i].decision, iso = d && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(\.\d+)?Z$/.test(d.at) && !isNaN(Date.parse(d.at));
      expect(`${k}: decision ${want[k]}`, d && d.status === want[k], JSON.stringify(d));
      expect(`${k}: decision.at is an ISO 8601 timestamp`, iso, d && d.at);
      expect(`${k}: decision has only contract fields`, d && Object.keys(d).every(f => ['status', 'at', 'by', 'reason'].includes(f)));
      expect(`${k}: decision kept in local state`, stored[k] && stored[k].status === want[k]);
      const rest = Object.assign({}, docs[i]); delete rest.decision; const orig = Object.assign({}, FIX[k]); delete orig.decision;
      expect(`${k}: the rest of the recommendation is unchanged`, JSON.stringify(rest) === JSON.stringify(orig));
    });
    expect('reject stores the reason', docs[keys.indexOf(blocked)].decision.reason === 'Client already accepts current volume');
    expect('approve and defer store no reason', !('reason' in docs[keys.indexOf(fired)].decision) && !('reason' in docs[keys.indexOf(unknown)].decision));
    expect('an unknown recommendation cannot be approved, even by calling the handler', await page.evaluate(k => {
      const b = document.createElement('button'); b.dataset.key = k; b.dataset.k = 'approved'; disAct(b, 'dis-decide'); return JSON.parse(localStorage.getItem('gf.dis.decisions'))[k].status === 'deferred';
    }, unknown));

    // Export: shows the JSON on the page as well as offering a file
    const dl = page.waitForEvent('download', { timeout: 3000 }).catch(() => null);
    await page.locator('[data-act="dis-export"]').click(); await settle();
    const file = await dl;
    expect('export offers a JSON file', !!file && /\.json$/.test(file.suggestedFilename()));
    const shown = JSON.parse(await page.locator('.dis-json').innerText());
    expect('exported JSON holds the three recommendations with their decisions', shown.length === 3 && shown.every(d => d.decision && d.decision.status));

    // Undo, then turn the flag off again
    await page.locator(`#dis-${fired} [data-act="dis-undo"]`).click(); await settle();
    expect('undo removes the decision', (await page.evaluate(() => disExportDocs()))[keys.indexOf(fired)].decision === null);
    await page.locator('[data-act="dis-flag"]').click(); await settle();
    expect('Hide preview turns the flag off', await page.locator('.dis-rec').count() === 0 && (await page.evaluate(() => localStorage.getItem('gf.flag.disCards'))) === 'false');
  } catch (e) {
    expect('test ran to the end', false, e.message);
  }
  expect('no page errors', errors.length === 0, errors.join(' | '));
  await browser.close();
  server.close();
  console.log(`${passed} passed, ${failed} failed`);
  process.exit(failed ? 1 : 0);
});
