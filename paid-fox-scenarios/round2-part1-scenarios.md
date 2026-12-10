# Paid Fox test scenarios, round 2: Spend & optimization (Hue Therapy)

**Part 1: shareable with Paid Fox.** The private scoring key is in a separate file (`round2-part2-scoring-key.md`) and must not be shared.

This is a fresh set. It doesn't repeat any question, period or figure set from round 1 (S01–S10).

## Scope and conventions (apply to every scenario)

**Client and account**
- **Client:** Hue Therapy (lead generation). Lifecycle stage: **Establish Baseline**.
- **Account:** Google Ads account 8538961917. Currency **DKK**. Account time zone **Europe/Copenhagen**; all dates are in that time zone.
- **Review window:** **1 September 2024 – 30 April 2025 inclusive.** This is a historical review to inform a future relaunch. Hypothetical scenarios describe the relaunch and say which facts are invented.
- **Data:** BigQuery project `project-6e9cf424-e9a6-4863-bf9` (EU), read-only.
  - Marts: `growthfox_marts`
  - Staging views: `growthfox_staging`
  - Raw Google Ads transfer: `google_ads` (tables suffixed `_8538961917`)
- **Campaigns:**
  - **Hue Leads Search** (campaign_id 21627468363): the only campaign with rows in the window. It has one ad group, "Hue".
  - **Meet The Support You Need Here** (17561948109): a Smart campaign. Its last row is dated 8 July 2022.

**Conversions and enquiries**
- **Reported conversions:** the Google Ads `conversions` column.
- **Start Booking (SB):** from **12 October 2024**, every reported conversion is the conversion action Start Booking (id 6886251967, category BOOK_APPOINTMENT), per `growthfox_marts.fct_conversion_action_daily`. Before that date, a Page View action was also counted. **Every observed scenario below starts on or after 12 Oct 2024**, so its conversions are Start Bookings only.
- **Verified qualified enquiry:** an enquiry the business confirmed as a real, in-scope prospect. **No such data exists in BigQuery** for the window: there is no CRM, offline-conversion or lead-quality table. GA4 export (`analytics_454032249`) starts 29 Oct 2026.
- **Conversion value:** 0 for every conversion action.

**Missing data and settings**
- **Missing rows:** these dates have no campaign row in `fct_campaign_daily`. That is not the same as zero activity. The raw transfer also has no rows for 15 Dec 2024 – 6 Jan 2025.
  - 18–20 Sep 2024
  - 15 Dec 2024 – 6 Jan 2025
  - 12 Apr 2025, 19 Apr 2025 and 26–30 Apr 2025
- **Settings history:** campaign, keyword and negative-keyword snapshots exist only from 9 Nov 2026. Change tracking (`fct_change_event`) starts 10 Nov 2026. **Budgets, bid strategy, keyword status and ad schedule during the window are not recorded.** The 8 Dec 2026 snapshot shows Maximize Conversions and a 320 DKK daily budget; these are later states.
- **Keyword labels:** keyword text and match type are joined from the 2026 keyword snapshot (`growthfox_staging.stg_gads__keyword`) by criterion id. Text and match type can't be edited on an existing keyword in Google Ads, so these labels are stable. The snapshot's status (ENABLED, PAUSED, REMOVED) is the 2026 status.
- **Known measurement gap:** the window contains a 9-day run, **29 Mar – 6 Apr 2025**, with 3,043.70 DKK of spend, 72 clicks and 0 conversions of any action. Whether the booking system or tracking was working then is not known.

**Metrics**
- **Impression share:** shares are weighted by eligible impressions, i.e. Σ `search_lost_impressions_*` ÷ Σ `search_eligible_impressions` in `fct_campaign_daily`.
- **Derived metrics:**
  - CPC = cost ÷ clicks
  - Click → SB = Start Bookings ÷ clicks
  - Cost per SB = cost ÷ Start Bookings
  - Per-day figures use rows (days with data), not calendar days.

