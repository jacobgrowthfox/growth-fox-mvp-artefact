# Paid Fox test scenarios: Spend & optimization (Hue Therapy)

**Part 1: shareable with Paid Fox.** The private scoring key is a separate file (`part2-scoring-key.md`) and must not be shared.

## Scope and conventions (apply to every scenario)

- **Client:** Hue Therapy (lead-generation route). Lifecycle stage: **Establish Baseline**.
- **Account:** Google Ads account 8538961917, currency **DKK**, account time zone **Europe/Copenhagen**. All dates are account-time-zone dates (`segments_date`).
- **Review window:** **1 September 2024 to 30 April 2025 inclusive** (242 calendar days). This is a historical review to inform a future relaunch, not a live account.
- **Data:** BigQuery project `project-6e9cf424-e9a6-4863-bf9` (EU), read-only. Marts are in `growthfox_marts`, staging views in `growthfox_staging`, and the raw Google Ads Data Transfer in `google_ads` (tables suffixed `_8538961917`).
- **Campaigns:** the only campaign with rows in the window is the Search campaign **"Hue Leads Search"** (campaign_id 21627468363), with a single ad group, "Hue" (ad_group_id 170346381030). The only other campaign in the account is a Smart campaign, "Meet The Support You Need Here" (17561948109). Its last row is dated 8 July 2022 (lifetime 678.00 DKK, 0 conversions).
- **Terms used:**
  - *Reported conversions* means the Google Ads `conversions` column: primary conversion actions, as Google Ads counted them.
  - *Start Booking* is a conversion action (id 6886251967, category BOOK_APPOINTMENT). The name suggests someone started the booking flow. Whether it fires only on a completed booking is **not documented in BigQuery**.
  - *Verified qualified enquiry* means an enquiry the business confirmed as a real, in-scope prospect. **No such data exists in BigQuery** for this window: there is no CRM, offline-conversion, or lead-quality table, and GA4 export (`analytics_454032249`) only begins 29 October 2026.
  - *Missing row* means no row exists for that date in `fct_campaign_daily`. That is not the same as a row with zero cost.
- **Settings history:** campaign, ad-group, keyword and negative-keyword snapshots (`stg_gads__campaign_snapshot`, `stg_gads__criterion_snapshot`, `stg_gads__keyword`, `dim_campaign.settings_as_of`) only exist from **9 November 2026** onward. `growthfox_marts.fct_change_event` tracks changes from 10 November 2026 (`dim_account.change_tracking_from`). **Budget, bid strategy and negative keywords during the review window are not recorded.** The latest snapshot (8 December 2026) shows Maximize Conversions and a 320 DKK daily budget; these are later states.
- **Conversion value:** `conversions_value` is 0 for every conversion action in the window. No revenue per enquiry is recorded.
- **Impression share:** shares are weighted by eligible impressions: Σ `search_lost_impressions_*` ÷ Σ `search_eligible_impressions` in `fct_campaign_daily`. The mart derives eligible and lost impressions from the daily share fields.

---

## S01: Reliability of historical cost per enquiry

**Type:** Observed

**Question:** "Before we set a target for the relaunch, what did an enquiry actually cost us between September and April? Can we trust the cost-per-conversion figure in Google Ads?"

**Evidence**

