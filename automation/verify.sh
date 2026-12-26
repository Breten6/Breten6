#!/usr/bin/env bash
# Run from the repository root with NODE_PATH pointing at isolated browser tools.
set -euo pipefail
: "${NODE_PATH:?Set NODE_PATH as described in automation/EVALUATION.md}"
port=${PORT:-4173}
route=${1:-home}
case "$route" in
  home) path='' ;;
  projects|other|playlist) path="?/$route" ;;
  *) echo "Expected home, projects, other or playlist" >&2; exit 2 ;;
esac
export CI=true
npm test -- --watchman=false --watchAll=false --runInBand
npm run build
site=$(mktemp -d)
ln -s "$PWD/build" "$site/Breten6"
mkdir -p evidence
python3 -m http.server "$port" --bind 127.0.0.1 --directory "$site" > evidence/server.log 2>&1 &
server=$!
trap 'kill "$server" 2>/dev/null || true; unlink "$site/Breten6"; rmdir "$site"' EXIT
sleep 1
kill -0 "$server"
node automation/check.cjs "http://127.0.0.1:$port/Breten6/"
"$NODE_PATH/.bin/lighthouse" "http://127.0.0.1:$port/Breten6/$path" \
  --chrome-flags=--headless --quiet --only-categories=performance,accessibility,seo \
  --output=json --output-path="$PWD/evidence/$route.json"
node - "$route" <<'NODE'
const assert = require('node:assert/strict');
const route = process.argv[2];
const result = require('./evidence/' + route + '.json');
assert.equal(new URL(result.finalDisplayedUrl).pathname,'/Breten6/' + (route === 'home' ? '' : route));
const minimum = {performance:90, accessibility:95, seo:95};
for (const [category, target] of Object.entries(minimum)) {
  const score = Math.round(result.categories[category].score * 100);
  console.log(category,score);
  if (score < target) process.exitCode = 1;
}
NODE