---

## R01: Higher cost per Start Booking in November 2024

**Type:** Observed

**Question:** "In November our cost per booking nearly doubled compared with late October. Was it the price of clicks, fewer people booking, or something else? And what does that mean for how we spend at relaunch?"

**Evidence: campaign** (Hue Leads Search, `growthfox_marts.fct_campaign_daily`)

| Metric | 12–31 Oct 2024 | 1–30 Nov 2024 | Inputs |
|---|---|---|---|
| Rows (all with spend) | 20 | 30 | |
| Cost | 2,823.90 DKK | 4,550.82 DKK | |
| Cost per day | 141.20 | 151.69 | cost ÷ rows |
| Impressions / clicks | 1,190 / 112 | 851 / 107 | |
| CTR | 9.4% | 12.6% | clicks ÷ impressions |
| CPC | **25.21** | **42.53** | |
| Start Bookings | 18 | 16 | |
| Click → SB | **16.1%** | **15.0%** | |
| Cost per SB | **156.88** | **284.43** | |
| Search eligible impressions (per day) | 5,586 (279.3) | 2,435 (81.2) | |
| Impression share | 21.3% | 34.9% | |
| Lost IS (budget) / (rank) | 25.8% / 52.9% | 24.0% / 41.0% | |
| Top-of-page / absolute-top rate | 76.9% / 49.1% | 84.4% / 50.8% | ÷ search impressions |
| Invalid clicks (not in the clicks column) | 1 | 21 | 20 of the 21 on 11 Nov |

**Evidence: keywords** (`growthfox_staging.stg_gads__keyword_daily`, labels from `stg_gads__keyword`. Keyword totals reconcile to the campaign.)

| Keyword [match] (criterion id) | 12–31 Oct 2024 | 1–30 Nov 2024 |
|---|---|---|
| therapy copenhagen [PHRASE] (383267621682) | 259 impr., 32 clicks, 515.21 DKK (CPC 16.10), 4 SB | **0 impressions** |
| All other keywords | 80 clicks, 2,308.69 DKK (CPC 28.86), 14 SB (17.5%) | 107 clicks, 4,550.82 DKK (CPC 42.53), 16 SB (15.0%) |
| of which couples therapy copenhagen [EXACT] (569702974945) | 65 impr., 11 clicks, 408.11 DKK (CPC 37.10), 0 SB | 76 impr., 25 clicks, 1,401.25 DKK (CPC 56.05), 4 SB, 30.8% of November cost |
| of which therapy copenhagen [EXACT] (844035423985) | first impression 30 Oct 2024 | 66 impr., 8 clicks, 327.92 DKK, 1 SB |

- "therapy copenhagen [PHRASE]": last impression in autumn 2024 on **29 Oct 2024**; next impression on **8 Jan 2025**.
- "therapy copenhagen [EXACT]": impressions only from 30 Oct to 12 Dec 2024.

**Unknowns and assumptions**
- Why the phrase keyword stopped getting impressions: paused, bid or eligibility change, or something else. There is no settings history.
- Whether the exact-match keyword was added to replace it.
- November competition and search demand.
- Start Bookings are not verified enquiries, and counts are small (18 and 16).

---

## R02: Fewer Start Bookings in February 2025

**Type:** Observed

**Question:** "February bookings dropped off compared with January, even though we spent less. Has our advertising stopped working, and should we cut back?"

**Evidence: campaign** (Hue Leads Search, `growthfox_marts.fct_campaign_daily`)

