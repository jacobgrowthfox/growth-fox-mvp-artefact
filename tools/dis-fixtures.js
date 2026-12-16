// Wraps the DIS recommendation fixtures (tools/fixtures/dis/*.json, copied from decision-intelligence-system)
// into app/data/dis-fixtures.js, so the page can load them as a classic script. Run:  node tools/dis-fixtures.js
// With --check it only verifies the generated file is up to date (used by tools/dis-test.js).
const fs = require('fs');
const path = require('path');

const DIR = path.join(__dirname, 'fixtures', 'dis');
const OUT = path.join(__dirname, '..', 'app', 'data', 'dis-fixtures.js');
const COMMIT = (/Commit: `([0-9a-f]{40})`/.exec(fs.readFileSync(path.join(DIR, 'SOURCE.md'), 'utf8')) || [])[1];
if (!COMMIT) throw new Error('tools/fixtures/dis/SOURCE.md must name the DIS commit');

function build() {
  const files = fs.readdirSync(DIR).filter(f => f.endsWith('.json')).sort();
  const recs = files.map(f => ({ file: f, rec: JSON.parse(fs.readFileSync(path.join(DIR, f), 'utf8')) }));
  const meta = { repo: 'jacobgrowthfox/decision-intelligence-system', commit: COMMIT, path: 'delivery/schema/examples/', files };
  return `  /* ---------- Decision Intelligence System: recommendation fixtures (generated, do not edit) ----------
     Built by tools/dis-fixtures.js from tools/fixtures/dis/*.json, copied verbatim from
     ${meta.repo} @ ${COMMIT.slice(0, 7)} (${meta.path}). Shown only when the DIS cards flag is on (ui/dis-cards.js). */
  const DIS_FIXTURES = ${JSON.stringify({ source: meta, recs: recs.map(r => r.rec) }, null, 2).replace(/\n/g, '\n  ')};
`;
}

if (require.main === module) {
  const want = build();
  if (process.argv.includes('--check')) {
    const ok = fs.existsSync(OUT) && fs.readFileSync(OUT, 'utf8') === want;
    console.log(ok ? 'dis-fixtures.js is up to date' : 'dis-fixtures.js is out of date: run node tools/dis-fixtures.js');
    process.exit(ok ? 0 : 1);
  }
  fs.writeFileSync(OUT, want);
  console.log(`wrote ${path.relative(process.cwd(), OUT)}`);
}
module.exports = { build, OUT, DIR };
