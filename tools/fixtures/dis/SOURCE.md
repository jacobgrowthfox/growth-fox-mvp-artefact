# DIS recommendation fixtures

Copied verbatim, byte for byte, from the Decision Intelligence System:

- Repository: `jacobgrowthfox/decision-intelligence-system`
- Commit: `3416f8169e8c110f253f7d11023dded5f006ff21` (main, 2026-12-16)
- Path: `delivery/schema/examples/`
- Contract: `delivery/schema/recommendation.schema.json` (ADR 0003)

Files: `budget-pacing.fired.example.json`, `budget-pacing.unknown.example.json`,
`daily-budget-underspend.blocked.example.json`.

The page can't read JSON files at load time (classic scripts only), so `tools/dis-fixtures.js` wraps them in
`app/data/dis-fixtures.js`. After updating the JSON here, run `node tools/dis-fixtures.js` and record the new
commit above. `node tools/dis-test.js` fails if the two drift apart.
