# Paid Fox test scenarios, round 3: Spend & optimization (Hue Therapy)

**Part 1: shareable with Paid Fox.** The private scoring key is in a separate file (`round3-part2-scoring-key.md`) and must not be shared.

This is a short, focused set of five scenarios. It does not repeat any question or figure set from rounds 1 and 2.

## Scope and conventions (apply to every scenario)

- **Client:** Hue Therapy (lead generation). Lifecycle stage: **Establish Baseline**.
- **Account:** Google Ads account 8538961917, currency **DKK**, account time zone **Europe/Copenhagen**. All dates are in that time zone.
- **Review window:** **1 September 2024 – 30 April 2025 inclusive.** This is a historical review to inform a future relaunch. Hypothetical scenarios describe the relaunch and say which facts are invented.
- **Data:** BigQuery project `project-6e9cf424-e9a6-4863-bf9` (EU), read-only. Marts are in `growthfox_marts`; staging views are in `growthfox_staging`.
- **Campaign:** one Search campaign, **Hue Leads Search** (21627468363), with one ad group ("Hue") and one shared daily budget.
  - Keywords can't be given their own budgets inside this structure.
  - The 2026 settings snapshot shows Maximize Conversions bidding.
  - Budgets and bid settings during the window are **not recorded**. Settings snapshots start 9 Nov 2026.
- **Conversions:**
  - From **12 Oct 2024**, every reported conversion is **Start Booking (SB)** (conversion action 6886251967).
  - All observed scenarios below start on or after that date.
  - SB is a booking *start* recorded by Google Ads, **not a verified qualified enquiry**. No verified-enquiry data exists in BigQuery for the window.
- **Missing rows:** no campaign rows exist for 15 Dec 2024 – 6 Jan 2025, 12 Apr, 19 Apr or 26–30 Apr 2025.
- **Known measurement gap:** 29 Mar – 6 Apr 2025 has 3,043.70 DKK of spend, 72 clicks and 0 conversions of any kind. Whether booking or tracking worked then is unknown.
- **Keyword labels:** keyword text and match type come from the 2026 snapshot (`growthfox_staging.stg_gads__keyword`), joined by criterion id. Neither can be edited in Google Ads, so they are reliable.
- **Derived metrics:**
  - CPC = cost ÷ clicks
  - click → SB = SB ÷ clicks
  - cost per SB = cost ÷ SB
  - A month is 30.4 days when converting daily to monthly figures.

---

## T01: Moving budget between two keywords

**Type:** Observed

**Question:** "The 'couples therapist' keyword turns a third of its clicks into bookings, while 'english speaking therapy' hardly books at all. Should we move the English keyword's budget over to couples therapist at relaunch?"

**Evidence** (`growthfox_staging.stg_gads__keyword_daily`, Hue Leads Search, 12 Oct 2024 – 30 Apr 2025)

| | couples therapist [PHRASE] (145146665) | english speaking therapy [PHRASE] (532238659409) |
|---|---|---|
| Days with impressions | 86 (Jan–Apr 2025 only) | 75 (2 in Oct 2024, the rest Jan–Apr 2025) |
| Impressions | 341 | 251 |
| Clicks | 29 | 32 |
| Cost | 972.83 DKK | 1,056.71 DKK |
| Cost per day with impressions | 11.31 DKK | 14.09 DKK |
| CPC | 33.55 | 33.02 |
| Start Bookings | 9.5 | 2 |
| Click → SB | **32.8%** | **6.3%** |
| Cost per SB | **102.40** | **528.36** |

Fractional SB come from Google Ads conversion attribution.

**By month (clicks / cost DKK / SB)**

| Month | couples therapist | english speaking therapy |
|---|---|---|
| Oct 2024 | — | 1 / 9.14 / 0 |
| Jan 2025 | 11 / 236.30 / 1 | 5 / 131.86 / 0 |
| Feb 2025 | 4 / 102.85 / 1 | 6 / 136.25 / 0 |
| Mar 2025 | 8 / 265.75 / 3.5 | 12 / 408.84 / 2 |
| Apr 2025 | 6 / 367.93 / 4 | 8 / 370.62 / 0 |

**Context**
- **Campaign over the same months** (7 Jan – 30 Apr 2025, `growthfox_marts.fct_campaign_daily`): 23,804.00 DKK, 663 clicks, 83 SB. Click → SB 12.5%; cost per SB 286.80.
- **Keyword count:** 36 keywords had spend between 12 Oct 2024 and 30 Apr 2025.
- **Visible search terms** (`growthfox_marts.fct_search_term_daily`):
  - couples therapist: 369.95 DKK (38.0% of its cost), 9 clicks, 2.5 SB. Mostly "couple therapy" and Danish "parterapeut" variants.
  - english speaking therapy: 327.13 DKK (31.0%), 8 clicks, 0 SB. This includes "english speaking psychiatrist copenhagen" at 81.21 DKK.
