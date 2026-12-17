  /* ---------- Paid Media Fox: channels, the four optimization areas (now metadata and diagnostics), and the channel deep-dive ---------- */
  const CHANNELS = {
    gads: { name: 'Google Ads', kind: 'Search and Performance Max', ep: 'gads' },
    meta: { name: 'Meta', kind: 'Prospecting and retargeting', ep: 'meta' },
  };
  // The four Paid Media areas (measurement belongs to the Data and Engineer foxes). `covered` = channels v1’s rules check.
  // One icon per optimization area (Paid Media page and channel deep-dives)
  const AREA_ICON = {
    setup: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 6h9M19 6h1M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="16" cy="6" r="2.2"/><circle cx="9" cy="12" r="2.2"/><circle cx="17" cy="18" r="2.2"/></svg>',
    creative: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2.5"/><circle cx="9" cy="9.5" r="1.8"/><path d="m21 15.5-4.5-4.5L7 20"/></svg>',
    audiences: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="9" cy="8" r="3.3"/><path d="M2.8 20a6.2 6.2 0 0 1 12.4 0"/><circle cx="17" cy="9" r="2.4"/><path d="M16.4 14.2A5 5 0 0 1 21.6 20"/></svg>',
    spend: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><ellipse cx="12" cy="6" rx="7" ry="2.8"/><path d="M5 6v5.5c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8V6M5 11.5V17c0 1.6 3.1 2.8 7 2.8s7-1.2 7-2.8v-5.5"/></svg>',
  };
  const AREAS = [
    { id: 'setup', name: 'Campaign & account setup', q: 'Is the account set up to spend budget well?', covered: ['gads', 'meta'] },
    { id: 'spend', name: 'Spend & optimization', q: 'Is budget deployed efficiently within the channel?', covered: ['gads', 'meta'] },
    { id: 'creative', name: 'Creative & landing pages', q: 'Do ads earn attention and convert it?', covered: ['gads', 'meta'] },
    { id: 'audiences', name: 'Audiences & targeting', q: 'Are we reaching the right people, in the right places?', covered: ['gads', 'meta'] },
  ];
  const areaOf = r => r.area || (r.agent === 'creative' ? 'creative' : r.kind === 'negative' ? 'setup' : 'spend');
  const RULE_NAME = { lc: 'last click, 7-day', lin: 'linear, 28-day', plat: 'as each platform claims' };
  function chanStats(c, id, R, offset = 0) {
    const e = isEcom(c), cs = c.cfg.campaigns.filter(x => x.platform === id);
    const o = { spend: 0, lc: 0, lin: 0, plat: 0, clicks: 0, lost: 0 };
    for (const x of cs) { const w = GF.campWindow(c.data, x.id, R, offset); for (const k of ['spend', 'lc', 'lin', 'plat', 'clicks']) o[k] += w[k]; o.lost += (x.isLost || 0) * w.spend; }
    o.lost = o.spend ? o.lost / o.spend : 0;
    o.kpi = k => e ? (o[k] * c.cfg.aov) / o.spend : o[k] >= 0.5 ? o.spend / o[k] : Infinity; // ROAS or CPL under rule k (no leads: undefined)
    return o;
  }
  const kpiFmt = (c, v) => !isFinite(v) ? '—' : isEcom(c) ? v.toFixed(2) : m(v, c, 0);
  const ruleOf = c => c.cfg.platformOnly ? 'plat' : state.rule; // only the platform's own count is connected
  const ruleOpts = c => Object.entries(RULE_NAME).filter(([k]) => !c.cfg.platformOnly || k === 'plat');
  const kpiName = c => isEcom(c) ? 'ROAS' : 'Cost per lead';
  function chanOpps(c, id) {
    const open = activeRecs(c).filter(r => r.platform === id && r.fox === 'paid');
    const held = c.model.recs.filter(r => r.held && r.platform === id).map(r => ({ title: r.title, text: r.held.text, area: areaOf(r) }))
      .concat(c.model.held.filter(h => h.platform === id).map(h => ({ title: h.title, text: h.text })));
    return { open, held, value: open.filter(r => r.unit === 'saved' || r.unit === 'revenue').reduce((s, r) => s + r.valuePerDay, 0) };
  }
  // Insight (what we found) and Action (what to do) lines for an opportunity, used on the Paid Media page and channel pages.
  function oppLines(r, ranks) {
    // Period findings drop the "(1 Sept 2024 – 30 Apr 2025)" suffix: the page's date picker already shows the period.
    // The action is cut to its first step ("…, then re-check after 14 days" stays on the detail page).
    const title = r.finding && r.title.endsWith(` (${r.finding.label})`) ? r.title.slice(0, -(r.finding.label.length + 3)) : r.title;
    const act = String(r.action || '').split(/(?<=[.!?])\s/)[0].split(', then ')[0].replace(/\.$/, '');
    const insIco = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2.5 13.5V9.5M5.5 13.5V7M8.5 13.5V10.5"/><circle cx="11" cy="5.25" r="2.75"/><path d="M13 7.25 14.75 9"/></svg>';
    const actIco = '<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="8" cy="8" r="6.25"/><path d="M5.25 8h5.25M8.25 5.75 10.5 8l-2.25 2.25"/></svg>';
    const h = headOf(r);
    return `<a class="t opp-hd" href="#action/${encodeURIComponent(r.id)}">${esc(h.text)}</a>${h.isTitle ? '' : `<div class="opp-sub"><span class="opp-k2">${insIco}Insight</span><span>${esc(title)}</span></div>`}${act && !h.fromAction ? `<div class="opp-sub"><span class="opp-k2">${actIco}${r.headline ? 'How' : r.confidence === 'investigate' ? 'Next step' : 'Action'}</span><span>${esc(act)}</span></div>` : ''}${afterCue(r, ranks)}`;
  }
  function oppRow(c, r) {
    const imp = r.impactTxt ? r.impactTxt.imp : r.confidence === 'investigate' ? (r.finding ? 'To look into' : 'To investigate') : r.bet ? `${betRange(c, r)}/day` : r.unit === 'cov' ? `+${r.cov} pts coverage` : r.unit === 'dq' ? `+${r.dq} data quality` : `${r.estimate ? '≈ ' : ''}+${m(r.valuePerDay, c)}/day`;
    return `${r.after && !(r.prevAfter) ? afterDivider('li') : ''}<li class="${r.after ? 'after' : ''}"><div class="opp">${oppLines(r)}<div class="s"><span>${esc(AGENT[r.agent])}</span>${confBadge(r)}${checkChip(r)}${r.asOf ? `<span class="asof">${esc(r.asOf)}</span>` : ''}</div></div><div class="imp ${r.confidence === 'investigate' ? 'inv' : ''}">${esc(imp)}<small>${r.impactTxt ? esc(r.impactTxt.sub) : r.unit === 'cov' ? 'Engineer Fox fix' : r.unit === 'dq' ? 'Data Fox fix' : r.unit === 'revenue' ? 'revenue' : r.unit === 'none' ? 'impact unknown' : r.estimate ? 'saved, estimate' : 'saved'}</small></div></li>`;
  }
  /* ---------- Paid Media Fox page: performance overview, next best actions, account health ----------
     Recommendations come first and in one ranked feed (ui/next-actions.js). The four optimization areas stay as
     metadata and as a diagnostic view inside "Account health and diagnostics"; they no longer organise the page.
     The reporting period (7, 30, 90 days, year to date) drives the performance overview only. */
  const PM_RANGES = [['7', 'Last 7 days', 7], ['30', 'Last 30 days', 30], ['90', 'Last 90 days', 90], ['ytd', 'Year to date', 0]];
  state.pmRange = store.get('pmRange', '30');
  function pmPerf(c, key) {
    const n = c.data.n, D = c.data.days, last = D[n - 1].date, R = c.cfg.real ? GF.REAL[c.cfg.id] : null;
    let want = (PM_RANGES.find(x => x[0] === key) || PM_RANGES[1])[2];
    if (key === 'ytd') want = Math.round((D[n - 1].t - new Date(last.getFullYear(), 0, 1).getTime()) / GF.DAY) + 1;
    const len = Math.min(want, n);
    const sumW = (from, to) => { // days [from, to)
      const o = { spend: 0, clicks: 0, conv: 0, imp: R ? 0 : null, days: to - from, withData: 0 };
      for (let i = from; i < to; i++) {
        const d = D[i];
        o.spend += d.spend;
        o.clicks += Object.values(d.camps || {}).reduce((s, x) => s + (x.clicks || 0), 0);
        o.conv += c.cfg.real ? d.conv : (d.plat || 0); // what the ad platforms report
        if (R) { const k = GF.isoD(d.t); let has = false; for (const cp of c.cfg.campaigns) { const x = (R.byDay[cp.id] || {})[k]; if (x) { has = true; o.imp += x.imp; } } if (has) o.withData++; }
        else o.withData++;
      }
      return o;
    };
    return { key, len, want, cur: sumW(n - len, n), prev: n - 2 * len >= 0 ? sumW(n - 2 * len, n - len) : null, from: D[n - len].date, to: D[n - 1].date };
  }
  const pmD = d => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  function pmOverview(c, feed) {
    const P = pmPerf(c, state.pmRange), x = P.cur, p = P.prev, none = x.withData === 0, e = isEcom(c);
    const meas = feed.items.find(it => it.type === 'measurement');
    const cpc = x.clicks ? x.spend / x.clicks : null, cpa = x.conv >= 0.5 ? x.spend / x.conv : null;
    const pc = v => (p ? v(p) : null);
    const tile = (label, val, cmp, sub) => `<div class="pm-kpi"><div class="label">${label}</div><div class="value">${val}</div>${cmp}${sub ? `<small>${sub}</small>` : ''}</div>`;
    const na = (txt) => `<span class="pm-na">${esc(txt)}</span>`;
    const cmp = (cur, prev) => cur == null || none ? '' : dpill(cur, prev, false, true);
    const tiles = [
      tile(`Ad spend ${om('observed')}`, none ? na('No data') : m(x.spend, c), cmp(x.spend, pc(y => y.spend))),
      tile('Impressions', x.imp == null ? na('Not available') : none ? na('No data') : n0(x.imp), cmp(x.imp, pc(y => y.imp)), x.imp == null ? 'Not in this data source' : ''),
      tile('Clicks', none ? na('No data') : n0(x.clicks), cmp(x.clicks, pc(y => y.clicks))),
      tile('Average cost per click', none ? na('No data') : cpc == null ? na('No clicks') : m(cpc, c, 2), cmp(cpc, pc(y => y.clicks ? y.spend / y.clicks : null))),
      tile(`Reported conversions ${om('modeled')}`, none ? na('No data') : n0(x.conv), cmp(x.conv, pc(y => y.conv)), c.cfg.real ? 'As Google Ads counts them' : 'Each platform’s own count; they can overlap'),
      tile('Cost per reported conversion', none ? na('No data') : cpa == null ? na('No conversions reported') : m(cpa, c, 0), cmp(cpa, pc(y => y.conv >= 0.5 ? y.spend / y.conv : null)), 'Not a cost per customer'),
    ].join('');
    // Verified business outcomes come first when there are any; otherwise say plainly that they aren't connected.
    let outcome;
    if (c.cfg.platformOnly || c.cfg.real) outcome = `<div class="pm-outcome none"><div><span class="eyebrow">Business outcomes</span><b>Not connected yet</b></div><p>GrowthFox can’t see verified ${esc(c.cfg.real ? 'enquiries, attended first sessions or revenue' : 'customers or revenue')} for ${esc(c.cfg.name)} yet, so the figures below are what Google Ads reports. Reported conversions aren’t customers, bookings or unique enquiries.${meas ? ` <a href="#paid" data-pm="goto" data-id="${esc(meas.id)}">Recommendation ${meas.rank}</a> explains why they may overcount.` : ''}</p></div>`;
    else {
      const mt = metricFor(c, 'commercial'), w = GF.win(c.data, P.len, 0), pw = GF.win(c.data, P.len, P.len), v = w ? mt.total(w) : null;
      outcome = `<div class="pm-outcome"><div><span class="eyebrow">Business outcome · sample data</span><b>${v == null ? 'No data' : esc(mt.fmt(v))}</b><span class="pm-out-l">${esc(e ? 'Revenue recorded by your shop' : 'Leads recorded by your lead source')}</span>${v != null ? dpill(v, pw ? mt.total(pw) : null) : ''}</div><p>From your own systems, not the ad platforms, and covering every channel, so it doesn’t add up with the conversions below.</p></div>`;
    }
    const ids = Object.keys(CHANNELS).filter(id => c.cfg.campaigns.some(k => k.platform === id));
    const chans = ids.map(id => { const st = chanStats(c, id, P.len, 0); return `<a class="pm-chan" href="#paid/${id}"><b>${esc(CHANNELS[id].name)}</b><span>${m(st.spend, c)} spend${ids.length > 1 && x.spend ? ` · ${Math.round(st.spend / x.spend * 100)}%` : ''}</span><span class="go">Campaign deep-dive ${I.arrow}</span></a>`; }).join('');
    const seg = `<div class="seg" role="group" aria-label="Reporting period">${PM_RANGES.map(([k, l]) => `<button type="button" data-pm="range" data-k="${k}" aria-pressed="${state.pmRange === k}">${l}</button>`).join('')}</div>`;
    const notes = [P.want > P.len ? `Data starts ${pmD(P.from)}, so this covers ${P.len} days.` : '', c.cfg.real && !none && x.withData < x.days ? `Google Ads reported data on ${x.withData} of these ${x.days} days. Days without data aren’t counted as zero.` : '', !p ? 'No earlier period of the same length to compare with.' : ''].filter(Boolean).join(' ');
    return `<section class="sec pm-perf" aria-labelledby="pm-perf-h">
      <div class="sec-head"><div class="lead"><span class="eyebrow">Performance overview</span><h2 id="pm-perf-h" class="pm-h2">How your advertising is performing</h2><span>${esc(pmD(P.from))} – ${esc(pmD(P.to))}${p ? ', compared with the period before' : ''}.</span></div>${seg}</div>
      ${outcome}
      <div class="pm-kpis">${tiles}</div>
      <div class="pm-perf-foot"><div class="pm-chans">${chans}</div>${notes ? `<p class="pm-note">${esc(notes)}</p>` : ''}</div>
    </section>`;
  }
  // The four optimization areas as a diagnostic map (no longer the page's structure)
  function pmAreaMatrix(c, ids) {
    return `<ul class="areagrid">${AREAS.map(a => {
      const per = ids.map(id => { const list = chanOpps(c, id).open.filter(r => areaOf(r) === a.id); return { id, n: list.length }; });
      const n = per.reduce((s, x) => s + x.n, 0);
      const chips = per.map(x => `<a class="chip ${x.n ? 'warn' : 'good'}" href="#paid/${x.id}">${esc(CHANNELS[x.id].name)} · ${x.n ? `${x.n} open` : 'clear'}</a>`).join('');
      const ran = c.cfg.real ? (GF.checksRun(c.cfg)[a.id] || []) : [];
      return `<li class="${n ? 'open' : 'clear'}"><div class="ag-top"><span class="ar-ico ${n ? 'open' : 'clear'}" aria-hidden="true">${AREA_ICON[a.id] || ''}</span><div class="ar-t"><b>${esc(a.name)}</b><span>${esc(a.q)}</span></div></div><div class="ar-n">${n ? `<span class="an">${n} open</span>` : '<span class="an ok">Nothing found</span>'}</div><div class="ar-ch">${chips}</div>${ran.length ? `<div class="area-checked">Checked: ${ran.map(k => esc(GF.PM_CHECKS[k] || k)).join(' · ')}</div>` : ''}</li>`;
    }).join('')}</ul>`;
  }
  function pmDiagnostics(c, feed) {
    const set = feed.set, ids = Object.keys(CHANNELS).filter(id => c.cfg.campaigns.some(x => x.platform === id));
    const rd = c.readiness, internal = pmInternal(c);
    const legacy = feed.origin === 'prototype' ? foxActions(c, 'paid').filter(a => !pmIsInternal(a.r)) : [];
    const open = !!state.pmDiagOpen;
    const bits = [rd ? `Maturity: Stage ${rd.stage.stage}, ${rd.gates.filter(g => g.status === 'ok').length} of ${rd.gates.length} baseline checks passed` : '', legacy.length ? `${legacy.length} automated check finding${legacy.length === 1 ? '' : 's'}` : '', internal.length ? `${internal.length} GrowthFox team task${internal.length === 1 ? '' : 's'}` : '', set ? 'evidence reliability' : ''].filter(Boolean);
    const part = (title, lead, body) => `<div class="pm-diag-part"><h3>${esc(title)}</h3>${lead ? `<p class="pm-diag-lead">${lead}</p>` : ''}${body}</div>`;
    const tbl = (cols, rows) => `<div class="tbl-wrap"><table><thead><tr>${cols.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(v => `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
    const body = !open ? '' : [
      rd ? part('Account maturity', 'Context, not a barrier. Unreliable conversion tracking holds back budget advice based on cost per conversion, but not, for example, finding new searches to target. Each recommendation states its own conditions.', `<div class="pm-diag-mat">${readinessSection(c)}</div>`) : '',
      set ? part('How reliable is the evidence?', 'What the data behind the recommendations can and can’t support.', tbl(['Area', 'Finding and practical limit'], set.reliability)) : '',
      set && set.negatives ? part('Negative keywords', esc(set.negatives.summary), tbl(['Scope', 'Examples blocked exactly', 'Consequence'], set.negatives.rows)) : '',
      set && (set.openQuestions || []).length ? part('Information that would sharpen these recommendations', 'Aggregate counts only. Keep clinical details and identifiable client records out.', `<ol class="pm-diag-q">${set.openQuestions.map(q => `<li>${esc(q)}</li>`).join('')}</ol>`) : '',
      part('Automated account checks by area', `The app’s existing rules, grouped by the four optimization areas. ${feed.origin === 'prototype' ? 'For this client they run alongside the prototype recommendations and are listed below rather than in the feed.' : 'Their open actions are in the feed above.'}`, pmAreaMatrix(c, ids)
        + (legacy.length ? `<ol class="actlist pm-legacy">${legacy.map((a, i) => `<li><span class="rank">${i + 1}</span><div class="opp">${oppLines(a.r)}<div class="s"><span>${esc(AREAS.find(x => x.id === areaOf(a.r)).name)}</span>${confBadge(a.r)}${checkChip(a.r)}</div></div><div class="imp ${a.score <= 0 ? 'inv' : ''}">${esc(a.imp)}<small>${esc(a.sub)}</small></div></li>`).join('')}</ol>` : '')),
      spendChecksSection(c) ? part('Spend and segment checks', '', `<div class="pm-diag-mat">${spendChecksSection(c)}</div>`) : '',
      internal.length ? part('GrowthFox team tasks', 'Work on our side, such as adding missing data to the export. Nothing for you to do.', `<ul class="pm-diag-int">${internal.map(r => `<li><a href="#action/${encodeURIComponent(r.id)}">${esc(headOf(r).text)}</a><span>${esc(r.owner || 'GrowthFox team')}</span></li>`).join('')}</ul>`) : '',
    ].join('');
    return `<section class="sec pm-diag" aria-labelledby="pm-diag-h">
      <button type="button" class="pm-diag-h" data-pm="diag" aria-expanded="${open}" aria-controls="pm-diag-b"><span><span class="eyebrow">Account health and diagnostics</span><b id="pm-diag-h">Technical checks, maturity and data reliability</b><small>${esc(bits.join(' · '))}</small></span><svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 4.5l3 3 3-3"/></svg></button>
      <div id="pm-diag-b"${open ? '' : ' hidden'}>${body}</div>
    </section>`;
  }
  function pageMedia(c) {
    const f = FOX.paid, feed = pmFeed(c), P = pmPerf(c, state.pmRange), x = P.cur;
    const top = feed.items.slice(0, 2).map(it => it.title.replace(/\.$/, '')), nQ = feed.items.filter(it => it.question && !pmCtx(c.cfg.id)[it.question.id]).length;
    const rl = (PM_RANGES.find(r => r[0] === state.pmRange) || PM_RANGES[1])[1].toLowerCase();
    const perf = x.withData === 0 ? `No advertising data was reported in the ${rl}.` : `In the ${rl} you spent ${m(x.spend, c)} for ${n0(x.clicks)} clicks and ${n0(x.conv)} reported conversion${Math.round(x.conv) === 1 ? '' : 's'}.`;
    const summary = `${perf} ${top.length ? `Your most valuable next step${top.length > 1 ? 's' : ''}: ${top.map(t => t[0].toLowerCase() + t.slice(1)).join(', and ')}.` : 'No open recommendations right now.'}${nQ ? ` ${nQ} recommendation${nQ === 1 ? ' needs' : 's need'} a quick answer from you.` : ''}`;
    return `<div class="page pm-page" style="${foxVars('paid')}">
      <section class="fox-hero" aria-label="Summary"><div class="id">${foxSvg('paid', true)}<div><h1>${f.name}</h1><div class="role">What to do differently to grow your business through paid advertising.</div></div></div>
        <div><span class="eyebrow">Summary · today</span><p class="sum">${esc(summary)}</p></div></section>
      ${pmOverview(c, feed)}
      ${pmActionsSection(c)}
      ${pmDiagnostics(c, feed)}
      ${footnote()}</div>`;
  }
  function pageChannel(c, id) {
    const ch = CHANNELS[id];
    if (!ch || !c.cfg.campaigns.some(x => x.platform === id)) return `<div class="page"><a href="#paid">← Paid Media Fox</a><div class="empty">Channel not found.</div></div>`;
    const { R, O } = periods(c); const Rn = Math.min(R, c.data.n); const e = isEcom(c), rule = ruleOf(c);
    const ids = Object.keys(CHANNELS).filter(k => c.cfg.campaigns.some(x => x.platform === k));
    const st = chanStats(c, id, Rn, O), pst = c.data.n >= O + 2 * R ? chanStats(c, id, R, O + R) : null, op = chanOpps(c, id);
    const tabs = ids.map(k => `<a class="fbtn" href="#paid/${k}" aria-pressed="${k === id}">${esc(CHANNELS[k].name)}<span class="n">${chanOpps(c, k).open.length}</span></a>`).join('');
    const ep = c.data.eps.find(x => x.ep.id === ch.ep), epw = ep ? GF.epWindow(c.data, ch.ep, 7) : null;
    const kpis = `<div class="kpis">
      <div class="kpi"><div class="label">Spend ${om('observed')}</div><div class="value">${m(st.spend, c)}</div>${dpill(st.spend, pst && pst.spend, false, true)}</div>
      <div class="kpi"><div class="label">${e ? 'Orders' : 'Leads'} ${om('modeled')}</div><div class="value">${n0(st[rule])}</div><small>${esc(RULE_NAME[rule])}</small></div>
      <div class="kpi"><div class="label">${kpiName(c)} ${om('modeled')}</div><div class="value">${kpiFmt(c, st.kpi(rule))}</div><small>Platform claims ${kpiFmt(c, st.kpi('plat'))}</small></div>
      ${id === 'gads' ? `<div class="kpi"><div class="label">Impression share lost to budget</div><div class="value">${Math.round(st.lost * 100)}%</div><small>Spend-weighted, search campaigns${c.cfg.real ? ', last 28 days' : ''}</small></div>` : `<div class="kpi"><div class="label">Clicks</div><div class="value">${n0(st.clicks)}</div><small>${m(st.spend / Math.max(1, st.clicks), c, 2)} per click</small></div>`}
      ${epw ? `<a class="kpi" href="#analytics/${ch.ep}" style="text-decoration:none;color:inherit"><div class="label">Data quality</div><div class="value" style="color:${ST_COL[GF.epStatus(epw.score)]}">${Math.round(epw.score)}<span style="font-size:15px;color:var(--muted);font-weight:500">/100</span></div><small>${esc(ep.ep.kind)} · Data Fox →</small></a>` : ''}
    </div>`;
    const areas = AREAS.map((a, i) => {
      const covered = a.covered.includes(id);
      const list = op.open.filter(r => areaOf(r) === a.id);
      const held = covered ? op.held.filter(h => h.area === a.id) : [];
      let body;
      if (!covered) body = `<div class="area-empty"><b>Not covered in v1.</b> ${esc((a.later && a.later[id]) || 'Planned for a later version.')}</div>`;
      else if (!list.length && !held.length) body = `<div class="area-empty" style="color:var(--good)">${I.check.replace('<svg', '<svg width="14" height="14" style="vertical-align:-2px;margin-right:6px"')}Nothing found in ${perTxt(c)}.</div>`;
      else body = `${held.map(h => `<div class="held" style="margin-bottom:8px">${I.clock}<div><h4>On hold: ${esc(h.title)}</h4><p>${esc(h.text)}</p></div></div>`).join('')}${list.length ? `<ol class="actlist oppl">${list.map((r, i) => oppRow(c, Object.assign({}, r, { prevAfter: i > 0 && !!list[i - 1].after }))).join('')}</ol>` : ''}`;
      const ran = c.cfg.real ? (GF.checksRun(c.cfg)[a.id] || []) : [];
      if (ran.length) body += `<div class="area-checked">Checked: ${ran.map(k => esc(GF.PM_CHECKS[k] || k)).join(' · ')}</div>`;
      if (a.id === 'spend' && id === 'gads' && c.cfg.real) body = spendPolicyActions(c) + body;
      return `<details class="area ${covered ? '' : 'off'}" id="area-${a.id}" open><summary class="area-h"><span class="area-ico ${list.length ? 'open' : covered ? 'clear' : ''}" aria-hidden="true">${AREA_ICON[a.id] || i + 1}</span><div><b>${esc(a.name)}</b><span>${esc(a.q)}</span></div>${covered ? `<span class="chip ${list.length ? 'info' : 'good'}">${list.length} open</span>` : '<span class="chip neutral">Later</span>'}<span class="area-chev" aria-hidden="true"></span></summary><div class="area-body">${body}${a.id === 'measurement' && epw ? `<a class="area-link" href="#analytics/${ch.ep}">See the ${esc(ch.name)} endpoint in the Data Fox ${I.arrow}</a>` : ''}</div></details>`;
    }).join('');
    const cs = c.cfg.campaigns.filter(x => x.platform === id);
    const oppCamps = new Set(op.open.map(r => r.campaign).filter(Boolean).join(', ').split(', '));
    const rowsC = cs.map(x => ({ x, w: GF.campWindow(c.data, x.id, Rn, O) })).sort((a, b) => b.w.spend - a.w.spend);
    const po = c.cfg.platformOnly;
    const camp = `<div class="tbl-wrap"><table><thead><tr><th>Campaign</th><th class="r">Spend ${om('observed')}</th><th class="r">Clicks</th>${po ? `<th class="r">${esc(ch.name)} conversions</th>` : '<th class="r">Last click</th><th class="r">Linear</th><th class="r">Platform claims</th>'}<th class="r">${e ? 'ROAS' : 'CPL'} (${rule === 'lc' ? 'last click' : rule === 'lin' ? 'linear' : 'claimed'})</th></tr></thead><tbody>${rowsC.map(({ x, w }) => {
      const k = e ? (w[rule] * c.cfg.aov) / Math.max(1, w.spend) : w.spend / Math.max(0.01, w[rule]);
      const flag = oppCamps.has(x.name) || oppCamps.has(GF.short(x.name));
      return `<tr><td>${flag ? '<span class="foxdot" style="background:var(--warn);display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:6px" title="Has an open opportunity"></span>' : ''}${esc(x.name)}<small class="pdesc">${esc(x.type)}${x.status && x.status !== 'ENABLED' ? ' · ' + esc(x.status.toLowerCase()) : ''}</small></td><td class="r">${m(w.spend, c)}</td><td class="r">${n0(w.clicks)}</td>${po ? `<td class="r">${n0(w.plat)}</td>` : `<td class="r">${n0(w.lc)}</td><td class="r">${n0(w.lin)}</td><td class="r">${n0(w.plat)}</td>`}<td class="r"><b>${w[rule] < 0.5 ? '—' : kpiFmt(c, k)}</b></td></tr>`;
    }).join('')}</tbody></table></div>`;
    return `<div class="page" style="${foxVars('paid')}">
      <a href="#paid" style="font-size:15px;font-weight:500;text-decoration:none">← Paid Media Fox</a>
      <div class="ph"><div><h1>${esc(ch.name)} <span style="color:var(--muted);font-weight:500">· ${esc(ch.kind)}</span></h1><p>Optimization opportunities within ${esc(ch.name)}, across the four optimization areas. You make every change; we verify it in the ${esc(ch.name)} change history.</p></div><span class="aside">${asOf()}</span></div>
      <div class="filters" role="group" aria-label="Channel">${tabs}<span style="flex:1"></span><span class="rulepick" style="margin:0"><label for="rule">Rule</label><select id="rule" class="select">${ruleOpts(c).map(([k, l]) => `<option value="${k}" ${k === rule ? 'selected' : ''}>${l[0].toUpperCase() + l.slice(1)}</option>`).join('')}</select></span>${rangeSeg()}</div>
      ${statusStrip(c)}
      ${kpis}
      ${id === 'gads' ? readinessSection(c) : ''}
      <section class="sec"><div class="sec-head"><div class="lead"><span class="eyebrow">Optimization areas</span><span>${op.open.length} open opportunit${op.open.length === 1 ? 'y' : 'ies'}${op.value ? `, worth about +${m(op.value, c)}/day` : ''}. Every rule is a draft until our media lead signs it off.</span></div></div>${(() => { const fx = activeRecs(c).filter(r => r.platform === id && (r.fox === 'analytics' || r.fox === 'engineer')); const mh = op.held.filter(h => h.area !== 'setup'); if (!fx.length && !mh.length) return ''; return `<div class="callout" style="margin:0 0 14px"><b>Measurement first.</b> ${fx.length ? `${fx.length} open tracking fix${fx.length === 1 ? '' : 'es'} affect${fx.length === 1 ? 's' : ''} ${esc(ch.name)}: ${fx.map(r => `<a href="#recs" data-goto="${r.id}">${esc(r.title)}</a>`).join(', ')}. ` : ''}${mh.map(h => esc(h.title) + '. ').join('')}They’re handled by the <a href="#analytics/${ch.ep}">Data Fox</a> and the <a href="#engineer">Engineer Fox</a>, and come first in All actions.</div>`; })()}<div class="areas">${areas}</div></section>
      <section class="sec"><div class="sec-head"><div class="lead"><span class="eyebrow">Campaigns</span><span>${perCap(c)}. ${c.cfg.convNoun[0].toUpperCase() + c.cfg.convNoun.slice(1)} under each rule, so you can see when a verdict depends on the rule.</span></div></div>${camp}</section>
      ${footnote()}</div>`;
  }
