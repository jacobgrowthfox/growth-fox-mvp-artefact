  /* ---------- Spend & optimization checks (house policy 0.2, decision-intelligence-system policy-pilot) ----------
     Deterministic checks on real-client data: cost split (click price vs outcomes per click) and segment checks
     against the rest of the campaign, adjusted for picking the best/worst of N. Labels and thresholds match
     policy/thresholds.yaml: p < 0.05 clear, < 0.20 leans, otherwise consistent with normal variation. */
  const SC_LABELS = { clear: 0.05, leans: 0.20 };
  function scPoisCdf(l, k) { if (k < 0) return 0; let t = Math.exp(-l), s = t; for (let i = 1; i <= k; i++) { t *= l / i; s += t; } return Math.min(1, s); }
  function scCountP(expected, observed) {
    return observed >= expected ? { p: 1 - scPoisCdf(expected, Math.floor(observed) - 1), up: true } : { p: scPoisCdf(expected, Math.ceil(observed)), up: false };
  }
  function scLabel(p, dir) { return p < SC_LABELS.clear ? `clearly ${dir}` : p < SC_LABELS.leans ? `leans ${dir}` : 'consistent with normal variation'; }
  function scTone(label) { return label.startsWith('clearly worse') ? 'bad' : label.startsWith('leans worse') ? 'warn' : label.includes('better') ? 'good' : 'neutral'; }
  function scSum(days, keys) { const o = { cost: 0, clicks: 0, conv: 0 }; for (const k of keys) { const d = days[k]; if (d) { o.cost += d.cost; o.clicks += d.clicks; o.conv += d.conv; } } return o; }

  function spendChecks(c) {
    const R = typeof REAL !== 'undefined' && REAL[c.cfg.id];
    if (!c.cfg.real || !R) return null;
    const out = { split: null, segments: [] };
    // Cost split: the last 28 days with rows against the 90 days with rows before them, all campaigns combined.
    const all = {};
    for (const days of Object.values(R.byDay)) for (const [d, v] of Object.entries(days)) { const o = all[d] = all[d] || { cost: 0, clicks: 0, conv: 0 }; o.cost += v.cost; o.clicks += v.clicks; o.conv += v.conv; }
    const active = Object.keys(all).filter(d => all[d].cost > 0).sort();
    if (active.length >= 60) {
      const recentK = active.slice(-28), baseK = active.slice(-118, -28);
      const b = scSum(all, baseK), o = scSum(all, recentK);
      if (b.clicks && o.clicks && b.conv) {
        const cpcF = (o.cost / o.clicks) / (b.cost / b.clicks), exp = o.clicks * b.conv / b.clicks, t = scCountP(exp, o.conv);
        const label = scLabel(t.p, t.up ? 'better' : 'worse'), rateF = o.conv ? (b.conv / b.clicks) / (o.conv / o.clicks) : null;
        const rateReal = label.startsWith('clearly');
        out.split = { from: recentK[0], to: recentK[recentK.length - 1], baseFrom: baseK[0], baseTo: baseK[baseK.length - 1], cpcF, rateF, exp, obs: o.conv, p: t.p, label,
          verdict: rateReal ? `Both parts are established; the larger is ${Math.abs(Math.log(cpcF)) >= Math.abs(Math.log(rateF || 1)) ? 'click price' : 'outcomes per click'}.`
            : Math.abs(Math.log(cpcF)) > 0.05 ? 'Click price is established (a measured price); the outcomes-per-click part is not, so treat click price as the main explained cause.'
              : 'Click price barely moved, so it is ruled out; the outcomes-per-click part is not established.' };
      }
    }
    // Segments: each device or audience against the rest of its campaign, adjusted for how many were compared.
    for (const [cid, types] of Object.entries(R.seg || {})) {
      const camp = scSum(all, Object.keys(R.byDay[cid] || {}).length ? Object.keys(R.byDay[cid]) : []);
      const cDays = R.byDay[cid] || {}, ct = { cost: 0, clicks: 0, conv: 0 };
      for (const v of Object.values(cDays)) { ct.cost += v.cost; ct.clicks += v.clicks; ct.conv += v.conv; }
      for (const [type, vals] of Object.entries(types)) {
        if (type === 'country') continue;
        const list = Object.entries(vals).map(([val, s]) => ({ val, label: s.label, ...scSum(s.days, Object.keys(s.days)), days: Object.values(s.days).filter(d => d.cost > 0).length })).filter(x => x.clicks >= 15);
        const n = list.length;
        for (const s of list) {
          const restClicks = ct.clicks - s.clicks, restConv = ct.conv - s.conv;
          if (restClicks <= 0 || restConv <= 0) continue;
          const exp = s.clicks * restConv / restClicks, t = scCountP(exp, s.conv), pAdj = 1 - Math.pow(1 - t.p, Math.max(n, 1));
          const dir = t.up ? 'better' : 'worse', label = scLabel(pAdj, dir), share = ct.cost ? s.cost / ct.cost : 0;
          out.segments.push({ type, name: s.label || s.val, val: s.val, clicks: s.clicks, conv: s.conv, cost: s.cost, exp, p: t.p, pAdj, n, label, single: scLabel(t.p, dir), share, perDay: s.days ? s.cost / s.days : 0 });
        }
      }
      void camp;
    }
    out.segments.sort((a, b) => a.pAdj - b.pAdj);
    return out;
  }

  function spendChecksSection(c) {
    const r = spendChecks(c);
    if (!r) return '';
    const n1 = v => (Math.round(v * 10) / 10).toLocaleString('en-GB');
    const pct = v => `${Math.round(v * 100)}%`;
    const chip = l => `<span class="chip ${scTone(l)}">${esc(l)}</span>`;
    const split = r.split ? `<div class="callout" style="margin:0 0 14px"><b>Cost split, ${esc(r.split.from)} – ${esc(r.split.to)} vs the 90 active days before.</b> Click price ×${r.split.cpcF.toFixed(2)} (measured price)${r.split.rateF ? `; ${esc(c.cfg.convNoun || 'conversions')} per click contribute ×${r.split.rateF.toFixed(2)}` : ''}. Expected ${n1(r.split.exp)}, observed ${n1(r.split.obs)} (p = ${r.split.p.toFixed(2)}) ${chip(r.split.label)}. ${esc(r.split.verdict)}</div>` : '';
    const rows = r.segments.slice(0, 8).map(s => `<tr><td>${esc(s.type === 'device' ? s.name.charAt(0) + s.name.slice(1).toLowerCase() : 'Audience ' + s.name)}<small class="pdesc">${s.type} · picked from ${s.n}</small></td><td class="r">${n0(s.clicks)}</td><td class="r">${n1(s.conv)}</td><td class="r">${n1(s.exp)}</td><td class="r">${s.p.toFixed(3)}</td><td class="r">${s.pAdj.toFixed(2)}</td><td>${chip(s.label)}</td><td class="r">${pct(s.share)}${s.share < 0.10 ? '<small class="pdesc">small lever</small>' : ''}</td></tr>`).join('');
    const table = rows ? `<div class="tablewrap"><table><thead><tr><th>Segment vs rest of campaign</th><th class="r">Clicks</th><th class="r">Observed</th><th class="r">Expected</th><th class="r">p alone</th><th class="r">p adjusted</th><th>Label (adjusted)</th><th class="r">Share of spend</th></tr></thead><tbody>${rows}</tbody></table></div>` : '<div class="empty">Not enough segment data (15+ clicks) to compare.</div>';
    return `<section class="sec" aria-label="Spend checks"><div class="sec-head"><div class="lead"><span class="eyebrow">Spend &amp; optimization checks · policy 0.2</span><span>Computed in code, not by AI. Each segment is compared with the rest of its campaign, and the label allows for picking the best or worst of several. Labels: p &lt; 0.05 clear, &lt; 0.20 leans, otherwise consistent with normal variation. Counts are recorded ${esc(c.cfg.convNoun || 'conversions')}, not verified enquiries. Spend-level decisions also use the incremental (marginal cost vs ceiling), stop-rule and checkpoint checks once a ceiling is agreed.</span></div></div>${split}${table}</section>`;
  }

  // Policy-based actions for the Spend & optimization area on the Google Ads page.
  function spendPolicyActions(c) {
    const r = spendChecks(c);
    if (!r) return '';
    const items = [];
    const nm = s => s.type === 'device' ? s.name.charAt(0) + s.name.slice(1).toLowerCase() : 'Audience ' + s.name;
    if (r.split) {
      const s = r.split, cpcUp = s.cpcF > 1.05, rateWorse = s.label.includes('worse');
      if (cpcUp || rateWorse) items.push({
        head: cpcUp && !s.label.startsWith('clearly') ? `Look into the ${Math.round((s.cpcF - 1) * 100)}% rise in click price first` : rateWorse && s.label.startsWith('clearly') ? 'Fix the fall in booking starts per click' : 'Check what changed in cost per booking start',
        ins: `Click price ×${s.cpcF.toFixed(2)}; booking starts per click ${s.label} (p = ${s.p.toFixed(2)}). ${s.verdict}`,
        act: cpcUp ? 'Review bids, bid strategy and auction pressure for the period; hold spend until the cause is known. Check the booking flow only if the per-click part becomes clear.' : 'Check the booking flow, landing page and tracking; hold spend meanwhile.',
        imp: 'To look into', sub: 'diagnostic' });
    }
    for (const s of r.segments.filter(x => x.label.includes('worse')).slice(0, 3)) {
      const clear = s.label.startsWith('clearly');
      items.push({
        head: clear ? `Lower bids on ${nm(s)}` : `Don’t exclude ${nm(s)} yet`,
        ins: `${n0(s.clicks)} clicks, ${(Math.round(s.conv * 10) / 10)} observed vs ${s.exp.toFixed(1)} expected against the rest of the campaign. ${s.single} on its own; ${s.label} after allowing for ${s.n} segments compared. ${s.share < 0.10 ? `Small lever: ${Math.round(s.share * 100)}% of spend.` : ''}`,
        act: clear ? 'Apply a −20 to −30% bid adjustment (exclude only if it is clearly off-target); review after about 50–100 more clicks.' : 'Identify the segment and keep it. Review at the 28-day checkpoint; if still not clear, treat it as no material difference.',
        imp: clear ? `~${Math.round(s.share * 100)}% of spend` : 'Hold', sub: clear ? 'affected spend' : 'review in 28 days' });
    }
    const flat = r.segments.filter(x => !x.label.includes('worse') && !x.label.includes('better')).length;
    if (!items.length) return `<div class="area-checked">Policy 0.2 checks: nothing beyond normal variation${flat ? ` across ${flat} segments` : ''}.</div>`;
    return `<div class="area-checked" style="margin-top:10px"><b>Policy 0.2 checks</b> (computed in code; booking starts, not verified enquiries)${flat ? ` · ${flat} other segment${flat === 1 ? '' : 's'} consistent with normal variation` : ''}</div><ol class="actlist oppl">${items.map(x => `<li><div class="opp"><span class="t opp-hd">${esc(x.head)}</span><div class="opp-sub"><span class="opp-k2">Insight</span><span>${esc(x.ins)}</span></div><div class="opp-sub"><span class="opp-k2">Action</span><span>${esc(x.act)}</span></div><div class="s"><span>Policy 0.2</span></div></div><div class="imp inv">${esc(x.imp)}<small>${esc(x.sub)}</small></div></li>`).join('')}</ol>`;
  }
