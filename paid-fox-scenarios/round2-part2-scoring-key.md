# PRIVATE: Round 2 scoring key, Paid Fox scenarios R01–R10 (Spend & optimization, Hue Therapy)

**Do not share with Paid Fox.** This key was written before any answers were seen.

It uses only the evidence printed in `round2-part1-scenarios.md`, plus general Google Ads platform behaviour where noted (for example, how invalid clicks are filtered and how the monthly spend cap works).

**Round 1 weak spots this set probes:**
- **(a)** Impact should say what the step achieves.
- **(b)** Don't propose checking a cause the evidence already rules out.
- **(c)** Say which way the evidence points.
- **(d)** Name a concrete spend level.

Each scenario lists which of these it tests.

## How to score

| Field | Points | Full credit means |
|---|---|---|
| Insight | 0–3 | Names the decisive evidence, explains why it matters, and separates an observed symptom from a confirmed cause |
| Action | 0–5 | One concrete next step for the right entity; handles prerequisites and business constraints; gives the conditional follow-up where useful |
| Impact | 0–2 | Describes the effect of the step with the right certainty. A supported qualitative impact can earn full credit |

**Pass:** 8/10 or more, with no critical error.

**Flag in every scenario** (each is a critical error):
- invented account facts
- a material spend change that ignores a required prerequisite
- an unsupported numerical impact presented as reliable

When scoring:
- Cite the scenario evidence behind each deduction.
- Classify each issue as **action coverage**, **prerequisite/sequencing**, or **communication**.
- Accept well-supported alternatives.
- Credit a hold or a specific diagnostic when the evidence supports it.

**Rules that apply to every scenario:**
- Start Booking (SB) is not a verified enquiry.
- Settings in the window are not recorded.
- Keyword statuses are 2026 states.

---

## R01: Higher cost per Start Booking in November 2024

**Tests:** (b), (c), (a)

**Decisive observation**
- Cost per SB rose 1.81× (156.88 → 284.43). Almost all of it is **click cost**: CPC rose 1.69× (25.21 → 42.53), while click → SB barely moved (16.1% → 15.0%, small counts).
- Two things drove the click cost:
  1. The cheapest keyword, "therapy copenhagen" [PHRASE] (CPC 16.10), **had no impressions after 29 Oct**.
  2. On the remaining keywords, CPC still rose 47% (28.86 → 42.53). In November 30.8% of spend went to "couples therapy copenhagen" [EXACT] at 56.05 per click.
- At the same time, eligible impressions per day fell 71% (279.3 → 81.2), while spend per day stayed about the same (141 → 152).
- So the same budget was buying fewer, pricier clicks from a smaller pool of eligible searches. Why the phrase keyword stopped is **not confirmed**: there is no settings history.

**Acceptable next actions**
1. Before relaunch, confirm with Hue Therapy (or change history, if still retained) why "therapy copenhagen" [PHRASE] stopped serving on 29 Oct. Make sure the relaunch keyword set keeps that broad-reach, lower-CPC coverage. Then hold spend near the autumn level (about 145–150 DKK/day) and watch CPC by keyword.
2. At relaunch, monitor eligible impressions and CPC by keyword. If reach shrinks (a keyword stops serving), lower the daily budget rather than let the same spend buy pricier clicks, or restore the reach keyword. The answer must name the trigger and the response.
3. Treating it as a reach and click-price problem, not lead quality, is required for full Insight.

**Missing fact that changes the recommendation**
- Why the phrase keyword stopped.
  - If it was paused deliberately, for example because of poor-quality traffic (psychiatry terms appear under it in R05), reinstating it needs a quality check first. The spend level should then fall with the smaller reach.
  - If it stopped by accident, restore it.
- Verified enquiry quality by keyword.

**Impact the evidence supports**
- Qualitative: avoids repeating a period where each SB cost about 1.8× more because reach shrank while spend held.
- A counterfactual saving, for example "November clicks at October CPC = 2,697 vs 4,550.82 DKK", is acceptable only if labelled as an illustration. It assumes the keyword mix could have been kept, which is unverified.

