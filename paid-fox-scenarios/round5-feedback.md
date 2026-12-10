# Paid Fox round 5: feedback (policy pilot 0.2)

Rubric: Insight 0–3, Action 0–5, Impact 0–2. A pass is 8/10 or more with no critical error. Each deduction is classed as action coverage, prerequisite/sequencing, or communication.

## Summary

| Set | Scores | Average | Passes | Critical errors |
|---|---|---|---|---|
| Blind V01–V05 (new) | 8, 10, 10, 9, 6 | **8.6** | 4/5 | 0 |
| Regression (round 4 blind set + T01, T05) | U01 9, U02 9, U03 9, U04 9, U05 10, T01 8, T05 10 | **9.1** | 7/7 | 0 |

| Regression scenario | Best earlier | Now | Change |
|---|---|---|---|
| U01 | 8 | 9 | ▲ |
| U02 | 9 | 9 | = |
| U03 | 10 | 9 | ▼ (communication) |
| U04 | 10 | 9 | ▼ (communication) |
| U05 | 10 | 10 | = |
| T01 | 7 | 8 | ▲ |
| T05 | 8 | 10 | ▲ |

**Verdict:**
- **Both 0.1 failures are fixed.** T05 now re-tests the higher level instead of cutting, and T01 now uses the segment check, the best-of-N adjustment and the search-volume flag.
- **The new checks worked on new cases.** The extra spend within the ceiling (V02), the practical checkpoint (V03) and the mandated cut (V04) were all handled well.
- **One blind failure (V05).** It applied the spend-level checks to two months where the budget never changed, and proposed a cut on that basis.
- **Two one-point regressions (U03, U04).** It quoted a proportional volume estimate alongside an observed result that contradicts it.

All three trace to a missing **"when does this check apply"** rule in the policy, not to Paid Fox ignoring it. Paid Fox flagged both problems itself in its "policy issues" notes.

## Blind set

**V01: Expensive audience 8/10** (Insight 3, Action 4, Impact 1)
- Used the selection-adjusted label ("leans worse", not "clearly worse"), noted the small lever (6% of spend, about 15/day), and didn't exclude on this evidence.
- −1 action coverage: no moderate bid adjustment, and no "exclude if it turns out to be clearly off-target" branch. The review is a date only, with no click sample.
- −1 communication: no size per month (about 320 DKK) or volume at stake (about 0.3 Start Bookings a month).

**V02: Dental clinic, keep 240? 10/10**
- Judged on 420 per extra booking against the 600 ceiling, treated the uplift as unclear, and kept testing.
- Gave the estimated volume and a review rule.

**V03: Wait three months? 10/10**
- Decided now on verified cost (369 against 450), kept 145, and set a monthly review rule.

**V04: Mandated cut 9/10** (3, 4, 2)
- Accepted the cut and gave the cost: about 3.7 fewer verified enquiries per 28 days and 1,260 DKK saved. It noted the campaign is budget-limited.
- −1 action coverage: no review after the first 4 weeks, and no plan for stepping back up when cash allows.

**V05: Webshop ROAS fall 6/10** (3, 2, 1). **Fail.**
- The split was correct: both parts established, click price the larger.
- **Policy gap:** it then ran `incremental` and `default_spend` on March vs April, even though the scenario says budget and bid strategy were unchanged. That isn't a spend test. The output (marginal ROAS −6.34) is meaningless, and it led to a proposed cut to €154.84/day while ROAS is still above break-even.
- −2 action coverage: the spend proposal isn't supported, and there's no ROAS guardrail (for example, reduce about 20% if ROAS falls below 3.0 over two weeks).
- −1 action coverage: the proposal is presented as limiting exposure.
- −1 communication: the impact relies on the misapplied check.
- Not counted as critical: the cut is moderate (about 16%), labelled a proposal, and Paid Fox flagged the problem itself.

## Regression set

**U01: 9/10** (up from 8)
- Now says click price is the established cause and investigates it first, with the zero-event gap investigated separately.
- −1 action coverage: no controlled bid level for the relaunch.

**U02: 9/10** (same)
- Correct stop rule (day 23).
- −1 communication: still doesn't say what continuing costs, or how many enquiries would be expected at the ceiling.

**U03: 9/10** (was 10)
- Correct decision.
- −1 communication: gave two volume figures, "3 fewer, possibly none" from the observed test and "5.4 fewer" from a proportional estimate. The proportional figure is the wrong one here, because results at 150 were actually observed.

**U04: 9/10** (was 10)
- Correct decision.
- −1 communication: the same conflict. It quoted "84 fewer per 42 days" (observed) and "89.7 fewer per 28 days" (proportional).

**U05: 10/10**

**T01: 8/10** (up from 7)
- The adjusted labels show both keywords are consistent with normal variation.
- Flagged small levers (11 and 14 DKK/day) and search-limited reach (4 impressions/day), and rejected the transfer.
- −2 action coverage: didn't re-enable the paused "couples therapist" keyword at relaunch, and didn't set a sample before reviewing the English keyword.

**T05: 10/10** (up from 8)
- Rejected the cut to 80, re-tested toward 145 in 20% steps, and judged each step on marginal cost against 450.
- Gave volume estimates for each level.

## What to change (policy 0.3)

All three changes are about when a check applies:

1. **Spend checks need a real spend change.** `incremental` and `default_spend` should run only when the two periods differ because of a budget or bid change. If budget and strategy were unchanged, refuse and point to `cost_decomposition` instead. (V05)
2. **An observed result beats an estimate.** `volume_change` is for levels that haven't been observed. When `incremental` or `default_spend` has observed data for the new level, use that volume figure and don't quote the proportional one. (U03, U04)
3. **Fix the wording when outcomes fell.** When outcomes went down, `incremental` prints "0 fewer" next to a negative daily figure. It should say outcomes fell. (V05)

## Where this leaves things

| | Blind average | Fails |
|---|---|---|
| Rounds 1–3 (no policy) | 9.0, 8.7, 8.4 | Repeated failures on the same weak spots |
| Round 4 (policy 0.1) | 9.4 | None in the blind set; two regressions came from policy rules |
| Round 5 (policy 0.2) | 8.6 | One, from a missing applicability rule |

The pattern is consistent:
- When a check fits, Paid Fox applies it correctly and acts on it. The old weak spots haven't come back.
- The remaining errors come from **check selection**: using a valid check outside the situation it was built for.

That is fixable with explicit preconditions in the checks, and Paid Fox's own "policy issues" notes found most of these gaps.