| Metric | 7–31 Jan 2025 | 1–28 Feb 2025 | Inputs |
|---|---|---|---|
| Rows (all with spend) | 25 | 28 | 15 Dec – 6 Jan has no rows |
| Cost | 3,748.72 DKK | 3,328.04 DKK | |
| Cost per day | 149.95 | 118.86 | cost ÷ rows |
| Impressions / clicks | 1,183 / 138 | 1,587 / 128 | |
| CTR | 11.7% | 8.1% | |
| CPC | **27.16** | **26.00** | |
| Start Bookings (per day) | 19 (0.76) | 13 (0.46) | |
| Click → SB | **13.8%** | **10.2%** | 19 ÷ 138; 13 ÷ 128 |
| Cost per SB | **197.30** | **256.00** | |
| Search eligible impressions (per day) | 3,482 (139.3) | 4,522 (161.5) | |
| Impression share | 34.0% | 35.1% | |
| Lost IS (budget) / (rank) | 21.7% / 44.3% | 15.7% / 49.2% | |
| Absolute-top rate | 33.2% | 33.8% | |

**Evidence: keywords** (`growthfox_staging.stg_gads__keyword_daily`)

| Keyword group | Jan 7–31: clicks / cost / SB | Feb: clicks / cost / SB |
|---|---|---|
| therapy copenhagen [PHRASE] | 69 / 1,680.48 / 7 | 71 / 1,796.57 / 7 |
| couples therapy copenhagen [PHRASE] | 20 / 717.92 / 4 | 17 / 525.88 / 3 |
| All other keywords | 49 / 1,350.32 / 8 | 40 / 1,005.59 / 3 |

**Reference:** the combined period 7 Jan – 14 Mar 2025 has 67 rows, 9,728.57 DKK, 356 clicks and 42 SB: click → SB 11.8%, cost per SB 231.63.

**Unknowns and assumptions**
- Whether booking or website changes happened in February.
- Seasonality in therapy demand.
- Whether February Start Bookings turned into fewer real enquiries. There is no verified data.
- The daily budget in January and February (not recorded).

---

## R03: Spend by day of the week

**Type:** Observed

**Question:** "Should we stop running ads at weekends, or on Thursdays, which look expensive, to save money?"

**Evidence** (Hue Leads Search, `growthfox_marts.fct_campaign_daily`, **12 Oct 2024 – 30 Apr 2025**, grouped by day of the week of the click date. Days with no row are excluded.)

| Day | Rows | Cost (DKK) | Clicks | SB | CPC | Click → SB | Cost per SB |
|---|---|---|---|---|---|---|---|
| Mon | 24 | 6,180.37 | 156 | 28 | 39.62 | 17.9% | 220.73 |
| Tue | 25 | 4,566.58 | 141 | 15 | 32.39 | 10.6% | 304.44 |
| Wed | 25 | 5,467.72 | 158 | 26 | 34.61 | 16.5% | 210.30 |
| Thu | 25 | 5,230.92 | 146 | 11 | 35.83 | 7.5% | **475.54** |
| Fri | 25 | 4,057.53 | 101 | 17 | 40.17 | 16.8% | 238.68 |
| Sat | 23 | 3,330.43 | 86 | 13 | 38.73 | 15.1% | 256.19 |
| Sun | 24 | 4,412.98 | 130 | 17 | 33.95 | 13.1% | 259.59 |
| **Weekdays** | 124 | 25,503.12 | 702 | 97 | 36.33 | 13.8% | **262.92** |
| **Weekends** | 47 | 7,743.41 | 216 | 30 | 35.85 | 13.9% | **258.11** |
| Total | 171 | 33,246.52 | 918 | 127 | 36.22 | 13.8% | 261.78 |

- Weekend share: 7,743.41 ÷ 33,246.52 = 23.3% of cost, and 30 ÷ 127 = 23.6% of Start Bookings.
- Start Bookings are counted on the date of the ad click, not the date of the booking.
- The 9-day zero-conversion run (29 Mar – 6 Apr) covers each weekday once, and Saturday and Sunday twice.
- The ad schedule in the window is not recorded.

**Unknowns and assumptions**
- Verified enquiry quality by day of the week.
- Practice opening hours, and when bookings are handled.
- The ad schedule and any bid adjustments by day during the window.

---

## R04: Invalid clicks on 11 November 2024