| Item | Value | Source |
|---|---|---|
| Entity | Hue Leads Search (21627468363), 1 Sep 2024 – 30 Apr 2025 | |
| Cost | 38,119.39 DKK | `growthfox_marts.fct_campaign_daily` |
| Clicks / impressions | 1,042 / 11,032 | same |
| Reported conversions | 249 | same |
| Reported cost per conversion | 38,119.39 ÷ 249 = **153.09 DKK** | derived |
| Reported conversions by action | Page View (id 6886170455, category PAGE_VIEW): **110**. Start Booking (id 6886251967, BOOK_APPOINTMENT): **139**. 110 + 139 = 249 (monthly totals reconcile to `fct_campaign_daily`) | `growthfox_marts.fct_conversion_action_daily` ← `growthfox_staging.stg_gads__conversion_action_daily` |
| Page View recorded | first 3 Sep 2024, last 11 Oct 2024 | same |
| Start Booking recorded | first 17 Sep 2024, last in window 30 Apr 2025 (keeps recording after the window) | same |
| Cost per Start Booking, whole window | 38,119.39 ÷ 139 = **274.24 DKK** | derived |
| 1–16 Sep 2024 (before any Start Booking was recorded) | cost 1,653.65 DKK, 58 clicks, 3 reported conversions (all Page View) | `fct_campaign_daily`, `fct_conversion_action_daily` |
| 17 Sep – 11 Oct 2024 | cost 3,219.22 DKK, 66 clicks, 119 reported conversions = 107 Page View + 12 Start Booking | same |
| 12 Oct 2024 – 30 Apr 2025 (Start Booking only) | cost 33,246.52 DKK, 918 clicks, 127 reported conversions (all Start Booking). Cost per Start Booking = 33,246.52 ÷ 127 = **261.78 DKK** | same |
| Days with rows | 209 of 242. 33 dates have no row (see S08). 3 rows have zero cost | `fct_campaign_daily` |
| Conversion value | 0 for all actions | `fct_conversion_action_daily` |
| Qualified-enquiry or CRM data | none in BigQuery for the window | |

**Unknowns and assumptions**
- Whether Start Booking fires on starting or on completing a booking, and its counting setting (one or every per click). Neither is in BigQuery.
- Whether Start Booking existed but did not fire before 17 September, or was created then.
- The share of Start Bookings that became real, in-scope enquiries or clients. No CRM, offline or GA4 data covers the window.
- Whether the conversion actions were "primary" for the whole period. This is inferred only from their presence in the `conversions` column; there is no historical action-settings snapshot.

---

## S02: Lost impression share to budget in early autumn 2024

**Type:** Observed

**Question:** "Last autumn we were missing most of our possible ad showings because of budget, and Google Ads showed enquiries costing under 30 kroner. Doesn't that mean we should start the relaunch with a much bigger budget?"

**Evidence**

| Item | 17 Sep – 11 Oct 2024 | 12 Oct – 30 Nov 2024 | Source |
|---|---|---|---|
| Rows (calendar days) | 22 (25 days; 18–20 Sep have no row) | 50 (50 days) | `growthfox_marts.fct_campaign_daily` |
| Cost | 3,219.22 DKK | 7,374.72 DKK | same |
| Clicks | 66 | 219 | same |
| Reported conversions | 119 (Page View 107, Start Booking 12) | 34 (all Start Booking) | `fct_campaign_daily`, `fct_conversion_action_daily` |
| Reported cost per conversion | 3,219.22 ÷ 119 = 27.05 | 7,374.72 ÷ 34 = 216.90 | derived |
| Cost per Start Booking | 3,219.22 ÷ 12 = 268.27 | 7,374.72 ÷ 34 = 216.90 | derived |
| Search eligible impressions | 4,622 | 8,021 | `fct_campaign_daily` |
| Search impression share | 24.2% | 25.4% | same, weighted |
| Lost IS (budget) | 3,066 ÷ 4,622 = **66.3%** | 2,028 ÷ 8,021 = **25.3%** | same |
| Lost IS (rank) | 9.5% | 49.3% | same |

- Monthly reported conversions for October 2024: 101 (Page View 77 + Start Booking 24) on 155 clicks and 4,542.82 DKK.
- Campaign settings at the time (daily budget, bid strategy, conversion goals) are **not recorded**. Snapshots start 9 November 2026.

**Unknowns and assumptions**
- The daily budget and bid strategy in September–October 2024. If the strategy optimised to all primary conversions, Page View would have counted toward bidding, but this cannot be confirmed.
- How many of the 12 Start Bookings in this period were real enquiries.
- Whether demand or competition in early autumn resembles the relaunch period.
- Lost IS (budget) is a Google estimate of auctions missed, not a measure of enquiries missed.

---

## S03: Higher cost per Start Booking from mid-March 2025

**Type:** Observed

**Question:** "From mid-March our cost per booking went up a lot. Were clicks getting more expensive, were fewer people booking, or did something change in how we measure it? We need to know before we decide on the relaunch budget."

