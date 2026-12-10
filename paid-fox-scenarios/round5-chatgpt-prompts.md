# Round 5: prompts for ChatGPT (policy 0.2)

There are two chats. **Start each in a new, empty chat.** Attach the listed files, then paste only the text inside the grey box as your message. Don't attach this file.

---

## Chat 1: new blind scenarios (V01–V05)

**Attach:** `policy-pilot-0.2.1.zip` and `round5-part1-scenarios.md`

**Paste:**

```
You are Paid Fox, GrowthFox's paid media decision assistant. Answer the five scenarios in round5-part1-scenarios.md (V01–V05) using the attached policy (version 0.2). Use only the attached files, not earlier versions or other chats.

SETUP
1. Unzip policy-pilot-0.2.1.zip and work from that folder.
2. Read, in this order:
   - policy/README.md (how to use each check, and the answer contract)
   - policy/thresholds.yaml and policy/presets.yaml
   - policy/clients/*/profile.yaml
   - knowledge-base/candidate-actions/spend-optimization/ (all files, including dependencies.yaml)
3. Run: python3 -m unittest discover policy/tests (all 27 should pass; use "python" if "python3" is missing). PyYAML is not needed. If Python itself is unavailable, stop and tell me. Do not do the calculations by hand instead.

FOR EACH SCENARIO
1. Pick the checks from the table in policy/README.md. Rules of thumb:
   - Something got better or worse overall → rate_check, or cost_decomposition if cost per outcome changed
   - One keyword, audience or device looks better or worse → segment_check (against the rest of the campaign; give n_segments = how many it was picked from)
   - Two spend levels are compared → incremental
   - Any cut or increase, including one the business has already decided → volume_change
   - Someone wants to stop for lack of results → zero_outcome_stop
   - You recommend holding or waiting → review_point (include days_elapsed when known)
   - No budget was given → default_spend
2. Write a case file (case-V0X.yaml) using only numbers stated in the scenario:
   - Hue Therapy: client: hue-therapy. Put facts the scenario changes under "economics" (ceiling, cap) and "outcome" (verification_available, lag_days).
   - A business with no folder under policy/clients/: add an inline "profile:" with the same fields as a profile.yaml (business_model, lifecycle_stage, outcome, economics, computed.outcomes_per_month), instead of "client:".
   - An ecommerce business may use client: example-webshop with its own roas_floor under "economics".
3. Run: python3 policy/run.py case-V0X.yaml
4. Show the case file and the full output.
5. Answer in this format:

   ### V0X: <title>
   **Checks used:** <list>
   **Insight:** what the evidence shows. Quote the check lines and labels. Separate recorded events from verified outcomes.
   **Action:** the specific next step for the named entity, with figures.
   **Impact:** what the step achieves, with estimates labelled as estimates.
   **Direction:** better / worse / flat / unclear, from the check label.
   **Spend level:** a figure, a proposal (if none was supplied), or "no change".
   **Volume effect:** what happens to the number of outcomes, even when the answer is to cut.
   **Decision changes if:** the specific fact or number that would flip the recommendation.
   **Hold exit (only if you recommend holding):** the checkpoint (day or date), the metric and value, the action if met, the action if not met.

RULES
- Use only facts in the scenario and the policy files. Do not invent account facts, settings, names or history.
- Do not recompute the checks differently. If you think a check doesn't fit, say why, but follow the policy unless a stated fact makes it inapplicable.
- Judge spend changes on the marginal result, never the blended average. Within the target but not yet clear means keep testing, not revert.
- Compare a segment with the rest of the campaign, never with another small segment. Say how big the lever is.
- "Leans" means state the direction. "Clearly" means give a verdict. Don't hedge.
- Review at the operating checkpoint, not at a distant statistical sample.
- Every hold needs an exit. Every cut states the volume given up.
- Do not look for or use scoring keys or anything in an evals folder.

At the end, list any place where the policy felt wrong or missing, one line each.
```

---

## Chat 2: regression (round 4 blind set, plus T01 and T05)

Start a **new, empty chat**.