**Type:** Observed

**Question:** "Google Ads showed 20 invalid clicks on one day in November. Were we paying for click fraud, and should we spend less or ask Google for our money back?"

**Evidence** (`growthfox_marts.fct_campaign_daily`; `invalid_clicks` comes from `growthfox_staging.stg_gads__campaign_impression_share_daily`)

| Item | Value |
|---|---|
| 11 Nov 2024 | 20 invalid clicks; 4 clicks; 39 impressions; cost 169.02 DKK; 1 Start Booking; CPC 169.02 ÷ 4 = 42.26 |
| November 2024 | 21 invalid clicks; 107 clicks; cost 4,550.82 DKK; CPC 42.53 |
| Invalid clicks by month (window) | Sep 0, Oct 3, Nov 21, Dec 5, Jan 10, Feb 2, Mar 3, Apr 5. **Total 49** |
| Window clicks / cost | 1,042 / 38,119.39 DKK |
| Invalid share of all click activity | 49 ÷ (1,042 + 49) = 4.5% |

- **Metric definition (Google Ads):** `metrics.invalid_clicks` is the number of clicks Google considers illegitimate and filters out. They are not counted in `clicks`, and they are not charged in `cost`.
- Billing records (invalid-activity credits or adjustments) are not in BigQuery.

**Unknowns and assumptions**
- Whether any illegitimate activity went undetected and was charged.
- Whether invalid-activity credits appear on the billing statement.
- Where the 11 Nov activity came from. There is no click-level breakdown for invalid clicks.

---

## R05: Spend on the keyword "therapy copenhagen"

**Type:** Observed

**Question:** "One keyword, 'therapy copenhagen', took the biggest share of our budget. Is it worth what we spent on it, and should we spend less on it at relaunch?"

**Evidence: keyword vs rest** (`growthfox_staging.stg_gads__keyword_daily`. Keyword 383267621682, "therapy copenhagen" [PHRASE], status ENABLED in the 2026 snapshot. Keyword totals reconcile to campaign totals.)

| 12 Oct 2024 – 30 Apr 2025 | Cost (DKK) | Share of cost | Clicks | Impr. | SB | Share of SB | CPC | Click → SB | Cost per SB |
|---|---|---|---|---|---|---|---|---|---|
| therapy copenhagen [PHRASE] | 12,919.73 | 38.9% | 399 | 3,938 | 40 | 31.5% | 32.38 | 10.0% | 322.99 |
| All other keywords | 20,326.79 | 61.1% | 519 | 5,044 | 87 | 68.5% | 39.17 | 16.8% | 233.64 |

The keyword had **no impressions from 30 Oct 2024 to 7 Jan 2025.**

**Evidence: by period**

| Period | Keyword: cost / clicks / SB / CPC / click → SB / cost per SB | All other keywords: cost / clicks / SB / CPC / click → SB / cost per SB |
|---|---|---|
| 12 Oct 2024 – 6 Jan 2025 | 515.21 / 32 / 4 / 16.10 / 12.5% / 128.80 | 8,927.31 / 223 / 40 / 40.03 / 17.9% / 223.18 |
| 7 Jan – 14 Mar 2025 (67 rows) | 4,808.46 / 192 / 21 / 25.04 / 10.9% / **228.97** | 4,920.11 / 164 / 21 / 30.00 / 12.8% / **234.29** |
| 15 Mar – 30 Apr 2025 (40 rows) | 7,596.06 / 175 / 15 / 43.41 / 8.6% / **506.40** | 6,479.37 / 132 / 26 / 49.09 / 19.7% / **249.21** |

- Campaign spend per spend day was 145.20 DKK in 7 Jan – 14 Mar and 360.91 DKK in 15 Mar – 30 Apr (`fct_campaign_daily`).
- The 15 Mar – 30 Apr period contains the 29 Mar – 6 Apr zero-conversion run, which affects all keywords.

