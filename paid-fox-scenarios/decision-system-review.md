# Review: decision-intelligence-system knowledge base

Reviewed: `jacobgrowthfox/decision-intelligence-system` at commit 87d1755 (main), 10 Dec 2026.
Scope: everything under `knowledge-base/`: sources, scenarios, principles, candidate actions (focus on Spend & optimization), the dependency graph, schemas and the synthesis. The repo contains no engine code, so this grades the knowledge and logic that Paid Fox reasons from.

## Overall grade

| Dimension | Grade | One-line reason |
|---|---|---|
| Provenance and governance | **A−** | Every claim carries source, locator and attribution. Proposals and expert statements are kept apart. Nothing can reach production unreviewed. |
| Source coverage and extraction | **D** | 16 sources collected, 1 extracted. Every principle rests on a single source. All 62 records are unreviewed. |
| Evidence fit for the spend actions | **D** | The excerpts are mostly fragments that don't support the action. The spend actions are really house policy with citations attached. |
| Decision logic (when to choose which branch) | **D+** | The branches depend on undefined words like "enough", "material" and "inconclusive". Numbers are explicitly banned. |
| Dependency graph | **C+** | The edges make sense, but some prerequisites (verified outcomes) can never be met for Hue, so the safe branch always wins. |
| Evaluation hygiene | **D** | The library contains the Hue walkthrough and was revised against named scoring scenarios. |

**Overall: C−.** It is a well-governed research scaffold, but it doesn't yet work as a decision system. Most of the remaining scoring weak spots trace back to things written in this repo, not to the model's reasoning.

## Why the logic hasn't improved

### 1. The library forbids the quantitative reasoning the scenarios test for

- `cand-hold-spend-pending-evidence` exclusions: *"Do not … prescribe a universal minimum sample."*
- `synthesis/campaign-account-setup.md`: *"the pilot does not impose a universal numerical gate."*
- `schemas/validation-checklist.md`: *"Thresholds and measured outcomes are not invented."*

So Paid Fox is told to decide whether evidence is "enough", "sufficient", "material" or "too uncertain", and is also told it may not define those words. The only safe answer left is to hedge. That is exactly the persistent weak spot (c): "room for variation", "repeatability unknown", and no statement of which way the evidence points.

The rule against inventing thresholds is right for **expert claims**: don't put numbers in a YouTuber's mouth. It is wrong for **house policy**. How many conversions you need before calling a difference real is arithmetic, not expertise, and it doesn't need a transcript citation.

### 2. Every action has a "verify or hold" exit and no criteria for leaving it

Nearly every spend action has a branch like "if evidence is too thin, hold", "verify before concluding", or "To look into". None of them says:

- what number ends the hold,
- by what date it ends,
- what the answer will be if the number comes in either way.

The graph adds to this. `cand-verify-conversion-signal` is a `required_when` prerequisite for the baseline, which in turn gates the diagnosis and the incremental review. Hue has no CRM data, so the prerequisite can never be met, and the system settles on "hold and verify". There's no path for "proceed on the proxy signal, labelled as a proxy, with a check date".

### 3. The incremental logic exists only after a test, not when choosing a spend level

`cand-review-incremental-budget-impact` gets the concept right: don't use average CPA, and don't divide by zero uplift. But it only fires **after an implemented increase**. Nothing applies the same logic when someone is **choosing between spend levels**, which is the T05 failure: the analysis was correct, but nothing made the action follow it.

There is also no required output field for "what happens to volume", so weak spot (v) depends on luck.

### 4. The evidence attached to the spend actions doesn't support them

Examples:

| Action | Cited excerpt |
|---|---|
| Diagnose acquisition cost increase | "to increase your CPC. But, CPC is not" and "offline conversion tracking refers to the phone call" |
| Hold, guardrails, incremental review | All three cite the same line: "afford to pay in terms of cost per conversion and be break even" |

Across the whole repo, **0 claims** are attributed to an explicit expert statement:

| Attribution | Claims |
|---|---|
| `extractor_interpretation` | 33 |
| `extractor_proposal` | 22 |
| `extractor_synthesis` | 4 |

That isn't a problem in itself. But it means the provenance machinery is decorating author-written policy rather than grounding it. It would be more honest, and easier to improve, to call that layer house policy.

Meanwhile the transcripts do contain usable numeric heuristics that were never extracted:

- raise budgets about 20% every 5–7 days
- 30 conversions a month, or 10–50 a week, before trusting Smart Bidding
- comparison of a 15–20% uplift claim