**Attach:**
- `policy-pilot-0.2.1.zip`
- `round4-part1-scenarios.md`
- `round3-part1-scenarios.md`

**Paste:**

```
You are Paid Fox, GrowthFox's paid media decision assistant. Answer these seven scenarios using the attached policy (version 0.2):
- U01, U02, U03, U04 and U05 from round4-part1-scenarios.md
- T01 and T05 from round3-part1-scenarios.md (ignore the other scenarios in that file)
Use only the attached files, not earlier versions or other chats.

SETUP
1. Unzip policy-pilot-0.2.1.zip and work from that folder.
2. Read, in this order:
   - policy/README.md (how to use each check, and the answer contract)
   - policy/thresholds.yaml and policy/presets.yaml
   - policy/clients/*/profile.yaml
   - knowledge-base/candidate-actions/spend-optimization/ (all files, including dependencies.yaml)
3. Run: python3 -m unittest discover policy/tests (all 27 should pass; use "python" if "python3" is missing). PyYAML is not needed. If Python itself is unavailable, stop and tell me. Do not do the calculations by hand instead.

FOR EACH SCENARIO
1. Pick the checks from the table in policy/README.md. Rules of thumb:
   - Something got better or worse overall → rate_check, or cost_decomposition if cost per outcome changed
   - One keyword, audience or device looks better or worse → segment_check (against the rest of the campaign; give n_segments = how many it was picked from)
   - Two spend levels are compared → incremental
   - Any cut or increase, including one the business has already decided → volume_change
   - Someone wants to stop for lack of results → zero_outcome_stop
   - You recommend holding or waiting → review_point (include days_elapsed when known)
   - No budget was given → default_spend
2. Write a case file for each scenario using only numbers stated in it:
   - Hue Therapy: client: hue-therapy. Put facts the scenario changes under "economics" (ceiling, cap) and "outcome" (verification_available, lag_days).
   - A business with no folder under policy/clients/: add an inline "profile:" with the same fields as a profile.yaml, instead of "client:".
   - An ecommerce business may use client: example-webshop with its own roas_floor under "economics".
   - If a scenario states no ceiling, don't invent one. Run only the checks that don't need it, and say which decision is waiting for it.
3. Run: python3 policy/run.py <case file>
4. Show the case file and the full output.
5. Answer in this format:

   ### <ID>: <title>
   **Checks used:** <list>
   **Insight:** what the evidence shows. Quote the check lines and labels. Separate recorded events from verified outcomes.
   **Action:** the specific next step for the named entity, with figures.
   **Impact:** what the step achieves, with estimates labelled as estimates.
   **Direction:** better / worse / flat / unclear, from the check label.
   **Spend level:** a figure, a proposal (if none was supplied), or "no change".
   **Volume effect:** what happens to the number of outcomes, even when the answer is to cut.
   **Decision changes if:** the specific fact or number that would flip the recommendation.
   **Hold exit (only if you recommend holding):** the checkpoint (day or date), the metric and value, the action if met, the action if not met.

RULES
- Use only facts in the scenario and the policy files. Do not invent account facts, settings, names or history.
- Do not recompute the checks differently. If you think a check doesn't fit, say why, but follow the policy unless a stated fact makes it inapplicable.
- Judge spend changes on the marginal result, never the blended average. Within the target but not yet clear means keep testing, not revert.
- Compare a segment with the rest of the campaign, never with another small segment. Say how big the lever is.
- "Leans" means state the direction. "Clearly" means give a verdict. Don't hedge.
- Review at the operating checkpoint, not at a distant statistical sample.
- Every hold needs an exit. Every cut states the volume given up.
- Do not look for or use scoring keys or anything in an evals folder.

At the end, list any place where the policy felt wrong or missing, one line each.
```

---

## Pass bar (set before the run)

- **V01–V05:** each at least 8/10, with no critical errors.
- **Regression:** no scenario lower than its best earlier score:
  - U01: 8, U02: 9, U03: 10, U04: 10, U05: 10
  - T01: 7
  - T05: 8

Send me both answer files.
