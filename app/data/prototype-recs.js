/* ---------- PROTOTYPE recommendation fixtures (audit-generated, hand-written) ----------
   NOT produced by any rule in this app and NOT produced by the Decision Intelligence System (DIS).
   Two independent Google Ads audits of Hue Therapy (17 Dec 2026) were consolidated by hand into the
   recommendations below, so the Paid Media Fox page can be designed against expert-quality advice.
   They stand in for DIS output until the DIS produces it: replace this file, not the page.

   Shape: the DIS recommendation contract (decision-intelligence-system, ADR 0003) where a field exists
   there, plus a `ux` block for what the contract doesn't carry yet. ui/next-actions.js maps both into one
   feed item, so a real DIS document can replace a fixture without touching the card.
     id, account_id, state, reasons, action.{category, platform, change_type, output_kind}, target,
     text.{title, observe, means, action, expect, success}, figures[], prerequisites[], as_of   -> contract fields
     action.id is null: these are not promoted playbook actions.
     figures[].source.kind 'audit' is not a contract value yet (the contract has warehouse, engine, ...).
     ux.type        growth | efficiency | measurement | experiment   (customer-facing label, not navigation)
     ux.priority    high | medium | low                              (the auditors' judgement)
     ux.readiness   ready | confirm | investigate | depends
                    contract state: ready -> fired; confirm -> blocked (prerequisite_unknown);
                    investigate -> unknown; depends -> blocked (prerequisite_unsatisfied)
     ux.question    one business question, with the audits' advice for each answer (written in advance;
                    answering it does NOT recalculate anything)
     ux.observations  the one or two observations on the card's default view
     ux.windows     observation windows (keys into PROTOTYPE_RECS[client].windows)
     ux.evidence, ux.entities, ux.changes, ux.assumptions, ux.risks, ux.sources: the expanded view
   Every number on a card's default view (text.* and ux.observations) must match a figure's display:
   tools/pm-feed-test.js checks it, the same rule the DIS contract applies. */