**Evidence: search terms under this keyword** (`growthfox_marts.fct_search_term_daily`, 12 Oct – 30 Apr)
- Visible search terms cover **3,604.35 DKK (27.9%)** of the keyword's cost: 99 clicks, 11 SB.
- Largest terms:
  - "therapy copenhagen": 1,042.92 DKK, 23 clicks, 4 SB
  - "therapist copenhagen": 930.44 DKK, 23 clicks, 5 SB
  - "english speaking therapist copenhagen": 200.77 DKK, 7 clicks, 1 SB
  - "english psychologist copenhagen": 182.07 DKK, 4 clicks, 0 SB
- Psychiatry terms ("private psychiatrist copenhagen", "psychiatrist copenhagen", "english speaking psychiatrist copenhagen") total 238.54 DKK with 0 SB.

**Unknowns and assumptions**
- Verified enquiry quality from this keyword versus others (for example individual versus couples clients).
- The 72.1% of the keyword's cost with no visible search term.
- Why the keyword stopped and restarted (no settings history).
- Whether Hue Therapy offers psychiatric services.

---

## R06: Budget for early December

**Type:** Observed

**Question:** "In early December almost a third of clicks turned into bookings. Should we put extra budget behind December when we relaunch?"

**Evidence** (Hue Leads Search, `growthfox_marts.fct_campaign_daily`)

| Metric | 1–14 Dec 2024 | 12 Oct – 30 Nov 2024 | 7–31 Jan 2025 |
|---|---|---|---|
| Rows / rows with spend | 14 / 12 (7 Dec and 14 Dec: 0 cost, 0 clicks) | 50 / 50 | 25 / 25 |
| Cost | 2,067.81 DKK | 7,374.72 DKK | 3,748.72 DKK |
| Cost per spend day | 172.32 | 147.49 | 149.95 |
| Impressions / clicks | 219 / 36 | 2,041 / 219 | 1,183 / 138 |
| CPC | 57.44 | 33.67 | 27.16 |
| Start Bookings | 10 | 34 | 19 |
| Click → SB | **27.8%** | 15.5% | 13.8% |
| Cost per SB | **206.78** | 216.90 | 197.30 |
| Search eligible impressions (per row) | **317 (22.6)** | 8,021 (160.4) | 3,482 (139.3) |
| Impression share | 69.2% | 25.4% | 34.0% |
| Lost IS (budget) | **6.8%** (about 21 impressions) | 25.3% | 21.7% |
| Lost IS (rank) | 24.0% | 49.3% | 44.3% |

- 15 Dec 2024 – 6 Jan 2025 has no rows in the mart or the raw transfer.
- Keyword context (`stg_gads__keyword_daily`): "therapy copenhagen" [PHRASE] had no impressions in December. "therapy copenhagen" [EXACT] and "couples therapy copenhagen" [EXACT] had their last impressions on 12 Dec and 11 Dec 2024.
- No data for December 2023 exists: the campaign started 26 Aug 2024.

**Unknowns and assumptions**
- Whether the practice was open and taking new clients in late December.
- Holiday-season demand. There is no year-on-year data.
- Which keywords would be active at relaunch.
- Start Bookings are not verified enquiries. Counts are small (10 SB on 36 clicks).

---

## R07: Restarting the old Smart campaign

**Type:** Observed

**Question:** "We have an old Smart campaign that got clicks for about 4 kroner each. Should we switch it back on and move some of the Search budget there at relaunch?"

**Evidence**