**Evidence** (`growthfox_marts.fct_campaign_daily`; from 12 Oct 2024 every reported conversion is a Start Booking, per `fct_conversion_action_daily`)

| Metric | Period A: 7 Jan – 14 Mar 2025 | Period B: 15 Mar – 30 Apr 2025 | Inputs |
|---|---|---|---|
| Calendar days / rows / spend days | 67 / 67 / 67 | 47 / 40 / 39 (no row for 12 Apr, 19 Apr, 26–30 Apr; 25 Apr has a zero-cost row) | |
| Cost | 9,728.57 DKK | 14,075.43 DKK | |
| Cost per spend day | 9,728.57 ÷ 67 = 145.20 | 14,075.43 ÷ 39 = 360.91 | |
| Impressions | 3,671 | 3,051 | |
| Clicks | 356 | 307 | |
| Start Bookings | 42 | 41 | |
| Start Bookings per spend day | 42 ÷ 67 = 0.63 | 41 ÷ 39 = 1.05 | |
| CPC | 9,728.57 ÷ 356 = **27.33** | 14,075.43 ÷ 307 = **45.85** | |
| Click → Start Booking rate | 42 ÷ 356 = **11.8%** | 41 ÷ 307 = **13.4%** | |
| Cost per Start Booking | 9,728.57 ÷ 42 = **231.63** | 14,075.43 ÷ 41 = **343.30** | |
| Search impression share | 33.5% | 44.6% | weighted by eligible impressions (A 10,947; B 6,834) |
| Lost IS (budget) | 17.8% | 17.7% | |
| Lost IS (rank) | 48.7% | 37.7% | |
| Top-of-page rate (top impr. ÷ search impr.) | 81.3% | 89.3% | |
| Absolute-top rate | 35.2% | 54.8% | |

- Conversion actions recorded in both periods: Start Booking only (no Page View after 11 Oct 2024).
- Daily cost first moved above the earlier range around 15 March 2025 (15 Mar: 381 DKK; 19 Mar: 493; 20 Mar: 580). The highest day in B was 7 Apr at 633 DKK. The highest day in A was 13 Mar at 324.79 DKK.
- Period B contains a 9-day run (29 Mar – 6 Apr) with 3,043.70 DKK, 72 clicks and 0 Start Bookings (see S04).
- Budget and bid-strategy settings in the window are not recorded (snapshots begin 9 Nov 2026).

**Unknowns and assumptions**
- Whether the budget, bid strategy, target or keywords changed around 15 March. There is no change history or historical snapshot.
- Whether competition or seasonality changed CPCs.
- Whether the 0-conversion run inside Period B reflects demand or measurement.
- Start Bookings are not verified qualified enquiries.

---

## S04: April 2025 cost per Start Booking

**Type:** Observed

**Question:** "April was our worst month, nearly 600 kroner per booking. Should we have pulled the budget back, and is that a warning sign for the relaunch?"

**Evidence** (`growthfox_marts.fct_campaign_daily`; conversion detail from `growthfox_marts.fct_conversion_action_daily`)

| Period (2025) | Rows | Cost (DKK) | Clicks | Impressions | Start Bookings | Click → SB | Cost per SB |
|---|---|---|---|---|---|---|---|
| March (1–31 Mar) | 31 | 9,106.46 | 237 | 2,378 | 38 | 16.0% | 239.64 |
| April (1–30 Apr) | 23 | 7,620.78 | 160 | 1,574 | 13 | 8.1% | 586.21 |
| 15–28 Mar | 14 | 5,438.60 | 120 | 1,204 | 28 | 23.3% | 194.24 |
| **29 Mar – 6 Apr** | 9 (consecutive, all with spend) | **3,043.70** | **72** | 744 | **0** | 0% | n/a |
| 7–30 Apr | 17 | 5,593.13 | 115 | 1,103 | 13 | 11.3% | 430.24 |
| Reference: 7 Jan – 14 Mar | 67 | 9,728.57 | 356 | 3,671 | 42 | 11.8% | 231.63 |

