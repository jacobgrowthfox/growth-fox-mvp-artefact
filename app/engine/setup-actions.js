  /* ---------- Campaign & account setup: pilot actions (decision-intelligence records cand-*) ----------
     Two layers, both reusable across accounts:
       1. Observations: one record per fact, each with its scope (historical metric, setting effective in the window,
          latest settings snapshot, business input), its source and dates, and a status (observed, derived, inferred, unknown).
       2. Action rules: each reads observations and resolves its prerequisites (dependencies.yaml) to satisfied, unsatisfied
          or unknown. An unsatisfied or unknown required prerequisite holds the action and names the check that would clear it.
     Account specifics (IDs, maturity, thresholds, brand terms, verified facts) come from cfg.account, never from here.
     Maturity only sets priority. Draft thresholds, to validate with the media lead. No AI: every value comes from code. */
  const SETUP_PILOT = {
    signal: { minDays: 3 },                       // days with more conversions than clicks before the signal is suspect
    delivery: { maxIs: 0.5, minGapDays: 7 },      // impression share below 50% = limited; runs of 7+ days without data are listed
    weekday: { minIsolated: 2 },                  // 2+ isolated days without data on the same weekday = a weekday gap
    budget: { minLostShare: 0.1 },                // the budget test is only considered with 10%+ of eligible impressions lost to budget
    rank: { minLostShare: 0.3 },                  // the bid review is only considered with 30%+ lost to rank (derived)
    // Words that describe the kind of help, not the service itself (dropped before matching negatives to services)
    generic: ['therapy', 'therapist', 'therapists', 'counseling', 'counselling', 'counselor', 'counsellor', 'treatment', 'and', '&', 'the', 'of', 'for'],
    // Priority: maturity stage → kind of action → score band (higher first). Prerequisites, not maturity, decide whether an action can proceed.
    priority: { establish_baseline: { signal: 4.65e8, gap: 4.55e8, negatives: 4.45e8, brand: 4.35e8, share: 4.25e8, data: 2.6e8, after: -1e9 } }, // after: an action whose prerequisites aren't met yet goes below every action that can be done now
    records: {
      verify: 'cand-verify-conversion-signal', diagnose: 'cand-diagnose-limited-delivery', negative: 'cand-correct-unintended-negative',
      waste: 'cand-tighten-wasteful-search-coverage', bid: 'cand-adjust-binding-bid-constraint', budget: 'cand-test-budget-increase', brand: 'cand-restore-brand-routing',
    },
  };
  const SCOPE_LABEL = { historical_metric: 'Historical metric', effective_setting: 'Setting in effect during the period', latest_snapshot: 'Latest settings snapshot', business_input: 'Business input' };

  // Everything the rules need about one account and one window, as observation records. Returns null without real data.
  function setupObservations(cfg, fromT, toT, profile) {
    const R = REAL[cfg.id];
    if (!cfg.real || !R || !isFinite(fromT) || !isFinite(toT) || toT < fromT) return null;
    const f0 = new Date(fromT), nDays = Math.round((toT - fromT) / DAY) + 1, win = { from: isoD(fromT), to: isoD(toT), tz: (cfg.account && cfg.account.timeZone) || null };
    const dateAt = k => new Date(f0.getFullYear(), f0.getMonth(), f0.getDate() + k); // DST-safe
    const src = (doc, cols, extra) => Object.assign({ export: doc, columns: cols }, extra || {});
    const obs = [], add = o => { obs.push(o); return o; };
    // Account-level day series: a day "has data" when any campaign has a row for it. The export holds only days with activity.
    const days = [];
    for (let k = 0; k < nDays; k++) {
      const d = dateAt(k), key = isoD(d.getTime()), x = { t: d.getTime(), key, row: false, cost: 0, clicks: 0, conv: 0, imp: 0, elig: 0, lost: 0, camps: {} };
      for (const c of cfg.campaigns) { const v = (R.byDay[c.id] || {})[key]; if (!v) continue; x.row = true; x.camps[c.id] = v; for (const f of ['cost', 'clicks', 'conv', 'imp', 'elig', 'lost']) x[f] += v[f] || 0; }
      days.push(x);
    }
    const withRow = days.filter(d => d.row), sum = (list, f) => list.reduce((s, d) => s + d[f], 0);
    const active = cfg.campaigns.filter(c => withRow.some(d => d.camps[c.id]));
    const main = active.slice().sort((a, b) => sum(withRow.filter(d => d.camps[b.id]), 'cost') - sum(withRow.filter(d => d.camps[a.id]), 'cost'))[0] || null;
    const T = { cost: sum(withRow, 'cost'), clicks: sum(withRow, 'clicks'), conv: sum(withRow, 'conv'), imp: sum(withRow, 'imp'), elig: sum(withRow, 'elig'), lost: sum(withRow, 'lost') };

    // Coverage: runs of days without data, and isolated days without data (data on both neighbours) grouped by weekday
    const runs = []; let st = null;
    days.forEach((d, i) => { if (!d.row && st == null) st = i; if ((d.row || i === days.length - 1) && st != null) { const end = d.row ? i - 1 : i; runs.push({ a: days[st], b: days[end], n: end - st + 1 }); st = null; } });
    const isolated = days.filter((d, i) => !d.row && i > 0 && i < days.length - 1 && days[i - 1].row && days[i + 1].row && days[i - 1].cost > 0 && days[i + 1].cost > 0);
    const byWd = {}; for (const d of isolated) { const w = new Date(d.t).getDay(); (byWd[w] = byWd[w] || []).push(d); }
    const wdGap = Object.entries(byWd).filter(([, l]) => l.length >= SETUP_PILOT.weekday.minIsolated).sort((a, b) => b[1].length - a[1].length)[0] || null;
    add({ id: 'coverage', definition: 'delivery_coverage@1', scope: 'historical_metric', window: win, status: 'observed', entity: { level: 'account' },
      value: { days: nDays, withRow: withRow.length, noRow: nDays - withRow.length, runs, isolated, weekdayGap: wdGap ? { weekday: +wdGap[0], days: wdGap[1] } : null },
      coverage: { noRowMeaning: 'unknown' }, source: src('daily-<year>', ['d (one row per campaign and day with activity)']),
      limits: ['The export only holds days with activity, so a day without data may be a day without delivery or a day the export missed.'] });
    // Impression share split (budget loss from the export, rank loss derived)
    if (T.elig > 0) add({ id: 'share', definition: 'impression_share_split@1', scope: 'historical_metric', window: win, status: 'derived', entity: main ? { level: 'campaign', id: main.id, name: main.name } : { level: 'account' },
      value: { is: T.imp / T.elig, budget: T.lost / T.elig, rank: Math.max(0, (T.elig - T.imp - T.lost) / T.elig), imp: T.imp, elig: T.elig, lost: T.lost },
      source: src('daily-<year>', ['imp', 'elig', 'lost'], { formula: 'rank = (elig − imp − lost) ÷ elig' }), limits: ['Eligible impressions are derived from impression share; Google reports shares under 10% as a bound, not an exact value.'] });
    // Monthly spend ceilings → budget inferred from the 2× daily overdelivery cap
    const months = {}; for (const d of withRow) { const k = d.key.slice(0, 7), o = months[k] = months[k] || { key: k, max: 0, cost: 0, n: 0, elig: 0, lost: 0, imp: 0 }; o.max = Math.max(o.max, d.cost); o.cost += d.cost; o.n++; o.elig += d.elig; o.lost += d.lost; o.imp += d.imp; }
    const mList = Object.values(months).sort((a, b) => a.key < b.key ? -1 : 1), steps = [];
    for (let i = 1; i < mList.length; i++) if (mList[i - 1].max > 0 && mList[i].max >= 1.6 * mList[i - 1].max) steps.push({ from: mList[i - 1], to: mList[i] });
    add({ id: 'ceiling', definition: 'spend_ceiling@1', scope: 'historical_metric', window: win, status: 'inferred', entity: main ? { level: 'campaign', id: main.id, name: main.name } : { level: 'account' },
      value: { months: mList, steps }, source: src('daily-<year>', ['cost'], { formula: 'implied daily budget ≈ highest daily spend in the month ÷ 2' }), limits: ['Google can spend up to twice the daily budget on one day; the dated budget itself is not in the data.'] });
    // Conversion signal: days with more conversions than clicks, and the span they cover
    const over = withRow.filter(d => d.conv > d.clicks && d.conv > 0);
    let span = null;
    if (over.length) {
      // The densest cluster of such days (gaps of up to 7 days), so one stray day elsewhere doesn't stretch the span
      const cl = []; for (const d of over) { const last = cl[cl.length - 1]; if (last && d.t - last[last.length - 1].t <= 7 * DAY) last.push(d); else cl.push([d]); }
      const best = cl.slice().sort((x, y) => y.reduce((s, d) => s + d.conv, 0) - x.reduce((s, d) => s + d.conv, 0))[0];
      const a = days.findIndex(d => d.key === best[0].key), b = days.findIndex(d => d.key === best[best.length - 1].key);
      let a2 = a; while (a2 > 0 && days[a2 - 1].row && days[a2 - 1].conv > 0 && days[a2 - 1].conv >= 0.5 * days[a2 - 1].clicks) a2--; // include the run-up day(s) with a similar ratio
      const inS = days.slice(a2, b + 1).filter(d => d.row), out = withRow.filter(d => d.t < days[a2].t || d.t > days[b].t);
      span = { a: days[a2], b: days[b], clicks: sum(inS, 'clicks'), conv: sum(inS, 'conv'), cost: sum(inS, 'cost'), outClicks: sum(out, 'clicks'), outConv: sum(out, 'conv'), outCost: sum(out, 'cost') };
    }
    add({ id: 'signal', definition: 'conv_exceeds_clicks@1', scope: 'historical_metric', window: win, status: 'observed', entity: main ? { level: 'campaign', id: main.id, name: main.name } : { level: 'account' },
      value: { days: over, span, total: T }, source: src('daily-<year>', ['conv', 'clicks', 'cost']), limits: ['Conversions are Google Ads’ own count, dated by click; which conversion action produced them is not in the data.'] });
    // Settings: latest snapshot only. Nothing effective during the window is recorded.
    const S = R.settings, snap = S && S.snapshotDate ? S.snapshotDate : null;
    add({ id: 'conversionActions', definition: 'conversion_actions@1', scope: 'latest_snapshot', asOf: snap, status: S && S.has && S.has.conversions ? 'observed' : 'unknown',
      value: S && S.conversionActions ? S.conversionActions : null, source: src('settings-now', ['conversionActions']), limits: ['Not in the export yet.'] });
    add({ id: 'windowSettings', definition: 'settings_in_window@1', scope: 'effective_setting', window: win, status: 'unknown', value: null,
      source: src('settings-now', [], { note: 'one snapshot, no history' }), limits: ['Budget, bid strategy, targets, schedule and negatives in effect during the period are not recorded.'] });
    // Negatives vs services the business offers (latest snapshot × profile)
    const services = profile && profile.answered('services') ? profile.fields.services.value : null;
    const markets = profile && profile.answered('markets') ? profile.fields.markets.value.map(m => m.name.toLowerCase()) : [];
    const sing = w => w.length > 3 && w.endsWith('s') ? w.slice(0, -1) : w, words = s => String(s).toLowerCase().split(/[^\p{L}\p{N}&]+/u).filter(Boolean);
    let blocked = null;
    if (S && services) {
      const camps = S.campaigns.filter(c => c.channel === 'SEARCH'), cn = id => (S.campaigns.find(c => c.id === id) || { name: id }).name;
      const negs = S.campaignNegatives.filter(n => n.status !== 'REMOVED').map(n => ({ text: n.text, level: 'Campaign', campaign: n.campaign, match: null }))
        .concat(S.keywords.filter(k => k.negative && k.status !== 'REMOVED').map(k => ({ text: k.text, level: 'Ad group', campaign: k.campaign, match: k.match })));
      blocked = [];
      for (const sv of services) {
        const core = words(sv.name).filter(w => !SETUP_PILOT.generic.includes(w)).map(sing);
        if (!core.length) continue;
        // A negative blocks the service when, without generic words and market names, nothing but the service's own words is left
        const hits = negs.filter(n => camps.some(c => c.id === n.campaign) && (() => { const rest = words(n.text).filter(w => !SETUP_PILOT.generic.includes(w) && !markets.includes(w)).map(sing); return rest.length > 0 && rest.every(w => core.includes(w)); })());
        const paused = S.keywords.filter(k => !k.negative && k.status === 'PAUSED' && words(k.text).map(sing).some(w => core.includes(w)));
        if (hits.length) blocked.push({ service: sv.name, priority: sv.priority, hits: hits.map(h => Object.assign({ campaignName: cn(h.campaign) }, h)), paused: paused.map(k => k.text) });
      }
    }
    add({ id: 'negatives', definition: 'negatives_block_services@1', scope: 'latest_snapshot', asOf: snap, status: blocked ? 'observed' : 'unknown', value: blocked,
      source: src('settings-now + profile/business', ['campaignNegatives.text', 'keywords[negative].text, match', 'profile.services']), limits: ['The match type of campaign negatives is not in the export.', 'Whether these negatives were in place during the period is not recorded.'] });
    // Brand: negatives that contain a brand term, and whether any enabled campaign could still serve brand searches
    const brand = ((cfg.account && cfg.account.brandTerms) || [cfg.name]).map(b => String(b).toLowerCase());
    let brandObs = null;
    if (S) {
      const has = t => brand.some(b => String(t).toLowerCase().includes(b));
      const bn = S.campaignNegatives.filter(n => n.status !== 'REMOVED' && has(n.text)).map(n => ({ text: n.text, level: 'Campaign', campaign: n.campaign }))
        .concat(S.keywords.filter(k => k.negative && k.status !== 'REMOVED' && has(k.text)).map(k => ({ text: k.text, level: 'Ad group', campaign: k.campaign, match: k.match })));
      const enabled = S.campaigns.filter(c => c.status === 'ENABLED'), dest = enabled.filter(c => !bn.some(n => n.campaign === c.id && n.level === 'Campaign'));
      brandObs = { terms: brand, negatives: bn.map(n => Object.assign({ campaignName: (S.campaigns.find(c => c.id === n.campaign) || { name: n.campaign }).name }, n)), enabled: enabled.map(c => c.name), destinations: dest.map(c => c.name), others: S.campaigns.filter(c => c.status !== 'ENABLED').map(c => `${c.name} (${String(c.status).toLowerCase()})`) };
    }
    add({ id: 'brand', definition: 'brand_exclusion@1', scope: 'latest_snapshot', asOf: snap, status: brandObs ? 'observed' : 'unknown', value: brandObs,
      source: src('settings-now', ['campaignNegatives.text', 'keywords[negative].text', 'campaigns.status']), limits: ['The match type of campaign negatives is not in the export.'] });
    // Search terms: the export only carries a rolling window; say whether it overlaps the picked period
    add({ id: 'terms', definition: 'search_terms_cover_window@1', scope: 'historical_metric', window: win, status: 'unknown', value: { exportWindow: 'last_28d', dataThrough: cfg.dataThrough, rows: cfg.searchTerms.length, overlaps: cfg.dataThrough ? isoD(new Date(cfg.dataThrough + 'T12:00:00').getTime() - 27 * DAY) <= win.to : false },
      source: src('terms', ['term', 'campaign', 'cost', 'clicks']), limits: ['Search terms for the picked period are not in the export.'] });
    // Business inputs the rules need (from the account config and the profile)
    const A = cfg.account || {}, th = A.thresholds || {};
    add({ id: 'business', definition: 'business_inputs@1', scope: 'business_input', status: 'observed', value: {
      objective: profile && profile.answered('objectives') ? profile.fields.objectives.value : null, customerValue: profile && profile.answered('customerValue') ? profile.fields.customerValue.value.amount : null,
      acceptableCost: th.acceptableCostPerQualifiedEnquiry ?? null, budgetCap: th.approvedMonthlyBudget ?? null, brandPolicy: (A.policies || {}).paidBrand ?? null,
      verifiedSignal: (A.verified || {}).conversionSignal ?? null, wasteChecked: (A.verified || {}).searchTermsReviewed ?? null }, source: src('account config + profile/business', []) });
    return { win, days, main, T, obs, get: id => obs.find(o => o.id === id), snap };
  }

  // The pilot actions for one account and window, as recommendations the existing cards render.
  // Returns { recs, suppress }. An action whose prerequisites aren't met carries `after` (the steps that come first, linked to their
  // action where there is one) and ranks below every action that can be done now. suppress lists existing checks it takes over.
  function setupActions(cfg, fromT, toT, profile) {
    const O = setupObservations(cfg, fromT, toT, profile);
    if (!O || !O.main) return { recs: [], suppress: [], observations: O ? O.obs : [] };
    const A = cfg.account || {}, stage = A.maturity || 'establish_baseline', P = SETUP_PILOT.priority[stage] || SETUP_PILOT.priority.establish_baseline;
    const per = spanTxt(fromT, toT), snapTxt = O.snap ? `Settings as of ${dFmt(new Date(O.snap + 'T12:00:00').getTime(), true)}` : 'Latest settings';
    const pc = v => `${Math.round(v * 100)}%`, kr = v => money(v, cfg), N = cfg.convNoun || 'conversions', camp = O.main.name, wkd = d => new Date(d.t).toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
    const d1 = d => dFmt(d.t, false), dY = d => dFmt(d.t, true), wdName = w => ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][w];
    const recs = [], suppress = [], key = `${O.win.from}_${O.win.to}`;
    // An observation as the card's "Evidence used" line: scope, what, source and dates, status
    const ev = (o, what) => ({ scope: o.scope, scopeLabel: SCOPE_LABEL[o.scope], what, source: [o.source.export, (o.source.columns || []).join(', ')].filter(Boolean).join(' · ') + (o.source.formula ? ` · ${o.source.formula}` : ''),
      dates: o.window ? spanTxt(new Date(o.window.from + 'T12:00:00').getTime(), new Date(o.window.to + 'T12:00:00').getTime()) : o.asOf ? `as of ${dFmt(new Date(o.asOf + 'T12:00:00').getTime(), true)}` : '—', status: o.status, limits: o.limits || [] });
    const pre = (label, state, why, check) => ({ label, state, why, check });
    const mk = (o) => recs.push(Object.assign({ fox: 'paid', platform: 'gads', agent: 'setup-pilot', kind: 'setup', area: 'setup', unit: 'none', valuePerDay: 0, spendChangedPerDay: 0, effort: 'low', minutes: 15,
      confidence: 'investigate', owner: 'You', verifyDays: 14, labels: { spend: null, conv: null }, draft: true, bet: false, intent: 'corrective', checkNote: 'Campaign & account setup pilot',
      campaign: camp, prereqs: [], evidence: { cols: [], rows: [], money: [], rules: [], verdict: '' } }, o, { doneKey: o.id.replace(`-${key}`, '') }));

    const B = O.get('business').value, sig = O.get('signal').value, share = O.get('share'), cov = O.get('coverage').value, ceil = O.get('ceiling').value;
    // Shared prerequisite: is the conversion signal verified? (satisfied only by recorded evidence in the account config)
    const sigSuspect = sig.days.length >= SETUP_PILOT.signal.minDays;
    const sigState = B.verifiedSignal ? pre('Conversion signal verified', 'satisfied', `Verified ${B.verifiedSignal.on || ''}${B.verifiedSignal.note ? `: ${B.verifiedSignal.note}` : ''}.`)
      : Object.assign(pre('Conversion signal verified', sigSuspect ? 'unsatisfied' : 'unknown', sigSuspect ? `On ${sig.days.length} days in the period ${camp} recorded more ${N} than clicks.` : 'The conversion action behind the counts isn’t in our data.', 'Verify the campaign’s conversion signal'),
        { step: { text: 'Verify the conversion signal', rec: `pilot-signal-${O.main.id}-${key}` } });
    const costState = B.acceptableCost ? pre('Acceptable cost per qualified enquiry', 'satisfied', `${kr(B.acceptableCost)}.`) : Object.assign(pre('Acceptable cost per qualified enquiry', 'unknown', `Not set${B.customerValue ? ` (a new customer is worth ${kr(B.customerValue)}, which isn’t the same as an acceptable cost per enquiry)` : ''}.`, 'Agree an acceptable cost per qualified enquiry with the business'),
      { step: { text: 'Agree an acceptable cost per qualified enquiry', who: 'answer from the business' } });

    // 1. Verify the conversion signal (cand-verify-conversion-signal)
    if (sigSuspect || (O.get('conversionActions').status === 'unknown' && share && share.value.budget >= SETUP_PILOT.budget.minLostShare)) {
      const s = sig.span, cpaAll = sig.total.conv ? sig.total.cost / sig.total.conv : null, cpaOut = s && s.outConv ? s.outCost / s.outConv : null;
      const top = sig.days.slice().sort((a, b) => b.conv / Math.max(1, b.clicks) - a.conv / Math.max(1, a.clicks)).slice(0, 2);
      mk({ id: `pilot-signal-${O.main.id}-${key}`, record: SETUP_PILOT.records.verify, headline: 'Check that Google Ads counts real enquiries before trusting the results', score: P.signal, minutes: 30, asOf: per,
        title: sigSuspect ? `${camp} recorded more ${N} than clicks on ${sig.days.length} days: verify the conversion signal before trusting cost per ${cfg.convNounOne || 'conversion'}` : `Verify which conversion ${camp} counts before judging its cost per ${cfg.convNounOne || 'conversion'}`,
        observe: sigSuspect && s ? `Over ${spanTxt(s.a.t, s.b.t)}, ${camp} recorded ${Math.round(s.conv)} ${N} from ${Math.round(s.clicks)} clicks. In the whole period ${N} exceeded clicks on ${sig.days.length} days (e.g. ${top.map(d => `${d1(d)}: ${Math.round(d.clicks)} clicks, ${Math.round(d.conv)} ${N}`).join('; ')}). That span holds ${pc(s.conv / Math.max(1, sig.total.conv))} of the period’s ${Math.round(sig.total.conv)} ${N}, so the period’s cost per ${cfg.convNounOne} of ${kr(cpaAll)} compares with ${cpaOut ? kr(cpaOut) : '—'} for the rest of the period. Which conversion action produced these counts isn’t in our data.`
          : `The conversion actions this campaign counts aren’t in our data, and a budget or bid decision would rely on its cost per ${cfg.convNounOne}.`,
        means: `More ${N} than clicks usually means the campaign counted something other than one enquiry per person: a page view, a tag firing twice, or a conversion set to count every event. Until it’s checked, cost per ${cfg.convNounOne} for this period can’t be trusted, and budget or bid changes shouldn’t rely on it.`,
        action: `In Google Ads, note which conversion actions were primary for ${camp}, with their category and count setting, and download ${N} by conversion action for ${per}. Then submit one test booking on the site and confirm it records once, against the action the campaign bids on. Treat cost per ${cfg.convNounOne} for this period as unverified until then.`,
        expect: 'A confirmed conversion action, or a named tracking or goal fix before the campaign runs again.',
        success: 'A test booking records once, against the primary action, and the period’s counts are explained by conversion action.',
        rule: `Pilot record ${SETUP_PILOT.records.verify}. Fires when a campaign records more conversions than clicks on ${SETUP_PILOT.signal.minDays}+ days in the period, or when a budget or bid decision would rely on an unverified conversion action. It is a prerequisite for the budget and bid actions.`,
        impactTxt: { k: 'Impact', imp: 'To look into', sub: 'reliable cost per enquiry first' },
        observations: [ev(O.get('signal'), sigSuspect && s ? `${sig.days.length} days with more ${N} than clicks; ${spanTxt(s.a.t, s.b.t)}: ${Math.round(s.conv)} ${N} from ${Math.round(s.clicks)} clicks` : 'No days with more conversions than clicks'),
          ev(O.get('conversionActions'), O.get('conversionActions').status === 'unknown' ? 'Conversion actions and goals: unknown (not exported)' : `${O.get('conversionActions').value.length} conversion actions`),
          ev(O.get('windowSettings'), 'Campaign goal settings during the period: unknown'),
          ev(O.get('business'), `Goal: ${(B.objective || ['not set']).join(', ')}; acceptable cost per qualified enquiry: ${B.acceptableCost ? kr(B.acceptableCost) : 'not set'}`)],
        prereqs: [], unlocks: ['Test more budget', 'Adjust a bid target or cap'],
        evidence: { cols: ['Day', 'Clicks', N[0].toUpperCase() + N.slice(1), 'Cost'], rows: sig.days.map(d => [new Date(d.t), d.clicks, d.conv, d.cost]), money: [3], rules: [], verdict: `${camp}, ${per}. Google Ads conversions (daily export).` } });
    }

    // 2a. Delivery gaps (cand-diagnose-limited-delivery). A parallel check: independent of the conversion signal.
    const longRuns = cov.runs.filter(r => r.n >= SETUP_PILOT.delivery.minGapDays && r.a.t > fromT && r.b.t < toT);
    const tail = cov.runs.find(r => r.b.t === O.days[O.days.length - 1].t);
    if (cov.weekdayGap || longRuns.length) {
      const g = cov.weekdayGap, wd = g ? wdName(g.weekday) : null, same = g ? O.days.filter(d => new Date(d.t).getDay() === g.weekday && d.row && d.cost > 0) : [];
      const neigh = g ? g.days.flatMap(d => { const i = O.days.findIndex(x => x.key === d.key); return [O.days[i - 1], O.days[i + 1]]; }) : [];
      const lo = neigh.length ? Math.min(...neigh.map(d => d.cost)) : 0, hi = neigh.length ? Math.max(...neigh.map(d => d.cost)) : 0, avg = same.length ? same.reduce((s, d) => s + d.cost, 0) / same.length : 0;
      const runTxt = cov.runs.filter(r => !(g && r.n === 1 && g.days.some(d => d.key === r.a.key))).map(r => r.n === 1 ? dY(r.a) : `${d1(r.a)} – ${dY(r.b)} (${r.n} days)`).join('; ');
      mk({ id: `pilot-gap-${O.main.id}-${key}`, record: SETUP_PILOT.records.diagnose, headline: g ? `Find out why ads stopped showing on ${wd}s` : 'Find out why ads stopped showing for weeks at a time', score: P.gap, minutes: 20, asOf: per,
        title: g ? `${camp} has no recorded delivery on ${g.days.length} ${wd}s, while the days around them spent normally` : `${camp} has ${longRuns.length} stretch${longRuns.length === 1 ? '' : 'es'} of a week or more without recorded delivery`,
        observe: (g ? `No delivery is recorded on ${g.days.map(wkd).join(' and ')}, while the ${wd === 'Saturday' ? 'Fridays and Sundays' : 'days'} around them spent ${kr(lo)}–${kr(hi)}. ${wd}s with delivery in the period averaged ${kr(avg)}. ` : '')
          + `${O.days.length - cov.withRow} of ${O.days.length} days in the period have no data${runTxt ? ` (${runTxt})` : ''}. Our data can’t tell “no delivery” from a day the export missed, and the ad schedule and status in effect then aren’t recorded.`,
        means: g ? `Isolated gaps on the same weekday point to an ad schedule or status change, not to demand. If it wasn’t intended, the campaign is missing a day of the week it used to serve.` : 'Long gaps usually mean the campaign was paused or ran out of budget, but they can also be missing export days.',
        action: `Check the Google Ads change history for ${g ? spanTxt(g.days[0].t - 7 * DAY, g.days[g.days.length - 1].t) : per} for ad schedule, status or budget edits (change history only goes back about two years), and check the current ad schedule.${g ? ` Ask the business whether ${wd}s should run.` : ''} If days were excluded by mistake, remove the exclusion before the campaign runs again.`,
        expect: 'A named cause for each gap (schedule, status, budget or missing export days), and a schedule that matches when the business wants to be found.',
        success: 'The cause of each gap is recorded, and the next run delivers on every intended day.',
        rule: `Pilot record ${SETUP_PILOT.records.diagnose}. Fires on ${SETUP_PILOT.weekday.minIsolated}+ days without data on the same weekday whose neighbours both spent, or on gaps of ${SETUP_PILOT.delivery.minGapDays}+ days inside the period. Runs in parallel with the conversion check.`,
        impactTxt: { k: 'Impact', imp: 'To look into', sub: g ? `${wd}s averaged ${kr(avg)}` : 'cause unknown' },
        observations: [ev(O.get('coverage'), `${cov.withRow} of ${O.days.length} days with data${g ? `; ${wd}s without data: ${g.days.map(d1).join(', ')}` : ''}`), ev(O.get('windowSettings'), 'Ad schedule and status during the period: unknown'),
          ev(O.get('business'), `Intended schedule: ${(A.policies || {}).schedule || 'not stated'}`)],
        prereqs: [pre('Campaign intended to serve in the period', (A.policies || {}).schedule ? 'satisfied' : 'unknown', (A.policies || {}).schedule ? A.policies.schedule : 'The intended schedule isn’t recorded. The check can still run.', 'Ask the business'),
          pre('Conversion signal verified', 'independent', 'Not needed: this check is about schedule, status and gaps in recorded delivery.')],
        evidence: { cols: ['Day', 'Data', 'Spend', 'Impressions'], rows: (g ? g.days.flatMap(d => { const i = O.days.findIndex(x => x.key === d.key); return [O.days[i - 1], d, O.days[i + 1]]; }) : []).map(d => [new Date(d.t), d.row ? 'Yes' : 'No data', d.row ? d.cost : '—', d.row ? d.imp : '—']).concat(longRuns.map(r => [new Date(r.a.t), `No data for ${r.n} days, to ${dY(r.b)}`, '—', '—'])), money: [2], rules: [],
          verdict: `${camp}, ${per}. Days without data are listed as “No data”, not as zero.${tail ? ` No data from ${dY(tail.a)} to the end of the period.` : ''}` } });
    }

    // 2b. Limited impression share (cand-diagnose-limited-delivery), with the budget vs rank split and inferred budget
    const sh = share ? share.value : null;
    if (sh && sh.is < SETUP_PILOT.delivery.maxIs) {
      const stepTxt = ceil.steps.length ? ceil.steps.map(s => `about ${kr(Math.round(s.from.max / 2 / 10) * 10)} to about ${kr(Math.round(s.to.max / 2 / 10) * 10)} a day in ${new Date(s.to.key + '-15T12:00:00').toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}`).join(', ') : null;
      mk({ id: `pilot-share-${O.main.id}-${key}`, record: SETUP_PILOT.records.diagnose, headline: `Find out why ads showed for only ${sh.is > 0 && sh.is < 0.5 ? `1 in ${Math.round(1 / sh.is)}` : pc(sh.is) + ' of'} searches they could have appeared in`, score: P.share, minutes: 20, asOf: per,
        title: `${camp} showed for ${pc(sh.is)} of eligible searches: it lost about ${pc(sh.rank)} to ad rank and ${pc(sh.budget)} to budget`,
        observe: `Over ${per} the campaign was eligible for ${Math.round(sh.elig).toLocaleString('en')} search impressions and got ${Math.round(sh.imp).toLocaleString('en')}. It lost ${pc(sh.budget)} to budget and about ${pc(sh.rank)} to ad rank (derived).${stepTxt ? ` Highest daily spend per month suggests the daily budget went from ${stepTxt} (inferred: the dated budget isn’t recorded).` : ''} The bid strategy and any target in effect during the period aren’t recorded.`,
        means: `Most of the missed searches went to ad rank, not budget. Rank loss alone doesn’t show a bid setting is to blame: ad relevance, landing page and competition also set rank. Budget loss matters only once cost per ${cfg.convNounOne} is trusted.`,
        action: `Hold budget and bid targets for now. Confirm the current bid strategy and any campaign-level target CPA or bid cap in Google Ads, and agree an approved monthly budget and an acceptable cost per qualified enquiry with the business. Reassess budget against rank after about four weeks of running with a verified conversion signal.`,
        expect: 'A named constraint (budget, a bid setting, or rank from relevance or competition) before any budget or bid change.',
        success: 'The current strategy, targets and caps are recorded, and an acceptable cost per qualified enquiry is agreed.',
        rule: `Pilot record ${SETUP_PILOT.records.diagnose}. Fires when a search campaign showed for under ${pc(SETUP_PILOT.delivery.maxIs)} of eligible impressions over the period. Rank loss is derived as eligible − impressions − lost to budget.`,
        impactTxt: { k: 'Impact', imp: 'To look into', sub: 'no change supported yet' },
        observations: [ev(share, `Impression share ${pc(sh.is)}; lost to budget ${pc(sh.budget)}; lost to rank ≈${pc(sh.rank)}`), ev(O.get('ceiling'), stepTxt ? `Implied daily budget ${stepTxt}` : 'No step change in daily spend ceilings'),
          ev(O.get('windowSettings'), 'Bid strategy, targets and budget during the period: unknown')].concat(O.snap ? [{ scope: 'latest_snapshot', scopeLabel: SCOPE_LABEL.latest_snapshot, what: (() => { const c = (REAL[cfg.id].settings.campaigns.find(x => x.id === O.main.id) || {}); return `${String(c.bidding || 'unknown').toLowerCase().replace(/_/g, ' ')}, ${c.budget ? kr(c.budget) + ' a day' : 'budget unknown'}; campaign-level target CPA not exported`; })(), source: 'settings-now · campaigns.bidding, budget', dates: `as of ${dFmt(new Date(O.snap + 'T12:00:00').getTime(), true)}`, status: 'observed', limits: [] }] : []),
        prereqs: [sigState, costState],
        evidence: { cols: ['Month', 'Days with data', 'Spend', 'Highest day', 'Impr. share', 'Lost to budget', 'Lost to rank (derived)'], rows: ceil.months.map(mo => [new Date(mo.key + '-15T12:00:00').toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }), mo.n, mo.cost, mo.max, mo.elig ? pc(mo.imp / mo.elig) : '—', mo.elig ? pc(mo.lost / mo.elig) : '—', mo.elig ? pc(Math.max(0, mo.elig - mo.imp - mo.lost) / mo.elig) : '—']), money: [2, 3], rules: [], verdict: `${camp}, ${per}. Impression share from the daily export; rank loss derived.` } });
    }

    // 3. Negatives that block services the business offers (cand-correct-unintended-negative). Latest snapshot.
    const neg = O.get('negatives').value;
    if (neg && neg.length) {
      const pri = neg.filter(b => b.priority), all = neg.flatMap(b => b.hits);
      mk({ id: `pilot-negatives-${key}`, record: SETUP_PILOT.records.negative, headline: `Decide whether to advertise ${(l => l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1] : l[0])(neg.map(b => b.service.replace(/ therapy$/i, '').replace(/^[A-Z](?=[a-z])/, ch => ch.toLowerCase())))}${neg.every(b => / therapy$/i.test(b.service) || /^emdr$/i.test(b.service)) ? ' therapy' : ''}`, score: P.negatives, minutes: 15, asOf: snapTxt, needs: ['services'],
        title: `Negative keywords block searches for ${neg.length} service${neg.length === 1 ? '' : 's'} you offer${pri.length ? `, including ${pri.length} priority service${pri.length === 1 ? '' : 's'}` : ''}`,
        observe: `${neg.map(b => `${b.service}${b.priority ? ' (priority)' : ''}: ${b.hits.slice(0, 3).map(h => `“${h.text}”`).join(', ')}${b.hits.length > 3 ? ` and ${b.hits.length - 3} more` : ''}${b.paused.length ? `; ${b.paused.length} matching keyword${b.paused.length === 1 ? ' is' : 's are'} paused` : ''}`).join('. ')}. These are the settings as of the latest snapshot; whether they were in place during ${per} isn’t recorded. The match type of campaign negatives isn’t in our data.`,
        means: 'A negative stops the campaign showing for searches that contain it. If the business wants these services found, the negatives are blocking demand it can serve. They may also be deliberate, for example if that work goes elsewhere or there’s no capacity.',
        action: `Confirm with the business which of these services the campaign should advertise. For each one it should, remove or narrow the blocking negative at the narrowest scope it applies to (check other campaigns and shared lists first), and re-enable or add matching keywords. Keep the others as deliberate exclusions.`,
        expect: 'Each listed negative is either confirmed as deliberate or corrected before the campaign runs again.',
        success: 'Representative searches for the services the business wants advertised can show ads; deliberate exclusions stay in place.',
        rule: `Pilot record ${SETUP_PILOT.records.negative}. A negative in an enabled search campaign blocks a service when, without generic words (therapy, counselling…) and market names, only that service’s words are left. Services come from the business profile.`,
        impactTxt: { k: 'Impact', imp: 'To look into', sub: 'eligibility for wanted searches' },
        observations: [ev(O.get('negatives'), `${all.length} negative${all.length === 1 ? '' : 's'} match ${neg.length} service${neg.length === 1 ? '' : 's'} in the profile`), ev(O.get('windowSettings'), 'Negatives in effect during the period: unknown'),
          { scope: 'business_input', scopeLabel: SCOPE_LABEL.business_input, what: `Services: ${neg.map(b => b.service + (b.priority ? ' (priority)' : '')).join(', ')}`, source: 'profile/business · services', dates: '—', status: 'observed', limits: [] }],
        prereqs: [pre('The business intends the campaign to serve these searches', 'unknown', 'The profile lists the services, but not whether they should be advertised here or whether the exclusions are deliberate.', 'Confirm with the business')],
        evidence: { cols: ['Service', 'Negative', 'Level', 'Match type', 'Campaign'], rows: neg.flatMap(b => b.hits.map(h => [b.service + (b.priority ? ' (priority)' : ''), h.text, h.level, h.match ? h.match.toLowerCase() : 'not in data', h.campaignName])), money: [], rules: [], verdict: `${snapTxt}, and the business profile.` } });
    }

    // 4. Brand routing (cand-restore-brand-routing). Latest snapshot.
    const br = O.get('brand').value;
    if (br && br.negatives.length && !br.destinations.length) {
      const policy = B.brandPolicy;
      mk({ id: `pilot-brand-${key}`, record: SETUP_PILOT.records.brand, headline: `Decide whether to show ads when people search for ${cfg.name}`, score: policy === 'no_paid_brand' ? P.after : P.brand, minutes: 15, asOf: snapTxt,
        title: `Searches for ${cfg.name} can’t show an ad: ${br.negatives.map(n => `“${n.text}”`).slice(0, 2).join(' and ')} ${br.negatives.length === 1 ? 'is' : 'are'} excluded and no other campaign is enabled`,
        observe: `${br.negatives.map(n => `“${n.text}” (${n.level.toLowerCase()} negative${n.match ? `, ${n.match.toLowerCase()}` : ', match type not in data'}) in ${n.campaignName}`).join('; ')}. ${br.enabled.length ? `${br.enabled.join(', ')} ${br.enabled.length === 1 ? 'is' : 'are'} the only enabled campaign${br.enabled.length === 1 ? '' : 's'}` : 'No campaign is enabled'}${br.others.length ? `; ${br.others.join(', ')}` : ''}. These are the latest settings; brand routing during ${per} isn’t recorded.`,
        means: 'Nobody searching for the business by name can see a paid ad. That can be a deliberate choice (organic results may already capture those searches), or a gap if competitors bid on the name.',
        action: `Confirm the business’s policy on paid brand searches, and check organic results and competitor ads for “${br.terms[0]}”. If paid brand coverage is wanted, test exact brand keywords in a dedicated campaign and keep the brand exclusion only on non-brand campaigns. Check that the new campaign can serve before changing other routing.`,
        expect: 'A recorded paid-brand policy, and routing that matches it.',
        success: 'Representative brand searches route as the policy intends; non-brand coverage is unchanged.',
        rule: `Pilot record ${SETUP_PILOT.records.brand}. Fires when a brand term from the account config is negative in an enabled campaign and no enabled campaign is left to serve brand searches.`,
        impactTxt: { k: 'Impact', imp: 'To look into', sub: 'brand policy first' },
        observations: [ev(O.get('brand'), `Brand terms ${br.terms.map(t => `“${t}”`).join(', ')}: ${br.negatives.length} negative${br.negatives.length === 1 ? '' : 's'}, ${br.destinations.length} eligible destination${br.destinations.length === 1 ? '' : 's'}`),
          ev(O.get('business'), `Paid-brand policy: ${policy || 'not stated'}`)],
        prereqs: [pre('Paid-brand policy confirmed', policy ? 'satisfied' : 'unknown', policy ? `Policy: ${policy}.` : 'Not stated in the account config.', 'Confirm with the business'),
          pre('An eligible brand destination', 'unsatisfied', 'No enabled campaign can serve brand searches.', 'Diagnose delivery for the intended destination')],
        evidence: { cols: ['Negative', 'Level', 'Match type', 'Campaign'], rows: br.negatives.map(n => [n.text, n.level, n.match ? n.match.toLowerCase() : 'not in data', n.campaignName]), money: [], rules: [], verdict: `${snapTxt}.` } });
    }

    // 5. Budget increase (cand-test-budget-increase): considered only with material budget loss, held by its prerequisites
    if (sh && sh.budget >= SETUP_PILOT.budget.minLostShare) {
      const waste = B.wasteChecked ? pre('Material query waste ruled out', 'satisfied', B.wasteChecked) : Object.assign(pre('Material query waste ruled out', 'unknown', 'Search terms for this period aren’t in our data.', 'Review search terms for the period'), { step: { text: 'Add and review the period’s search terms', rec: `pilot-terms-${key}` } });
      const cap = B.budgetCap ? pre('Approved budget headroom', 'satisfied', `${kr(B.budgetCap)} a month.`) : Object.assign(pre('Approved budget headroom', 'unknown', 'No approved budget cap is recorded.', 'Agree an approved budget cap with the business'), { step: { text: 'Agree a monthly budget cap', who: 'answer from the business' } });
      const ps = [sigState, costState, cap, waste], blocking = ps.filter(p => p.state !== 'satisfied');
      mk({ id: `pilot-budget-${O.main.id}-${key}`, record: SETUP_PILOT.records.budget, headline: blocking.length ? 'Test a bigger budget, once the results can be trusted' : 'Test a bigger budget', score: blocking.length ? P.after + 2 : P.share, minutes: 5, asOf: per, intent: 'growth', confidence: blocking.length ? 'investigate' : 'moderate',
        title: `Test more budget for ${camp}`,
        observe: `${camp} lost ${pc(sh.budget)} of eligible search impressions to budget over ${per}, and about ${pc(sh.rank)} to ad rank.`,
        means: 'More budget only helps if the extra enquiries are worth what they cost, and if rank loss or wasted queries aren’t the bigger limit.',
        action: `${blocking.length ? 'Once the steps above are done, test' : 'Test'} one budget increase within the approved cap, and compare marginal cost per qualified enquiry with the agreed ceiling after the conversion lag. Keep the budget as it is until then.`,
        expect: 'A budget decision based on verified economics.', success: 'Marginal cost per qualified enquiry stays under the agreed ceiling.',
        rule: `Pilot record ${SETUP_PILOT.records.budget}. Considered when ${pc(SETUP_PILOT.budget.minLostShare)}+ of eligible impressions are lost to budget. Required first: a verified conversion signal, an acceptable cost and an approved cap; confirmed waste is addressed before an increase.`,
        impactTxt: { k: 'Impact', imp: blocking.length ? 'To look into' : 'Room to grow', sub: blocking.length ? `after ${blocking.length} step${blocking.length === 1 ? '' : 's'}` : 'test within the cap' },
        observations: [ev(share, `Lost to budget ${pc(sh.budget)}; lost to rank ≈${pc(sh.rank)}`), ev(O.get('windowSettings'), 'Daily budget during the period: unknown (inferred only)')], prereqs: ps,
        after: blocking.length ? blocking.map(p => p.step || { text: p.check || p.label }) : null,
        evidence: { cols: [], rows: [], money: [], rules: [], verdict: `${camp}, ${per}.` } });
      if (blocking.length) suppress.push('pm.1.setup.search_budget_limited'); // the period finding says “room to grow”; this action, placed after its steps, takes over that decision
    }

    // 6. Bid constraint (cand-adjust-binding-bid-constraint): considered with heavy rank loss, deferred without a confirmed binding setting
    if (sh && sh.rank >= SETUP_PILOT.rank.minLostShare) {
      const S = REAL[cfg.id].settings, c = S ? S.campaigns.find(x => x.id === O.main.id) : null, known = !!(S && S.has && S.has.bidCaps);
      const bind = pre('A binding target or cap is confirmed', 'unknown', known ? 'No cap or floor in the latest settings; the target in effect during the period isn’t recorded.' : 'Campaign-level target CPA and bid caps aren’t in the export, and the setting in effect during the period isn’t recorded.', 'Check the strategy, target and caps in Google Ads');
      bind.step = { text: 'Confirm the bid strategy, target and caps', rec: `pilot-share-${O.main.id}-${key}` };
      const ps = [bind, sigState, costState], blocking = ps.filter(p => p.state !== 'satisfied');
      mk({ id: `pilot-bid-${O.main.id}-${key}`, record: SETUP_PILOT.records.bid, headline: 'Change bidding only if a setting is holding ads back', score: blocking.length ? P.after + 1 : P.share, minutes: 10, asOf: per, intent: 'growth',
        title: `Adjust a bid target or cap on ${camp}`,
        observe: `About ${pc(sh.rank)} of eligible search impressions were lost to ad rank over ${per}. ${c ? `Latest settings: ${String(c.bidding).toLowerCase().replace(/_/g, ' ')}.` : ''}`,
        means: 'Rank loss alone doesn’t establish a binding bid setting; relevance, landing page and competition also set rank.',
        action: `${blocking.length ? 'Once the steps above confirm a binding target or cap, test' : 'Test'} one adjustment to it, against recent verified results and the business’s limits. If none is confirmed, leave bidding as it is.`,
        expect: 'A bid change only where a binding setting is confirmed.', success: 'Delivery improves without breaching the agreed cost ceiling.',
        rule: `Pilot record ${SETUP_PILOT.records.bid}. Considered when ${pc(SETUP_PILOT.rank.minLostShare)}+ of eligible impressions are lost to rank (derived). Required first: a confirmed binding setting and a verified conversion signal.`,
        impactTxt: { k: 'Impact', imp: 'To look into', sub: blocking.length ? `after ${blocking.length} step${blocking.length === 1 ? '' : 's'}` : 'test one change' }, observations: [ev(share, `Lost to rank ≈${pc(sh.rank)}`), ev(O.get('windowSettings'), 'Bid strategy and target during the period: unknown')], prereqs: ps,
        after: blocking.length ? blocking.map(p => p.step || { text: p.check || p.label }) : null,
        evidence: { cols: [], rows: [], money: [], rules: [], verdict: `${camp}, ${per}.` } });
    }

    // 7. Search terms for the period (cand-tighten-wasteful-search-coverage needs them): a data step while they're missing
    const tm = O.get('terms').value;
    if (!tm.overlaps) mk({ id: `pilot-terms-${key}`, record: SETUP_PILOT.records.waste, headline: 'We’ll add the searches people used in this period (nothing for you to do)', score: P.data, minutes: 0, asOf: per, owner: 'GrowthFox team', confidence: 'certain', agent: 'baseline',
      title: `Add search terms for ${per} to the Google Ads export`,
      observe: `The export only carries search terms for the last 28 days (to ${cfg.dataThrough ? dFmt(new Date(cfg.dataThrough + 'T12:00:00').getTime(), true) : 'the latest day'}), so wasted queries in ${per} can’t be checked. ${cfg.searchTerms.length ? `The latest 28 days include ${cfg.searchTerms.slice(0, 3).map(t => `“${t.term}”`).join(', ')}; names of people or places may be your own team or practice, so they need confirming before any exclusion.` : ''}`,
      means: 'Without the period’s search terms, irrelevant spend can’t be confirmed or ruled out, and the budget decision waits on it.',
      action: 'Our team adds search terms (by campaign, ad group, match type and month) for the account’s analysis period to the daily BigQuery export. Nothing to change in Google Ads.',
      expect: 'Search terms for the picked period in the export.', success: 'The waste check runs for the picked period.',
      rule: `Pilot record ${SETUP_PILOT.records.waste} needs the period’s search terms; never inferred from zero conversions alone.`,
      impactTxt: { k: 'Baseline step', imp: 'Unlocks a check', sub: 'search-term waste' },
      observations: [ev(O.get('terms'), `Export window: last 28 days to ${cfg.dataThrough || '—'}; doesn’t overlap the period`)], prereqs: [],
      evidence: { cols: [], rows: [], money: [], rules: [], verdict: 'Google Ads export (BigQuery), terms.' } });

    const ids = new Set(recs.map(r => r.id));
    for (const r of recs) for (const p of (r.after || []).concat(r.prereqs || [])) { const st = p.step || p; if (st.rec && !ids.has(st.rec)) delete st.rec; }
    return { recs, suppress, observations: O.obs };
  }