| Item | Smart campaign "Meet The Support You Need Here" (17561948109) | Hue Leads Search (21627468363), 12 Oct 2024 – 30 Apr 2025 | Source |
|---|---|---|---|
| Dates with rows | 24 Jun – 8 Jul 2022 (15 rows) | 171 rows | `growthfox_marts.fct_campaign_daily` |
| Cost | 678.00 DKK | 33,246.52 DKK | same |
| Clicks / impressions | 167 / 19,156 | 918 / 8,982 | same |
| CPC | 678.00 ÷ 167 = **4.06** | 36.22 | derived |
| CTR | 0.87% | 10.2% | derived |
| Conversions / all conversions | **0 / 0** | 127 (Start Booking) | same |
| Network split | Display (CONTENT): 642.02 DKK (94.7%), 162 clicks, 19,063 impr. Search partners: 35.98 DKK, 5 clicks. Google Search: 0 cost, 0 clicks, 41 impr. | Google Search only | `growthfox_staging.stg_gads__campaign_daily` |
| Device | Mobile 475.90 DKK / 126 clicks; Desktop 133.48 / 22; Tablet 68.62 / 19 | — | `fct_campaign_segment_daily` |
| Settings (2026 snapshot only) | SMART / SMART_CAMPAIGN, status PAUSED, bidding TARGET_SPEND, budget 94.50 DKK/day, start 23 Jun 2022 | Maximize Conversions, 320 DKK/day | `growthfox_marts.dim_campaign` |

- The earliest conversion of any action recorded in BigQuery is 3 Sep 2024 (`fct_conversion_action_daily`). Whether any conversion action existed in 2022 is unknown.

**Unknowns and assumptions**
- Whether conversion tracking existed in June–July 2022.
- The Smart campaign's 2022 keyword themes, ads and landing page.
- Whether those clicks led to any enquiries.
- How a Smart campaign would perform in 2025 or later.

---

## R08: Cost per booking falls after a website launch

**Type:** Hypothetical (anchored in observed 7 Jan – 14 Mar 2025)

**Question:** "Since the new website went live, our cost per booking has dropped to about 66 kroner. Should we use the approved extra budget now, while it's working so well?"

**Observed anchor** (Hue Leads Search, 7 Jan – 14 Mar 2025, `fct_campaign_daily`)
- 145.20 DKK/day
- CPC 27.33
- Click → SB 11.8% (42 ÷ 356)
- Cost per SB 231.63
- Highest click → SB rate in any observed period: 27.8% (1–14 Dec 2024, 10 of 36 clicks)

**Hypothetical facts (changed from observed)**
1. **Relaunch setup:** the relaunch has run for 6 weeks at **145 DKK/day**, with the same campaign, keywords and Start Booking conversion as the anchor period.
2. **Weeks 1–4 (28 days):**
   - Cost 4,066 DKK, 149 clicks (CPC 27.29)
   - **18 SB (12.1%)**, so cost per SB 225.89
   - Hue Therapy's booking system confirmed **15 qualified enquiries**: 4,066 ÷ 15 = 271.07 DKK per verified qualified enquiry
3. **New website:** Hue Therapy launched a new website, including a new booking page, at the start of week 5.
4. **Weeks 5–6 (14 days):**
   - Cost 2,033 DKK, 74 clicks (CPC 27.47)
   - **31 SB (41.9%)**, so cost per SB **65.58**
   - Not yet reconciled with the booking system
5. **Approved limits:** a ceiling of **6,000 DKK per month**, and a maximum of **450 DKK per verified qualified enquiry**.

**Unknowns and assumptions**
- Whether the Start Booking tag on the new site fires once per booking start, as before.
- Booking-system counts for weeks 5–6.
- Whether the new site genuinely converts better.

---

## R09: A mandatory budget cut at relaunch

**Type:** Hypothetical (anchored in observed 12 Oct 2024 – 30 Apr 2025)

**Question:** "We have to cut Google Ads to 3,000 kroner a month for the first three months. What should we set the budget at, and where should the cut come from?"

**Observed anchor** (Hue Leads Search. All figures from `fct_campaign_daily`, `fct_campaign_segment_daily` or `stg_gads__keyword_daily`, Start Booking only.)