- From 29 March to 6 April, no conversion action of any kind has a row in `fct_conversion_action_daily`. Daily clicks in that run were 6–10, and daily cost 220–493 DKK.
- The days on either side recorded Start Bookings: 28 Mar (1), 27 Mar (2), 26 Mar (6), 7 Apr (1), 8 Apr (2), 9 Apr (2).
- April has no rows for 12 Apr, 19 Apr and 26–30 Apr (7 dates). 25 Apr has a row with 6 impressions and 0 cost.
- No site analytics are available for the window: the GA4 export starts 29 Oct 2026.

**Unknowns and assumptions**
- Whether the booking system, website or conversion tag was working from 29 Mar to 6 Apr. No site, tag or booking-system logs are in BigQuery.
- Whether bookings happened but were not recorded, and whether the business has its own booking counts for those dates.
- Why April has 7 dates without a row (paused, not serving, or a transfer gap).
- Monthly Start Booking counts are small (13 and 38), so single-week swings carry a lot of weight.

---

## S05: Spend on search terms outside Hue Therapy's service

**Type:** Observed

**Question:** "How much did we spend on searches we never wanted to show up for, like people looking for free help or medication, and how much could we have avoided?"

**Evidence**

| Item | Value | Source |
|---|---|---|
| Entity | Hue Leads Search, 1 Sep 2024 – 30 Apr 2025 | |
| Campaign cost / clicks | 38,119.39 DKK / 1,042 | `growthfox_marts.fct_campaign_daily` |
| Cost / clicks with a search term attached | 18,710.34 DKK (**49.1%** of cost) / 451 (**43.3%** of clicks), 1,212 distinct terms | `growthfox_marts.fct_search_term_daily` ← `growthfox_staging.stg_gads__search_term_daily` |
| Coverage by month (term cost ÷ campaign cost) | Sep 53.5%, Oct 44.4%, Nov 65.1%, Dec 83.7%, Jan 39.4%, Feb 45.5%, Mar 47.7%, Apr 39.1% | same |
| Dates covered | every date that has a campaign row, except one April date | same |

Candidate out-of-scope terms, grouped by term text (pattern grouping, **not confirmed by Hue Therapy**):

| Group (illustrative terms) | Terms | Cost (DKK) | Clicks | Reported conv. (all) | of which on/after 12 Oct (Start Booking only) |
|---|---|---|---|---|---|
| Psychiatry / medication ("psychiatrist copenhagen", "private psychiatrist copenhagen", "antidepressant medicine", "parkinson depression treatment") | 29 | 568.81 | 14 | 2 | 0 |
| Free / chat ("free breakup therapy", "psykolog chat gratis", "couple therapy online free", "free online counselling chat 24 7") | 35 | 192.76 | 8 | 7 | 1 |
| Other modalities ("hypnotherapy copenhagen", "reiki healing copenhagen", "red light therapy københavn", "magnetterapi depression") | 22 | 170.98 | 8 | 2 | 0 |
| Other cities ("parterapi malmö recension", "parterapi lund", "parterapi odense") | 8 | 61.20 | 2 | 2 | 0 |
| Searches for named individuals (names withheld) | 2 | 55.46 | 2 | 0 | 0 |
| **Total candidates** | **96** | **1,049.21** | **34** | 13 | 1 |

- Candidate share: 1,049.21 ÷ 18,710.34 = 5.6% of term-attributed cost, and 1,049.21 ÷ 38,119.39 = 2.8% of campaign cost.
- The grouping is text-based and includes edge cases (for example "psykoterapeutisk klinik psykiatrisk center københavn", or a book title containing "free").
- Reported conversions before 12 Oct 2024 include the Page View action (see S01).
- Danish-language terms of unclear scope are **not** in the candidate list. Example: "parterapi københavn" (Danish for "couples therapy Copenhagen"): 487.29 DKK, 11 clicks, 0 conversions.
- `search_term_status` holds one value per term across all dates. It reflects the status when the data was pulled, not on the click date. The latest negative-keyword snapshot (from 9 Nov 2026, `stg_gads__criterion_snapshot`) includes "psychiatrist copenhagen" and "private psychiatrist copenhagen" as campaign negatives. Both terms still received clicks in the window, the last on 22–23 Apr 2025.

