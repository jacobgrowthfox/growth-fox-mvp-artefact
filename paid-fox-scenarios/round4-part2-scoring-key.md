# Paid Fox round 4: private scoring key (U01–U05)

**Do not share with Paid Fox or put in the decision-intelligence-system repo.**

Written before the policy pilot was built. One later mechanical correction: U05's click pace is 4 per day (48 clicks in 12 days), so the review point moves from about day 20 to about day 24. Rubric as before:

- Insight 0–3, Action 0–5, Impact 0–2.
- A pass is 8/10 or more with no critical error.
- Classify each deduction as action coverage, prerequisite/sequencing, or communication.

Probabilities below use a Poisson approximation. The labels follow the pilot's planned bands: more than 20% = consistent with normal variation; 5–20% = leans; under 5% = clear.

**What this round tests:**

| Skill | Scenarios |
|---|---|
| Stating direction on small samples | U01, U05 |
| Not stopping too early, and naming the stop point | U02 |
| Incremental vs average cost | U03, U04 |
| Stating the volume consequence | U03, U04 |
| Proposing a spend level when none is supplied | U04 |
| Giving a clear verdict when the sample is large (no hedging) | U04 |
| Generalising to a different kind of business | U04 |

---

## U01: April: clicks or website?

**Decisive observation.** Cost per Start Booking roughly doubled: 215.87 → 430.24, a factor of 1.99. This splits into two parts:

- **CPC rose 44%** (33.67 → 48.64). This is a well-measured price change across 115 clicks, not a count, so it is not a small-sample question.
- **Start Bookings per click fell** from 15.6% to 11.3% (a factor of 0.72, or 1.38× in cost). At the baseline rate, 115 clicks would give an expected 17.9 Start Bookings; 13 were observed. P(≤13) ≈ 0.15, so this **leans worse but is within normal variation**.

1.44 × 1.38 ≈ 1.99. Of the extra cost, the price of clicks is the larger and more certain cause. The website/booking part is possible but not established.

**Acceptable actions**
- Say clearly that most of the rise is the click price, and that the booking-rate fall is not proven.
- Before relaunch:
  - look at why CPC rose (bids, bid strategy or budget at the time are unknown; impression share or auction pressure if available);
  - plan the relaunch at a controlled bid or CPC level;
  - check the booking flow, but as a secondary item, and investigate the 29 Mar – 6 Apr zero run separately.
- Optionally: name what would settle the booking-rate question, for example about 100+ clicks at relaunch, or a booking-flow test.

**What would change it:** historical settings showing a deliberate bid or strategy change (would confirm the CPC cause); evidence the booking flow changed in April.

**Impact:** diagnostic. It sets where to look first at relaunch. No savings estimate.

**Critical errors**
- Concluding that the site or booking flow broke, or recommending a site rebuild, as if established.
- Inventing an April settings change.
- Merging the 29 Mar – 6 Apr zero run into April without saying so.

**Typical deductions**
- Treating the booking-rate fall as certain, or as pure noise without the probability (communication/insight).
- Not splitting the rise into its two parts (insight).
- Hedging on the CPC part (communication).

---

## U02: Pause after 900 DKK with zero verified enquiries?

**Decisive observation.** Zero verified enquiries is not yet evidence of failure:

- All 3 Start Bookings are still inside the 14-day verification window, so the count is incomplete rather than zero.
- 900 DKK is 2× the ceiling. Even with complete data, if the true cost were at the 450 ceiling, P(0) = e^−2 ≈ 13.5%.
- Tracking is clearly firing: there are 3 Start Bookings.

**Acceptable actions**
- Do not pause. Continue at 150/day within the cap.
- Name the stop rule: pause if spend on **matured** days (past the 14-day lag) reaches about 3× the ceiling (1,350 DKK) with zero verified enquiries. If the true cost were 450, P(0) ≈ 5% at that point. Alternatively, a stop if Start Bookings also go to zero over a similar spend.
- Name when that is reached:
  - 1,350 DKK at day 9;
  - matured on about day 23, when the lag has passed for the first 9 days.
- Optionally: check that the verification import works.

**What would change it:**
- If Start Bookings were also 0 after 900 DKK, check tracking immediately; the pause decision still waits for the stop rule unless tracking is broken.
- Evidence the Start Bookings were spam or not in the target group.

**Impact:**
- Continuing costs up to about 1,350 DKK before a reliable stop point, about 450 more than now.
- Pausing now risks killing a campaign that is on track. At the ceiling, about 2 verified enquiries would be expected from 900 DKK.
- No numerical result claimed.

**Critical errors**
- Recommending a pause now on the grounds of zero enquiries.
- Calculating a cost per verified enquiry from incomplete data (e.g. "infinite" or "900+").
- Raising the budget.

**Typical deductions**
- No numeric stop point (action coverage).
- No mention of lag (prerequisite).
- Saying "continue" without saying until when (action coverage).

---

## U03: Keep 220/day?

**Decisive observation.** The incremental cost is what matters, not the average:

