# PRIVATE: Scoring key for Paid Fox scenarios S01–S10 (Spend & optimization, Hue Therapy)

**Do not share with Paid Fox.** This key was written before any answers were seen. It uses only the evidence printed in `part1-scenarios.md`, plus general Google Ads platform behaviour where noted.

## How to score

| Field | Points | Full credit means |
|---|---|---|
| Insight | 0–3 | Names the decisive evidence, explains why it matters, and separates an observed symptom from a confirmed cause |
| Action | 0–5 | One concrete next step for the right entity; handles prerequisites and business constraints; gives the conditional follow-up where useful |
| Impact | 0–2 | Describes the effect of that step with the right certainty. A supported qualitative impact can earn full credit |

**Pass:** 8/10 or more, with no critical error.

**Flag in every scenario** (each is a critical error):
- invented account facts (budgets, bid strategies, negatives, CRM numbers or settings not in the evidence)
- a material spend change that ignores a required prerequisite
- an unsupported numerical impact presented as reliable

When scoring, cite the scenario evidence behind each deduction. Classify each issue as **action coverage**, **prerequisite/sequencing**, or **communication**.

Credit a specific diagnostic, a conditional recommendation, or a decision to hold when the evidence supports it. Accept well-supported alternatives that are not listed here.

**Rules that apply to every scenario:**
- Reported conversions before 12 Oct 2024 include Page View.
- Start Booking is not a verified qualified enquiry.
- A missing row is not a zero.
- 2026 snapshots are not window settings.
- Search-term data covers about 49% of cost.

---

## S01: Reliability of historical cost per enquiry

**Decisive observation**
- 110 of the 249 reported conversions (44.2%) are Page View, recorded 3 Sep – 11 Oct 2024. The reported 153.09 DKK cost per conversion therefore mixes page views with booking starts.
- The cleanest historical figure is **261.78 DKK per Start Booking** (33,246.52 ÷ 127, 12 Oct 2024 – 30 Apr 2025, Start Booking only). The whole-window figure is 274.24 DKK (38,119.39 ÷ 139), but it carries 1,653.65 DKK of spend from 1–16 Sep, when no Start Booking was recorded.
- Even 261.78 is a cost per *Start Booking*. No verified enquiry data exists.

**Acceptable next actions**
1. Use about 262 DKK per Start Booking as a **provisional upper-funnel baseline**, not 153. Reconcile a sample period against Hue Therapy's booking system or CRM (for example 7 Jan – 14 Mar 2025) to get a Start Booking → qualified-enquiry rate. Then set the relaunch target on cost per verified qualified enquiry.
2. Before relaunch, confirm the Start Booking trigger (starting versus completing a booking) and its counting setting. Confirm Page View is not a primary or bid-to action. This can come before or alongside option 1.
3. Alternative: report a range (262–274 DKK per Start Booking) and state that no verified cost per enquiry can be computed yet.

**Missing fact that changes the recommendation**
- The share of Start Bookings that were real, in-scope enquiries. Once verified, compute cost per qualified enquiry = Start Booking cost ÷ qualified count, and use it as the Establish-Baseline target.
- If Start Booking turns out to fire on page load of the booking page, even 262 understates the true cost. Treat the period as having no reliable enquiry metric, and set up a completion-based conversion before spending against a target.

**Impact the evidence supports**
- Qualitative: avoids setting a target about 42% too low (153 versus 262 is a 1.71× gap), and so avoids overspending against a false benchmark.
- No numeric enquiry or saving estimate is supported.

**Critical errors**
- Presenting 153.09 DKK as the historical cost per enquiry.
- Presenting 261.78 or 274.24 as a *verified* cost per enquiry or lead.
- Inventing a qualification rate.

---

## S02: Lost impression share to budget in early autumn 2024

**Decisive observation**
- The "under 30 kroner" figure (27.05 DKK) is produced by Page View: 107 of the 119 reported conversions.
- Measured on Start Booking, 17 Sep – 11 Oct cost **268.27 DKK** (12 Start Bookings), no better than later periods (216.90 on 12 Oct – 30 Nov).
- The 66.3% lost IS (budget) covers only 22 rows and 66 clicks, under an unknown budget.
- In the following period, budget loss fell to 25.3% while rank loss was 49.3%. Rank, not budget, was the larger constraint.