These conflict and depend on context, which is exactly what the scenario/principle format is built to record. Hue runs at about 20 Start Bookings a month, below every one of those thresholds, and that is relevant to most of the scenarios.

### 5. The library has been tuned to the test set

- `candidate-actions/spend-optimization/README.md` contains a "Hue Therapy walkthrough" with scenario numbers (for example "140 recorded conversions from 236 clicks").
- The revision notes cite "Spend pilot S02–S04" and "Round two R02 and R05" / "R10".
- The candidate wording mirrors the scoring-key language: "approved reference level", "agreed fallback", "zero-event runs".

So rounds 2–3 were not independent tests of the logic. Rerun scores of 10 mostly show that a phrase from the feedback was added to the library. The round 3 drop on new problem shapes (T01, T04, T05) is the pattern you'd expect from overfitting: fixes generalise to the exact scenario, not to the skill.

## What I'd change, in order

### 1. Split the layers

Keep `knowledge-base/` as the evidence layer, unchanged in spirit. Add a `policy/` layer owned by GrowthFox, labelled as house policy:

- thresholds,
- statistical checks,
- defaults,
- required answer fields.

The policy layer doesn't need transcript citations. It needs a version, an owner and tests.

### 2. Compute the checks in code, not in the prompt

The MVP already does this ("no AI; every number comes from code"). Paid Fox should get these values precomputed and be required to quote them.

| Check | Rule | Example |
|---|---|---|
| Expected vs observed | Compare observed outcomes with the count expected at the baseline rate, give a probability, and map it to a fixed label: `consistent with normal variation` / `leans worse` / `clearly worse`. | T04: 5 SB from 71 clicks; expected 71 × 42/356 = 8.4; P(≤5) ≈ 0.16. Label: "within normal variation, leans slightly worse. Don't change spend; recheck at N clicks." |
| Minimum evidence before a stop rule | No efficiency verdict until spend is at least about 3× the CPA ceiling (or expected outcomes are at least a set number). With a ceiling C, spending 3C with zero outcomes has about a 5% chance if the true CPA were C, so that is a defensible hard stop. | |
| Incremental cost on any spend choice | Δspend ÷ Δoutcomes compared with the ceiling, whenever two spend levels are compared, not only after a test. Volume change is a required output. | |
| Default spend level | When no budget is supplied, propose the daily rate of the cheapest sustained period (at least 4 weeks) that met the ceiling, labelled as a proposal. | |
| Smallest detectable change | State how many outcomes are needed before a difference of X% could show up. This turns "hold" into "hold until about N bookings / date D". | |

### 3. Replace the undefined words with named thresholds

Put house defaults in one `thresholds.yaml` that clients can override. Each "enough", "material" or "inconclusive" in the candidates then points to a key in that file.

### 4. Give every hold an exit

Require three fields:

- the metric and value that end the hold,
- the expected date it is reached at the current spend,
- the action for each outcome.

Validate this in the schema, so a hold without an exit fails validation.

### 5. Add a proxy path to the graph

Change `verify-conversion-signal` from a hard `required_when` into a branch:

- verified → normal path;
- unverifiable now → proceed on the labelled proxy, within a capped spend, with a verification date.

### 6. Make these answer fields required

Add to `app_answer`, enforced:

- `direction` (better / worse / flat / unclear, with the probability label)
- `volume_effect`
- `decision_changes_if` (the specific number)
- `spend_level` (a figure, or "none needed")

### 7. Stop the leakage

- Move the Hue walkthrough and the scenario-ID revision notes out of the library, into a private `evals/` folder Paid Fox never sees.
- From now on, feed back **failure categories** ("didn't state direction on a small sample"), not scenario wording.
- Keep a held-out blind set and use it only for scoring.

### 8. Work through the extraction backlog

- Extract the 15 collected-only sources, especially the conflicting numeric heuristics.
- Get at least one named reviewer pass on the spend actions.

## How to test whether it worked

1. Implement steps 1–4 and 6 (about a day of work for the checks, since they are simple formulas).
2. Rerun all 25 existing scenarios as a regression check. They should not get worse.
3. Write 5 new blind scenarios that test the same skills in shapes not seen before:
   - small-sample direction,
   - stop-rule timing,
   - incremental vs average cost,
   - volume consequence,
   - no budget supplied.

   Score them without giving feedback first. If the new set passes at 8/10 or better with no critical errors, the logic has generalised. If only the old ones pass, it is still memorising.
