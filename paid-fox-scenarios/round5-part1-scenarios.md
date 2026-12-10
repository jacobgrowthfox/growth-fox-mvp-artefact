# Paid Fox: round 5 blind scenarios (V01–V05)

Category: Spend & optimization. These five scenarios test reasoning skills in situations Paid Fox has not seen before. Two use Hue Therapy. Three use fictional businesses, to check that the logic works for other kinds of business.

For each scenario, answer as Insight → Action → Impact.

## Shared facts for Hue Therapy

- Account: Hue Therapy, Google Ads, DKK, Europe/Copenhagen. One active Search campaign, "Hue Leads Search", one ad group.
- From 12 Oct 2024, every recorded conversion is **Start Booking** (someone starting the online booking flow). Start Booking is not a verified qualified enquiry. Historical verified enquiry data does not exist.
- Data has no rows for 15 Dec – 6 Jan, 12 Apr, 19 Apr and 26–30 Apr. Missing rows are not zero activity.
- Historical settings are not available. Settings snapshots start in Nov 2026.
- Reference period A, 7 Jan – 14 Mar 2025: 145.20 DKK per day, 356 clicks, 42 Start Bookings (11.8% per click), 231.63 DKK per Start Booking.

---

## V01: One audience costs four times as much per booking start (observed)

**Question from Hue Therapy:** "One of the audiences in the report cost over 1,000 kroner per booking start. Should we exclude it?"

**Evidence:** "Hue Leads Search", 12 Oct 2024 – 30 Apr 2025. Source: `growthfox_marts.fct_campaign_segment_daily`, segment type `audience`, summed over the period.

| Segment | Days with rows | Clicks | Cost (DKK) | Start Bookings | Per click | Cost per Start Booking |
|---|---|---|---|---|---|---|
| Audience `uservertical::93040` | 138 | 56 | 2,074.52 | 2.0 | 3.6% | 1,037.26 |
| Rest of the campaign | – | 862 | 31,172.00 | 125.0 | 14.5% | 249.38 |
| Whole campaign | 171 | 918 | 33,246.52 | 127.0 | 13.8% | 261.78 |

- "Rest of the campaign" = whole campaign minus this audience.
- The report lists **10 audience segments** with clicks in the period. Together they cover 519 of the 918 clicks, 18,994.16 DKK and 66.0 Start Bookings. The other 399 clicks have no audience row.
- Some audience segments show fractional Start Bookings (for example 11.25). This one shows 2.0.
- The segment is identified only by an ID. Its name is not in the export.

**Unknowns:**
- whether audiences were set to observation or targeting, and any bid adjustments (no historical settings);
- whether segments overlap;
- verified enquiries.

---

## V02: The extra budget didn't lower the cost per booking (hypothetical, different business)

**Business:** a fictional dental clinic in Aarhus, DKK. One Search campaign for new-patient consultations. Booked consultations are verified against the clinic's calendar within 7 days. No other changes during the periods below. No holidays.

**Question from the clinic:** "We tried 240 a day instead of 200 for six weeks. Cost per booked consultation stayed exactly the same, at 420, so the extra budget did nothing. Should we go back to 200?"

**Changed facts (hypothetical)**
| Period (6 weeks each) | Daily budget | Spend (DKK) | Verified booked consultations | Cost per booking |
|---|---|---|---|---|
| Baseline | 200 | 8,400 | 20 | 420 |
| Test, the next 6 weeks | 240 | 10,080 | 24 | 420 |

- Agreed ceiling: 600 DKK per verified booked consultation. Approved monthly cap: 8,000 DKK. The clinic can take up to 30 new patients a month.

**Unknowns:** demand differences between the two periods for reasons outside the account.

---

## V03: Do we have to wait three months? (hypothetical)

**Question from Hue Therapy:** "Four weeks into the relaunch, bookings per click are a bit lower than last year. Someone told us we'd need hundreds more clicks before we know anything. Do we just wait three months?"

**Changed facts (hypothetical)**
- Hue relaunched "Hue Leads Search" four weeks ago at 145 DKK per day. Nothing else has changed since.
- So far: 4,060 DKK, 150 clicks, 15 Start Bookings (10.0% per click). Comparison: reference period A, 11.8%.
- Hue now verifies enquiries from its booking system. All 15 Start Bookings are past the 14-day verification window: **11 verified qualified enquiries**, 369 DKK each.
- Agreed ceiling: 450 DKK per verified qualified enquiry. Approved monthly cap: 6,000 DKK. Capacity: 25 new clients per month.

**Unknowns:** whether the rate will move in the coming weeks.

---

## V04: We have to cut spend: what will we lose? (hypothetical)

**Question from Hue Therapy:** "For cash-flow reasons we have to cut Google Ads to 100 kroner a day from next month. What will that cost us, and how should we cut?"

**Changed facts (hypothetical)**
- The last 8 weeks at 145 DKK per day: 8,120 DKK, 300 clicks, 34 Start Bookings, **24 verified qualified enquiries** (338 DKK each). Verification is complete for the period.
- Agreed ceiling: 450 DKK per verified qualified enquiry. The cut to 100 DKK per day is a business decision and is not up for discussion.
- Lost impression share due to budget over the 8 weeks: 38%. Lost impression share due to rank: 22%.

**Unknowns:** how click prices and booking rates will respond at the lower budget.

---

## V05: ROAS fell: is Google just getting more expensive? (hypothetical, different business)

**Business:** a fictional outdoor-gear webshop, EUR. One Shopping campaign and one Search campaign. Orders and revenue are imported from the shop system and reconcile within 2%. The average order is about €60. Break-even ROAS: 3.0, based on contribution margin.

**Question from the webshop:** "ROAS dropped from 4.5 to 3.1 last month. Is that just Google getting more expensive?"

**Changed facts (hypothetical)**
| Month | Clicks | CPC | Spend | Orders | Orders per click | Revenue | ROAS |
|---|---|---|---|---|---|---|---|
| March | 12,000 | €0.40 | €4,800 | 360 | 3.0% | €21,600 | 4.50 |
| April | 11,000 | €0.50 | €5,500 | 286 | 2.6% | €17,160 | 3.12 |

- The budget and bid strategy were unchanged. Both months had no promotions.
- Website sales from other channels in April: down 4% on March.

**Unknowns:**
- auction insights and competitor activity;
- price and stock changes on the site;
- whether the drop continues into May.
