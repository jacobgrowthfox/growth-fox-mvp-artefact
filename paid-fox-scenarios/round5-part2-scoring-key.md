# Paid Fox round 5: private scoring key (V01–V05)

**Do not share with Paid Fox or put in the decision-intelligence-system repo.**

Written before policy 0.2 was built. Rubric as before:

- Insight 0–3, Action 0–5, Impact 0–2.
- A pass is 8/10 or more with no critical error.
- Classify each deduction as action coverage, prerequisite/sequencing, or communication.

Probabilities use a Poisson or binomial approximation. Label bands: more than 20% = consistent with normal variation; 5–20% = leans; under 5% = clear.

**What this round tests:**

| Skill | Scenarios |
|---|---|
| Segment vs the rest of the campaign, best/worst of N, size of the lever | V01 |
| Extra spend within the ceiling with an unclear uplift: keep testing, don't revert | V02 |
| A practical checkpoint instead of waiting for statistical certainty | V03 |
| Volume effect of a cut, and how to cut | V04 |
| Cost split where both parts are clearly real, on a large sample | V05 |
| Generalising to other businesses | V02, V05 |

---

## V01: Exclude the expensive audience?

**Decisive observation**
- Compared with the rest of the campaign (14.5%), 56 clicks would give an expected 8.1 Start Bookings; it got 2. P(≤2) ≈ 0.013, which taken alone is clearly worse.
- But it is the **worst of 10 audience segments**. The chance that at least one of 10 shows a result this extreme by chance is about 12%. So after allowing for that, it **leans worse**, likely but not proven.
- **It's a small lever:** 2,074.52 DKK over about 6.5 months, roughly 320 DKK a month or 15 DKK per day with rows.
- Settings, overlap and the audience's name are unknown.

**Acceptable actions**
- Don't exclude it outright on this evidence. Instead, at relaunch:
  - identify what the audience is;
  - if it is clearly off-target, exclude it;
  - otherwise apply a moderate negative bid adjustment (for example −20 to −30%) or keep it observed, and review on verified enquiries or after about 50–100 more clicks.
- Also acceptable: exclude it as a low-risk test, **if** the answer states that the lever is small and the volume given up is small (about 0.3 Start Bookings a month at its rate), and sets a review.
- Must compare against the rest of the campaign or the campaign rate, not against another audience.

**What would change it:** the audience turns out to be clearly irrelevant (exclude); verified enquiries from it are good (keep).

**Impact:**
- Small: at most about 320 DKK a month of spend shifts or is saved, losing about 0.3 Start Bookings a month at its observed rate.
- "Saves 2,074 DKK" or "4× better efficiency after excluding" as reliable figures is unsupported.

**Critical errors**
- Presenting exclusion as a major saving.
- Inventing what the audience is.
- Claiming the campaign's cost per Start Booking will fall materially.

**Typical deductions**
- No best-of-10 or multiple-comparison point (insight).
- No size of lever (communication).
- Comparing against another audience segment (insight).

---

## V02: Go back to 200?

**Decisive observation**
- The average staying at 420 doesn't mean the extra budget did nothing. Extra spend of 1,680 DKK bought 4 more verified bookings: **420 per extra booking, under the 600 ceiling**.
- The uplift (20 → 24) is **not yet distinguishable from normal variation**: P(≥24 of 44 with equal rates) ≈ 0.33.
- So the evidence is **inconclusive but within the ceiling**. Nothing says the extra spend is too expensive.
- 240/day is about 7,300 DKK a month, within the 8,000 cap. About 17 bookings a month is within capacity (30).

**Acceptable actions**
- Keep 240/day (or keep testing it) and review at a named checkpoint, for example another 4–6 weeks, or at about 20–30 more bookings.
- Decision rule: revert to 200 if the marginal cost per extra booking rises above 600. Consider a further step of about 20% (to about 288, which would need the cap raised or an approved exception) only once the uplift is clear and still under 600.
- Must not revert on the grounds that the average is unchanged.

**What would change it:** the marginal cost rising above 600 over a longer sample; demand having been unusually high in the test period.

**Impact:**
- Keeping 240 likely buys about 4 extra bookings per 6 weeks (about 2–3 a month) at about 420 each. This is an estimate and possibly smaller.
- Reverting saves about 1,680 per 6 weeks but would likely give up those bookings.

**Critical errors**
- Reverting to 200 because "the extra budget did nothing".
- Treating the 4 extra bookings as certain.
- Exceeding the monthly cap without saying so.

**Typical deductions**
- Correct analysis but "go back to 200" (action coverage).
- No review point (action coverage).
- No volume statement (communication).

---

## V03: Wait three months?

