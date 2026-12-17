// Checks the audit-generated prototype recommendations (app/data/prototype-recs.js) that feed the Paid Media Fox page.
//   node tools/pm-feed-test.js
// - ids, ranks, labels and windows are valid; dependencies and unlocks point at real recommendations
// - a recommendation that needs confirmation asks one question with Yes / No / Not sure, each with its own advice
// - number tracing (the DIS contract's rule): every number on a card's default view (text.* and ux.observations)
//   matches the display of one of that recommendation's figures. Years (19xx, 20xx) are not counted as figures.
const fs = require('fs'), path = require('path'), vm = require('vm');
const src = fs.readFileSync(path.join(__dirname, '..', 'app', 'data', 'prototype-recs.js'), 'utf8');
const sandbox = {}; vm.runInNewContext(src + '\nthis.PROTOTYPE_RECS = PROTOTYPE_RECS;', sandbox);
const errors = [], ok = (cond, msg) => { if (!cond) errors.push(msg); };
const TYPES = ['growth', 'efficiency', 'measurement', 'experiment'], PRI = ['high', 'medium', 'low'], READY = ['ready', 'confirm', 'investigate', 'depends'];
const STATE_OF = { ready: 'fired', confirm: 'blocked', investigate: 'unknown', depends: 'blocked' };
const nums = s => (String(s).match(/\d[\d,]*(?:\.\d+)?/g) || []).filter(n => !/^(19|20)\d\d$/.test(n));
let count = 0;
for (const [cid, set] of Object.entries(sandbox.PROTOTYPE_RECS)) {
  const ids = new Set(set.recs.map(r => r.id)), ranks = set.recs.map(r => r.ux.rank).sort((a, b) => a - b);
  ok(ids.size === set.recs.length, `${cid}: duplicate recommendation ids`);
  ok(ranks.every((r, i) => r === i + 1), `${cid}: ranks must be 1..${set.recs.length}, got ${ranks}`);
  for (const r of set.recs) {
    count++;
    const u = r.ux, at = `${cid} ${r.id}`;
    ok(/^rec-[a-z0-9][a-z0-9-]*$/.test(r.id) && r.account_id === cid, `${at}: id or account_id`);
    ok(TYPES.includes(u.type) && PRI.includes(u.priority) && READY.includes(u.readiness), `${at}: type, priority or readiness`);
    ok(r.state === STATE_OF[u.readiness], `${at}: state ${r.state} doesn't match readiness ${u.readiness}`);
    ok(r.state === 'fired' || (r.reasons || []).length, `${at}: a state other than fired needs reasons`);
    ok(r.action && r.action.id === null && ['setup', 'spend', 'creative', 'audiences'].includes(r.action.category), `${at}: action.id must be null (not a promoted action) and category valid`);
    for (const k of ['title', 'observe', 'means', 'action', 'success']) ok(r.text[k], `${at}: text.${k} missing`);
    ok((u.observations || []).length >= 1 && u.observations.length <= 2, `${at}: one or two observations on the default view`);
    if (u.readiness === 'confirm') {
      const q = u.question;
      ok(q && q.id && q.text && q.options.map(o => o.k).join() === 'yes,no,unsure' && q.options.every(o => o.advice), `${at}: needs one question with yes/no/unsure options, each with advice`);
    }
    if (u.readiness === 'depends') ok((r.prerequisites || []).some(p => p.status === 'unsatisfied'), `${at}: depends needs an unsatisfied prerequisite`);
    for (const p of r.prerequisites || []) if (p.recommendation_id) ok(ids.has(p.recommendation_id), `${at}: prerequisite points at unknown ${p.recommendation_id}`);
    for (const id of u.unlocks || []) ok(ids.has(id), `${at}: unlocks unknown ${id}`);
    ok((u.windows || []).length && u.windows.every(w => set.windows[w]), `${at}: unknown or missing observation window`);
    ok((u.changes || []).length && (u.evidence || []).length && (u.risks || []).length && (u.success || r.text.success), `${at}: expanded view needs changes, evidence, risks and success`);
    const displays = (r.figures || []).map(f => f.display);
    const fids = new Set(); for (const f of r.figures || []) { ok(!fids.has(f.id), `${at}: duplicate figure ${f.id}`); fids.add(f.id); }
    const shown = [r.text.title, r.text.observe, r.text.means, r.text.expect, r.text.action, u.nextStep, ...(u.observations || [])].filter(Boolean);
    for (const s of shown) for (const n of nums(s)) ok(displays.some(d => d.includes(n)), `${at}: “${n}” in “${s.slice(0, 60)}…” has no figure`);
  }
}
console.log(`${count} prototype recommendations checked, ${errors.length} error${errors.length === 1 ? '' : 's'}`);
for (const e of errors) console.log('  ' + e);
process.exit(errors.length ? 1 : 0);