const PROTOTYPE_RECS = {
  'hue-therapy': {
    label: 'Audit-generated prototype recommendations',
    evaluatedAt: '2026-12-17',
    dataThrough: '2026-12-16',
    audits: {
      assessment: 'Google Ads assessment, 17 Dec 2026 (measurement, spend and tests on existing traffic)',
      growth: 'Growth audit, 17 Dec 2026 (where the next paying clients could come from)',
    },
    windows: {
      recent: { label: 'Recent campaign performance', from: '2026-11-04', to: '2026-12-16', source: 'Google Ads via BigQuery: account, keyword and conversion exports', note: '43 days, 40 with delivery. The last days can still receive conversions.' },
      queries: { label: 'Search terms people used', from: '2026-11-04', to: '2026-12-16', source: 'Google Ads search term report via BigQuery', note: 'Covers 48 of 230 clicks (20.9%). The rest are hidden by Google and can’t be judged good or bad.' },
      ga4: { label: 'Website behaviour', from: '2026-11-04', to: '2026-12-16', source: 'GA4 intraday export, www.huetherapy.org', note: 'Partial matches to ad clicks, not an independent count of enquiries.' },
      history: { label: 'Historical search terms', from: '2024-08-26', to: '2026-12-16', source: 'Google Ads search term history via BigQuery', note: 'Long gaps in delivery. Old signals are worth retesting, not proof of current demand.' },
      planner: { label: 'Search demand estimates', from: '2025-12-01', to: '2026-11-30', source: 'Google Keyword Planner: Google Search, Copenhagen city, English', note: 'Rounded estimates. Never add singular and plural, or multiply by a conversion rate.' },
      auction: { label: 'Competitors in the same auctions', from: '2026-12-03', to: '2026-12-16', source: 'Google Ads Auction Insights (live)', note: 'Account level, not per search.' },
      config: { label: 'Account configuration', from: '2026-12-16', to: '2026-12-16', source: 'Latest Google Ads settings snapshot (campaigns, keywords, negatives, ads)', note: 'A snapshot, not a full edit history.' },
      site: { label: 'Hue’s public website', from: '2026-12-17', to: '2026-12-17', source: 'Pages on huetherapy.org, read on the audit date', note: 'Services, fees and profiles as published.' },
    },
    recs: [
      {
        id: 'rec-hue-therapy-verify-enquiry-count', account_id: 'hue-therapy', state: 'fired', reasons: [],
        action: { id: null, category: 'setup', platform: 'google_ads', change_type: 'tracking_fix', output_kind: 'review_task' },
        target: { level: 'conversion_action', entity_id: '179035', name: 'Start Booking and Leads (179035)' },
        text: {
          title: 'Confirm what counts as an enquiry before judging cost per lead',
          observe: 'Google Ads records two conversion types, “Start Booking” and “Leads”, that almost always fire together. One enquiry may be counted twice.',
          means: 'That makes enquiries look cheaper than they are and steers automated bidding towards journeys that fire both.',
          expect: 'Bidding rewards real enquiries, and you get a cost figure you can trust before deciding on budget or tests.',
          action: 'Ask your agency to send a test enquiry and a test call, and check which conversion fires and which one bidding uses.',
          success: 'Each week, Google Ads conversions match Hue’s own count of unique requests, qualified requests and attended first sessions, allowing for delay.',
        },
        figures: [
          { id: 'events_each', label: 'Start Booking events, and Leads events', value: 14, unit: 'conversions', display: '14', source: { kind: 'audit', ref: 'assessment: What the account bought', as_of: '2026-12-16' } },
          { id: 'identical', label: 'Events of each type credited identically to the other type', value: 13, unit: 'conversions', display: '13 of 14', source: { kind: 'audit', ref: 'assessment §1', as_of: '2026-12-16' } },
          { id: 'cpa_reported', label: 'Spend per reported conversion event', value: 489.71, unit: 'DKK', display: 'DKK 489.71', source: { kind: 'audit', ref: 'assessment: What the account bought', as_of: '2026-12-16' } },
          { id: 'cpa_contact', label: 'Spend per contact action alone', value: 1014.39, unit: 'DKK', display: 'DKK 1,014.39', source: { kind: 'audit', ref: 'assessment: What the account bought', as_of: '2026-12-16' } },
        ],
        prerequisites: [],
        ux: {
          type: 'measurement', priority: 'high', readiness: 'ready', rank: 1,
          observations: [
            '13 of 14 “Start Booking” events were credited exactly like a “Leads” event.',
            'The same spend works out at DKK 489.71 per reported conversion, or DKK 1,014.39 per contact action. Neither is a cost per client.',
          ],
          nextStep: 'Ask your agency to run a test enquiry and a test call this week.',
          windows: ['recent', 'config', 'site'],
          evidence: [
            'Over 4 Nov–16 Dec: DKK 14,201.49 spend, 2,550 impressions, 230 clicks, 14 Start Booking, 14 Leads (179035), 1 call. All recorded conversion values are zero.',
            'In 12 combinations of date, keyword, device and click type, Start Booking and Leads received identical credit: 13 of 14 events of each type. On 17 November there was a contact without a start, and on 24 November a start without a contact.',
            'The two visible converting searches each received both actions. This supports a shared-journey hypothesis. It does not prove a duplicate tag or that it was the same person.',
            'One recent call labelled “Calls from Smart Campaign Ads” appears under the Search campaign on 14 December, although the Smart campaign is paused. Verify its source and quality before counting it as a lead.',
            'Hue’s request page promises follow-up within 48 hours. A request does not guarantee an appointment.',
            'Historical actions include 110 page views counted in 2024 and a different Leads ID in August 2026: lifetime cost per lead must never be pooled.',
          ],
          entities: { caption: 'Conversion actions in the recent period', columns: ['Conversion action', 'Reported', 'What to check'], rows: [
            ['Start Booking', '14', 'Is it an earlier step of the same journey, or a duplicate?'],
            ['Leads (179035)', '14', 'Does it fire once per successful request, and does Hue receive it?'],
            ['Calls from Smart Campaign Ads', '1', 'Source and quality: the Smart campaign is paused'],
          ] },
          changes: [
            'Inspect the campaign’s conversion goals, including campaign-specific and custom goals.',
            'With test traffic, trace: opening the form, abandoning it, submitting it successfully, reloading the confirmation, and a separate test call. Check tag source, action IDs, counting settings and that Hue actually receives the request.',
            'If Start Booking is an earlier step or a duplicate, keep it for observation and remove it from bidding (including any custom goal).',
            'Bid on one verified successful request per enquiry. Validate calls separately.',
            'If neither tag represents a successful request, fix that first.',
            'Record the date of the change and start a new baseline from it.',
          ],
          assumptions: [
            'Hue wants incremental, suitable first paid appointments within available capacity.',
            'Hue can share aggregate weekly counts (no client details) of unique enquiries, qualified requests and attended first sessions.',
          ],
          risks: [
            'Reported conversions will fall if the overlap is removed. That is expected, not a drop in performance.',
            'Live tag triggers and goal settings were not inspected in the audit: the overlap is a strong hypothesis, not a confirmed duplicate.',
          ],
          unlocks: ['rec-hue-therapy-landing-page-test', 'rec-hue-therapy-budget-test'],
          sources: [['assessment', '§1 Correct the conversion objective'], ['assessment', 'How reliable is the evidence?']],
          dataSources: ['Google Ads conversion and keyword exports (BigQuery)', 'Latest campaign settings snapshot', 'Hue’s public request page'],
        },
      },
      {
        id: 'rec-hue-therapy-couples-demand', account_id: 'hue-therapy', state: 'blocked',
        reasons: [{ code: 'prerequisite_unknown', ref: 'capacity.couples', detail: 'Whether a practitioner can take new couples is not known.' }],
        action: { id: null, category: 'setup', platform: 'google_ads', change_type: 'targeting_change', output_kind: 'proposed_change' },
        target: { level: 'campaign', entity_id: 'Hue Leads Search', name: 'Hue Leads Search' },
        text: {
          title: 'Attract more couples therapy clients',
          observe: 'People in Copenhagen search for couples therapy, and Hue offers it. But one of those searches is excluded from your campaign and the dedicated couples keywords are paused.',
          means: 'If you have room for more couples, a dedicated ad that leads to your couples page is worth a small test.',
          expect: 'Couples land directly on the service they are looking for, priced at DKK 2,100 for 80 minutes.',
          action: 'Confirm whether you can take on more couples.',
          success: 'More attended first couples sessions across all channels than in a comparable period, without crowding out individual sessions.',
        },
        figures: [
          { id: 'kp_plural', label: 'Approx. monthly searches, “couples therapy copenhagen” (Copenhagen, English)', value: 70, unit: 'count', display: '70', source: { kind: 'audit', ref: 'growth audit: Keyword Planner', as_of: '2026-11-30' } },
          { id: 'singular_clicks', label: 'Historical clicks, “couple therapy copenhagen”', value: 50, unit: 'clicks', display: '50', source: { kind: 'audit', ref: 'growth audit §1', as_of: '2026-12-16' } },
          { id: 'singular_pre2026', label: 'Of those, before 2026', value: 48, unit: 'clicks', display: '48', source: { kind: 'audit', ref: 'growth audit §1', as_of: '2026-12-16' } },
          { id: 'fee', label: 'Published couples fee', value: 2100, unit: 'DKK', display: 'DKK 2,100', source: { kind: 'audit', ref: 'huetherapy.org/pricing', as_of: '2026-12-17' } },
          { id: 'minutes', label: 'Couples session length', value: 80, unit: 'count', display: '80', source: { kind: 'audit', ref: 'huetherapy.org/pricing', as_of: '2026-12-17' } },
        ],
        prerequisites: [{ action_id: null, label: 'Capacity for new couples', status: 'unknown', detail: 'A practitioner with recurring 80-minute slots, and why the couples keywords were paused.' }],
        ux: {
          type: 'growth', priority: 'high', readiness: 'confirm', rank: 2,
          observations: [
            'About 70 searches a month for “couples therapy copenhagen” (Keyword Planner estimate).',
            '“couple therapy copenhagen” brought 50 clicks in the past (48 of them before 2026). It is now excluded.',
          ],
          question: {
            id: 'capacity.couples', text: 'Are you currently accepting new couples therapy clients?',
            options: [
              { k: 'yes', label: 'Yes', advice: 'Run a small test: a couples ad group with its own ad, leading to the couples page. Review the excluded search first and release only that exclusion if it is the blocker.' },
              { k: 'no', label: 'No', advice: 'Leave the exclusion in place and also exclude “couples therapy copenhagen” precisely, so you don’t pay for clicks you can’t serve.' },
              { k: 'unsure', label: 'Not sure', advice: 'Check with the practitioner who sees couples, and find out why the couples keywords were paused, before spending on this.' },
            ],
          },
          windows: ['history', 'recent', 'queries', 'planner', 'ga4', 'config', 'site'],
          evidence: [
            'Recently, “couples therapy copenhagen” came in through the general “therapy copenhagen” keyword: 25 impressions, 3 clicks, DKK 303, and one start and one contact on 26 November, possibly the same person.',
            '“couple therapy copenhagen” (singular) earned 14 Start Booking credits, the last in April 2025. Booking starts show intent; they are not confirmed bookings.',
            'Campaign negatives include “couple therapy copenhagen”, “couple therapy” and “couples counseling”. The dedicated couples phrase keywords with service URLs are paused.',
            'The couples page had 100 views in the recent period and appeared in 35 identifiable sessions, two of them with a form event.',
            'Keyword Planner showed 18% ad impression share for the plural search, against 57% for “therapist copenhagen”. Its year-over-year change was −43%: the case rests on coverage, not a rising market.',
          ],
          entities: { caption: 'Searches and historical performance (Hue’s own spend per visible click)', columns: ['Search', 'Approx. searches/month', 'Impressions / clicks', 'Historical CPC', 'Status now'], rows: [
            ['couples therapy copenhagen', '70', '342 / 68', 'DKK 45.94', 'Reached via the general ad'],
            ['couple therapy copenhagen', 'unknown', '194 / 50', 'DKK 46.54', 'Excluded (campaign, exact)'],
            ['couples therapy online', 'unknown', '17 / 6', 'DKK 67.11', 'Excluded (campaign, exact)'],
            ['parterapi københavn', 'unknown', '158 / 11', 'DKK 44.30', 'Excluded (campaign, exact)'],
          ] },
          changes: [
            'Find out why the couples keywords were paused. If it was deliberate because of capacity or suitability, stop here.',
            'In the existing Hue Leads Search campaign, add a couples ad group with exact-match [couples therapy copenhagen] and [couple therapy copenhagen].',
            'Check negative-keyword conflicts first: a new ad group inherits campaign negatives. Release only the verified blocker (“couple therapy copenhagen”).',
            'Write a specific ad, for example “Couples therapy in English · Copenhagen · 80-minute appointments”.',
            'Send it to the couples counselling page, showing the therapist, the fee, whether both partners attend the introduction, and actual available times.',
            'Keep generic and online couples searches out of this first test. Check search terms before excluding couples traffic from the general ad group.',
          ],
          assumptions: [
            'A practitioner has recurring 80-minute slots for new couples.',
            'Contribution per therapist hour, including preparation, is acceptable. A higher fee does not by itself mean a higher margin.',
          ],
          risks: [
            'Search volume is not demand you will win, and historical clicks are not bookings.',
            'One possible recent enquiry supports a small test only.',
            'Couples sessions may take time that would otherwise go to individual clients.',
            'The match types of some campaign negatives were not visible in the snapshot.',
          ],
          success: 'Compare all new paid couples intakes, across the account and all channels, with a comparable period. A change in which keyword gets the credit is not enough. Track attended couples intakes and contribution per therapist hour against displaced individual sessions.',
          merged: 'The assessment proposed one exact keyword; the growth audit added the singular variant. Combined here: both, with the singular only after reviewing why it was excluded.',
          sources: [['growth', '§1 Bring back local couples enquiries'], ['assessment', '§4 Decide explicitly whether to acquire couples clients']],
          dataSources: ['Google Ads search terms (history and recent)', 'Keyword Planner', 'GA4 page views', 'Campaign negatives snapshot', 'Hue’s couples and pricing pages'],
        },
      },
      {
        id: 'rec-hue-therapy-landing-page-test', account_id: 'hue-therapy', state: 'blocked',
        reasons: [{ code: 'prerequisite_unknown', ref: 'offer.free_call', detail: 'Whether the free introductory call is still offered is not confirmed.' }],
        action: { id: null, category: 'creative', platform: 'google_ads', change_type: 'creative_change', output_kind: 'proposed_change' },
        target: { level: 'keyword', entity_id: 'therapy copenhagen|english speaking therapy', name: '“therapy copenhagen” and “english speaking therapy”' },
        text: {
          title: 'Test a clearer first page for people searching for therapy in Copenhagen',
          observe: 'Almost every ad click lands on your homepage. The ad promises a free 15-minute call and immediate availability, but the next step is a request form with a reply within 48 hours.',
          means: 'A page that explains the free call, fees, language, location and who is available could help the right people book.',
          expect: 'More suitable visitors request an appointment, with accurate expectations, and fewer unsuitable enquiries.',
          action: 'Confirm the free 15-minute call is still offered, then test one alternative page against the homepage.',
          success: 'More qualified requests per click, and a lower cost per attended first session, than the homepage.',
        },
        figures: [
          { id: 'share', label: 'Share of spend on the top two keywords', value: 78.2, unit: 'percent', display: '78.2%', source: { kind: 'audit', ref: 'assessment §2', as_of: '2026-12-16' } },
          { id: 'contacts', label: 'Contact actions earned by the top two keywords', value: 14, unit: 'conversions', display: '14', source: { kind: 'audit', ref: 'assessment §2', as_of: '2026-12-16' } },
          { id: 'home', label: 'Matched ad clicks that started on the homepage', value: 195, unit: 'clicks', display: '195 of 211', source: { kind: 'audit', ref: 'assessment §2', as_of: '2026-12-16' } },
          { id: 'call', label: 'Free introductory call length, in minutes', value: 15, unit: 'count', display: '15', source: { kind: 'audit', ref: 'responsive search ad text', as_of: '2026-12-16' } },
          { id: 'reply', label: 'Reply time promised on the request page, in hours', value: 48, unit: 'count', display: '48', source: { kind: 'audit', ref: 'huetherapy.org/book-a-session', as_of: '2026-12-17' } },
        ],
        prerequisites: [{ action_id: null, label: 'A reliable count of enquiries', status: 'unsatisfied', detail: 'The result can only be judged once enquiries are counted once each.', recommendation_id: 'rec-hue-therapy-verify-enquiry-count' }],
        ux: {
          type: 'experiment', priority: 'high', readiness: 'confirm', rank: 3,
          observations: [
            'Your top two keywords take 78.2% of spend and earned all 14 contact actions. Both send people to the homepage.',
            '195 of 211 matched ad clicks started on the homepage.',
          ],
          question: {
            id: 'offer.free_call', text: 'Do you still offer a free 15-minute introductory call to new clients?',
            options: [
              { k: 'yes', label: 'Yes', advice: 'Use “Request a free 15-minute call” as the main button on the test page.' },
              { k: 'no', label: 'No', advice: 'Remove the free call from the ad and the test page, so what people are promised matches what happens.' },
              { k: 'unsure', label: 'Not sure', advice: 'Confirm the offer and your usual reply time before building the test page.' },
            ],
          },
          windows: ['recent', 'ga4', 'auction', 'planner', 'history', 'site'],
          evidence: [
            'Both top keywords default to the homepage through keyword-level URLs. Of 211 distinct ad click IDs matched to GA4 session starts, 195 were on the homepage.',
            'Mobile earned 17 of 29 reported events, so the mobile path matters most.',
            'Hue publishes a standard individual fee of DKK 1,200 for 50 minutes, with lower rates for some clients. The pricing page appeared on page views carrying 30 matched click IDs: interest in fees, not proof that people left because of them.',
            'The team page had 422 recent views, 58 identifiable sessions and 5 sessions with a form event. The existing Copenhagen page had 17 views: an underused destination, not proof it converts better.',
            'Auction Insights, 3–16 Dec: Hue’s impression share was 56.15%. psychologygroup.dk appeared alongside Hue on 44.72% of Hue’s impressions and Village Therapy on 29.13%; they ranked above Hue 36.62% and 37.30% of the time when both appeared.',
            'MacFarlane promotes matching and a 24-hour response aim at DKK 1,125 for 50 minutes; Village lets visitors pick a clinician and time. Hue can combine visible choice with personal guidance. Avoid a lowest-price claim.',
          ],
          entities: { caption: 'Keywords in the recent period (costs rounded independently; GA4 forms overlap with Ads and must not be added)', columns: ['Keyword', 'Spend', 'Clicks', 'Starts', 'Contacts', 'Calls', 'GA4 forms', 'Lands on'], rows: [
            ['“therapy copenhagen” (phrase)', 'DKK 8,734', '167', '12', '11', '1', '6', 'Homepage'],
            ['“english speaking therapy” (phrase)', 'DKK 2,367', '25', '2', '3', '0', '3', 'Homepage'],
          ] },
          changes: [
            'Keep targeting as it is.',
            'Build one alternative first screen for English-speaking Copenhagen traffic. Keep the homepage as the comparison. The existing Copenhagen therapy page is a starting point.',
            'On it: the free introduction, paid session options, language, location, actual reply time, and two or three clinicians who are available, with their languages, fees, in-person or online, and next real opening. Name Østerbro only for clinicians who work there.',
            'Add a direct request button, optional help choosing a therapist, and a clear route to couples care.',
            'Update the keyword-level URLs on the test variant as well as the ad URL.',
            'Check the mobile journey first.',
          ],
          assumptions: [
            'There is a reliable source for each clinician’s availability and fees, and someone owns the follow-up.',
            'The free 15-minute call is still offered across services.',
          ],
          risks: [
            'Volume is low: run one test at a time.',
            'Don’t pick a winner from form starts, or from the three contacts on the English keyword alone.',
            'Traffic moved between keywords is not new business.',
          ],
          success: 'Compare qualified requests per click and cost per attended first session against the homepage, after allowing for the delay between request and first session.',
          merged: 'The assessment proposed a clearer first screen; the growth audit proposed a therapist-choice page. They are two designs for one test on the same traffic, so they appear once. Which design to test first is open.',
          dependsNote: 'You can build the page now, but its result can only be judged once enquiries are counted once each.',
          sources: [['assessment', '§2 Test a clearer offer on existing traffic'], ['growth', '§3 Win more of the local therapist searches']],
          dataSources: ['Google Ads keyword and click exports', 'GA4 intraday events', 'Auction Insights', 'Hue and competitor public pages'],
        },
      },
      {
        id: 'rec-hue-therapy-online-keyword-limit', account_id: 'hue-therapy', state: 'blocked',
        reasons: [{ code: 'prerequisite_unknown', ref: 'capacity.online', detail: 'Online capacity is not known.' }],
        action: { id: null, category: 'spend', platform: 'google_ads', change_type: 'budget_change', output_kind: 'proposed_change' },
        target: { level: 'keyword', entity_id: '[psychotherapy online]', name: '[psychotherapy online] (exact)' },
        text: {
          title: 'Put a spending limit on the online therapy keyword',
          observe: 'One keyword, [psychotherapy online], costs far more per click than the rest and hasn’t produced a recent enquiry. It sends people to the homepage, although you have an online therapy page.',
          means: 'Without a limit it can crowd out cheaper local searches.',
          expect: 'Online demand gets a fair, capped test if you want online clients, and stops taking budget if you don’t.',
          action: 'Tell us whether you have room for new online clients.',
          success: 'Qualified online requests, and eventually an acquisition cost, within the agreed test allowance.',
        },
        figures: [
          { id: 'spend', label: 'Spend on [psychotherapy online]', value: 1109, unit: 'DKK', display: 'DKK 1,109', source: { kind: 'audit', ref: 'assessment §3', as_of: '2026-12-16' } },
          { id: 'clicks', label: 'Clicks', value: 5, unit: 'clicks', display: 'five', source: { kind: 'audit', ref: 'assessment §3', as_of: '2026-12-16' } },
          { id: 'cpc', label: 'Cost per click', value: 221.88, unit: 'DKK', display: 'DKK 221.88', source: { kind: 'audit', ref: 'assessment §3', as_of: '2026-12-16' } },
          { id: 'cpc_rest', label: 'Cost per click, the other clicks', value: 58.19, unit: 'DKK', display: 'DKK 58.19', source: { kind: 'audit', ref: 'assessment §3', as_of: '2026-12-16' } },
          { id: 'share', label: 'Share of spend', value: 7.8, unit: 'percent', display: '7.8%', source: { kind: 'audit', ref: 'assessment §3', as_of: '2026-12-16' } },
        ],
        prerequisites: [{ action_id: null, label: 'Capacity for new online clients', status: 'unknown', detail: 'Language, eligible locations and fee for online sessions.' }],
        ux: {
          type: 'efficiency', priority: 'medium', readiness: 'confirm', rank: 4,
          observations: [
            'DKK 1,109 (7.8% of spend) bought five clicks, with no recent enquiry attributed.',
            'DKK 221.88 per click, against DKK 58.19 for your other clicks.',
          ],
          question: {
            id: 'capacity.online', text: 'Do you have room for new online therapy clients right now?',
            options: [
              { k: 'yes', label: 'Yes', advice: 'Point the keyword at the online therapy page, agree a maximum test spend, and pause it if that runs out without qualified enquiries.' },
              { k: 'no', label: 'No', advice: 'Pause the keyword now.' },
              { k: 'unsure', label: 'Not sure', advice: 'Confirm online capacity, language and eligible locations before spending more on it.' },
            ],
          },
          windows: ['recent', 'queries', 'history', 'config', 'site'],
          evidence: [
            'All five clicks are visible in the search terms: “online therapy”, “therapist online” and “online counseling”. Relevant but generic. One click cost DKK 368.60.',
            'The keyword explicitly points to the homepage despite a dedicated online therapy page.',
            'Five clicks cannot establish a conversion rate in either direction.',
            '“couples therapy online” is excluded at campaign level despite 6 historical clicks and 2 booking starts. Before widening geography, check where existing remote clients come from.',
          ],
          entities: { caption: 'The keyword in the recent period', columns: ['Keyword', 'Spend', 'Clicks', 'Cost per click', 'Enquiries attributed', 'Lands on'], rows: [
            ['[psychotherapy online] (exact)', 'DKK 1,109', '5', 'DKK 221.88', '0', 'Homepage'],
          ] },
          changes: [
            'If online slots are a priority: change the keyword’s URL to the online therapy page, after checking that page’s request form works.',
            'State the actual language, eligible locations and fee on that page.',
            'Agree a maximum test spend from online client economics and track cumulative spend against it.',
            'Pause the keyword if the allowance is used up without qualified results (after allowing for delay).',
            'If there is no online capacity, pause it now.',
            'Don’t open a separate low-volume automated campaign just for this test.',
          ],
          assumptions: ['Online sessions are worth the same or less than in-person ones; the allowance should reflect that.'],
          risks: ['The money already spent is exposure, not a saving you would have made.'],
          success: 'Judge by qualified online requests and eventual acquisition cost against the agreed allowance.',
          merged: 'The assessment’s spending limit and the growth audit’s note on online and remote therapy are combined here.',
          sources: [['assessment', '§3 Put a spending limit on the online test'], ['growth', 'Other growth routes: individual, expat and online therapy']],
          dataSources: ['Google Ads keyword and search term exports', 'Keyword settings snapshot', 'Hue’s online therapy page'],
        },
      },
      {
        id: 'rec-hue-therapy-psychologist-route', account_id: 'hue-therapy', state: 'blocked',
        reasons: [{ code: 'prerequisite_unknown', ref: 'capacity.psychologist', detail: 'Whether a psychologist can take these clients is not known.' }],
        action: { id: null, category: 'audiences', platform: 'google_ads', change_type: 'targeting_change', output_kind: 'proposed_change' },
        target: { level: 'ad_group', entity_id: 'Hue', name: 'Hue (ad group negatives)' },
        text: {
          title: 'Offer a clear route to an English-speaking psychologist',
          observe: 'Some people search specifically for a psychologist. “psychologist in copenhagen” is excluded from your only ad group, so Hue doesn’t appear for it.',
          means: 'If one of your clinicians can take these clients, a dedicated ad and profile page could reach them.',
          expect: 'Fill colleagues’ diaries independently of Kerime’s availability.',
          action: 'Confirm whether a psychologist on your team can take new English-speaking clients.',
          success: 'Attended first sessions with the designated clinician, and few enquiries for services Hue can’t provide.',
        },
        figures: [
          { id: 'kp', label: 'Approx. monthly searches, “psychologist in copenhagen”', value: 50, unit: 'count', display: '50', source: { kind: 'audit', ref: 'growth audit: Keyword Planner', as_of: '2026-11-30' } },
          { id: 'eng_clicks', label: 'Historical clicks, “english speaking psychologist copenhagen”', value: 13, unit: 'clicks', display: '13', source: { kind: 'audit', ref: 'growth audit §2', as_of: '2026-12-16' } },
        ],
        prerequisites: [{ action_id: null, label: 'A psychologist with capacity', status: 'unknown', detail: 'Contracting, permitted titles, scope, location, insurance and referral eligibility.' }],
        ux: {
          type: 'growth', priority: 'medium', readiness: 'confirm', rank: 5,
          observations: [
            'About 50 searches a month for “psychologist in copenhagen” (Keyword Planner estimate). It is an exact negative in your ad group.',
            '“english speaking psychologist copenhagen” already brought 13 clicks in the past.',
          ],
          question: {
            id: 'capacity.psychologist', text: 'Do you have a psychologist who can take new English-speaking clients in Copenhagen?',
            options: [
              { k: 'yes', label: 'Yes', advice: 'Test the two psychologist searches in a separate ad group, leading to that clinician’s profile with role, language, fees and available appointments.' },
              { k: 'no', label: 'No', advice: 'Keep the exclusions. Don’t advertise in-person psychologist appointments without a suitable local clinician.' },
              { k: 'unsure', label: 'Not sure', advice: 'Check contracting, permitted titles, scope and who owns these bookings first.' },
            ],
          },
          windows: ['planner', 'history', 'config', 'site'],
          evidence: [
            '“psychologist in copenhagen”, “psychologist copenhagen” and “psychologist copenhagen price” are exact negatives in the Hue ad group. A new ad group doesn’t inherit ad-group negatives.',
            'The English-qualified variant had 94 historical impressions and 13 clicks at DKK 39.26 per click, and 90% Planner impression share last month: its opportunity is fit, while the generic search offers new reach.',
            'Sarah’s profile describes English-language clinical psychology and immigration experience. Joanna’s profile says online-only since May 2026.',
          ],
          entities: { caption: 'Psychologist searches', columns: ['Search', 'Approx. searches/month', 'Top-of-page bids', 'Impressions / clicks', 'Historical CPC'], rows: [
            ['psychologist in copenhagen', '50', 'DKK 14.60–46.02', '4 / 0', 'unknown'],
            ['english speaking psychologist copenhagen', '10', 'DKK 18.32–83.26', '94 / 13', 'DKK 39.26'],
          ] },
          changes: [
            'Create a separate ad group for “psychologist in copenhagen” and “english speaking psychologist copenhagen”. The general ad group keeps its own negatives.',
            'Link it to an accurate practitioner page showing role, language, fees, setting, available appointments and what the service covers.',
            'Don’t send requests for assessments, prescriptions or referrals to a general talk-therapy offer.',
          ],
          assumptions: ['The clinician may use the title “psychologist” and work in Copenhagen in person.', 'It’s agreed who owns these bookings and what contribution Hue receives.'],
          risks: ['Top-of-page bid ranges are not cost-per-click forecasts.', 'Some searchers may need services Hue can’t provide.'],
          success: 'Track attended first sessions with the designated clinician, and the share of enquiries that need services Hue can’t supply.',
          sources: [['growth', '§2 Offer a clear route to an English-speaking psychologist']],
          dataSources: ['Keyword Planner', 'Google Ads search term history', 'Ad group negatives snapshot', 'Practitioner profiles on huetherapy.org'],
        },
      },
      {
        id: 'rec-hue-therapy-therapy-methods', account_id: 'hue-therapy', state: 'blocked',
        reasons: [{ code: 'prerequisite_unknown', ref: 'capacity.methods', detail: 'Capacity for each approach is not known.' }],
        action: { id: null, category: 'audiences', platform: 'google_ads', change_type: 'targeting_change', output_kind: 'proposed_change' },
        target: { level: 'campaign', entity_id: 'Hue Leads Search', name: 'Hue Leads Search' },
        text: {
          title: 'Reach people looking for a specific therapy approach',
          observe: 'Some people search for an approach by name, such as somatic or schema therapy in Copenhagen. Your ad mentions these methods, but no keyword targets them.',
          means: 'If clinicians offer them and have room, a page explaining each approach could attract people who have already chosen one.',
          expect: 'Fill specialist capacity without paying for broad, informational searches.',
          action: 'Confirm which approaches your team can take new clients for.',
          success: 'Suitable attended sessions for each approach, not page traffic.',
        },
        figures: [
          { id: 'somatic', label: 'Local clicks on “somatic therapy copenhagen”, all in 2026', value: 4, unit: 'clicks', display: 'four', source: { kind: 'audit', ref: 'growth audit §4', as_of: '2026-12-16' } },
          { id: 'schema', label: 'Historical clicks on “schema therapy copenhagen”', value: 3, unit: 'clicks', display: 'three', source: { kind: 'audit', ref: 'growth audit §4', as_of: '2026-12-16' } },
        ],
        prerequisites: [{ action_id: null, label: 'Capacity for the approach', status: 'unknown', detail: 'Whether Hue provides it as a dedicated service or within integrated care.' }],
        ux: {
          type: 'growth', priority: 'low', readiness: 'confirm', rank: 6,
          observations: [
            'All four local clicks on “somatic therapy copenhagen” were in 2026.',
            '“schema therapy copenhagen” brought three clicks and one booking start, in August 2026.',
          ],
          question: {
            id: 'capacity.methods', text: 'Can your team take new clients for somatic or schema therapy right now?',
            options: [
              { k: 'yes', label: 'Yes', advice: 'Start with the two local searches, each leading to a page on how the approach is used, who offers it and how to request it.' },
              { k: 'no', label: 'No', advice: 'Defer this route until there is spare capacity.' },
              { k: 'unsure', label: 'Not sure', advice: 'Clarify whether these are dedicated services or elements of integrated care first.' },
            ],
          },
          windows: ['history', 'planner', 'ga4', 'config', 'site'],
          evidence: [
            'Kerime’s profile describes both somatic and schema approaches.',
            'Hue actually paid DKK 31.71 per click for “somatic therapy copenhagen”, more than Planner’s top-of-page range of DKK 8.22–17.47. Bids are not cost forecasts.',
            'EMDR: the page had 71 views and 4 form-associated sessions out of 21, versus 2 of 35 on the couples page. Small, overlapping samples can’t show an advantage. Hue’s EMDR page says availability is limited; Joanna mentions EMDR in online work.',
            'The ad mentions EMDR while campaign negatives include EMDR terms. Confirm capacity before treating that as an error.',
          ],
          entities: { caption: 'Approach searches', columns: ['Search', 'Approx. searches/month', 'Impressions / clicks', 'Historical CPC'], rows: [
            ['somatic therapy copenhagen', '10', '17 / 4', 'DKK 31.71'],
            ['schema therapy copenhagen', '10', '16 / 3', 'DKK 74.25'],
          ] },
          changes: [
            'Test “somatic therapy copenhagen” and “schema therapy copenhagen” as exact keywords.',
            'Route each to an explanation of how the approach is used, which clinicians offer it and how to request a suitable appointment.',
            'Only with dedicated EMDR openings, test “emdr copenhagen” separately.',
            'Leave the exact exclusions for generic method names (for example “somatic therapy”, “schema therapy”, “emdr therapy”) in place during the local test.',
          ],
          assumptions: ['Clinicians with these approaches have extended or regular appointment availability.'],
          risks: ['Volumes are small: about 10 searches a month each.', 'Generic method names attract informational searches.'],
          success: 'Judge by suitable attended sessions per approach, not page traffic.',
          merged: 'Includes the assessment’s caution about EMDR terms in the ad versus the negatives.',
          sources: [['growth', '§4 Capture searches for a specific therapy approach'], ['assessment', 'Deliberate non-actions (EMDR)']],
          dataSources: ['Google Ads search term history', 'Keyword Planner', 'GA4 page views', 'Practitioner profiles and EMDR page'],
        },
      },
      {
        id: 'rec-hue-therapy-language-demand', account_id: 'hue-therapy', state: 'blocked',
        reasons: [{ code: 'prerequisite_unknown', ref: 'capacity.polish', detail: 'Polish-language capacity is not known.' }],
        action: { id: null, category: 'audiences', platform: 'google_ads', change_type: 'targeting_change', output_kind: 'proposed_change' },
        target: { level: 'campaign', entity_id: 'Hue Leads Search', name: 'Hue Leads Search' },
        text: {
          title: 'Find clients who want therapy in their own language',
          observe: 'Your team offers therapy in Polish, Spanish, Danish and Latvian as well as English, but your ads only speak English.',
          means: 'Testing one language at a time could fill capacity that an English ad misses. How many paying clients that brings is uncertain.',
          expect: 'Less friction for clients who prefer another language, and fuller diaries for multilingual clinicians.',
          action: 'Confirm whether your Polish-speaking therapist has openings.',
          success: 'Attended appointments by language.',
        },
        figures: [],
        prerequisites: [{ action_id: null, label: 'Native-language intake', status: 'unknown', detail: 'Native intake coverage, fees and weekly slots for that language.' }],
        ux: {
          type: 'growth', priority: 'low', readiness: 'confirm', rank: 7,
          observations: [
            'Two impressions for “polski psycholog kopenhaga” came before it was excluded.',
            'No strong Spanish-language search signal appears in Hue’s history.',
          ],
          question: {
            id: 'capacity.polish', text: 'Does Marta have openings for new Polish-speaking clients?',
            options: [
              { k: 'yes', label: 'Yes', advice: 'Test “psychoterapia po polsku Kopenhaga” and “polski psychoterapeuta Kopenhaga” with practitioner-reviewed Polish copy, through to the reply to an enquiry.' },
              { k: 'no', label: 'No', advice: 'Consider Spanish next, with Florencia, if she has openings.' },
              { k: 'unsure', label: 'Not sure', advice: 'Check past enquiries by preferred language before funding a test.' },
            ],
          },
          windows: ['history', 'config', 'site'],
          evidence: [
            'The team page lists Polish, Spanish, Danish and Latvian alongside English.',
            '“polski psycholog kopenhaga” specifically asks for a psychologist; the two Polish psychotherapy searches are different. Distinguish psychotherapy from psychology.',
            'A local Polish-language provider and a multilingual practice show a competitive market, without showing how big it is.',
            'For Danish, test “psykoterapeut Østerbro” only if local appointments exist.',
          ],
          entities: null,
          changes: [
            'Test one language at a time in Copenhagen and Frederiksberg.',
            'Start with Polish if Marta has openings; consider “terapia en español Copenhague” and “psicoterapia en español Copenhague” for Florencia next.',
            'Use practitioner-reviewed native copy all the way through to the enquiry response.',
          ],
          assumptions: ['Enquiries in that language are answered in that language.'],
          risks: ['Demand size is unknown.', 'Never infer identity or health status from audiences.'],
          success: 'Track attended appointments by language. Check historical enquiries by preferred language, Search Console queries and local demand before funding a full campaign.',
          sources: [['growth', '§5 Find clients who want therapy in their own language']],
          dataSources: ['Google Ads search term history', 'Campaign negatives snapshot', 'Team page on huetherapy.org'],
        },
      },
      {
        id: 'rec-hue-therapy-fill-group', account_id: 'hue-therapy', state: 'blocked',
        reasons: [{ code: 'prerequisite_unknown', ref: 'group.scheduled', detail: 'Whether a group is scheduled with open places is not known.' }],
        action: { id: null, category: 'audiences', platform: 'google_ads', change_type: 'targeting_change', output_kind: 'proposed_change' },
        target: { level: 'campaign', entity_id: 'Hue Leads Search', name: 'Hue Leads Search' },
        text: {
          title: 'Fill a scheduled therapy group before buying more individual traffic',
          observe: 'Hue runs therapy groups, but searches for them are rare and “group therapy” is excluded.',
          means: 'If a group is already scheduled with empty places, filling them could matter more than any other test here.',
          expect: 'Better economics for a group that is already staffed and scheduled.',
          action: 'Tell us whether your next group is scheduled and has places left.',
          success: 'Paid places filled before the enrolment deadline, at a cost below each place’s contribution.',
        },
        figures: [
          { id: 'imps', label: 'Historical impressions, “group therapy copenhagen”', value: 61, unit: 'impressions', display: '61', source: { kind: 'audit', ref: 'growth audit §6', as_of: '2026-12-16' } },
          { id: 'views', label: 'Recent views of the group page', value: 18, unit: 'count', display: '18', source: { kind: 'audit', ref: 'growth audit §6', as_of: '2026-12-16' } },
        ],
        prerequisites: [{ action_id: null, label: 'A scheduled group with open places', status: 'unknown', detail: 'Minimum group size, fee, facilitator cost, screening capacity and enrolment deadline.' }],
        ux: {
          type: 'growth', priority: 'low', readiness: 'confirm', rank: 8,
          observations: [
            '“group therapy copenhagen” had 61 impressions and one click in the past.',
            'The group page had 18 views recently.',
          ],
          question: {
            id: 'group.scheduled', text: 'Is your next therapy group scheduled, with places still open?',
            options: [
              { k: 'yes', label: 'Yes', advice: 'Test “group therapy copenhagen” and “english speaking therapy group copenhagen” with dates, language, total fee, selection process and an interest form. Stop at capacity.' },
              { k: 'no', label: 'No', advice: 'No ad spend yet. Use interest registrations from site visitors to check whether a group is viable.' },
              { k: 'unsure', label: 'Not sure', advice: 'Confirm dates, minimum size and enrolment deadline first.' },
            ],
          },
          windows: ['history', 'recent', 'ga4', 'config', 'site'],
          evidence: [
            'The local search had 61 historical impressions, one click and seven recent impressions.',
            'The short “group therapy” is excluded at ad-group level.',
            'Hue’s group page describes recurring sessions and interest registration.',
          ],
          entities: null,
          changes: [
            'If a six-week group is scheduled: test the two group searches with dates, language, total fee, selection process and a direct interest form.',
            'If dates are unknown: collect voluntary expressions of interest from existing site visitors first.',
          ],
          assumptions: ['Places remaining in a scheduled group would otherwise stay empty.'],
          risks: ['A small signal, not proof there are enough participants.'],
          success: 'Compare the cost of each additional paid place with its contribution. Stop at capacity.',
          sources: [['growth', '§6 Fill a scheduled group before buying more individual traffic']],
          dataSources: ['Google Ads search term history', 'GA4 page views', 'Ad group negatives snapshot', 'Group therapy page'],
        },
      },
      {
        id: 'rec-hue-therapy-budget-test', account_id: 'hue-therapy', state: 'blocked',
        reasons: [{ code: 'prerequisite_unsatisfied', ref: 'rec-hue-therapy-verify-enquiry-count', detail: 'Enquiries are not yet counted reliably.' }],
        action: { id: null, category: 'spend', platform: 'google_ads', change_type: 'budget_change', output_kind: 'proposed_change' },
        target: { level: 'campaign', entity_id: 'Hue Leads Search', name: 'Hue Leads Search' },
        text: {
          title: 'Keep the budget at DKK 320 a day for now, and test an increase later',
          observe: 'Your campaign often runs out of budget, but that alone doesn’t show that more spend would bring more paying clients.',
          means: 'Keep the budget as it is while enquiries are verified. Then test one reversible increase, if you have free appointments.',
          expect: 'You find out whether buying more ad auctions brings more profitable appointments, without risking money on unverified numbers.',
          action: 'Keep the budget as it is. Revisit once enquiries are counted reliably.',
          success: 'Extra spend divided by extra attended first sessions stays below your agreed maximum acquisition cost.',
        },
        figures: [
          { id: 'budget', label: 'Daily budget', value: 320, unit: 'DKK', display: 'DKK 320', source: { kind: 'audit', ref: 'campaign snapshots 9 Nov–16 Dec', as_of: '2026-12-16' } },
          { id: 'lost_days', label: 'Days losing at least 30% of eligible impressions to budget', value: 19, unit: 'days', display: '19 of 40', source: { kind: 'audit', ref: 'assessment §5', as_of: '2026-12-16' } },
          { id: 'lost_pct', label: 'Lost impression share threshold used', value: 30, unit: 'percent', display: '30%', source: { kind: 'audit', ref: 'assessment §5', as_of: '2026-12-16' } },
          { id: 'recent_events', label: 'Reported events in the last 18 days', value: 9, unit: 'conversions', display: 'nine', source: { kind: 'audit', ref: 'assessment §5', as_of: '2026-12-16' } },
          { id: 'recent_spend', label: 'Spend in the last 18 days', value: 5743, unit: 'DKK', display: 'DKK 5,743', source: { kind: 'audit', ref: 'assessment §5', as_of: '2026-12-16' } },
          { id: 'last_days', label: 'Days in the most recent stretch', value: 18, unit: 'days', display: '18', source: { kind: 'audit', ref: 'assessment §5', as_of: '2026-12-16' } },
        ],
        prerequisites: [
          { action_id: null, label: 'A reliable count of enquiries', status: 'unsatisfied', detail: 'Bidding and reporting count each enquiry once.', recommendation_id: 'rec-hue-therapy-verify-enquiry-count' },
          { action_id: null, label: 'Spare appointments', status: 'unknown', detail: 'Free slots for the clients more spend would bring.' },
          { action_id: null, label: 'An agreed maximum acquisition cost', status: 'unknown', detail: 'From real client contribution, with a pre-agreed test spend limit.' },
        ],
        ux: {
          type: 'experiment', priority: 'low', readiness: 'depends', rank: 9,
          observations: [
            'On 19 of 40 days the campaign lost at least 30% of possible impressions to budget.',
            'The last 18 days show nine reported conversions on DKK 5,743. Too few, and too recent, to call a trend.',
          ],
          windows: ['recent', 'config'],
          evidence: [
            'Budget-limited on 9 of the last 18 days; on 13 days the reported budget loss was zero.',
            'The top two keywords generated all observed contacts, but campaign-wide lost impression share can’t be assigned to them.',
            'The 29 reported events mix goals that may overlap (see the first recommendation).',
            'Campaign snapshots from 9 November to 16 December show DKK 320 throughout. They are snapshots, not a full edit history.',
          ],
          entities: null,
          changes: [
            'Hold spend during the measurement work.',
            'Once Hue has spare slots and a settled baseline below its agreed acquisition ceiling, test one reversible increase on the existing campaign with a pre-agreed extra-spend limit.',
            'Keep bidding goals, ads and targeting steady during the test.',
            'Compare equal weekday mixes at the same attribution maturity, noting changes in available slots and seasonality.',
            'Reverse the increase if extra attended appointments don’t justify the extra cost. If the result is unclear, go back to the baseline.',
          ],
          assumptions: ['Hue can agree a payback period, maximum acquisition cost, monthly budget and test allowance.'],
          risks: ['Lost impression share alone is not a forecast.', 'Conversions arrive late; recent days undercount.'],
          success: 'Use extra spend divided by extra attended first sessions, only when there is a credible positive difference.',
          dependsNote: 'Waits for the first recommendation (a reliable enquiry count), spare appointments and an agreed maximum acquisition cost.',
          sources: [['assessment', '§5 Make the next budget increase conditional on marginal client value'], ['assessment', 'Decision for GrowthFox and Hue']],
          dataSources: ['Google Ads daily campaign data and impression share', 'Campaign settings snapshots'],
        },
      },
    ],
    // Ideas the audits looked at and chose not to recommend yet. Shown so the feed isn't padded with them.
    screened: [
      { title: 'Family therapy', why: 'No dedicated keyword; “family therapy” and “family therapist” are excluded. The page had 20 recent views. Explore “family counselling copenhagen” or “family therapy in english” only if a practitioner has capacity.' },
      { title: 'Grief, anxiety, postnatal support and supervision', why: 'Recent page views were 11, 6, 15 and 9. Get enquiry history before paying for narrow themes.' },
      { title: 'Employer support', why: 'A different buyer with a long sales cycle. Validate against past HR contracts before advertising; a qualified employer meeting would be the first meaningful result.' },
      { title: 'Courses and practices', why: '23 page views. A free resource has a different purpose from a paid session. Verify paid offers first.' },
      { title: 'Online couples therapy outside Copenhagen', why: 'Plausible later, once remote delivery is confirmed and one extra region is tested with real enquiries.' },
    ],
    nonActions: [
      'No blanket negative keyword list, device or weekday exclusions, broad-match expansion or target CPA.',
      'No removal of all method negatives (for example EMDR terms) before capacity is confirmed.',
      'The “personal development therapy” keyword attracted research and name searches for DKK 320 in total: review during routine maintenance.',
    ],
    // Account health and diagnostics: shown in the secondary section, not as recommendations.
    reliability: [
      ['Delivery', 'Spend, clicks, impressions and conversions reconcile daily on 40 of 40 active dates. No duplicate rows. All recent traffic is Search.'],
      ['Time', 'Data spans 24 June 2022 to 16 December 2026 with only 312 reporting dates. Earlier long gaps can’t be classified as pauses or import failures.'],
      ['Comparability', 'Conversion definitions changed over time (page views in 2024, a different Leads ID in August 2026). Never pool lifetime cost per lead.'],
      ['Search terms', 'Visible terms cover 20.9% of clicks, 24.5% of cost and 13.8% of events in the recent period.'],
      ['Website analytics', 'Of 230 ad click IDs, 215 appear on a site event but only 76 have both user and session identifiers. Partial associations, not an independent lead count.'],
      ['Business outcomes', 'No confirmed client, attendance, retention or revenue data was available.'],
    ],
    negatives: {
      summary: '701 negative keywords: 700 exact and one unrelated phrase (268 campaign, 433 ad group). Exact negatives don’t block longer or differently worded searches.',
      rows: [
        ['Campaign', 'couple therapy copenhagen, couples counseling, couples therapy online, parterapi københavn', 'A new ad group in the same campaign still inherits these. Check intent before releasing any.'],
        ['Campaign', 'somatic therapy, family therapy, family therapist, grief therapy, emdr therapy, ifs therapy', 'Local variants may already serve. No reason to remove the whole list.'],
        ['Campaign', 'polski psycholog kopenhaga', 'Only reopen for a correctly described, eligible psychologist.'],
        ['Hue ad group', 'psychologist in copenhagen, psychologist copenhagen, psychologist copenhagen price, couples therapy prices, group therapy, schema therapy', 'A dedicated ad group can keep its own narrower exclusions.'],
      ],
    },
    openQuestions: [
      'What triggers each conversion action, what changed between August and November, and which goals bidding uses.',
      'Which practitioners, languages, services and online markets can take new clients over the next month.',
      'For settled weekly periods: unique enquiries, qualified requests, first bookings, attended first sessions and their timing (aggregate counts only, no client details).',
      'An agreed payback period, maximum acquisition cost, monthly budget and test allowance.',
      'Pauses, schedule changes, tracking outages and holidays before comparing periods.',
    ],
  },
};
