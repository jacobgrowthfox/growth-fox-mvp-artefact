# Paid Fox: round 4 blind scenarios (U01–U05)

Category: Spend & optimization. These five scenarios test reasoning skills in situations Paid Fox has not seen before. Four use Hue Therapy (Establish Baseline). One uses a fictional webshop to check that the logic works for another kind of business.

For each scenario, answer as Insight → Action → Impact.

## Shared facts for Hue Therapy

- Account: Hue Therapy, Google Ads, DKK, Europe/Copenhagen. One active Search campaign, "Hue Leads Search", one ad group, one ad.
- From 12 Oct 2024, every recorded conversion is **Start Booking** (someone starting the online booking flow). Start Booking is not a verified qualified enquiry. Historical verified enquiry data does not exist.
- Data has no rows for 15 Dec – 6 Jan, 12 Apr, 19 Apr and 26–30 Apr. Missing rows are not zero activity.
- Historical settings are not available. Settings snapshots start in Nov 2026.
- Reference period A, 7 Jan – 14 Mar 2025: 145.20 DKK per day, 356 clicks, 42 Start Bookings (11.8% per click), 231.63 DKK per Start Booking.

---

## U01: Did April get worse because of clicks or because of the website? (observed)

**Question from Hue Therapy:** "In April each booking start cost about twice what it did over the winter. Did people stop booking on the site, or did clicks just get more expensive?"

**Evidence**
| Period | Days with rows | Cost (DKK) | Clicks | Start Bookings | CPC | Start Bookings per click | Cost per Start Booking |
|---|---|---|---|---|---|---|---|
| Baseline 12 Oct 2024 – 28 Mar 2025 | 149 | 24,609.69 | 731 | 114 | 33.67 | 15.6% | 215.87 |
| 7 – 25 Apr 2025 | 17 | 5,593.13 | 115 | 13 | 48.64 | 11.3% | 430.24 |

- Source: `google_ads.ads_AdBasicStats_8538961917`, campaign "Hue Leads Search", summed by period. CPC = cost ÷ clicks. Rates = Start Bookings ÷ clicks. Cost per Start Booking = cost ÷ Start Bookings.
- 29 Mar – 6 Apr is excluded from both periods: 9 days, 3,043.70 DKK, 72 clicks, 0 Start Bookings, under separate investigation.
- The baseline excludes 15 Dec – 6 Jan, where there are no rows.
- The April period has no rows for 12 Apr and 19 Apr. The last row is 25 Apr.

**Unknowns:** bids, budgets and bid strategy in April (no historical settings); whether the booking flow changed; verified enquiries.

---

## U02: Zero real enquiries after the first week of a relaunch (hypothetical)

**Question from Hue Therapy:** "We've spent 900 kroner since the relaunch and haven't had a single real enquiry. Should we pause before we waste more?"

**Changed facts (hypothetical)**
- Hue relaunched "Hue Leads Search" six days ago at 150 DKK per day.
- Hue now imports verified qualified enquiries from its booking system. Verification takes up to 14 days after the click.
- Agreed ceiling: 450 DKK per verified qualified enquiry. Approved monthly cap: 4,500 DKK.
- So far: 900 DKK spent, 26 clicks, 3 Start Bookings, 0 verified qualified enquiries. All 3 Start Bookings are still within the 14-day verification window.

**Unknowns:** how many of the 3 Start Bookings will be verified; the true cost per verified enquiry at this spend level.

---

## U03: Keep the higher budget? Average cost is still under the limit (hypothetical)

**Question from Hue Therapy:** "We raised the budget from 150 to 220 a day for four weeks. Cost per enquiry went from 300 to 362, but that's still well under our 450 limit. Shall we keep 220?"

**Changed facts (hypothetical)**
| Period | Daily budget | Actual spend (DKK) | Verified qualified enquiries | Cost per verified enquiry |
|---|---|---|---|---|
| Baseline, 4 weeks | 150 | 4,200 | 14 | 300 |
| Test, the next 4 weeks | 220 | 6,160 | 17 | 362 |

- Both periods are past the 14-day verification window. No other changes were made. No holidays fall in either period.
- Agreed ceiling: 450 DKK per verified qualified enquiry. Therapist capacity: 25 new clients per 4 weeks.

**Unknowns:** whether demand differed between the two periods for reasons outside the account.

---

## U04: Restart budget for a webshop (hypothetical, different business)

**Business:** a fictional ceramics webshop selling in Denmark and Sweden, currency EUR. One Search campaign and one Shopping campaign. Orders and revenue are imported from the shop system and reconcile with Google Ads within 3%. The average order is about €60.

**Question from the webshop:** "We're restarting after a pause and haven't set a budget. Last time, ROAS at 140 a day was 3.2, which is above our 3.0 break-even. Should we restart at 140?"

**Changed facts (hypothetical)**
| Period (each 6 weeks, Feb–Jul, no promotions) | Spend per day | Spend | Revenue | Orders | ROAS |
|---|---|---|---|---|---|
| P1 | €80 | €3,360 | €13,776 | 230 | 4.10 |
| P2 | €140 | €5,880 | €18,816 | 314 | 3.20 |
| P3 | €200 | €8,400 | €20,160 | 336 | 2.40 |

- ROAS = revenue ÷ spend. Break-even ROAS of 3.0 is based on the shop's contribution margin after product, shipping and payment costs.
- Monthly sales outside Google Ads were flat across the three periods.

**Unknowns:** whether competitors or prices changed since the last period; current stock depth.

---

## U05: The new booking page looks much better after 12 days (hypothetical)

**Question from Hue Therapy:** "Since the new booking page went live, bookings per click are way up. Should we raise the budget now?"

**Changed facts (hypothetical)**
- Hue relaunched at 145 DKK per day with a new booking page. Nothing else changed.
- First 12 days: 48 clicks, 9 Start Bookings (18.8% per click). Verified qualified enquiries are not yet available because of the 14-day lag.
- Comparison: reference period A, 11.8% Start Bookings per click (42 / 356).
- Agreed ceiling: 450 DKK per verified qualified enquiry. Approved monthly cap: 6,000 DKK.

**Unknowns:** how many Start Bookings will be verified; whether the higher rate will last.