- **2026 keyword status** (later state, `stg_gads__keyword`): couples therapist [PHRASE] is PAUSED; english speaking therapy [PHRASE] is ENABLED.
- **Impression share** is not available at keyword level. Campaign impression share was 33.5% (7 Jan – 14 Mar) and 44.6% (15 Mar – 30 Apr).

**Unknowns and assumptions**
- Verified enquiry quality from each keyword.
- How many more searches each keyword could reach. There is no keyword-level impression share.
- Whether English-speaking clients are a strategic priority for Hue Therapy.
- Whether Hue Therapy offers psychiatry.

---

## T02: A monthly figure for the relaunch plan

**Type:** Observed

**Question:** "Our accountant needs one monthly figure for Google Ads in the relaunch plan. What should we put in, and what can we expect to get for it?"

**Evidence** (Hue Leads Search, `growthfox_marts.fct_campaign_daily`; impression share weighted by eligible impressions)

| Period | Rows | Cost per day | CPC | SB | Click → SB | Cost per SB | Lost IS (budget) | Lost IS (rank) |
|---|---|---|---|---|---|---|---|---|
| 12 Oct – 30 Nov 2024 | 50 | 147.49 | 33.67 | 34 | 15.5% | 216.90 | 25.3% | 49.3% |
| 1–14 Dec 2024 | 14 (12 with spend) | 172.32 per spend day | 57.44 | 10 | 27.8% | 206.78 | 6.8% | 24.0% |
| 7 Jan – 14 Mar 2025 | 67 | 145.20 | 27.33 | 42 | 11.8% | 231.63 | 17.8% | 48.7% |
| 15 Mar – 30 Apr 2025 | 40 (39 with spend) | 360.91 per spend day | 45.85 | 41 | 13.4% | 343.30 | 17.7% | 37.7% |
| Whole 12 Oct – 30 Apr | 171 | — | 36.22 | 127 | 13.8% | 261.78 | — | — |

**Monthly cost (DKK)**

| Month | Cost |
|---|---|
| Nov 2024 | 4,550.82 |
| Jan 2025 | 3,748.72 (25 rows) |
| Feb 2025 | 3,328.04 |
| Mar 2025 | 9,106.46 |
| Apr 2025 | 7,620.78 (23 rows) |

**Context**
- The 15 Mar – 30 Apr period contains the 29 Mar – 6 Apr gap with zero conversions.
- The latest settings snapshot (8 Dec 2026, `growthfox_marts.dim_campaign`) shows a daily budget of 320 DKK. That is a later state, not a window setting.
- Hue Therapy has not given a cost ceiling per enquiry or a maximum budget for the relaunch.

**Unknowns and assumptions**
- The share of Start Bookings that become verified qualified enquiries.
- Seasonality at the relaunch date.
- Bid strategy and keywords at relaunch.
- Hue Therapy's capacity for new clients.

---

## T03: The two best weeks in March 2025

**Type:** Observed

**Question:** "Our two best weeks ever were the last two weeks of March, when we were spending the most. Shouldn't we relaunch at that spending level?"

**Evidence** (Hue Leads Search, `growthfox_marts.fct_campaign_daily`, weeks starting Monday)

| Week starting | Rows | Cost (DKK) | Cost per day | Clicks | CPC | SB | Cost per SB |
|---|---|---|---|---|---|---|---|
| 3 Feb 2025 | 7 | 1,210.87 | 172.98 | 38 | 31.87 | 2 | 605.44 |
| 10 Feb | 7 | 610.27 | 87.18 | 28 | 21.80 | 5 | 122.05 |
| 17 Feb | 7 | 904.62 | 129.23 | 35 | 25.85 | 2 | 452.31 |
| 24 Feb | 7 | 956.56 | 136.65 | 30 | 31.89 | 6 | 159.43 |
| 3 Mar | 7 | 1,307.49 | 186.78 | 48 | 27.24 | 5 | 261.50 |
| 10 Mar | 7 | 1,492.97 | 213.28 | 45 | 33.18 | 4 | 373.24 |
| **17 Mar** | 7 | **2,691.39** | **384.48** | 58 | 46.40 | **13** | **207.03** |
| **24 Mar** | 7 | **2,750.69** | **392.96** | 67 | 41.06 | **14** | **196.48** |
| 31 Mar | 7 | 2,428.79 | 346.97 | 54 | 44.98 | 0 | — |
| 7 Apr | 6 (no row 12 Apr) | 2,736.02 | 456.00 | 57 | 48.00 | 6 | 456.00 |
| 14 Apr | 6 (no row 19 Apr) | 1,709.91 | 284.99 | 31 | 55.16 | 3 | 569.97 |
| 21 Apr | 5 (25 Apr: 0 cost; no rows 26–30 Apr) | 1,147.19 | 229.44 | 27 | 42.49 | 4 | 286.80 |

