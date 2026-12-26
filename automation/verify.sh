#!/usr/bin/env bash
# Run from the repository root with NODE_PATH pointing at isolated browser tools.
set -euo pipefail
: "${NODE_PATH:?Set NODE_PATH as described in automation/EVALUATION.md}"
port=${PORT:-4173}
route=${1:-home}
case "$route" in
  all) routes=(home projects other playlist) ;;
  home|projects|other|playlist) routes=("$route") ;;
  *) echo "Expected all, home, projects, other or playlist" >&2; exit 2 ;;
esac
export CI=true
npm test -- --watchman=false --watchAll=false --runInBand
npm run build
mkdir -p evidence
node automation/serve.cjs "$port" > evidence/server.log 2>&1 &
server=$!
trap 'kill "$server" 2>/dev/null || true' EXIT
sleep 1
kill -0 "$server"
node automation/check.cjs "http://127.0.0.1:$port/Breten6/"
node automation/deep-links.cjs "http://127.0.0.1:$port/Breten6/"
for page in "${routes[@]}"; do
  path=""
  if [[ "$page" != home ]]; then path="?/$page"; fi
  "$NODE_PATH/.bin/lighthouse" "http://127.0.0.1:$port/Breten6/$path" \
    --chrome-flags=--headless --quiet --only-categories=performance,accessibility,seo \
    --output=json --output-path="$PWD/evidence/$page.json"
done
node automation/scores.cjs "${routes[@]}"
