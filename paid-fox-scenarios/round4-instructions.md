# Round 4: how to run the policy pilot test

## What to give Paid Fox (ChatGPT)

1. The `policy-pilot` branch of `jacobgrowthfox/decision-intelligence-system`. In particular:
   - `policy/` (README, thresholds, presets, profiles, `checks.py`, `run.py`)
   - `knowledge-base/candidate-actions/spend-optimization/`
2. `round4-part1-scenarios.md`.
3. The prompt below.

Do **not** share `round4-part2-scoring-key.md` or anything from `evals/`.

## Prompt to paste

> Answer the five scenarios in round4-part1-scenarios.md as Paid Fox, using the policy-pilot branch.
>
> For each scenario:
> 1. Decide which policy checks apply (see policy/README.md, "How Paid Fox uses it").
> 2. Write a case file with the scenario's numbers and run `python policy/run.py case.yaml`. Use the case file's `economics` and `outcome` keys for facts the scenario changes, such as the ceiling or verification lag. For the webshop, use `client: example-webshop` and set its ROAS floor in `economics`.
> 3. Show the case file and the check output.
> 4. Write Insight → Action → Impact, quoting the check lines. Include the answer-contract fields: direction, spend_level, volume_effect, decision_changes_if, and an exit for any hold.
>
> Don't recompute the checks differently. If you disagree with a check result, say why, but follow the policy unless a stated fact makes it inapplicable.

## Then the regression set (5 old scenarios)

In a fresh chat with the same branch, rerun these earlier scenarios with the same prompt (swap in the scenario file):

| Round | Scenarios |
|---|---|
| Round 3 | T01, T04, T05 |
| Round 2 | R02, R05 |

These were the weakest. They should score at least as well as before.

## Pass bar (set before the pilot was built)

- U01–U05: every scenario 8/10 or more, with no critical errors.
- Regression set: no scenario scores lower than its previous blind score:
  - T01: 7
  - T04: 8
  - T05: 8
  - R02: 7
  - R05: 7

Send me both answer files and I'll score them.

## Note on what this tests

Paid Fox now gets the numbers from code. That makes the test mostly about whether it:

- picks the right checks,
- puts the right numbers into them,
- acts on the result (the T05 failure),

and less about doing the arithmetic. That is the intended split: code computes, the model explains and recommends.