**Derived totals**
- The two highlighted weeks (17–30 Mar): 5,442.08 DKK, 125 clicks, 27 SB. Click → SB 21.6%, cost per SB 201.56, 388.72 DKK/day.
- All other weeks shown (3 Feb – 16 Mar and 31 Mar – 25 Apr): 14,504.69 DKK, 393 clicks, 37 SB. Click → SB 9.4%, cost per SB 392.02.
- The 29 Mar – 6 Apr gap with zero conversions covers all 7 days of the week starting 31 Mar, plus 29–30 Mar in the week starting 24 Mar. That week's 14 SB were all recorded on 24–28 Mar.

**Reference periods** (from `fct_campaign_daily`)
- 7 Jan – 14 Mar: 145.20 DKK/day, cost per SB 231.63
- 15 Mar – 30 Apr: 360.91 DKK per spend day, cost per SB 343.30

**Unknowns and assumptions**
- Whether anything in late March (bookings, promotions, seasonality, a news event) was one-off.
- Whether some late-March Start Bookings were duplicates.
- The settings at the time.
- Verified enquiry quality.

---

## T04: A slow start to the relaunch

**Type:** Hypothetical (anchored in observed 7 Jan – 14 Mar 2025)

**Question:** "Two weeks in, we're paying over 400 kroner per booking, almost double last year. Should we cut to 100 kroner a day until it picks up?"

**Observed anchor** (Hue Leads Search, 7 Jan – 14 Mar 2025)

| Metric | Value |
|---|---|
| Daily spend | 145.20 DKK/day |
| CPC | 27.33 |
| Click → SB | 11.8% (42 ÷ 356) |
| Cost per SB | 231.63 |
| Weekly SB in Feb – mid-Mar 2025 (T03) | ranged from 2 to 6 at 610–1,493 DKK per week |

**Hypothetical facts (changed from observed)**
1. **Budget:** the relaunch is running at **145 DKK/day**, with the same campaign, keywords and Start Booking conversion as the anchor period.
2. **First 14 days:** 2,030 DKK, **71 clicks** (CPC 28.59), **5 SB** (7.0%). Cost per SB **406.00**.
3. **Tracking check:** Hue Therapy made test bookings on day 1 and day 10. Each was recorded once in Google Ads and once in the booking system.
4. **Booking system:** shows 5 booking starts from Google Ads traffic in the 14 days, matching Google Ads. Verification of those 5 as qualified enquiries is not complete.
5. **Website and booking flow:** no changes since launch.
6. **Approved limits:** up to **6,000 DKK per month**, and a maximum of **450 DKK per verified qualified enquiry**.

**Unknowns and assumptions**
- How many of the 5 will verify as qualified.
- Seasonality differences from the anchor period.
- Auction competition at relaunch.

---

## T05: A lower budget that looked more efficient

**Type:** Hypothetical (anchored in observed 7 Jan – 14 Mar 2025)

**Question:** "When we cut to 110 kroner a day, each qualified enquiry got a bit cheaper. Should we cut further, to 80 a day, and save even more?"

**Observed anchor** (Hue Leads Search, 7 Jan – 14 Mar 2025): 145.20 DKK/day; CPC 27.33; click → SB 11.8%; cost per SB 231.63.

**Hypothetical facts (changed from observed)**
1. **Month 1** of the relaunch (30 days) at **145 DKK/day:**
   - 4,350 DKK, 158 clicks (CPC 27.53), 19 SB
   - **14 verified qualified enquiries**: 4,350 ÷ 14 = **310.71 DKK** each
2. **Month 2** (30 days) at **110 DKK/day:**
   - 3,300 DKK, 127 clicks (CPC 25.98), 15 SB
   - **11 verified qualified enquiries**: 3,300 ÷ 11 = **300.00 DKK** each
3. **Verification:** complete for both months, with the same definition.
4. **No other changes:** same campaign, keywords, website and season.
5. **Business limits:**
   - maximum **450 DKK per verified qualified enquiry**
   - approved budget up to **4,500 DKK per month**
   - therapists can take up to **20 new qualified enquiries per month**

**Unknowns and assumptions**
- How CPC and conversion rate would respond at 80 DKK/day.
- Month-to-month variation in demand.