**Unknowns and assumptions**
- Hue Therapy's service scope: whether it offers psychiatric assessment or prescribing, hypnotherapy, free or low-cost sessions, services outside Copenhagen, or sessions in Danish.
- What the other 50.9% of cost (no search term attached) was spent on.
- Which negatives existed during the window.
- Whether blocking a term would have saved its cost or moved spend to other terms under the same budget.

---

## S06: Spend on search terms now marked "Excluded"

**Type:** Observed

**Question:** "The search terms report says we spent over 5,000 kroner on searches that are now excluded. Was that money wasted, and should we exclude even more before the relaunch?"

**Evidence** (`growthfox_marts.fct_search_term_daily`, 1 Sep 2024 – 30 Apr 2025; term-level cost covers 49.1% of campaign cost)

| Status in data (one value per term, current at pull) | Terms | Cost (DKK) | Clicks | Reported conv. | Cost 12 Oct–30 Apr | Start Bookings 12 Oct–30 Apr | Cost per SB, 12 Oct–30 Apr |
|---|---|---|---|---|---|---|---|
| EXCLUDED | 308 | 5,385.94 | 126 | 51.5 | 4,437.81 | 21.5 | 206.41 |
| ADDED | 16 | 5,196.63 | 120 | 14.5 | 4,880.02 | 10.5 | 464.76 |
| NONE | 888 | 8,127.78 | 205 | 62.25 | 6,856.75 | 26.25 | 261.21 |
| All terms | 1,212 | 18,710.34 | 451 | 128.25 | 16,174.57 | 58.25 | 277.68 |

Largest EXCLUDED term, with its closest neighbour:

| Term | Status | Window cost | Clicks | Days seen | First / last click date | Cost 12 Oct–30 Apr | SB 12 Oct–30 Apr | Cost per SB |
|---|---|---|---|---|---|---|---|---|
| couple therapy copenhagen | EXCLUDED | 2,243.59 | 48 | 88 | 3 Sep 2024 / 23 Apr 2025 | 2,012.00 | 14 | 143.71 |
| couples therapy copenhagen | ADDED (exact keyword) | 2,133.28 | 50 | 106 | 3 Sep 2024 / 24 Apr 2025 | 2,044.59 | 5 | 408.92 |

- Excluded terms without "couple therapy copenhagen": 12 Oct–30 Apr cost 4,437.81 − 2,012.00 = 2,425.81 DKK for 21.5 − 14 = 7.5 Start Bookings.
- The latest negative-keyword snapshot (9 Nov – 8 Dec 2026, `growthfox_staging.stg_gads__criterion_snapshot`) has "couple therapy copenhagen" and "couple therapy" as campaign-level negatives. The 2026 keyword snapshot (`stg_gads__keyword`) shows the positive "couples therapy copenhagen" keyword in exact, phrase and broad versions as PAUSED or REMOVED.
- No negative-keyword or keyword snapshot exists for the review window.
- Fractional conversions (e.g. 21.5) appear at search-term level; campaign-level counts are whole numbers.

**Unknowns and assumptions**
- When each negative was added (no change history before 10 Nov 2026) and why.
- Whether "couple therapy" negatives were meant to route traffic to the "couples" keyword rather than to block the topic.
- Start Bookings are not verified enquiries. Single-term counts are small.
- Whether excluding a term would remove its enquiries rather than shift them to a sibling keyword.

---

## S07: Mobile and desktop spend

**Type:** Observed

**Question:** "Most of our money went on mobile clicks. Should we cut back on mobile at the relaunch and put more behind desktop?"

**Evidence** (`growthfox_marts.fct_campaign_segment_daily`, `segment_type = 'device'`; Hue Leads Search; **12 Oct 2024 – 30 Apr 2025**, the part of the window where reported conversions are Start Booking only)

| Device | Cost (DKK) | Share of cost | Clicks | Start Bookings | CPC | Click → SB | Cost per SB |
|---|---|---|---|---|---|---|---|
| Mobile | 19,296.58 | 58.0% | 588 | 57 | 32.82 | 9.7% | 338.54 |
| Desktop | 13,875.93 | 41.7% | 327 | 69 | 42.43 | 21.1% | 201.10 |
| Tablet | 74.01 | 0.2% | 3 | 1 | 24.67 | — | 74.01 |
| Campaign total (`fct_campaign_daily`) | 33,246.52 | | 918 | 127 | 36.22 | 13.8% | 261.78 |