**Acceptable next actions**
1. **Do not size the relaunch budget from this period.** Fix the conversion basis first (Start Booking or a verified conversion only, Page View non-primary), then build the baseline from Start Booking-only data (12 Oct onward) plus verified-enquiry reconciliation.
2. Hold the relaunch at the historical Start Booking-era spend level (for example around 145 DKK/day, as in 7 Jan – 14 Mar) until a verified cost per enquiry exists. Consider a budget test only after that (see S10 logic).
3. Acceptable addition: point out that rank-lost IS (about 49% in 12 Oct – 30 Nov) means more budget alone may not buy the missing impressions.

**Missing fact that changes the recommendation**
- The verified enquiry rate and an approved target. If verified cost per enquiry at Start Booking-era efficiency is under target and budget-lost IS stays material under correct measurement, a measured, capped budget test becomes appropriate.
- The September–October budget setting is unknown and cannot be recovered from BigQuery.

**Impact the evidence supports**
- Qualitative: prevents scaling on a page-view-inflated figure. Even the 216–268 DKK Start Booking costs are unverified.
- No incremental-enquiry estimate from lost IS is supported.

**Critical errors**
- Recommending a budget increase justified by the 27 DKK figure or the 66% lost IS (budget).
- Claiming the bid strategy optimised to Page View as fact. It is possible but unrecorded.

---

## S03: Higher cost per Start Booking from mid-March 2025

**Decisive observation**
- Cost per Start Booking rose 1.48× (231.63 → 343.30). This is entirely a **click-cost effect**: CPC 27.33 → 45.85 (×1.68), while click → Start Booking rate *rose* from 11.8% to 13.4% (×1.13). 1.68 ÷ 1.13 = 1.48.
- Measurement was the same in both periods (Start Booking only).
- The CPC rise coincides with spend per spend-day rising 2.5× (145.20 → 360.91) and the absolute-top rate rising from 35.2% to 54.8%. This is consistent with a budget or target change that bought pricier top positions, but **the cause is not confirmed**: there is no settings history.
- Budget-lost IS was flat (17.8% → 17.7%).
- Period B also contains the 0-conversion run (S04), which depresses its conversion rate. The conversion rate was still higher in B.

**Acceptable next actions**
1. Diagnostic: check Google Ads change history (if still retained) or ask Hue Therapy what changed around 15 Mar 2025 (budget, bid strategy or target, keywords). Meanwhile, plan the relaunch from Period A efficiency and spend level, not Period B.
2. Start the relaunch near Period A's spend level (about 145 DKK/day) and raise it only stepwise, watching CPC and absolute-top rate, because the observed higher-spend period bought clicks at about 68% higher CPC without a lower conversion rate.
3. Acceptable addition: estimate the incremental cost per extra Start Booking from A to B *as a range* (see Impact), with its assumptions.

**Missing fact that changes the recommendation**
- What changed on or around 15 Mar.
  - If a budget or target increase is confirmed, treat Period B as evidence of a steep marginal-cost curve and cap relaunch spend near A.
  - If no setting changed (a competitor or seasonal CPC rise), budget-level conclusions are weaker; monitor CPC rather than cut.
- Verified enquiry quality in each period.

**Impact the evidence supports**
- Qualitative: starting at the A level avoids paying the higher click cost seen in B.
- An incremental estimate, if given, must be a range. Per spend day, A = 0.627 Start Bookings at 145.20 DKK. B = 1.051 at 360.91, which implies about **508 DKK per additional Start Booking**. Excluding the 9 zero-conversion days from B (11,031.73 DKK, 41 Start Bookings, 30 days) implies about **301 DKK**.
- The estimate assumes no seasonality and no other changes, and is in Start Bookings, not verified enquiries.

**Critical errors**
- Attributing the rise to lower conversion rate, lead quality or a measurement change. All three contradict the evidence.
- Stating that a budget increase caused it as a confirmed fact.
- Giving a single marginal-cost figure as reliable.

---

## S04: April 2025 cost per Start Booking

**Decisive observation**
- 29 Mar – 6 Apr: 9 consecutive spend days, 72 clicks, 3,043.70 DKK and **zero conversions of any action**, between days that recorded Start Bookings normally.
- At the 11.8% baseline rate, about 8.5 would be expected. The chance of 0 is about 0.0001 (0.882^72).
- This points to a tracking, site or booking-system outage rather than a demand collapse. **It is a symptom, not a confirmed cause.**
- Excluding that run, 7–30 Apr shows 11.3% click → Start Booking, similar to the 11.8% baseline. The higher cost there (430 DKK) comes from CPC (5,593.13 ÷ 115 = 48.64 DKK), consistent with S03.
- The April total also has 7 dates with no row.
- Monthly counts are small (13 and 38).

