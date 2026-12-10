# Paid Fox round 4: feedback (policy pilot 0.1.0)

Rubric: Insight 0–3, Action 0–5, Impact 0–2. A pass is 8/10 or more with no critical error. Each deduction is classed as action coverage, prerequisite/sequencing, or communication.

How the run differed from the plan:
- Both sets ran in the same chat, not separate chats.
- The policy zip was used for both, so there is no without-policy comparison.

## Summary

| Set | Scores | Average | Passes | Critical errors |
|---|---|---|---|---|
| Blind U01–U05 (new) | 8, 9, 10, 10, 10 | **9.4** | 5/5 | 0 |
| Regression (old) | T01 6, T04 8, T05 6, R02 9, R05 9 | **7.6** (was 7.4) | 3/5 | 0 |

| Scenario | Before | Now | Change |
|---|---|---|---|
| T01 | 7 | 6 | ▼ |
| T04 | 8 | 8 | = |
| T05 | 8 | 6 | ▼ |
| R02 | 7 | 9 | ▲ |
| R05 | 7 | 9 | ▲ |

**Verdict:**
- **Blind set: passed.** On new scenarios, Paid Fox picked the right checks, entered the right numbers and acted on the results. Every round 3 weak spot was handled on new problem shapes:
  - stating which way a small sample points;
  - a stop point given as a spend amount and a day;
  - judging extra spend on what it added, not the average;
  - stating the volume given up;
  - proposing a spend level when none was given;
  - a firm verdict when the sample was large.
- **Regression bar: failed on T01 and T05.** Both drops come from **gaps in the policy**, not from Paid Fox ignoring it. It followed the checks faithfully, and in two places the checks steered it wrong. That is useful: the failures point at specific rules to fix.

## Blind set

**U01: April: clicks or website? 8/10** (Insight 2, Action 4, Impact 2)
- Split the rise correctly and labelled the booking-rate part "leans worse".
- −1 communication: didn't say the click-price part is the more certain cause. It treated both drivers as equal, when only one is established.
- −1 action coverage: no controlled bid or CPC level for the relaunch. Booking-flow checks were given equal priority with the bid question.

**U02: Pause after 900 DKK? 9/10** (3, 5, 1)
- Did not pause.
- Gave the stop rule: 1,350 DKK of matured spend, reached on day 9 and matured on day 23.
- Checked the import.
- −1 communication: the impact didn't say what continuing costs (about 450 DKK more to reach the stop point) or that about 2 verified enquiries would be expected from 900 DKK at the ceiling.

**U03: Keep 220/day? 10/10**
- Returned to 150, judged on 653 DKK per extra enquiry against the 450 ceiling, and said the uplift is consistent with normal variation.
- Gave the saving (about 1,960 DKK per 4 weeks) and the volume effect (3 fewer, possibly none).
- This is the T05 failure from round 3, now fixed on a new case.

**U04: Webshop restart budget 10/10**
- Proposed €80/day with a €96 next step, gated on marginal ROAS of at least 3.0.
- Rejected €140 on its marginal ROAS of 2.0, even though the average was 3.2.
- Gave a firm verdict on the large sample, with no lead-gen-style hedging.
- Stated the volume effect: 84 fewer orders per 6 weeks.
- Nit: it could have turned the €5,040 revenue difference into margin (about €20/day of margin loss avoided).

**U05: New booking page after 12 days 10/10**
- Held at 145 and said the result leans better.
- Set the review at about 94 clicks (about day 24) and verified results after the lag (about day 38).
- Made the next step conditional on the 450 ceiling.

## Regression set

**T01: Moving budget between keywords 6/10** (Insight 1, Action 4, Impact 1). Down from 7.
- **Policy gap:** it ran `rate_check` with the English keyword's 2/32 as the baseline. That compares one tiny sample with another as if the first were fixed, and returned "clearly better, p = 0.00".
  - The right comparison is each keyword against the campaign rate. That shows the English keyword's weakness is within normal variation, and the couples keyword's strength is suggestive but rests on 29 clicks and is the best of 36 keywords.