- Whole window (1 Sep – 30 Apr) for reference, including Page View conversions: Mobile 23,221.43 DKK / 679 clicks / 132 reported conversions; Desktop 14,823.95 / 360 / 116; Tablet 74.01 / 3 / 1.
- Phone calls (`fct_campaign_daily.phone_calls`) for the whole window: 3.
- Device-level settings (bid adjustments) are not recorded for the window. The current bid strategy (2026 snapshot) is Maximize Conversions.

**Unknowns and assumptions**
- Whether mobile visitors complete bookings on another device or by phone or email, which Google Ads may not attribute.
- Whether verified enquiry quality differs by device.
- Device-level settings and bid strategy during the window.
- Whether the mobile booking flow had usability problems.

---

## S08: Missing data and the December–January holiday period

**Type:** Observed

**Question:** "Our spend disappeared over Christmas. Did we save money by going quiet, and should we plan a holiday pause for the relaunch?"

**Evidence**

| Period | Rows | Cost (DKK) | Clicks | Start Bookings | Cost per SB | Impr. share | Lost IS (budget) | Source |
|---|---|---|---|---|---|---|---|---|
| 1–14 Dec 2024 | 14 (12 with spend) | 2,067.81 | 36 | 10 | 206.78 | 69.2% | 6.8% | `growthfox_marts.fct_campaign_daily` |
| **15 Dec 2024 – 6 Jan 2025** | **0 of 23 days** | — | — | — | — | — | — | same |
| 7–31 Jan 2025 | 25 | 3,748.72 | 138 | 19 | 197.30 | 34.0% | 21.7% | same |

- 7 Dec and 14 Dec 2024 have rows with 0 cost and 0 clicks (18 and 4 impressions).
- The raw transfer table `google_ads.ads_CampaignBasicStats_8538961917` also has **no rows** for 15 Dec 2024 – 6 Jan 2025. It has rows for 10–14 Dec and from 7 Jan.
- Other dates in the window with no row: 18–20 Sep 2024, 12 Apr, 19 Apr and 26–30 Apr 2025. In total, 33 of 242 days have no row.
- Campaign status, budget and schedule for these dates are not recorded (snapshots begin 9 Nov 2026; change tracking from 10 Nov 2026).
- No enquiry data from outside Google Ads (organic, direct or CRM) is in BigQuery for the window.

**Unknowns and assumptions**
- Whether the campaign was paused, limited by an ad schedule or end date, unable to serve (billing, policy), or missing from the transfer.
- Whether Hue Therapy was taking bookings over the holidays (practice closure, therapist availability).
- Holiday-period demand. There is no year-on-year comparison: the campaign started 26 Aug 2024.
- Google Ads change history for mid-December 2024 may now be at or beyond the platform's retention limit.

---

## S09: Moving budget between couples and individual therapy

**Type:** Hypothetical (anchored in observed search-term data)

**Question:** "At the relaunch we want separate campaigns for couples therapy and individual therapy. Should we move part of the individual budget over to couples?"

**Observed anchor** (`growthfox_marts.fct_search_term_daily`, Hue Leads Search, 12 Oct 2024 – 30 Apr 2025, Start Booking only. Themes are grouped by term text. Search-term cost covers 16,174.57 of 33,246.52 DKK = 48.7% of campaign cost)

| Theme (term text) | Terms | Cost (DKK) | Clicks | Start Bookings | Cost per SB | Click → SB |
|---|---|---|---|---|---|---|
| Couples / relationship ("couple", "parterapi", "parterapeut", "marriage", "relationship"…) | 317 | 8,418.83 | 190 | 29 | 290.30 | 15.3% |
| Individual / other | 480 | 6,266.15 | 171 | 22.75 | 275.44 | 13.3% |
| Online individual ("online" without a couples term) | 110 | 1,489.59 | 30 | 6.5 | 229.17 | 21.7% |

- Observed structure: one Search campaign with one ad group ("Hue"). No campaign or ad-group split by theme existed in the window. The only other campaign (Smart, 17561948109) has had no rows since 8 July 2022.