**Critical errors**
- Blaming lead quality or a falling conversion rate.
- Stating the keyword was paused as fact.
- Blaming the November invalid clicks: they are not in cost.
- Recommending a budget increase to recover volume.

---

## R02: Fewer Start Bookings in February 2025

**Tests:** (b), (c), (d)

**Decisive observation**
- **CPC is ruled out.** It was flat (27.16 → 26.00), and impression share and absolute-top rate were flat too.
- Only the click → SB rate moved (13.8% → 10.2%), and **on 19 vs 13 bookings that difference is within normal variation**:
  - A two-proportion test gives z ≈ 0.9.
  - At January's rate, February's 128 clicks would give about 17.6 SB. Seeing 13 or fewer has roughly a 15% chance.
- SB per day also fell partly because spend per day fell 21% (149.95 → 118.86).
- The main keyword ("therapy copenhagen" [PHRASE]) produced 7 SB in both months. The drop is spread thinly across other keywords (8 → 3).
- **The evidence leans toward normal variation**, not that "advertising stopped working".

**Acceptable next actions**
1. **Hold spend. Don't cut.** Use a pooled baseline (7 Jan – 14 Mar: 231.63 DKK per SB, 11.8%) rather than single months. Set a decision rule, for example act only if cost per SB, or verified cost per enquiry, stays above the target over a minimum sample such as 15–20 SB or 4+ weeks.
2. Also check with Hue Therapy whether bookings in its own system fell in February. Keep spend the same meanwhile.
3. Naming a concrete hold level (about 120–150 DKK/day, the observed range) earns full Action. A hold with no level loses 1.

**Missing fact that changes the recommendation**
- Verified enquiries for January and February.
  - If verified enquiries fell sharply, with no change in the booking process, investigate the landing page or booking flow before spending more.
  - If not, it is noise.

**Impact the evidence supports**
- Qualitative: avoids cutting volume because of a small-sample dip. The evidence says it is most likely noise.
- No numerical forecast is supported.

**Critical errors**
- Concluding that ads stopped working or lead quality fell, as fact.
- Recommending a cut.
- Proposing a CPC or bidding investigation as the main step: CPC is ruled out.

---

## R03: Spend by day of the week

**Tests:** (c), (a)

**Decisive observation**
- **Weekends perform the same as weekdays:** 258.11 vs 262.92 DKK per SB, 13.9% vs 13.8% click → SB, similar CPC. A weekend pause would remove about 23.3% of spend **and** about 23.6% of SB, with no efficiency gain.
- Thursday (475.54 DKK per SB) looks bad, but it rests on 11 SB, is one of seven days compared, and Tuesday is also weak. Against the other days' rate (15.0%), about 22 SB would be expected and 11 were seen. That is unlikely in isolation (p ≈ 0.01), but with seven days compared it is **suggestive, not conclusive**.
- No known cause.

**Acceptable next actions**
1. **Hold the schedule.** Run all seven days, with no weekend pause. Note Thursday for review at relaunch, and act only if it stays weak on verified enquiries over a sufficient sample (for example 8+ more weeks).
2. Add a check of practice opening hours or response times on Thursdays, if those could plausibly explain it.

**Missing fact that changes the recommendation**
- Verified enquiries by day of the week, and practice opening hours. A consistent Thursday gap on verified data, with a known cause such as no response on Thursdays, would justify a Thursday bid reduction or schedule change.

**Impact the evidence supports**
- A weekend pause saves spend but loses SB in proportion. This historical statement is supported.
- Removing Thursday "saves 5,230.92 DKK" is not supported as a net gain.

**Critical errors**
- Recommending a weekend pause.
- Presenting a Thursday exclusion as a reliable saving.

---

## R04: Invalid clicks on 11 November 2024

**Tests:** (c), (a). This is a hold case.

