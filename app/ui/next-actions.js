  /* ---------- Paid Media Fox: "Your next best actions" feed ----------
     One ranked list of recommendations, whatever optimization category they belong to.
     Where the items come from (this file decides nothing about what to recommend):
       - PROTOTYPE_RECS[client] (data/prototype-recs.js): audit-generated fixtures, in the DIS contract shape.
         Later, Decision Intelligence System documents replace them through the same adapter (pmFromContract).
       - Otherwise the app's existing (legacy) rule output for the Paid Media Fox (foxActions), relabelled for
         the feed. Their ranking, impact and confidence are the engine's own.
     Internal GrowthFox work (missing exports, data fixes, engineering) never enters the feed: see pmIsInternal.
     Business questions: answers are kept per client (clients/<client>/context/<question>, or this browser).
     They are NOT used to recalculate anything yet; the card shows the advice written for that answer. */
  const PM_TYPE = {
    growth: { label: 'Growth opportunity', hint: 'Attract additional relevant customers' },
    efficiency: { label: 'Efficiency opportunity', hint: 'Get more value from existing advertising spend' },
    measurement: { label: 'Measurement issue', hint: 'Improve the reliability of business and advertising decisions' },
    experiment: { label: 'Experiment', hint: 'Test a commercially promising hypothesis' },
  };
  const PM_PRIORITY = { high: 'High priority', medium: 'Medium priority', low: 'Lower priority' };
  const PM_READY = {
    ready: ['good', 'Ready to act'], confirm: ['warn', 'Needs your confirmation'],
    investigate: ['info', 'Needs investigation'], depends: ['neutral', 'Waits on another action'],
  };
  const PM_READY_FROM_STATE = { fired: 'ready', unknown: 'investigate', insufficient_data: 'investigate' }; // blocked: see pmFromContract
  const PM_AUDIT_NAME = { assessment: 'Google Ads assessment', growth: 'Growth audit' };

  /* Business context answers: { [questionId]: { value, at, by } } per client */
  const PM_CTX = {};
  const pmCtx = cid => (PM_CTX[cid] = PM_CTX[cid] || store.get('context.' + cid, {}));
  const pmCtxDoc = qid => qid.replace(/[^\w-]/g, '-');
  function pmCtxShared(cid, docs) { const o = {}; for (const [k, v] of Object.entries(docs)) if (v && v.qid) o[v.qid] = v; PM_CTX[cid] = o; }
  async function pmSaveAnswer(cid, qid, value) {
    const o = pmCtx(cid);
    if (value) o[qid] = { qid, value, at: Date.now(), by: uid }; else delete o[qid];
    if (ledgerMode === 'local') { store.set('context.' + cid, o); return; }
    if (ledgerMode === 'readonly' || !db) return;
    try { const ref = db.doc(`clients/${cid}/context/${pmCtxDoc(qid)}`); if (value) await ref.set(o[qid]); else await ref.delete(); }
    catch (e) { toast('Couldn’t save your answer. Please try again.'); }
  }

  /* ---------- Sources -> feed items ---------- */
  // A contract-shaped document (fixture today, DIS output later) -> one feed item
  function pmFromContract(rec, set) {
    const u = rec.ux || {}, t = rec.text || {};
    const blockedOn = (rec.prerequisites || []).some(p => p.status === 'unsatisfied') ? 'depends' : 'confirm';
    const readiness = u.readiness || PM_READY_FROM_STATE[rec.state] || blockedOn;
    return {
      id: rec.id, origin: 'prototype', rank: u.rank || 99, type: u.type || null, priority: u.priority || null, readiness,
      title: t.title, summary: [t.observe, t.means].filter(Boolean).join(' '), benefit: t.expect || null,
      observations: u.observations || [], nextStep: u.nextStep || t.action, question: u.question || null, dependsNote: u.dependsNote || null,
      prerequisites: rec.prerequisites || [], unlocks: u.unlocks || [],
      detail: { changes: u.changes || [], evidence: u.evidence || [], entities: u.entities || null, windows: (u.windows || []).map(k => set.windows[k]).filter(Boolean),
        assumptions: u.assumptions || [], risks: u.risks || [], success: u.success || t.success, merged: u.merged || null,
        sources: (u.sources || []).map(([a, s]) => `${PM_AUDIT_NAME[a] || a}, ${s}`), dataSources: u.dataSources || [], category: rec.action && rec.action.category },
    };
  }
  // Internal GrowthFox work: data fixes, engineering tickets, export gaps. Shown under diagnostics, never as an opportunity.
  const pmIsInternal = r => r.fox !== 'paid' || r.owner === 'GrowthFox team' || r.unit === 'dq' || r.unit === 'cov' || !!r.ticket;
  // A legacy engine recommendation -> one feed item. Labels only; ranking, impact and confidence stay the engine's.
  function pmFromEngine(c, a, i) {
    const r = a.r, k = r.kind;
    const type = /conversion|tracking|signal/i.test(`${r.title} ${r.headline || ''}`) ? 'measurement'
      : r.unit === 'revenue' ? 'growth' : (r.bet || k === 'landing' || k === 'creative') ? 'experiment' : 'efficiency';
    const readiness = r.after ? 'depends' : r.confidence === 'investigate' || k === 'investigate' ? 'investigate' : 'ready';
    const first = s => String(s || '').split(/(?<=[.!?])\s/)[0], h = Object.assign({}, headOf(r));
    if ((h.text.match(/“/g) || []).length !== (h.text.match(/”/g) || []).length) h.text = first(r.action).replace(/\.$/, ''); // headOf cut inside a quotation
    return {
      id: r.id, origin: 'engine', rank: i + 1, type, priority: null, readiness, rec: r, imp: a.imp, impSub: a.sub,
      title: h.text, summary: h.isTitle ? (r.observe ? first(r.observe) : '') : r.title, benefit: r.expect || null,
      observations: [], nextStep: h.fromAction ? null : first(r.action), question: null,
      prerequisites: [], unlocks: [], detail: null,
    };
  }
  // The feed for a client: prototype fixtures when there are any, otherwise the legacy rules' Paid Media actions.
  function pmFeed(c) {
    const set = typeof PROTOTYPE_RECS !== 'undefined' ? PROTOTYPE_RECS[c.cfg.id] : null;
    if (set) return { origin: 'prototype', set, items: set.recs.map(r => pmFromContract(r, set)).sort((a, b) => a.rank - b.rank) };
    return { origin: 'engine', set: null, items: foxActions(c, 'paid').filter(a => !pmIsInternal(a.r)).map((a, i) => pmFromEngine(c, a, i)) };
  }
  const pmInternal = c => activeRecs(c).filter(r => (r.platform === 'gads' || r.platform === 'meta' || r.fox === 'paid') && pmIsInternal(r) && r.fox !== 'analytics' && r.fox !== 'engineer');

  /* ---------- Card ---------- */
  const pmDate = s => new Date(s + 'T00:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  const pmSpan = w => w.from === w.to ? pmDate(w.from) : `${pmDate(w.from)} – ${pmDate(w.to)}`;
  const pmList = (xs, tag = 'ul') => xs.length ? `<${tag}>${xs.map(x => `<li>${esc(x)}</li>`).join('')}</${tag}>` : '';
  const pmTypeChip = t => t && PM_TYPE[t] ? `<span class="pm-type t-${t}" title="${esc(PM_TYPE[t].hint)}"><i aria-hidden="true"></i>${esc(PM_TYPE[t].label)}</span>` : '';
  function pmQuestion(c, it) {
    const q = it.question; if (!q) return '';
    const a = pmCtx(c.cfg.id)[q.id], pick = a && q.options.find(o => o.k === a.value);
    const ro = ledgerMode === 'readonly';
    return `<div class="pmq${pick ? ' answered' : ''}" role="group" aria-labelledby="pmq-${esc(it.id)}">
      <div class="pmq-q" id="pmq-${esc(it.id)}"><span class="pmq-k">Question for you</span>${esc(q.text)}</div>
      <div class="pmq-opts">${q.options.map(o => `<button type="button" class="btn${pick && pick.k === o.k ? ' on' : ''}" data-pm="answer" data-id="${esc(it.id)}" data-k="${esc(o.k)}" aria-pressed="${!!(pick && pick.k === o.k)}" ${ro ? 'disabled' : ''}>${esc(o.label)}</button>`).join('')}</div>
      ${pick ? `<div class="pmq-a"><b>What the audits advise if the answer is “${esc(pick.label)}”.</b> ${esc(pick.advice)}<small>Your answer is saved for GrowthFox. It doesn’t recalculate recommendations yet, so the ranking stays as it is. Change it at any time.</small></div>` : ''}
    </div>`;
  }
  function pmDepends(c, it, byId) {
    const open = it.prerequisites.filter(p => p.status !== 'satisfied' && p.recommendation_id && byId[p.recommendation_id]);
    if (it.readiness !== 'depends' && !open.length) return '';
    const links = open.map(p => `<a href="#paid" data-pm="goto" data-id="${esc(p.recommendation_id)}">#${byId[p.recommendation_id].rank} ${esc(byId[p.recommendation_id].title)}</a>`).join(', ');
    return `<div class="pm-dep">${I.clock.replace('<svg', '<svg width="14" height="14"')}<span>${it.dependsNote ? esc(it.dependsNote) : 'Waits on another action.'}${links ? ` <span class="pm-dep-l">Depends on ${links}.</span>` : ''}</span></div>`;
  }
  function pmDetail(c, it, byId) {
    if (it.origin === 'engine') {
      const r = it.rec;
      return `<div class="pmd">
        ${r.observe ? `<div class="pmd-s"><h4>What we see</h4><p>${esc(r.observe)}</p></div>` : ''}
        ${r.means ? `<div class="pmd-s"><h4>What it means</h4><p>${esc(r.means)}</p></div>` : ''}
        ${r.action ? `<div class="pmd-s"><h4>Exact change</h4><p>${esc(r.action)}</p></div>` : ''}
        ${r.hypothesis ? `<div class="pmd-s"><h4>Assumption</h4><p>${esc(r.hypothesis)}</p></div>` : ''}
        ${r.success ? `<div class="pmd-s"><h4>How we’ll know it worked</h4><p>${esc(r.success)}</p></div>` : ''}
        ${r.rule ? `<div class="pmd-s"><h4>Rule that produced it</h4><p>${esc(r.rule)}</p></div>` : ''}
        <div class="pmd-s pmd-meta"><span>Estimated impact: <b>${esc(it.imp)}</b> ${esc(it.impSub)}</span>${r.asOf ? `<span>Period: ${esc(r.asOf)}</span>` : ''}<span>Source: the app’s own (legacy) rules, sample data</span><a href="#action/${encodeURIComponent(r.id)}">Open the full card, with evidence and “Mark as done” ${I.arrow}</a></div>
      </div>`;
    }
    const d = it.detail;
    const ent = d.entities ? `<div class="pmd-s pmd-wide"><h4>${esc(d.entities.caption || 'Campaigns, keywords and searches')}</h4><div class="tbl-wrap"><table><thead><tr>${d.entities.columns.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${d.entities.rows.map(row => `<tr>${row.map(v => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div></div>` : '';
    const pre = it.prerequisites.length ? `<ul class="pmd-pre">${it.prerequisites.map(p => { const [cls, lbl] = PRE_STATE[p.status] || PRE_STATE.unknown; return `<li><span class="chip ${cls}">${lbl}</span><span><b>${esc(p.label)}.</b> ${esc(p.detail)}</span></li>`; }).join('')}</ul>` : '';
    const unl = it.unlocks.filter(id => byId[id]).map(id => `<a href="#paid" data-pm="goto" data-id="${esc(id)}">#${byId[id].rank} ${esc(byId[id].title)}</a>`);
    return `<div class="pmd">
      <div class="pmd-s pmd-wide"><h4>Exact changes we propose</h4>${pmList(d.changes, 'ol')}<p class="pmd-note">Proposals for you or your agency to approve and make. Nothing is changed in your account automatically.</p></div>
      <div class="pmd-s pmd-wide"><h4>Supporting evidence</h4>${pmList(d.evidence)}</div>
      ${ent}
      <div class="pmd-s"><h4>Assumptions and conditions</h4>${pre}${pmList(d.assumptions)}</div>
      <div class="pmd-s"><h4>Risks and limitations</h4>${pmList(d.risks)}</div>
      <div class="pmd-s"><h4>How we’ll know it worked</h4><p>${esc(d.success)}</p></div>
      ${d.merged ? `<div class="pmd-s"><h4>How the two audits compare</h4><p>${esc(d.merged)}</p></div>` : ''}
      ${unl.length ? `<div class="pmd-s"><h4>Unlocks</h4><p>${unl.join('<br>')}</p></div>` : ''}
      <div class="pmd-s pmd-wide"><h4>Periods analysed</h4><ul class="pmd-win">${d.windows.map(w => `<li><b>${esc(w.label)}</b><span class="pmd-when">${esc(pmSpan(w))}</span><small>${esc(w.source)}. ${esc(w.note)}</small></li>`).join('')}</ul></div>
      <div class="pmd-s pmd-wide pmd-meta"><span>Sources: ${esc(d.sources.join(' · '))}</span><span>Data: ${esc(d.dataSources.join(', '))}</span>${d.category ? `<span>Classified as: ${esc(AREAS.find(a => a.id === d.category)?.name || d.category)}</span>` : ''}</div>
    </div>`;
  }
  function pmCard(c, it, byId) {
    const open = (state.pmOpen || (state.pmOpen = new Set())).has(it.id), did = 'pmd-' + it.id.replace(/[^\w-]/g, '_');
    const [rc, rl] = PM_READY[it.readiness] || PM_READY.ready;
    const compact = it.priority === 'low' && !open; // lower priority: title, labels, summary and the question until expanded
    const next = it.question ? pmQuestion(c, it) : it.nextStep ? `<div class="pm-next">${I.arrow.replace('<svg', '<svg width="15" height="15"')}<span><span class="pm-next-k">Next step</span>${esc(it.nextStep)}</span></div>` : '';
    return `<article class="pmc r-${esc(it.readiness)}" id="pm-${esc(it.id)}" data-id="${esc(it.id)}">
      <div class="pmc-rank" aria-hidden="true">${it.rank}</div>
      <div class="pmc-main">
        <div class="pmc-tags">${pmTypeChip(it.type)}${it.priority ? `<span class="pm-pri p-${esc(it.priority)}">${esc(PM_PRIORITY[it.priority])}</span>` : ''}<span class="chip ${rc}">${esc(rl)}</span>${it.origin === 'engine' && it.imp ? `<span class="pm-imp">${esc(it.imp)} <small>${esc(it.impSub)}</small></span>` : ''}</div>
        <h3><span class="sr">Recommendation ${it.rank}: </span>${esc(it.title)}</h3>
        ${it.summary ? `<p class="pmc-sum">${esc(it.summary)}</p>` : ''}
        ${compact ? '' : `${it.benefit ? `<p class="pmc-ben"><span class="pmc-k">How it could help</span>${esc(it.benefit)}</p>` : ''}
        ${it.observations.length ? `<ul class="pmc-obs" aria-label="Supporting observations">${it.observations.map(o => `<li>${esc(o)}</li>`).join('')}</ul>` : ''}`}
        ${pmDepends(c, it, byId)}
        ${next}
        <button type="button" class="pmc-more" data-pm="more" data-id="${esc(it.id)}" aria-expanded="${open}" aria-controls="${did}">${open ? 'Hide details' : it.origin === 'engine' ? 'Show details' : 'Show evidence, exact changes and assumptions'}<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 4.5l3 3 3-3"/></svg></button>
        <div id="${did}"${open ? '' : ' hidden'}>${open ? pmDetail(c, it, byId) : ''}</div>
      </div>
    </article>`;
  }

  /* ---------- Section ---------- */
  function pmActionsSection(c) {
    const f = pmFeed(c), items = f.items, byId = Object.fromEntries(items.map(x => [x.id, x]));
    const nConfirm = items.filter(x => x.question && !pmCtx(c.cfg.id)[x.question.id]).length;
    const set = f.set;
    const fresh = set
      ? `<div class="pm-fresh" aria-label="Freshness"><span><b>Data through</b> ${esc(pmDate(set.dataThrough))}</span><span><b>Recommendations last evaluated</b> ${esc(pmDate(set.evaluatedAt))}</span><span><b>Periods analysed</b> differ per recommendation (shown in its details)</span><span class="pm-fresh-n">Not affected by the reporting period above.</span></div>`
      : `<div class="pm-fresh"><span><b>${esc(asOf())}</b></span><span><b>Evaluated</b> on every page load by the app’s rules</span><span class="pm-fresh-n">These legacy rules scan the period picked on the Executive page.</span></div>`;
    const origin = set
      ? `<div class="pm-origin"><span class="chip info">Prototype</span><span>${esc(set.label)}. Two independent expert audits of ${esc(c.cfg.name)} (${esc(pmDate(set.evaluatedAt))}) combined by hand into ${items.length} recommendations, with duplicates merged. Not generated by the GrowthFox decision engine. Priority is the auditors’ judgement. The order assumes you have room for more couples; your answers don’t reorder it yet.</span></div>`
      : `<div class="pm-origin"><span class="chip neutral">Sample data</span><span>From the app’s existing rules, ranked by expected impact × confidence ÷ effort. Data fixes and GrowthFox team tasks are under Account health below.</span></div>`;
    const screened = set && (set.screened || []).length ? `<details class="pm-screened"><summary>Ideas we looked at and chose not to recommend yet (${set.screened.length})</summary>
        <ul>${set.screened.map(s => `<li><b>${esc(s.title)}.</b> ${esc(s.why)}</li>`).join('')}</ul>
        ${(set.nonActions || []).length ? `<h4>Changes we deliberately don’t recommend</h4>${pmList(set.nonActions)}` : ''}</details>` : '';
    return `<section class="sec pm-actions" aria-labelledby="pm-actions-h">
      <div class="sec-head"><div class="lead"><span class="eyebrow">Your next best actions</span><h2 id="pm-actions-h">${items.length ? `${items.length} recommendation${items.length === 1 ? '' : 's'}, most valuable first` : 'Nothing to recommend right now'}</h2>
        <span>${nConfirm ? `${nConfirm} need a quick answer from you before they go ahead.` : 'What to do, why, and what it could do for your business.'}</span></div></div>
      ${fresh}${origin}
      <div class="pm-feed">${items.map((it, i) => (it.priority === 'low' && (i === 0 || items[i - 1].priority !== 'low') ? '<div class="pm-later" role="presentation"><b>Worth considering later</b><span>Smaller or more conditional opportunities. Open one to see its full case.</span></div>' : '') + pmCard(c, it, byId)).join('') || '<div class="empty">No open actions. We’ll show new ones here as soon as we find them.</div>'}</div>
      ${screened}
    </section>`;
  }

  document.addEventListener('click', ev => {
    const b = ev.target.closest && ev.target.closest('[data-pm]'); if (!b) return;
    ev.preventDefault();
    const c = ctx(), id = b.dataset.id, act = b.dataset.pm;
    if (act === 'more') { const s = state.pmOpen || (state.pmOpen = new Set()); s.has(id) ? s.delete(id) : s.add(id); render(); document.querySelector(`[data-pm="more"][data-id="${CSS.escape(id)}"]`)?.focus({ preventScroll: true }); return; }
    if (act === 'goto') { document.getElementById('pm-' + id)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); return; }
    if (act === 'answer') {
      const it = pmFeed(c).items.find(x => x.id === id); if (!it || !it.question) return;
      const q = it.question, cur = pmCtx(c.cfg.id)[q.id], k = cur && cur.value === b.dataset.k ? null : b.dataset.k;
      pmSaveAnswer(c.cfg.id, q.id, k); render();
      document.querySelector(`[data-pm="answer"][data-id="${CSS.escape(id)}"][data-k="${CSS.escape(b.dataset.k)}"]`)?.focus({ preventScroll: true });
      toast(k ? 'Answer saved. It doesn’t change the recommendations yet.' : 'Answer cleared.');
      return;
    }
    if (act === 'diag') { state.pmDiagOpen = !state.pmDiagOpen; render(); document.querySelector('[data-pm="diag"]')?.focus({ preventScroll: true }); return; }
    if (act === 'range') { state.pmRange = b.dataset.k; store.set('pmRange', state.pmRange); render(); return; }
  });