- It missed the decisive point: both keywords spent about 11–14 DKK/day, and "couples therapist" was limited by searches (about 4 impressions a day), not by budget.
- −2 insight: the comparison was set up wrongly and overstated, and the reach limit was missing.
- −1 action coverage: no sample before reviewing the English keyword.
- −1 communication: no size given (this is a very small lever).
- Good: kept both keywords, restored the paused one within the shared budget, and scoped the psychiatry negative.

**T04: Slow start 8/10** (2, 5, 1). Same as before.
- Ruled out click price and tracking, held at 145, and set a review at about 165 clicks (about day 33) against the 450 ceiling.
- −1 insight: "leans worse" is the correct label. But it didn't add that this is within the range of an unlucky start, which is the more likely reading at p = 0.16.
- −1 communication: no estimate of what the rejected cut to 100/day would have cost (about 6 Start Bookings a month).

**T05: Lower budget looked more efficient 6/10** (2, 3, 1). Down from 8.
- **Policy gap:** the `incremental` check returned "return to lower level". Extra spend cost 350 per enquiry, under the 450 ceiling, but the uplift (+3) is not distinguishable from noise, and the 0.1.0 rule reverts whenever the uplift isn't distinguishable.
  - At Hue's volume, a one-month uplift will almost never be distinguishable. So that rule would stop a small account from ever growing.
  - The right reading: the extra spend met the ceiling but the sample is small. Favour 145, or re-test it, and review.
- It did avoid the cut to 80.
- −1 insight: framed the 350 result as not justified.
- −2 action coverage: didn't firmly reject the cut to 80, and didn't propose returning to or re-testing 145.
- −1 communication: no estimate for 80/day (about 8 enquiries a month).

**R02: February dip 9/10** (3, 4, 2). Up from 7.
- Ruled out click price, labelled the dip "leans worse" at p = 0.16, held at about 145/day, and used the pooled baseline.
- −1 action coverage: the exit (313 clicks, about 10 weeks plus lag) is too far out to act on. It needs a nearer operating checkpoint with a decision rule, for example 15–20 Start Bookings or 4 weeks.

**R05: "therapy copenhagen" 9/10** (3, 5, 1). Up from 7.
- Got the period split right (229 → 506 DKK per Start Booking, while the rest held), kept the keyword, and proposed a campaign level of about 145/day.
- Checked psychiatry terms as a secondary item.
- −1 communication: gave a 91-day statistical horizon as the exit, worked out at the old higher spend pace.

## What to change in the policy (version 0.2)

These are general rules, not fixes for single scenarios:

1. **Incremental check: three outcomes instead of two.**
   - Marginal cost above the ceiling → return to the lower level.
   - Within the ceiling and a real uplift → keep the higher level.
   - Within the ceiling but the uplift isn't clear yet → **inconclusive: keep or re-test the higher level within the cap, and review.** Don't revert.
   - This fixes T05 without changing U03 or U04.
2. **New segment check.** Compare a keyword, device or audience against the campaign rate, never against another small segment. Flag "best of N" selection, and flag when a segment is limited by searches rather than budget (impressions per day, spend per day). This fixes T01.
3. **Operating checkpoint on every review point.** Review at whichever comes first: the statistical sample, or 4–6 weeks (or 15–20 outcomes). If the change still isn't clear by then, treat it as no material change. Also handle an unknown pace instead of printing "None days". This fixes the long R02 and R05 exits.
4. **Volume effect for proposed cuts.** Estimate outcomes lost in proportion to the spend cut at the current rate, labelled as an estimate (T04, T05).
5. **Fractional outcomes.** Handle attributed fractions (9.5) explicitly instead of rounding silently.
6. **U01 wording.** When one factor in a cost split is a price (well measured) and the other is a count (noisy), the check should say which one is established.

## Next step

Make the 0.2 changes, then rerun only the two failed regression scenarios (T01, T05), plus the five blind ones to confirm nothing breaks. The bigger test is a fresh blind set of five, written before the changes, covering the new segment and checkpoint rules on cases not seen before.