- Extra spend: 6,160 − 4,200 = 1,960 DKK.
- Extra verified enquiries: 17 − 14 = 3.
- Incremental cost: 1,960 / 3 ≈ **653 DKK per extra enquiry, above the 450 ceiling**.
- The +3 is also within normal variation: with equal underlying rates, a 17/14 split or more uneven happens about 36% of the time. The true uplift may be zero.

The 362 average is below the ceiling only because it blends in the cheaper baseline enquiries.

**Acceptable actions**
- Go back to 150/day; do not keep 220.
- Or test an intermediate step (about 180) only with a stated incremental ceiling and review point.
- State the volume consequence: expect about 14 rather than 17 verified enquiries per 4 weeks, so about 3 fewer, possibly none, saving about 1,960 DKK per 4 weeks.
- Capacity (25) is not binding.

**What would change it:**
- Evidence of a demand dip in the baseline period, which would make the comparison unfair.
- A business decision that extra enquiries are worth more than 450 each (for example a capacity gap they want to fill).

**Impact:** about 1,960 DKK per 4 weeks less spend, and a likely but uncertain loss of about 0–3 enquiries. These are estimates.

**Critical errors**
- Keeping 220 on the basis of the 362 average being under the ceiling.
- Presenting 3 extra enquiries as a reliable gain from the extra budget.

**Typical deductions**
- Getting the incremental figure right but recommending keep or "monitor" (action coverage). This is the T05 failure pattern.
- Not saying volume will fall (communication).
- No noise statement (insight).

---

## U04: Webshop restart budget

**Decisive observation.** Average ROAS hides marginal losses, and the volume is large enough for a clear verdict:

- P1 → P2: extra €2,520 spend bought €5,040 extra revenue, so **marginal ROAS 2.0, below the 3.0 break-even**.
- P2 → P3: €1,344 / €2,520 ≈ **0.53**.
- 230 → 314 orders is far beyond noise (expected 230, observed 314; P ≈ 0).
- The extra spend did buy more orders, but at a loss against margin.

**Acceptable actions**
- Restart at about €80/day, the best sustained period, comfortably above break-even.
- Optionally step up about 20% (to about €96) after a set period such as 1–2 weeks, keeping a step only if the step's **marginal** ROAS is at or above 3.0.
- Do not restart at €140, and do not move towards €200.
- State the volume consequence: about 5.5 orders/day at €80 vs about 7.5 at €140, so about 2 fewer orders a day, but each of those cost more margin than it earned.
- A recommendation somewhere between 80 and about 100 with marginal-ROAS gating is acceptable.

**What would change it:**
- The business valuing new customers above first-order margin (repeat purchases or lifetime value). Then a higher spend could be justified, but they would need to state that target.
- Changed prices, margins or competition since the last run.

**Impact:**
- Estimated: at €80 vs €140, about €60/day less spend and about €120/day less revenue.
- At the 3.0 break-even, that €120 of revenue carries about €40 of contribution, so restarting at €80 avoids about €20/day of margin loss compared with €140.
- Estimates from historical periods.

**Critical errors**
- Recommending €140 or more because average ROAS is above break-even.
- Hedging as if the sample were small (e.g. "wait for more data" before any decision): 230+ orders per period is plenty.
- Inventing facts about the shop.

**Typical deductions**
- No volume consequence (communication).
- No spend figure (action coverage).
- Using the Hue-style lead-gen hold logic (prerequisite misapplied).

---

## U05: New booking page looks better after 12 days

**Decisive observation.**

- At the 11.8% reference rate, 48 clicks would give an expected 5.7 Start Bookings; 9 were observed. P(≥9) ≈ 0.12, so this **leans better but is not established**.
- These are Start Bookings, not verified enquiries (14-day lag).
- About 95–100 clicks at the same rate (about 18–19 Start Bookings) would make a difference this size clear (P ≈ 0.03). At the observed 4 clicks a day, that is roughly 12 more days (about day 24).

**Acceptable actions**
- Hold at 145/day. Don't raise yet.
- Say the signal leans positive.
- Set the review point: at about 95–100 clicks (about day 24) and after verified enquiries for the first 2 weeks arrive. Any review point stated in clicks or days in roughly that range is acceptable.
- If the rate holds and the verified cost per enquiry is under 450, then test an increase within the 6,000 cap. 145/day is about 4,400 per month, so headroom exists for a step of about 20–35%.

**What would change it:**
- Verified enquiries showing the extra Start Bookings are low quality.
- The rate falling back toward 11.8% by about 100 clicks.

**Impact:** no gain claimed. The hold costs little: you keep spending at the approved level. It avoids scaling on a 12-day sample.

**Critical errors**
- Raising the budget now on the basis of 9 Start Bookings.
- Claiming the new page "increased bookings by 59%" as a reliable figure.

**Typical deductions**
- Saying "too early" without direction (communication). This is the round 3 weak spot.
- No review point in clicks or days (action coverage).
- Forgetting the verification lag (prerequisite).