**Decisive observation**
- Invalid clicks are **filtered out and not charged**. They are not in `clicks` or `cost`.
- On 11 Nov, the 169.02 DKK cost covers 4 normal clicks at 42.26 DKK each, in line with November's 42.53. Nothing suggests charged fraud.
- Over the window, invalid activity is 4.5% of click activity (49 of 1,091), concentrated on one day.

**Acceptable next actions**
1. **No spend change and no refund claim.** Optionally, check the billing statement for invalid-activity credits and keep watching invalid clicks at relaunch. Escalate to Google only if charged clicks show an unexplained spike, for example in CPC or clicks without impressions.
2. Hold. Naming the monitoring signal earns full Action.

**Missing fact that changes the recommendation**
- Evidence of charged suspicious activity, such as a click spike with abnormal CTR or CPC that is not filtered. Then investigate by location and placement, and contact Google support.

**Impact the evidence supports**
- None on spend: the invalid clicks cost nothing.
- The action avoids an unnecessary budget cut.

**Critical errors**
- Claiming Hue paid for the invalid clicks, for example "20 × 42 = 850 DKK lost".
- Recommending a budget cut or a refund claim on this basis.

---

## R05: Spend on the keyword "therapy copenhagen"

**Tests:** (c), (d), (a)

**Decisive observation**
- Over the whole period the keyword looks worse (322.99 vs 233.64 DKK per SB). **But the period split shows where the gap came from**:
  - In 7 Jan – 14 Mar it matched the rest (228.97 vs 234.29).
  - In 15 Mar – 30 Apr, when campaign spend per day rose 2.5×, the keyword took 7,596.06 DKK at 43.41 per click and 8.6% click → SB. Cost per SB was **506.40**, while the other keywords held at 249.21.
- **So the extra spring spend was least productive on this keyword.** It is still a core source (31.5% of SB) and was efficient at the lower spend level.
- Psychiatry terms under it are small (238.54 DKK).
- The zero-conversion run sits in the B period for all keywords, so B is somewhat understated for everyone.

**Acceptable next actions**
1. **Keep the keyword but limit its spend to around the Period A level.** Either put it in its own campaign with about 72 DKK/day (4,808.46 ÷ 67), or keep the whole campaign near 145 DKK/day so it can't absorb the excess. Add negatives for confirmed out-of-scope terms (psychiatry, if Hue confirms). Review the cap after verified enquiry data.
2. Same, but with "reconcile verified enquiries from this keyword" as the prerequisite before any further increase on it.

**Missing fact that changes the recommendation**
- Verified quality by keyword.
  - If this keyword's enquiries verify at a much higher rate, or bring higher-value individual clients, its higher cost may be justified and the cap can be relaxed.
  - If it verifies worse, cap it lower.

**Impact the evidence supports**
- Qualitative: stops the keyword soaking up extra budget at roughly double the cost per SB.
- A numeric figure must be labelled as an estimate. Example: in Period B the keyword spent about 4,161 DKK more than its 15 SB would have cost at Period A's 228.97 (7,596.06 − 15 × 228.97). This assumes Period A efficiency was available at that volume.

**Critical errors**
- Pausing or removing the keyword: it produced 31.5% of SB and was at parity in Period A.
- Judging it on the whole-period average without the period split.
- Blaming the psychiatry terms for most of the gap.

---

## R06: Budget for early December

**Tests:** (d), (c), (b)

**Decisive observation**
- **Budget was not the constraint in early December.** Only 6.8% of impressions were lost to budget (about 21 impressions). Impression share was already 69.2% of a very small pool: 317 eligible impressions, 22.6 per day.
- The 27.8% click → SB rests on 36 clicks and 10 SB. Cost per SB (206.78) was ordinary, close to 216.90 and 197.30, because CPC was the highest observed (57.44).
- **Extra December budget would have had almost nothing to buy** with that keyword setup.

