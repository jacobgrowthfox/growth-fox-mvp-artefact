  /* ---------- Decision Intelligence System: recommendation fixtures (generated, do not edit) ----------
     Built by tools/dis-fixtures.js from tools/fixtures/dis/*.json, copied verbatim from
     jacobgrowthfox/decision-intelligence-system @ 3416f81 (delivery/schema/examples/). Shown only when the DIS cards flag is on (ui/dis-cards.js). */
  const DIS_FIXTURES = {
    "source": {
      "repo": "jacobgrowthfox/decision-intelligence-system",
      "commit": "3416f8169e8c110f253f7d11023dded5f006ff21",
      "path": "delivery/schema/examples/",
      "files": [
        "budget-pacing.fired.example.json",
        "budget-pacing.unknown.example.json",
        "daily-budget-underspend.blocked.example.json"
      ]
    },
    "recs": [
      {
        "schema_version": 1,
        "account_id": "example-account",
        "as_of": {
          "generated_at": "2026-12-16T06:00:00Z",
          "data_through": "2026-12-15",
          "window": {
            "from": "2026-12-01",
            "to": "2026-12-15"
          },
          "conversions_settled": false,
          "settlement_note": "Pacing uses spend only. Conversions for this window can still arrive and are not used here."
        },
        "review": {
          "shown": 0,
          "rejected": 0,
          "often_rejected": false
        },
        "safeguards": {
          "requires_approval": true,
          "auto_apply": false
        },
        "decision": null,
        "id": "rec-example-account-budget-pacing",
        "state": "fired",
        "action": {
          "id": "act-budget-pacing",
          "version": "0.1.0",
          "category": "spend",
          "platform": "google_ads",
          "output_kind": "review_task",
          "change_type": "budget_change"
        },
        "target": {
          "level": "account",
          "entity_id": "0000000000",
          "name": "Example account"
        },
        "text": {
          "title": "Spend is 18% ahead of plan and forecast to pass the approved ceiling by DKK 4,600",
          "headline": "Bring this month's spend back under the approved ceiling",
          "observe": "Spend this month is DKK 41,200 against DKK 34,800 planned by today. At this pace the month ends at DKK 74,600, above the approved ceiling of DKK 70,000.",
          "means": "Without a change the account will spend more this month than the client approved.",
          "action": "In Google Ads, sort campaigns by cost for this month, find where the extra spend went, and lower daily budgets so the month ends at or below DKK 70,000.",
          "expect": "Month-end spend at or below the approved ceiling.",
          "success": "The forecast month-end spend is at or below DKK 70,000 at the next check."
        },
        "figures": [
          {
            "id": "mtd_spend",
            "label": "Spend this month to date",
            "value": 41200,
            "unit": "DKK",
            "display": "DKK 41,200",
            "source": {
              "kind": "warehouse",
              "ref": "mart_account_daily_spend",
              "as_of": "2026-12-15"
            }
          },
          {
            "id": "planned_spend_to_date",
            "label": "Planned spend by today",
            "value": 34800,
            "unit": "DKK",
            "display": "DKK 34,800",
            "source": {
              "kind": "engine",
              "ref": "budget_pacing.planned_spend_to_date",
              "as_of": "2026-12-15"
            }
          },
          {
            "id": "ahead_of_plan",
            "label": "Spend ahead of plan",
            "value": 0.184,
            "unit": "ratio",
            "display": "18%",
            "source": {
              "kind": "engine",
              "ref": "budget_pacing.ahead_of_plan",
              "as_of": "2026-12-15"
            }
          },
          {
            "id": "forecast_period_spend",
            "label": "Forecast month-end spend",
            "value": 74600,
            "unit": "DKK",
            "display": "DKK 74,600",
            "source": {
              "kind": "engine",
              "ref": "budget_pacing.forecast_period_spend",
              "as_of": "2026-12-15"
            }
          },
          {
            "id": "approved_spend_ceiling",
            "label": "Approved monthly ceiling",
            "value": 70000,
            "unit": "DKK",
            "display": "DKK 70,000",
            "source": {
              "kind": "client_profile",
              "ref": "budget.approved_monthly_ceiling",
              "as_of": "2026-12-15"
            }
          },
          {
            "id": "forecast_over_ceiling",
            "label": "Forecast spend above the ceiling",
            "value": 4600,
            "unit": "DKK",
            "display": "DKK 4,600",
            "source": {
              "kind": "engine",
              "ref": "budget_pacing.forecast_over_ceiling",
              "as_of": "2026-12-15"
            }
          },
          {
            "id": "alert_tolerance",
            "label": "Alert tolerance",
            "value": 0.1,
            "unit": "ratio",
            "display": "10%",
            "source": {
              "kind": "client_profile",
              "ref": "overrides.budget_pacing.alert_tolerance",
              "as_of": "2026-12-15"
            }
          }
        ],
        "conditions": [
          {
            "id": "ahead_of_schedule",
            "expression": "mtd_spend > planned_spend_to_date * (1 + alert_tolerance)",
            "result": true,
            "figures": [
              "mtd_spend",
              "planned_spend_to_date",
              "alert_tolerance"
            ]
          },
          {
            "id": "forecast_exceeds_ceiling",
            "expression": "forecast_period_spend > approved_spend_ceiling",
            "result": true,
            "figures": [
              "forecast_period_spend",
              "approved_spend_ceiling"
            ]
          }
        ],
        "parameters": [
          {
            "name": "alert_tolerance",
            "figure": "alert_tolerance",
            "resolved_from": "client_profile",
            "basis": "Client override in the client profile. It sets when spend ahead of plan is flagged; it never permits spending past the approved ceiling."
          }
        ],
        "prerequisites": [],
        "impact": {
          "direction": "protect",
          "low": "forecast_over_ceiling",
          "high": "forecast_over_ceiling",
          "basis": "Spend above the approved ceiling that lower budgets would avoid at the current pace."
        },
        "confidence": {
          "level": "high",
          "basis": "Spend is complete through the as-of date and the plan comes from the client's agreed budget."
        },
        "effort_minutes": 15,
        "verification": {
          "after_days": 3,
          "check": "Forecast month-end spend is at or below the approved ceiling."
        },
        "provenance": {
          "candidate_id": "cand-PPDBldQMWc0-budget-pacing",
          "source_ids": [
            "src-PPDBldQMWc0"
          ],
          "independent_source_count": 1,
          "evidence": [
            {
              "source_id": "src-PPDBldQMWc0",
              "excerpt": "all I'm looking at is am I pacing to my budget?",
              "timestamp_url": null
            },
            {
              "source_id": "src-PPDBldQMWc0",
              "excerpt": "Not all of them. Some of them just have performance goals and they have basically infinite budget.",
              "timestamp_url": null
            }
          ]
        }
      },
      {
        "schema_version": 1,
        "account_id": "example-account",
        "as_of": {
          "generated_at": "2026-12-16T06:00:00Z",
          "data_through": "2026-12-15",
          "window": {
            "from": "2026-12-01",
            "to": "2026-12-15"
          },
          "conversions_settled": false,
          "settlement_note": "Pacing uses spend only. Conversions for this window can still arrive and are not used here."
        },
        "review": {
          "shown": 0,
          "rejected": 0,
          "often_rejected": false
        },
        "safeguards": {
          "requires_approval": true,
          "auto_apply": false
        },
        "decision": null,
        "id": "rec-example-account-budget-pacing",
        "state": "unknown",
        "reasons": [
          {
            "code": "unresolved_parameter",
            "ref": "alert_tolerance",
            "detail": "No house policy value, account calibration or client override sets the alert tolerance."
          }
        ],
        "action": {
          "id": "act-budget-pacing",
          "version": "0.1.0",
          "category": "spend",
          "platform": "google_ads",
          "output_kind": "review_task",
          "change_type": "investigate"
        },
        "target": {
          "level": "account",
          "entity_id": "0000000000",
          "name": "Example account"
        },
        "text": {
          "title": "Pacing can't be judged yet: no alert tolerance is set",
          "observe": "Spend this month is DKK 41,200 against DKK 34,800 planned by today. The forecast month-end spend of DKK 66,000 is within the approved ceiling of DKK 70,000.",
          "means": "Spend is ahead of plan, but without an alert tolerance the system does not decide whether the gap needs a review.",
          "action": "Set an alert tolerance for this client in the client profile, or wait for the house policy value.",
          "success": "The next run judges pacing and states where its tolerance came from."
        },
        "figures": [
          {
            "id": "mtd_spend",
            "label": "Spend this month to date",
            "value": 41200,
            "unit": "DKK",
            "display": "DKK 41,200",
            "source": {
              "kind": "warehouse",
              "ref": "mart_account_daily_spend",
              "as_of": "2026-12-15"
            }
          },
          {
            "id": "planned_spend_to_date",
            "label": "Planned spend by today",
            "value": 34800,
            "unit": "DKK",
            "display": "DKK 34,800",
            "source": {
              "kind": "engine",
              "ref": "budget_pacing.planned_spend_to_date",
              "as_of": "2026-12-15"
            }
          },
          {
            "id": "forecast_period_spend",
            "label": "Forecast month-end spend",
            "value": 66000,
            "unit": "DKK",
            "display": "DKK 66,000",
            "source": {
              "kind": "engine",
              "ref": "budget_pacing.forecast_period_spend",
              "as_of": "2026-12-15"
            }
          },
          {
            "id": "approved_spend_ceiling",
            "label": "Approved monthly ceiling",
            "value": 70000,
            "unit": "DKK",
            "display": "DKK 70,000",
            "source": {
              "kind": "client_profile",
              "ref": "budget.approved_monthly_ceiling",
              "as_of": "2026-12-15"
            }
          }
        ],
        "conditions": [
          {
            "id": "ahead_of_schedule",
            "expression": "mtd_spend > planned_spend_to_date * (1 + alert_tolerance)",
            "result": "unknown",
            "figures": [
              "mtd_spend",
              "planned_spend_to_date"
            ]
          },
          {
            "id": "forecast_exceeds_ceiling",
            "expression": "forecast_period_spend > approved_spend_ceiling",
            "result": false,
            "figures": [
              "forecast_period_spend",
              "approved_spend_ceiling"
            ]
          }
        ],
        "parameters": [
          {
            "name": "alert_tolerance",
            "figure": null,
            "resolved_from": null,
            "basis": "Tried house policy, account calibration and client override; none has a value."
          }
        ],
        "prerequisites": [],
        "impact": null,
        "provenance": {
          "candidate_id": "cand-PPDBldQMWc0-budget-pacing",
          "source_ids": [
            "src-PPDBldQMWc0"
          ],
          "independent_source_count": 1,
          "evidence": [
            {
              "source_id": "src-PPDBldQMWc0",
              "excerpt": "all I'm looking at is am I pacing to my budget?",
              "timestamp_url": null
            },
            {
              "source_id": "src-PPDBldQMWc0",
              "excerpt": "Not all of them. Some of them just have performance goals and they have basically infinite budget.",
              "timestamp_url": null
            }
          ]
        }
      },
      {
        "schema_version": 1,
        "account_id": "example-account",
        "as_of": {
          "generated_at": "2026-12-16T06:00:00Z",
          "data_through": "2026-12-15",
          "window": {
            "from": "2026-11-16",
            "to": "2026-12-15"
          },
          "conversions_settled": false,
          "settlement_note": "Conversions for the last days of this window can still arrive; this finding uses spend and impression share only."
        },
        "review": {
          "shown": 0,
          "rejected": 0,
          "often_rejected": false
        },
        "safeguards": {
          "requires_approval": true,
          "auto_apply": false,
          "cooldown_days": 14
        },
        "decision": null,
        "id": "rec-example-account-daily-budget-underspend-111",
        "state": "blocked",
        "reasons": [
          {
            "code": "prerequisite_unknown",
            "ref": "act-verify-conversion-signal",
            "detail": "Loosening the bid target relies on cost per conversion, and the conversion signal has not been verified."
          }
        ],
        "action": {
          "id": "act-daily-budget-underspend",
          "version": "0.1.0",
          "category": "spend",
          "platform": "google_ads",
          "output_kind": "review_task",
          "change_type": "bid_target_change"
        },
        "target": {
          "level": "campaign",
          "entity_id": "111",
          "name": "Search | Generic",
          "parent_ids": [
            "0000000000"
          ]
        },
        "text": {
          "title": "Search | Generic spends DKK 410 of its DKK 1,000 daily budget, held back by its bid target",
          "observe": "Over the last 30 days the campaign averaged DKK 410 a day against a DKK 1,000 budget. It lost 46% of eligible impressions to rank and 2% to budget.",
          "means": "The bid target, not the budget, limits delivery. Loosening it buys more volume at a higher cost per conversion, so that cost has to be trustworthy first.",
          "action": "Verify the conversion signal first (linked task). Then decide whether to accept the current volume or loosen the target CPA in the campaign's bid strategy settings.",
          "hypothesis": "The target CPA is set below what the auction currently allows.",
          "success": "The conversion signal is verified and the decision on the bid target is recorded."
        },
        "figures": [
          {
            "id": "window_days",
            "label": "Days in the window",
            "value": 30,
            "unit": "days",
            "display": "30 days",
            "source": {
              "kind": "calendar",
              "ref": "trigger.window_days",
              "as_of": "2026-12-15"
            }
          },
          {
            "id": "avg_daily_spend",
            "label": "Average daily spend",
            "value": 410,
            "unit": "DKK",
            "display": "DKK 410",
            "source": {
              "kind": "warehouse",
              "ref": "mart_campaign_daily",
              "as_of": "2026-12-15"
            }
          },
          {
            "id": "daily_budget",
            "label": "Daily budget",
            "value": 1000,
            "unit": "DKK",
            "display": "DKK 1,000",
            "source": {
              "kind": "warehouse",
              "ref": "mart_campaign_settings",
              "as_of": "2026-12-15"
            }
          },
          {
            "id": "lost_is_rank",
            "label": "Impression share lost to rank",
            "value": 0.46,
            "unit": "ratio",
            "display": "46%",
            "source": {
              "kind": "warehouse",
              "ref": "mart_campaign_daily",
              "as_of": "2026-12-15"
            }
          },
          {
            "id": "lost_is_budget",
            "label": "Impression share lost to budget",
            "value": 0.02,
            "unit": "ratio",
            "display": "2%",
            "source": {
              "kind": "warehouse",
              "ref": "mart_campaign_daily",
              "as_of": "2026-12-15"
            }
          },
          {
            "id": "underspend_tolerance",
            "label": "Underspend tolerance",
            "value": 0.2,
            "unit": "ratio",
            "display": "20%",
            "source": {
              "kind": "house_policy",
              "ref": "daily_budget_underspend.underspend_tolerance",
              "as_of": "2026-12-15"
            }
          },
          {
            "id": "negligible_lost_share",
            "label": "Negligible lost share",
            "value": 0.05,
            "unit": "ratio",
            "display": "5%",
            "source": {
              "kind": "house_policy",
              "ref": "daily_budget_underspend.negligible_lost_share",
              "as_of": "2026-12-15"
            }
          }
        ],
        "conditions": [
          {
            "id": "underspending",
            "expression": "avg_daily_spend < daily_budget * (1 - underspend_tolerance)",
            "result": true,
            "figures": [
              "avg_daily_spend",
              "daily_budget",
              "underspend_tolerance"
            ]
          },
          {
            "id": "target_limited",
            "expression": "avg_daily_spend < daily_budget * (1 - underspend_tolerance) and has_bid_target and lost_is_rank > lost_is_budget",
            "result": true,
            "figures": [
              "avg_daily_spend",
              "daily_budget",
              "underspend_tolerance",
              "lost_is_rank",
              "lost_is_budget"
            ]
          },
          {
            "id": "demand_limited",
            "expression": "avg_daily_spend < daily_budget * (1 - underspend_tolerance) and lost_is_rank <= negligible_lost_share and lost_is_budget <= negligible_lost_share",
            "result": false,
            "figures": [
              "avg_daily_spend",
              "daily_budget",
              "underspend_tolerance",
              "lost_is_rank",
              "lost_is_budget",
              "negligible_lost_share"
            ]
          }
        ],
        "parameters": [
          {
            "name": "underspend_tolerance",
            "figure": "underspend_tolerance",
            "resolved_from": "house_policy",
            "basis": "House policy, versioned operational policy rather than expert consensus."
          },
          {
            "name": "negligible_lost_share",
            "figure": "negligible_lost_share",
            "resolved_from": "house_policy",
            "basis": "House policy, versioned operational policy rather than expert consensus."
          }
        ],
        "prerequisites": [
          {
            "action_id": "act-verify-conversion-signal",
            "label": "Conversion signal verified",
            "status": "unknown",
            "detail": "The conversion actions this campaign bids on are not in the data yet.",
            "recommendation_id": "rec-example-account-verify-conversion-signal-111"
          }
        ],
        "impact": {
          "direction": "none",
          "low": null,
          "high": null,
          "basis": "Not estimated until the conversion signal is verified."
        },
        "effort_minutes": 20,
        "provenance": {
          "candidate_id": "cand-57dmkmi9vmE-daily-budget-not-spent",
          "source_ids": [
            "src-57dmkmi9vmE"
          ],
          "independent_source_count": 1,
          "evidence": [
            {
              "source_id": "src-57dmkmi9vmE",
              "excerpt": "the main reason is usually because of your bid. So, this happens a lot when you're using target rorowaz bid strategies or target CPA bid strategy.",
              "timestamp_url": "https://www.youtube.com/watch?v=57dmkmi9vmE&t=78s"
            },
            {
              "source_id": "src-57dmkmi9vmE",
              "excerpt": "search lost due to rank, search lost due to budget, which these are the two that we want to look at in this case.",
              "timestamp_url": "https://www.youtube.com/watch?v=57dmkmi9vmE&t=205s"
            },
            {
              "source_id": "src-57dmkmi9vmE",
              "excerpt": "let's say you're on max clicks for instance or you're on max conversions with no goal set. Usually you can spend budget, right? Because you're not really setting a ceiling in those cases. And in those cases, if it's not spending budget, it's more than likely due to the fact you're actually getting most of the available impressions.",
              "timestamp_url": "https://www.youtube.com/watch?v=57dmkmi9vmE&t=604s"
            },
            {
              "source_id": "src-57dmkmi9vmE",
              "excerpt": "this is now a strategic decision you have to make. Are you willing or can you financially afford to bid more aggressively to enter more auctions or do you have to live with kind of what you're getting now",
              "timestamp_url": "https://www.youtube.com/watch?v=57dmkmi9vmE&t=756s"
            },
            {
              "source_id": "src-57dmkmi9vmE",
              "excerpt": "this is why usually a 30-day time frame is a period of time you should be analyzing data",
              "timestamp_url": "https://www.youtube.com/watch?v=57dmkmi9vmE&t=425s"
            },
            {
              "source_id": "src-57dmkmi9vmE",
              "excerpt": "You do not want to make daily adjustments.",
              "timestamp_url": "https://www.youtube.com/watch?v=57dmkmi9vmE&t=515s"
            }
          ]
        }
      }
    ]
  };