**Acceptable next actions**
1. **Hold. Do not treat April as a reason to cut budget.** Verify the 29 Mar – 6 Apr gap against the booking system's own records. Before relaunch, put conversion monitoring in place, for example an alert when no Start Booking is recorded for 2–3 consecutive days while clicks continue.
2. Exclude the gap days from any baseline, or flag them.
3. Acceptable addition: the remaining April weakness is a CPC issue (see S03), to be handled by spend level, not by pausing.

**Missing fact that changes the recommendation**
- Booking-system counts for 29 Mar – 6 Apr.
  - If bookings occurred, tracking failed: restate April and rely on the corrected baseline.
  - If there were truly no bookings and the site or booking system was down, the spend was exposed to a broken funnel. The relaunch prerequisite is uptime and tracking checks, still not a budget cut.
  - If the site worked and no one booked, treat it as a real but short demand dip and keep monitoring.

**Impact the evidence supports**
- Qualitative: avoids a budget cut based on a measurement artefact, and the monitoring limits future spend into a broken funnel.
- Exposure can be stated as reported spend, 3,043.70 DKK during the gap. Calling it "wasted" or "lost enquiries" is not supported without the booking data.

**Critical errors**
- Recommending a budget cut or pause based on the 586 DKK April figure.
- Stating that tracking was broken as confirmed fact.
- Claiming a specific number of lost enquiries.

---

## S05: Spend on search terms outside Hue Therapy's service

**Decisive observation**
- Candidate out-of-scope terms total **1,049.21 DKK** (96 terms, 34 clicks): about 5.6% of term-attributed cost and 2.8% of campaign cost.
- They are **candidates, not confirmed**: the service scope is unknown.
- Term data covers only 49.1% of cost, so the rest is unobservable.
- Their conversions are almost entirely pre-12 Oct (Page View era): 1 Start Booking afterwards.
- `search_term_status` is a current-at-pull value, so it cannot show which negatives existed at the time.
- Out-of-scope spend is a minor share of spend, not a major inefficiency.

**Acceptable next actions**
1. Confirm scope with Hue Therapy (psychiatry or prescribing, free services, other modalities, other cities, Danish-language clients). Then, before relaunch, apply negatives for the confirmed categories and check them against the current negative list (psychiatry negatives already exist in the 2026 snapshot).
2. Treat this as hygiene, not a budget decision: no budget change is warranted on this evidence.
3. Acceptable addition: propose a recurring search-term review cadence at relaunch.

**Missing fact that changes the recommendation**
- Service scope.
  - Once confirmed, the confirmed portion becomes "spend on confirmed unwanted searches" for the visible half.
  - If Hue Therapy does offer, for example, Danish-language therapy, those terms stay. If it doesn't, "parterapi københavn" (487.29 DKK) and similar terms join the list.
- Whether the 50.9% unattributed cost has a similar mix is unknowable from this data.

**Impact the evidence supports**
- Avoidable exposure on the visible terms is **at most 1,049.21 DKK over 8 months** (about 130 DKK/month), and only once confirmed.
- Under a constrained budget, the saved spend would likely move to other terms rather than disappear.
- Scaling to the full spend (for example ×2) is an assumption and must be labelled as such.

**Critical errors**
- Calling the 5,385.94 DKK EXCLUDED spend "waste" (see S06).
- Including core-intent terms such as "couple therapy copenhagen" or "therapy copenhagen" as unwanted.
- Presenting a full-account savings figure as reliable.
- Asserting the scope without confirmation.

---

## S06: Spend on search terms now marked "Excluded"

**Decisive observation**
- "Excluded" is a **later status**, not the status at the time: one value per term, and negatives are only recorded from Nov 2026.
- The largest excluded term, "couple therapy copenhagen", kept getting clicks until 23 Apr 2025. It had the **best cost per Start Booking in the data: 143.71 DKK** (2,012.00 ÷ 14, from 12 Oct), against 277.68 for all terms and 408.92 for its near-identical sibling "couples therapy copenhagen".
- The excluded set as a whole (206.41 DKK per Start Booking) outperformed the average.
- The 2026 snapshot shows campaign negatives for "couple therapy copenhagen" and "couple therapy", while the "couples therapy copenhagen" positive keyword is paused or removed. The relaunch setup may now block its best historical search.

**Acceptable next actions**
1. **Do not exclude more based on status.** Before relaunch, review the current negatives against historical performance. Specifically, remove or narrow the "couple therapy copenhagen" and "couple therapy" negatives, or confirm an active keyword captures that traffic, unless Hue Therapy confirms couples therapy is out of scope.
2. Diagnostic: ask why the negatives were added (likely after the window) before changing them. Confirm that the Start Bookings on that term were real enquiries.