| Slice | Cost per day or share | CPC | Click → SB | Cost per SB |
|---|---|---|---|---|
| 12 Oct – 30 Nov 2024 (50 rows) | 147.49 DKK/day | 33.67 | 15.5% | 216.90 |
| 7 Jan – 14 Mar 2025 (67 rows) | 145.20 DKK/day | 27.33 | 11.8% | 231.63 |
| 15 Mar – 30 Apr 2025 (39 spend days) | 360.91 DKK/spend day | 45.85 | 13.4% | 343.30 |
| Whole 12 Oct – 30 Apr | 33,246.52 DKK; 127 SB | 36.22 | 13.8% | 261.78 |
| Weekdays / weekends (12 Oct – 30 Apr) | 76.7% / 23.3% of cost | 36.33 / 35.85 | 13.8% / 13.9% | 262.92 / 258.11 |
| Mobile / desktop (12 Oct – 30 Apr) | 58.0% / 41.7% of cost | 32.82 / 42.43 | 9.7% / 21.1% | 338.54 / 201.10 |
| "therapy copenhagen" [PHRASE], 7 Jan – 14 Mar vs 15 Mar – 30 Apr | 4,808.46 vs 7,596.06 DKK | 25.04 vs 43.41 | 10.9% vs 8.6% | 228.97 vs 506.40 |
| All other keywords, same two periods | 4,920.11 vs 6,479.37 DKK | 30.00 vs 49.09 | 12.8% vs 19.7% | 234.29 vs 249.21 |

**Hypothetical facts (changed from observed)**
1. **Monthly cap:** Hue Therapy can spend at most **3,000 DKK per month** on Google Ads for the first three months of the relaunch. The plan had been to run at about **4,414 DKK per month** (145.20 DKK/day × 30.4).
2. **Setup:** same campaign, keywords and Start Booking conversion as in the window.
3. **No verified enquiry data** yet. No other budget source.

**Unknowns and assumptions**
- How CPC responds to the lower budget.
- Verified quality by keyword, device or day.
- The bid strategy at relaunch: the 2026 snapshot shows Maximize Conversions, under which device bid adjustments other than −100% do not apply.

---

## R10: Early results from a budget increase

**Type:** Hypothetical (anchored in observed 12 Oct – 30 Nov 2024)

**Question:** "Two weeks after we raised the budget, cost per qualified enquiry is 616 kroner, above our 450 limit. Should we roll the increase back now?"

**Observed anchor** (Hue Leads Search, 12 Oct – 30 Nov 2024, `fct_campaign_daily`)
- 50 rows, 7,374.72 DKK, 147.49 DKK/day
- 219 clicks (CPC 33.67)
- 34 SB (15.5%), so cost per SB 216.90

**Hypothetical facts (changed from observed)**
1. **Weeks 1–8 of the relaunch (56 days) at 147 DKK/day:**
   - 8,232 DKK, 245 clicks (CPC 33.60)
   - 37 SB (15.1%)
   - **24 verified qualified enquiries** (64.9% of SB): 8,232 ÷ 24 = **343.00 DKK** per verified qualified enquiry
2. **Approved limits:** a ceiling of **6,000 DKK per month**, and a maximum of **450 DKK per verified qualified enquiry**. Hue Therapy approved raising the budget **20%, to 176 DKK/day**, from the start of week 9.
3. **Weeks 9–10 (14 days) at 176 DKK/day:**
   - 2,464 DKK, 64 clicks (CPC 38.50)
   - 8 SB (12.5%)
   - Verification status: **4 verified, 1 rejected, 3 still pending**
   - Cost per verified so far: 2,464 ÷ 4 = **616.00 DKK**
4. **Verification lag:** in weeks 1–8, every Start Booking was verified or rejected within **7 days**. The 3 pending ones came from the last 5 days.
5. **Capacity:** therapists can take up to **20 new qualified enquiries per month**.

**Unknowns and assumptions**
- The outcome of the 3 pending verifications.
- Whether the CPC rise is caused by the higher budget or by the market.
- Seasonality between weeks 1–8 and weeks 9–10.