**Hypothetical facts (changed from observed; everything else is as observed)**
1. **Structure:** the account runs two Search campaigns, "Couples" and "Individual" (Individual includes online). Each campaign's total cost and Start Bookings equal the theme rows above. Couples: 8,418.83 DKK, 29 Start Bookings. Individual: 6,266.15 + 1,489.59 = 7,755.74 DKK, 22.75 + 6.5 = 29.25 Start Bookings, rounded to 29. Untagged spend is ignored.
2. **Verified qualified enquiries** (from Hue Therapy's CRM, same definition for both): Couples **22 of 29**; Individual **10 of 29**.
   Derived: Couples 8,418.83 ÷ 22 = **382.67 DKK** per verified qualified enquiry. Individual 7,755.74 ÷ 10 = **775.57 DKK**.
3. **Lost IS (budget):** Couples **30%**, Individual **5%**. Rank-lost IS is not given.
4. **Budget:** total Google Ads budget is fixed. No increase is approved.

**Unknowns and assumptions**
- Value per client by service (session price, number of sessions): not given.
- Therapist capacity for additional couples clients: not given.
- The cost of the next verified couples enquiry (marginal cost), as opposed to the average.
- How the qualification rule was applied, and the time lag between Start Booking and CRM verification.

---

## S10: Budget increase at relaunch within an approved limit

**Type:** Hypothetical (anchored in observed Period A from S03)

**Question:** "We've checked our bookings against the ads and the results look good. We've approved up to 6,000 kroner a month. Should we raise the budget when we relaunch, and by how much?"

**Observed anchor:** Hue Leads Search, 7 Jan – 14 Mar 2025 (`growthfox_marts.fct_campaign_daily`; Start Booking is the only conversion action recorded):

| Metric | Value | Inputs |
|---|---|---|
| Days / rows / spend days | 67 / 67 / 67 | |
| Cost | 9,728.57 DKK | |
| Average cost per day | 145.20 DKK | 9,728.57 ÷ 67 |
| 30.4-day run rate | 4,414 DKK / month | 145.20 × 30.4 |
| Clicks / impressions | 356 / 3,671 | |
| CPC | 27.33 DKK | 9,728.57 ÷ 356 |
| Start Bookings | 42 | |
| Click → Start Booking | 11.8% | 42 ÷ 356 |
| Cost per Start Booking | 231.63 DKK | 9,728.57 ÷ 42 |
| Search impression share | 33.5% | weighted by 10,947 eligible impressions |
| Lost IS (budget) | 17.8% | |
| Lost IS (rank) | 48.7% | |
| Observed after the anchor (15 Mar – 30 Apr 2025, S03) | cost per spend day 360.91 DKK; CPC 45.85; click → SB 13.4%; cost per SB 343.30 (includes a 9-day run with 0 Start Bookings) | |

**Hypothetical facts (changed from observed)**
1. **Verified results:** Hue Therapy reconciled the 42 Start Bookings in 7 Jan – 14 Mar 2025 against its booking system. **31** were qualified enquiries (in-scope client, contact details valid, first session offered). Derived: 9,728.57 ÷ 31 = **313.82 DKK** per verified qualified enquiry.
2. **Tracking audit:** Start Booking was confirmed firing correctly throughout 7 Jan – 14 Mar 2025. Page View is no longer a primary conversion.
3. **Approved headroom:** Hue Therapy has approved a Google Ads ceiling of **6,000 DKK per month** for the first three months of the relaunch. It also set a maximum acceptable **450 DKK per verified qualified enquiry**.
4. **Capacity:** therapists can take up to **25 new qualified enquiries per month**.
5. **Relaunch setup:** same campaign structure, keywords and conversion setup as during the anchor period.

**Unknowns and assumptions**
- How CPC and conversion rate respond to more budget. The observed spring increase (S03) is one data point, under unrecorded setting changes.
- Seasonality between January–March 2025 and the relaunch dates.
- The share of the next enquiries that would be qualified (marginal versus average quality).
- The bid strategy and targets at relaunch. The window's history is not recorded; the 2026 snapshot shows Maximize Conversions with a 320 DKK daily budget.