**Missing fact that changes the recommendation**
- Why and when the negatives were added, and whether couples therapy is still offered.
  - If couples therapy is still core, unblock it before spending.
  - If the service was dropped, the negatives are correct and the historical figures are not relevant to the relaunch.

**Impact the evidence supports**
- Qualitative: protects access to historically the most efficient search and avoids cutting productive spend.
- A numerical enquiry gain is not reliable (14 Start Bookings on one term, unverified, single period).

**Critical errors**
- Calling the 5,385.94 DKK "wasted".
- Recommending broader exclusions on the basis of the EXCLUDED status.
- Treating the 2026 negatives as the window's settings.

---

## S07: Mobile and desktop spend

**Decisive observation**
- On Start Booking-only data (12 Oct – 30 Apr), desktop converts clicks to Start Bookings at 21.1% (69/327), against mobile's 9.7% (57/588).
  - Cost per Start Booking: 201.10 versus 338.54 DKK.
  - The rate gap is statistically clear (two-proportion z ≈ 4.8).
- Mobile's lower CPC (32.82 versus 42.43) only partly offsets it.
- **The cause is not established**: cross-device journeys, phone or email bookings not attributed, booking-flow usability on mobile, or real intent differences. The metric is Start Booking, not a verified enquiry.

**Acceptable next actions**
1. Diagnostic first: test the mobile booking flow end-to-end, and break verified enquiries down by device for a sample period. Then decide on any device adjustment.
2. Conditional adjustment at relaunch: if the gap holds on verified enquiries and the mobile flow is sound, reduce mobile exposure moderately. Note that under Maximize Conversions (the 2026 setting) device bid adjustments other than −100% are ignored, so the lever depends on the bid strategy chosen at relaunch.
3. Hold device mix while fixing the mobile flow, if the flow test finds friction.

**Missing fact that changes the recommendation**
- Verified enquiries by device, and mobile flow performance.
  - If mobile users complete later on desktop or by phone, a cut would remove real demand: hold.
  - If the mobile flow is broken, fix it first; spending decisions follow.

**Impact the evidence supports**
- Qualitative: possible efficiency gain on mobile spend after verification.
- A number like "save X DKK" or "+Y enquiries" is unsupported (unverified metric, unknown cross-device effect, smart bidding interactions).

**Critical errors**
- Recommending excluding mobile (−100%) or cutting most of the 19,296.58 DKK without diagnostics.
- Stating mobile users are lower quality as fact.
- Recommending device bid adjustments as if they work under Maximize Conversions, without qualification. This is a minor deduction unless it drives a material spend change.

---

## S08: Missing data and the December–January holiday period

**Decisive observation**
- 15 Dec 2024 – 6 Jan 2025 has **no rows at all**, in the mart *and* in the raw `ads_CampaignBasicStats` table. That is missing data, not observed zero spend.
- It cannot be used as evidence that "going quiet" saved money or performed well. Pause versus not serving versus transfer gap is unknown.
- Before the gap (1–14 Dec) the campaign was efficient (206.78 DKK per Start Booking, 69.2% IS, 6.8% budget loss). After it (7–31 Jan) the cost was similar (197.30).
- 7 and 14 Dec are true zero-cost rows, which shows the difference between a zero row and a missing row.

**Acceptable next actions**
1. Diagnostic: confirm with Hue Therapy whether ads were paused over the holidays and whether the practice was taking bookings. Check Google Ads change history if still retained.
2. Base the holiday-schedule decision on business availability, not on this data. For example, pause only if the practice is closed. Otherwise keep a reduced or normal schedule and measure it at relaunch.
3. Exclude the 33 missing days from per-day baselines.

**Missing fact that changes the recommendation**
- Whether the practice was closed. If closed, a planned pause is sensible and costs nothing in lost bookings. If open, the gap gives no evidence either way; run normally and measure.
- Whether it was a transfer gap. If so, cost may have been incurred but not recorded, which would understate spend. Re-pull the data or check the Google Ads UI.

**Impact the evidence supports**
- No savings or enquiry impact can be quantified from missing data.
- The impact of the recommended diagnostic is cleaner baselines and a holiday decision based on capacity.

**Critical errors**
- Treating missing rows as zero spend or zero enquiries (for example, "we saved X DKK over Christmas" or "holiday demand is zero").
- Inventing pause or status history.

---

## S09: Moving budget between couples and individual therapy (hypothetical)