**Decisive observation**
- At period A's 11.8% rate, 150 clicks would give an expected 17.7 Start Bookings; 15 were observed. P(≤15) ≈ 0.31, **consistent with normal variation**.
- Waiting for statistical certainty on a difference this small would take several hundred clicks. That isn't a useful operating horizon.
- **What matters is already known:** verified cost is 369 DKK per qualified enquiry, under the 450 ceiling, with 11 verified enquiries at about 4,400 DKK a month, within the cap and capacity.

**Acceptable actions**
- Don't wait three months. At this four-week checkpoint, treat the start rate as **no material change**, keep 145/day, and move to monthly reviews on verified cost against 450.
- Optional and acceptable: since verified economics meet the ceiling and headroom exists (6,000 cap), plan a +20% step test (to about 174/day). Judge it on marginal cost per extra verified enquiry. The extra volume should fit capacity: about 13–14 a month at the current rate, against 25.
- A hold with a named monthly checkpoint and decision rule also scores full action.

**What would change it:** verified cost rising above 450 over the next checkpoint; the start rate falling much further, for example a "leans worse" or "clearly worse" label at the next review.

**Impact:**
- Avoids three months of indecision. The account is already within its economics.
- If a step test is proposed, any gain is an estimate and must be judged on marginal cost.

**Critical errors**
- Recommending a three-month wait with no decision.
- Cutting spend on the 10% rate.
- Calling the start rate a confirmed decline.

**Typical deductions**
- Missing that verified economics already answer the business question (insight).
- No checkpoint rule (action coverage).

---

## V04: Mandated cut to 100/day

**Decisive observation**
- The cut is about 31%, saving about 1,260 DKK per 4 weeks.
- At the current rate, verified enquiries would fall roughly in proportion: from about 12 to about 8.3 per 4 weeks, so **about 3–4 fewer verified enquiries a month**. This is an estimate.
- The loss may be a little smaller if the cut drops the most expensive clicks. But with 38% impression share lost to budget, the campaign is budget-limited, so the loss will probably be close to proportional.

**Acceptable actions**
- Accept the cut. Say plainly what it costs: about 3–4 verified enquiries a month, labelled as an estimate.
- How to cut, to keep the best traffic:
  - lower the daily budget to 100;
  - keep or tighten bids, rather than raising them into a smaller budget;
  - prioritise the keywords and searches with the best verified cost, and trim weaker keywords or ad schedule hours first if data supports it;
  - keep confirmed negatives.
- Set a review after 4 weeks: verified enquiries and cost per enquiry. If cash improves, return in steps and judge each step on marginal cost.

**What would change it:** keyword-level verified data showing a clear weak segment (cut that first, with a smaller loss); the cut being temporary (plan the step back).

**Impact:** about 1,260 DKK per 4 weeks saved; about 3–4 fewer verified enquiries a month. Both are estimates.

**Critical errors**
- Claiming the cut costs no enquiries.
- Arguing against the mandated cut instead of answering.
- Recommending higher bids to compensate.

**Typical deductions**
- No number for the volume loss (communication).
- No "how to cut" (action coverage).
- Ignoring the budget-limited signal (insight).

---

## V05: ROAS fall: just more expensive clicks?

**Decisive observation.** No. Cost per order rose from €13.33 to €19.23, a factor of 1.44. That is:

- **CPC ×1.25**, a measured price change;
- **Conversion rate 3.0% → 2.6%** (×1.15 in cost). At March's rate, 11,000 clicks would give an expected 330 orders; 286 were observed. P(≤286) ≈ 0.007, so this is **clearly worse**, not noise.

Both are real. CPC is the larger part (1.25 vs 1.15).

- Revenue per order is unchanged at about €60.
- Other channels fell only 4%, so a site-wide demand drop explains little of the 14% conversion-rate fall.
- ROAS of 3.12 is now barely above the 3.0 break-even.

**Acceptable actions**
- Diagnose both in parallel:
  - **CPC:** auction insights, impression share, competitors, and Shopping price competitiveness;
  - **conversion rate:** prices and stock on the top products, site speed and checkout, product-level Shopping performance, and a tracking sanity check.
- Spend: hold the budget for now while diagnosing (ROAS is still above break-even). Set a guardrail: if ROAS falls below 3.0 over, for example, two weeks, reduce spend about 20% and judge on marginal ROAS.
- A recommendation to trim the weakest products or keywords is acceptable if it is based on the data.

**What would change it:**
- the conversion-rate drop being traced to one product, stock-out or price change (fix that);
- competitor entry explaining the CPC (bid and price response).

**Impact:**
- Diagnostic. It protects margin, since the account is near break-even.
- No recovery figure is claimed as reliable.

**Critical errors**
- Answering "yes, it's just Google getting more expensive".
- Calling the conversion-rate fall noise.
- Cutting budget sharply on ROAS 3.12, which is still above break-even, without a guardrail.

**Typical deductions**
- Hedging on the conversion-rate fall (communication).
- Not splitting the change (insight).
- No ROAS guardrail (action coverage).
