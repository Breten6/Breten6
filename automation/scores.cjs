const assert = require('node:assert/strict');
const { readFileSync } = require('node:fs');

const targets = {performance:90, accessibility:95, seo:95};
const rows = [];
for (const route of process.argv.slice(2)) {
  const report = JSON.parse(readFileSync('evidence/' + route + '.json', 'utf8'));
  assert(!report.runtimeError, report.runtimeError?.message);
  const expected = '/Breten6/' + (route === 'home' ? '' : route);
  assert.equal(new URL(report.finalDisplayedUrl).pathname, expected);
  const row = {route};
  for (const [category, minimum] of Object.entries(targets)) {
    const { score } = report.categories[category];
    assert(Number.isFinite(score), route + ' missing ' + category);
    row[category] = Math.round(score * 100);
    if (row[category] < minimum) {
      console.error(route + ' ' + category + ' below ' + minimum);
      process.exitCode = 1;
    }
  }
  rows.push(row);
}
assert(rows.length, 'Specify at least one route');
console.table(rows);