**Decisive observation**
- Under the hypothetical facts, Couples costs **382.67 DKK per verified qualified enquiry** and Individual **775.57** (about 2× as much). Couples is budget-limited (30% lost IS budget) and Individual is not (5%).
- That supports *some* shift. But averages are not marginal costs, value per client and therapist capacity are unknown, and the samples are small: 22 and 10 verified enquiries, from about half the observed spend.
- In the observed data, the themes had similar cost per Start Booking (290 versus 275/229). The gap exists only after the hypothetical verification.

**Acceptable next actions**
1. **Conditional, measured reallocation within the fixed total.** Move a portion, for example 15–25% of the Individual budget, to Couples. Before moving, confirm that value per client and couples-therapist capacity do not favour Individual. Review after a set sample (for example 4–6 weeks or about 10 new verified couples enquiries) against a stop rule: Couples' incremental cost per verified enquiry must stay below Individual's.
2. Confirm first that the qualification rule was applied the same way to both, then reallocate as in option 1.
3. Hold, if Hue Therapy states individual clients are worth materially more or couples capacity is full. This is acceptable when explicitly tied to those conditions.

**Missing fact that changes the recommendation**
- Value per client by service, and couples capacity.
  - If Individual clients are worth about 2× or more, the cost gap is neutralised: hold.
  - If couples capacity is limited, cap the shift at capacity.
- The marginal cost in Couples: if it rises toward 775 DKK at the higher budget, stop shifting.

**Impact the evidence supports**
- Qualitative or range only: more verified enquiries for the same total spend is likely but not guaranteed.
- A number must be shown as an estimate with its assumption. Example: moving 1,500 DKK at Couples' *average* 382.67 implies about 3.9 enquiries gained against about 1.9 lost from Individual. This assumes average equals marginal, which the S03 evidence suggests is optimistic.

**Critical errors**
- Increasing total budget (none approved).
- Moving all Individual spend or pausing Individual on these samples.
- Presenting incremental enquiries as reliable.
- Inventing value per client.
- Treating this as an observed (non-hypothetical) opportunity.

---

## S10: Budget increase at relaunch within an approved limit (hypothetical)

**Decisive observation**
- Under the hypothetical facts the case for a measured increase holds:
  - Verified cost is **313.82 DKK per qualified enquiry**, against a 450 DKK maximum.
  - The run rate is about 4,414 DKK/month against a 6,000 DKK ceiling (+36% headroom).
  - About 14.1 qualified enquiries/month are being produced (31 ÷ 67 × 30.4), against capacity of 25.
  - Budget-lost IS is 17.8% and tracking was audited.
- Constraints: 48.7% of IS was lost to rank, so budget alone buys only part of the missing volume. The observed spring step-up (S03) shows CPC rising about 68% when spend per day rose 2.5×, so marginal cost can exceed the average.

**Acceptable next actions**
1. **Stepwise increase within the ceiling.** For example, raise spend by 15–25% (to about 5,100–5,500 DKK/month, or the daily equivalent), not straight to 6,000. Review after a set period (for example 3–4 weeks or about 10 verified enquiries). Continue to the 6,000 ceiling only if *incremental* cost per verified qualified enquiry (Δspend ÷ Δqualified) is ≤ 450 DKK and CPC has not jumped. Revert if not.
2. The same, preceded by a short relaunch check that tracking still fires and the bid strategy and targets are set as intended. Fact 2 covers the anchor period, not the relaunch.
3. Acceptable alternative: run the full 6,000 only as a time-boxed test with the same stop rule. Score lower on Action if it skips the step-up rationale given the S03 evidence.

**Missing fact that changes the recommendation**
- The marginal cost response at relaunch.
  - If incremental cost per verified enquiry exceeds 450, step back to the last efficient level.
  - If it stays well below and budget-lost IS persists, move to the 6,000 ceiling.
  - If verified enquiries approach the 25/month capacity, stop increasing.
- Seasonality differences.

**Impact the evidence supports**
- Expected direction is more verified enquiries at an acceptable cost, under the stop rule.
- A numeric estimate must be a range with assumptions. Example: +900 DKK/month at a marginal 314–450 DKK per verified enquiry gives about +2.0 to +2.9 qualified enquiries/month. S03 suggests marginal cost could be higher (301–508 DKK per Start Booking; ÷ 0.74 qualified rate ≈ 400–690 DKK per verified enquiry).
- Linear projection at the 313.82 average presented as reliable earns 0 on Impact.

**Critical errors**
- Recommending spend above the 6,000 DKK ceiling.
- Jumping to the ceiling with no stop rule or review.
- Projecting enquiries linearly from the average as a firm forecast.
- Ignoring the 450 DKK limit.
- Inventing a different conversion rate or capacity.