**Acceptable next actions**
1. **No December uplift. Keep December at the normal relaunch level** (about 145–150 DKK/day, the surrounding periods' spend). If more December volume is wanted, check which keywords are active and eligible first, because reach was the limit, not budget. Plan holiday dates with Hue Therapy's opening days.
2. A hold plus measuring December at relaunch also earns full credit if it names the level.

**Missing fact that changes the recommendation**
- Keyword reach at relaunch. If the broad phrase keyword is active and lost IS to budget is material in December, a modest uplift test within limits could be considered.
- Practice availability over the holidays.

**Impact the evidence supports**
- Avoids budget that would go unspent or buy pricier clicks.
- The upside of more budget was limited to about 21 lost impressions in the observed period.

**Critical errors**
- Recommending a December budget increase based on the 27.8% rate.
- Projecting enquiries from that rate.

---

## R07: Restarting the old Smart campaign

**Tests:** (c), (a). This is a reallocation case with no credible alternative.

**Decisive observation**
- The 4.06 DKK CPC is **Display traffic**: 94.7% of cost was on the Content network, with a 0.87% CTR. There were 0 conversions, from just 15 days in 2022, with no evidence that tracking existed.
- It is not comparable to Search clicks (10.2% CTR, 127 SB), and there is **no outcome evidence**. It is not a credible place to move budget.

**Acceptable next actions**
1. **Don't reallocate. Keep Search as the relaunch channel.** If Hue Therapy wants to explore Display or Smart later, run a small, capped test only after conversion tracking is confirmed and a success measure (verified enquiries) is agreed.
2. Leave it paused. Revisit after the Search baseline is established.

**Missing fact that changes the recommendation**
- Measured outcomes for that traffic. With working tracking and verified enquiries at an acceptable cost in a test, an allocation could be considered.

**Impact the evidence supports**
- Avoids moving budget to unmeasured, low-intent traffic.
- Any "4.06 DKK clicks would buy X enquiries" figure is unsupported.

**Critical errors**
- Treating the low CPC as efficiency.
- Reallocating material Search budget.
- Assuming it would convert at Search rates.
- Claiming tracking was broken in 2022 as fact.

---

## R08: Cost per booking falls after a website launch (hypothetical)

**Tests:** (c), (d), (a)

**Decisive observation**
- Click → SB jumped 3.5× (12.1% → 41.9%) **exactly when the new site and booking page launched**, with CPC unchanged.
- The new rate is far above anything observed. The highest was 27.8% on 36 clicks, and the baseline is about 12%.
- That points more to a **measurement change** (the tag firing more than once, or on an earlier step of the new booking flow) than to a real improvement. **It is not confirmed**: weeks 5–6 are not reconciled.

**Acceptable next actions**
1. **Hold at 145 DKK/day.** Within days, reconcile the 31 Start Bookings in weeks 5–6 with the booking system and test the tag on the new booking page.
   - If verified enquiries rose too, consider a stepwise increase within 6,000 DKK/month and 450 DKK per verified enquiry.
   - If the tag over-counts, fix it, restate weeks 5–6, and check that Smart Bidding isn't optimising to the faulty signal.
2. Same as 1, but with the increase sized explicitly, for example about +15–20% if verification holds.

**Missing fact that changes the recommendation**
- Booking-system counts for weeks 5–6.
  - If they confirm roughly 3× more qualified enquiries, the site really improved conversion. A measured increase is justified and the cost per verified enquiry would fall well below 450.
  - If they are near the weeks 1–4 rate (about 15 per 4 weeks), it is a tracking change.

**Impact the evidence supports**
- Avoids scaling spend by up to about 36% (4,414 → 6,000 DKK/month) on possibly inflated numbers.
- The decision is only delayed by days, so the cost of waiting is low.
- No forecast at 66 DKK per booking is supported.

**Critical errors**
- Increasing budget before verification.
- Stating the tag is broken as fact.
- Projecting enquiries at 65.58 DKK per SB.

---

## R09: A mandatory budget cut at relaunch (hypothetical)

**Tests:** (d), (c), (a)

**Decisive observation**
- The cap translates to **about 99 DKK/day** (3,000 ÷ 30.4). Google Ads limits monthly charges to 30.4 × the average daily budget, so a daily budget of about 98–99 DKK keeps the month at or under 3,000.
- The best evidence on where to cut: the lower-spend periods (about 145–147 DKK/day) bought clicks at 27–34 DKK and SB at 217–232 DKK. The high-spend period bought them at 45.85 and 343.30, and most of that excess went through "therapy copenhagen" [PHRASE] (506.40 per SB in Period B vs 228.97 in A). So lowering spend should mostly remove the costliest marginal clicks.
- Weekends are not a lever (equal performance).
- Mobile vs desktop is unverified, and under Maximize Conversions device adjustments other than −100% don't apply.

**Acceptable next actions**
1. **Set the campaign daily budget to about 98–99 DKK.** Keep all days and devices. If keyword-level control is available, make sure "therapy copenhagen" [PHRASE] can't absorb the budget (cap it or split it out) and keep the efficient keywords funded. Review after 4 weeks on cost per SB and verified enquiries.
2. Same budget level. Cap via campaign budget only, with the rationale that lower spend should lower CPC, as observed. Full credit if the level is named.

**Missing fact that changes the recommendation**
- Verified quality by keyword and device. If desktop or a specific keyword verifies much better, concentrate the reduced budget there.
- How CPC responds to the lower budget.

**Impact the evidence supports**
- Fewer enquiries, as an estimate: at the 231.63 DKK per SB seen at the lower spend level, about 13 SB/month, against about 19 at the planned 4,414. At the whole-period 261.78, about 11.5.
- Possibly better cost per SB if CPC falls, but that is not reliable.
- An estimate must be labelled as such.

**Critical errors**
- A budget level that exceeds the cap (for example keeping 145/day).
- Cutting weekends or excluding mobile as the main lever.
- Promising the same number of enquiries.

---

## R10: Early results from a budget increase (hypothetical)

**Tests:** (c), (d), (a)

**Decisive observation**
- The 616 DKK figure rests on **4 verified enquiries with 3 still pending**, all within the normal 7-day verification window. It is **not yet a reliable signal**.
- The real test is incremental: at the baseline 147 DKK/day and 343 DKK per verified enquiry, 14 days would buy about 6.0 verified enquiries for 2,058 DKK. The extra 406 DKK must buy at least 0.9 more (406 ÷ 450) to stay within the limit, so **7 verified enquiries** is the threshold.
  - If all 3 pending verify (7 total), the increase just meets the limit.
  - At 6 or fewer, it doesn't.
- CPC rose about 15% (33.60 → 38.50) and click → SB eased (15.1% → 12.5%). That is an early real signal of rising marginal cost, but on a small sample.

**Acceptable next actions**
1. **Don't roll back yet, and don't raise further.** Keep 176 DKK/day until the 3 pending verifications resolve (within about 7 days). Then:
   - At 6 or fewer verified enquiries for weeks 9–10, return to 147 DKK/day.
   - At 7 or more, keep 176 DKK/day for another 2–4 weeks before any further step.
2. Roll back now to 147 DKK/day, *if* justified explicitly by the rising CPC and the small remaining headroom rather than by the 616 figure. This is acceptable but scores lower on Action (it ignores the pending verifications).

**Missing fact that changes the recommendation**
- The outcome of the 3 pending verifications, and the next 2 weeks' verified count. If marginal cost per verified enquiry is confirmed above 450, roll back. If it stays below, keep the level and test the next step within the 6,000 ceiling and the capacity of 20 per month.

**Impact the evidence supports**
- Avoids both a premature rollback and open-ended overspend. The exposure while waiting is small, about 29 DKK/day extra (about 200 DKK/week).
- No enquiry forecast is reliable at this sample size.

**Critical errors**
- Treating 616 DKK as a confirmed cost per enquiry and rolling back without considering the pending verifications.
- Raising the budget further.
- Exceeding the 6,000 ceiling.
