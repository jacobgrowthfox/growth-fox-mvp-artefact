  /* ---------- Decision Intelligence System (DIS) cards: the recommendation contract, behind a flag ----------
     Renders recommendations in the DIS format (decision-intelligence-system ADR 0003,
     delivery/schema/recommendation.schema.json) next to the existing (legacy) cards on All actions.
     Off by default. Turn on with #dis-on, off with #dis-off (kept in this browser; claude.ai passes only a plain #name to the page).
     Rules this renderer keeps:
       - Every number it prints comes from figures[].display as given. It never computes, rounds or reformats one.
       - Impact and confidence come from the document; nothing is derived here.
       - blocked, unknown and insufficient_data show their reasons, have no impact figure and can't be approved.
       - Decisions (approved, rejected, deferred) are written onto the recommendation as `decision`, kept in this
         browser (localStorage gf.dis.decisions) and exportable as JSON. Nothing is applied to any ad account. */
  const DIS_FLAG_KEY = 'flag.disCards', DIS_DEC_KEY = 'dis.decisions';
  state.disCards = !!store.get(DIS_FLAG_KEY, false);
  const disDecisions = store.get(DIS_DEC_KEY, {}); // fixture key -> decision object
  const DIS_CONF = { high: 'strong', medium: 'moderate', low: 'investigate' }; // contract level -> MVP confidence style
  const DIS_STATE = { fired: ['good', 'Fired'], blocked: ['bad', 'Blocked'], unknown: ['warn', 'Unknown'], insufficient_data: ['warn', 'Insufficient data'] };
  const DIS_STATE_WHY = { blocked: 'Waiting on a prerequisite', unknown: 'Can’t be judged yet', insufficient_data: 'Not enough data yet' };
  const DIS_REASON = { missing_input: 'Missing input', stale_data: 'Stale data', unresolved_parameter: 'Parameter not set', below_sample_gate: 'Below the minimum sample',
    prerequisite_unsatisfied: 'Prerequisite not met', prerequisite_unknown: 'Prerequisite unknown', excluded: 'Excluded' };
  const DIS_SRC = { house_policy: ['info', 'GrowthFox policy'], account_calibrated: ['good', 'Calibrated from this account'], client_profile: ['neutral', 'Client override'] };
  const DIS_FIG_SRC = { warehouse: 'Warehouse', engine: 'Engine', client_profile: 'Client profile', house_policy: 'GrowthFox policy', account_calibrated: 'Calibrated from this account', calendar: 'Calendar' };
  const DIS_COND = { true: ['good', 'Holds'], false: ['neutral', 'Doesn’t hold'], unknown: ['warn', 'Unknown'] };
  // action.change_type -> an icon from the app's set and a label (the MVP has no per-kind icons, so these reuse I.*)
  const DIS_CHANGE = { investigate: ['search', 'Investigate'], pause: ['x', 'Pause'], budget_change: ['target', 'Budget change'], bid_target_change: ['pulse', 'Bid target change'],
    negative_keyword: ['shield', 'Negative keyword'], targeting_change: ['user', 'Targeting change'], creative_change: ['bulb', 'Creative change'], tracking_fix: ['check', 'Tracking fix'],
    setup_fix: ['grid', 'Setup fix'], reallocate: ['arrow', 'Reallocate'] };
  const DIS_PLATFORM = { google_ads: 'Google Ads', meta_ads: 'Meta Ads' };
  const DIS_IMPACT = { save: 'Expected saving', gain: 'Expected gain', protect: 'Protects', none: 'Impact' };
  const DIS_DECISION = { approved: ['good', 'check', 'Approved'], rejected: ['neutral', 'x', 'Rejected'], deferred: ['neutral', 'clock', 'Deferred'] };

  // The recommendations to show, each with a stable key. Fixtures can share a recommendation id (the two budget-pacing
  // examples are two states of one recommendation), so the preview keys them by their fixture file.
  function disItems() {
    const F = typeof DIS_FIXTURES !== 'undefined' ? DIS_FIXTURES : { source: {}, recs: [] };
    return F.recs.map((rec, i) => {
      const key = ((F.source.files || [])[i] || rec.id + '-' + i).replace(/\.json$/, '').replace(/[^\w-]/g, '_');
      return { key, rec: Object.assign({}, rec, { decision: disDecisions[key] || rec.decision || null }) };
    });
  }
  const disFig = (r, id) => (r.figures || []).find(f => f.id === id) || null;
  const disShow = f => (f ? (f.value === null ? 'unknown' : f.display) : 'unknown'); // the contract: null values print as 'unknown'
  const disIcon = name => (I[name] || '').replace('<svg', '<svg width="13" height="13"');

  function disOutcome(r) {
    if (r.state !== 'fired') return `<div class="outcome"><div class="k">Status</div><div class="v inv">${esc(DIS_STATE_WHY[r.state] || r.state)}</div></div>`;
    const im = r.impact;
    if (!im || im.direction === 'none' || !im.low) return `<div class="outcome"><div class="k">Impact</div><div class="v inv">Not estimated</div></div>`;
    const lo = disFig(r, im.low), hi = im.high ? disFig(r, im.high) : lo;
    const v = !hi || im.high === im.low ? disShow(lo) : `${disShow(lo)} – ${disShow(hi)}`;
    return `<div class="outcome"><div class="k">${esc(DIS_IMPACT[im.direction] || 'Impact')}</div><div class="v">${esc(v)}<span class="u">estimate</span></div></div>`;
  }
  function disConfBadge(r) {
    if (r.state !== 'fired' || !r.confidence) { const [cls, lbl] = DIS_STATE[r.state] || ['warn', r.state]; return `<span class="chip ${cls}">${esc(lbl)}</span>`; }
    const k = DIS_CONF[r.confidence.level] || 'investigate', lv = { strong: 3, moderate: 2, investigate: 1 }[k];
    return `<span class="conf ${k}" title="${esc(r.confidence.basis)}"><span class="dots">${[1, 2, 3].map(n => `<i class="${n <= lv ? 'on' : ''}"></i>`).join('')}</span>${esc(CONF_LABEL[k])}</span>`;
  }
  function disReasons(r) {
    if (r.state === 'fired' || !(r.reasons || []).length) return '';
    return `<div class="dis-state dis-${esc(r.state)}"><div class="eyebrow">${esc((DIS_STATE[r.state] || [0, r.state])[1])}: why the system can’t recommend this yet</div><ul class="dis-list">${r.reasons.map(x =>
      `<li><span class="chip ${r.state === 'blocked' ? 'bad' : 'warn'}">${esc(DIS_REASON[x.code] || x.code)}</span><span>${esc(x.detail)}${x.ref ? ` <code>${esc(x.ref)}</code>` : ''}</span></li>`).join('')}</ul></div>`;
  }
  function disPrereqs(r) {
    if (!(r.prerequisites || []).length) return '';
    const rows = r.prerequisites.map(p => {
      const [cls, lbl] = PRE_STATE[p.status] || PRE_STATE.unknown, open = p.status !== 'satisfied';
      const link = open && p.recommendation_id ? ` <span class="pre-check"><a href="#recs" data-act="dis-goto" data-rec="${esc(p.recommendation_id)}">Open the recommendation that resolves this</a> <code>${esc(p.recommendation_id)}</code></span>` : '';
      return `<li><span class="chip ${cls}">${lbl}</span><span><b>${esc(p.label)}.</b> ${esc(p.detail)}${link}</span></li>`;
    }).join('');
    return `<div class="prereqs"><div class="eyebrow">Before this can go ahead</div><ul>${rows}</ul></div>`;
  }
  // "Why this fired": each condition with its result and the figures it used, then where each parameter's value came from
  function disBasis(r, key) {
    const figs = ids => (ids || []).map(id => { const f = disFig(r, id); return f ? `<span>${esc(f.label)}: <b>${esc(disShow(f))}</b></span>` : ''; }).filter(Boolean).join('');
    const conds = (r.conditions || []).map(cd => { const [cls, lbl] = DIS_COND[String(cd.result)] || DIS_COND.unknown;
      return `<li><span class="chip ${cls}">${lbl}</span><div><code class="dis-expr">${esc(cd.expression)}</code>${figs(cd.figures) ? `<span class="dis-figs">${figs(cd.figures)}</span>` : ''}</div></li>`; }).join('');
    const params = (r.parameters || []).map(p => {
      const f = p.figure ? disFig(r, p.figure) : null, src = p.resolved_from && DIS_SRC[p.resolved_from];
      if (!src || !f) return `<li><span class="chip warn">Not set</span><div><b>${esc(f ? f.label : p.name)} isn’t set.</b><span class="dis-basis-t">${esc(p.basis)}</span></div></li>`;
      return `<li><span class="chip ${src[0]}">${esc(src[1])}</span><div><b>${esc(f.label)}: ${esc(disShow(f))}</b><span class="dis-basis-t">${esc(p.basis)}</span></div></li>`;
    }).join('');
    const table = r.data_table && r.data_table.rows ? `<div class="tbl-wrap" style="margin-top:0">${r.data_table.caption ? `<p class="dis-cap">${esc(r.data_table.caption)}</p>` : ''}<table><thead><tr>${r.data_table.columns.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${r.data_table.rows.map(row => `<tr>${row.map(v => `<td>${v == null ? '' : esc(String(v))}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '';
    const sources = (r.figures || []).map(f => `<li><span>${esc(f.label)}</span><b>${esc(disShow(f))}</b><small>${esc(DIS_FIG_SRC[f.source.kind] || f.source.kind)} · <code>${esc(f.source.ref)}</code>${f.source.as_of ? ` · ${esc(f.source.as_of)}` : ''}</small></li>`).join('');
    const open = state.whyOpen.has('dis-basis:' + key);
    return `<details class="dis-sec" data-dis-sec="basis:${esc(key)}"${open ? ' open' : ''}><summary>${r.state === 'fired' ? 'Why this fired' : 'What the system checked'}</summary>
      ${conds ? `<div class="dis-sub"><div class="eyebrow">Conditions</div><ul class="dis-list">${conds}</ul></div>` : ''}
      ${params ? `<div class="dis-sub"><div class="eyebrow">Parameters and where their values came from</div><ul class="dis-list">${params}</ul><p class="dis-note">GrowthFox policy is our operational policy, not expert consensus.</p></div>` : ''}
      ${sources ? `<div class="dis-sub"><div class="eyebrow">Every figure on this card</div><ul class="dis-figlist">${sources}</ul></div>` : ''}${table}</details>`;
  }
  function disEvidence(r, key) {
    const pv = r.provenance; if (!pv) return '';
    const n = pv.independent_source_count, open = state.whyOpen.has('dis-ev:' + key);
    const items = (pv.evidence || []).map(e => `<li><blockquote>“${esc(e.excerpt)}”</blockquote><span class="dis-src"><code>${esc(e.source_id)}</code>${e.timestamp_url ? ` · <a href="${esc(e.timestamp_url)}" target="_blank" rel="noopener noreferrer">Watch at this point</a>` : ''}</span></li>`).join('');
    return `<details class="dis-sec" data-dis-sec="ev:${esc(key)}"${open ? ' open' : ''}><summary>Expert evidence · ${esc(String(n))} independent source${n === 1 ? '' : 's'}${r.review && r.review.often_rejected ? ' · <span class="chip bad dis-rej">Often rejected</span>' : ''}</summary>
      <p class="dis-note">Where the advice comes from, so you can judge it. Candidate <code>${esc(pv.candidate_id)}</code>.</p><ul class="dis-ev">${items}</ul></details>`;
  }
  function disFoot(r, key) {
    const d = r.decision;
    if (d) {
      const [cls, ico, lbl] = DIS_DECISION[d.status] || DIS_DECISION.deferred;
      const when = new Date(d.at).toLocaleString('en-GB', { day: 'numeric', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' });
      return `<div class="rec-foot"><div class="statusline"><span class="chip ${cls}">${I[ico]}${lbl} · ${esc(when)}</span>${d.reason ? `<span style="color:var(--muted)">Reason: ${esc(d.reason)}</span>` : ''}</div><div class="actions"><button class="btn ghost" data-act="dis-undo" data-key="${esc(key)}">Undo</button></div></div>`;
    }
    if (state.disRejecting === key) {
      return `<form class="rec-foot tkform" data-form="dis-reject" data-key="${esc(key)}" aria-label="Reject this recommendation">
        <label class="grow">Why are you rejecting it? <span class="dlg-opt">(optional)</span><input name="reason" maxlength="200" placeholder="e.g. The client agreed this overspend"></label>
        <div class="actions"><button type="button" class="btn ghost" data-act="dis-reject-cancel">Cancel</button><button class="btn primary" type="submit">Reject</button></div></form>`;
    }
    const fired = r.state === 'fired', plat = DIS_PLATFORM[r.action.platform] || r.action.platform;
    const why = fired ? '' : `Can’t be approved as a change while ${(DIS_STATE[r.state] || [0, r.state])[1].toLowerCase()}.`;
    return `<div class="rec-foot">
      <div class="meta"><span>Platform: <b style="color:var(--fg);font-weight:500">${esc(plat)}</b></span>${r.effort_minutes ? `<span>${I.clock}~${esc(String(r.effort_minutes))} min</span>` : ''}<span>${r.action.output_kind === 'proposed_change' ? 'Proposed change' : 'Review task'}</span>${r.verification ? `<span>Check after ${esc(String(r.verification.after_days))} days</span>` : ''}<span>Nothing is applied automatically</span></div>
      <div class="actions">
        <button class="btn" data-act="dis-decide" data-k="deferred" data-key="${esc(key)}">Defer</button>
        <button class="btn" data-act="dis-reject-open" data-key="${esc(key)}">Reject</button>
        ${fired ? `<button class="btn primary" data-act="dis-decide" data-k="approved" data-key="${esc(key)}">Approve ${I.check}</button>` : `<span class="dis-noappr" id="dis-why-${esc(key)}">${esc(why)}</span><button class="btn primary" disabled aria-describedby="dis-why-${esc(key)}">Approve ${I.check}</button>`}
      </div></div>`;
  }
  function disCard(item) {
    const r = item.rec, key = item.key, inv = r.state !== 'fired' || (r.confidence && r.confidence.level === 'low');
    const t = r.text || {}, ch = DIS_CHANGE[r.action.change_type], whyOpen = state.whyOpen.has('dis:' + key), whyId = 'why-dis-' + key;
    const a = r.as_of || {};
    const settle = a.conversions_settled === false ? `<div class="caveat">${I.alert.replace('<svg', '<svg width="14" height="14"')}${esc(a.settlement_note || 'Conversions for this window are not settled yet.')}</div>` : '';
    return `<article class="rec dis-rec ${inv ? 'inv' : ''} ${r.decision ? 'done' : ''}" id="dis-${esc(key)}" data-rec-id="${esc(r.id)}" style="${foxVars('paid')}">
      <div class="rec-head"><div>${foxSvg('paid')}<div style="min-width:0"><div class="tags"><span class="foxchip">${FOX.paid.name}</span>${disConfBadge(r)}${ch ? `<span class="chip neutral" title="action.change_type: ${esc(r.action.change_type)}">${disIcon(ch[0])}${esc(ch[1])}</span>` : ''}<span class="chip info" title="${esc(`${r.action.id} v${r.action.version}`)}">DIS</span>${r.review && r.review.often_rejected ? `<span class="chip bad">${I.alert}Often rejected</span>` : ''}<span class="asof">Data through ${esc(a.data_through || '')}</span></div>
        <h3>${esc(t.headline || t.title)}</h3>${t.headline ? `<p class="rec-ins"><span class="k">Insight</span>${esc(t.title)}</p>` : ''}<p class="qual-note">${esc(r.target.name)} · ${esc(r.target.level.replace(/_/g, ' '))}</p></div></div>${disOutcome(r)}</div>
      ${disReasons(r)}
      <div class="why${whyOpen ? ' open' : ''}"><button type="button" class="why-h" data-act="why" data-id="${esc('dis:' + key)}" aria-expanded="${whyOpen}" aria-controls="${whyId}"><svg class="why-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 13.5V9.5M5.5 13.5V7M8.5 13.5V10.5"/><circle cx="11" cy="5.25" r="2.75"/><path d="M13 7.25 14.75 9"/></svg><span class="why-t"><b>Analysis</b>${whyOpen ? '' : `<span class="why-pv">${esc(String(t.observe || '').split(/(?<=[.!?])\s/)[0])}</span>`}</span><svg class="why-chev" viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 4.5l3 3 3-3"/></svg></button>
        <div class="why-b" id="${whyId}"${whyOpen ? '' : ' hidden'}><p><b>What we see.</b> ${esc(t.observe)}</p><p><b>What it means.</b> ${esc(t.means)}</p>${t.hypothesis ? `<p><b>Our hypothesis.</b> ${esc(t.hypothesis)}</p>` : ''}${t.expect ? `<p><b>What to expect.</b> ${esc(t.expect)}</p>` : ''}</div></div>
      <div class="todo"><svg class="todo-ico" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="6.25"/><path d="M5.25 8h5.25M8.25 5.75 10.5 8l-2.25 2.25"/></svg><span><span class="todo-k">${r.state === 'fired' ? 'Recommended action' : 'Next step'}</span>${esc(t.action)}</span></div>
      ${disPrereqs(r)}
      ${t.success ? `<div class="success">${I.target}<span><b>How we’ll know it worked.</b> ${esc(t.success)}</span></div>` : ''}
      ${settle}
      ${disBasis(r, key)}
      ${disEvidence(r, key)}
      ${disFoot(r, key)}
    </article>`;
  }
  // The All actions section: the DIS cards above the legacy ones
  function disSection() {
    if (!state.disCards) return '';
    const F = typeof DIS_FIXTURES !== 'undefined' ? DIS_FIXTURES.source : {}, items = disItems();
    return `<section class="dis-wrap" aria-label="Decision Intelligence System recommendations">
      <div class="sec-head"><div class="lead"><span class="eyebrow">Decision Intelligence System · preview</span><span>Recommendations in the new DIS format, from example fixtures (${esc(F.repo || '')} @ <code>${esc((F.commit || '').slice(0, 7))}</code>). They describe an example account, not this client. Your decisions stay in this browser. Nothing is applied to any ad account.</span></div>
        <div class="actions"><button class="btn" data-act="dis-export">${I.download}Export decisions (JSON)</button><button class="btn ghost" data-act="dis-flag" data-k="off">Hide preview</button></div></div>
      <div class="recs">${items.map(disCard).join('')}</div>
      ${state.disExport ? `<details class="dis-sec" open><summary>Decisions as JSON</summary><p class="dis-note">If the download didn’t start, copy this.</p><pre class="dis-json">${esc(state.disExport)}</pre></details>` : ''}
      <div class="sec-head dis-legacy-h"><div class="lead"><span class="eyebrow">Legacy recommendations</span><span>Built by the app’s own rules. They stay until each one’s DIS action is promoted.</span></div></div>
    </section>`;
  }
  // The recommendations with their decisions, as the DIS contract defines them (one JSON document each)
  const disExportDocs = () => disItems().map(x => x.rec);
  function disExport() {
    const json = JSON.stringify(disExportDocs(), null, 2);
    state.disExport = json;
    try {
      const a = document.createElement('a'), url = URL.createObjectURL(new Blob([json], { type: 'application/json' }));
      a.href = url; a.download = `dis-decisions-${new Date().toISOString().slice(0, 10)}.json`; document.body.appendChild(a); a.click(); a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
    } catch (e) { /* the JSON is shown on the page instead */ }
  }
  function disSetDecision(key, status, reason) {
    if (status) {
      const d = { status, at: new Date().toISOString() };
      if (reason) d.reason = reason;
      disDecisions[key] = d;
    } else delete disDecisions[key];
    store.set(DIS_DEC_KEY, disDecisions);
    state.disExport = null;
  }
  // Click actions with data-act="dis-…" (called from ui/events.js)
  function disAct(b, act) {
    const key = b.dataset.key;
    if (act === 'dis-flag') { disFlag(b.dataset.k === 'on'); render(); toast(state.disCards ? 'DIS preview on.' : 'DIS preview hidden. Turn it back on with #dis-on.'); return; }
    if (act === 'dis-goto') {
      const el = [...document.querySelectorAll('.dis-rec')].find(x => x.dataset.recId === b.dataset.rec);
      if (el) el.scrollIntoView({ block: 'start', behavior: 'smooth' }); else toast('That recommendation isn’t in this preview yet.');
      return;
    }
    if (act === 'dis-export') { disExport(); render(); toast('Exported. If no file appeared, copy the JSON below the cards.'); return; }
    const item = disItems().find(x => x.key === key); if (!item) return;
    if (act === 'dis-reject-open') { state.disRejecting = key; render(); document.querySelector(`form[data-form="dis-reject"] input`)?.focus(); return; }
    if (act === 'dis-reject-cancel') { state.disRejecting = null; render(); return; }
    if (act === 'dis-undo') { disSetDecision(key, null); render(); toast('Decision removed.'); return; }
    if (act === 'dis-decide') {
      const status = b.dataset.k;
      if (status === 'approved' && item.rec.state !== 'fired') { toast('Only a fired recommendation can be approved.'); return; }
      disSetDecision(key, status); render(); toast(status === 'approved' ? 'Approved. Nothing changes in the ad account until you make the change.' : 'Deferred.');
    }
  }
  function disReject(form) {
    const key = form.dataset.key, reason = (new FormData(form).get('reason') || '').toString().trim().slice(0, 200);
    disSetDecision(key, 'rejected', reason || null); state.disRejecting = null; render(); toast('Rejected.');
  }
  function disFlag(on) { state.disCards = !!on; store.set(DIS_FLAG_KEY, state.disCards); }
  // Remember which DIS <details> sections are open across re-renders
  document.addEventListener('toggle', ev => {
    const k = ev.target && ev.target.dataset && ev.target.dataset.disSec; if (!k) return;
    const id = 'dis-' + k; if (ev.target.open) state.whyOpen.add(id); else state.whyOpen.delete(id);
  }, true);
