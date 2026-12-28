# Release checks

Before editing, use Chrome and Node 22+ to capture the public baseline. Run from the repository root. Keep tools outside the portfolio dependencies.

```sh
tools=$(mktemp -d)
npm install --prefix "$tools" --ignore-scripts playwright-core@1.55.0 lighthouse@12.8.2
export NODE_PATH="$tools/node_modules"
node automation/check.cjs https://breten6.github.io/Breten6/ before
```

Record baseline failures. From a clean checkout run the following after exporting NODE_PATH above.

```sh
npm ci --legacy-peer-deps --ignore-scripts
bash automation/verify.sh all
```

The harness builds once and launches an isolated local preview. Use PORT=4186 if port 4173 is busy. With all four routes it prints a score table and rejects any missing score, route mismatch or score below 90 performance, 95 accessibility or 95 SEO. Read existing reports again with `node automation/scores.cjs home projects other playlist`. Report dates and scope matter because single-route audits only refresh the requested file.

Compare evidence/ screenshots at 1440×900, 390×844 and 320×640. Review text readability, focus, image crops, navigation and clipping. Check modified interactions manually where the script lacks coverage. Require all views reachable, no overflow, no unexpected console errors, and contact visible without scrolling on Home. Aim above 90 performance and above 95 accessibility and SEO. Record measured scope and failures. Keep selected public comparisons under automation/evidence by date. Never publish raw reports or unrelated files.

The preview exercises client navigation and a local simulation of the Pages fallback. After an authorized deployment, separately verify the real host. Jest 27 maps react-router-dom to react-router because the installed v7 DOM package uses exports that the older resolver cannot read. Browser checks exercise the production bundle.

Overnight checks also cover 1280×800 and 768×1024. Use stage baseline on the PR build before changes, then stage after to include automation/projects.cjs. Serve /Breten6/?/projects for a cold Projects Lighthouse audit via the built-in Pages restoration script. Confirm finalDisplayedUrl. Compare the same route and device profile.

For one-command verification, set NODE_PATH as above and run `bash automation/verify.sh projects` from the root. Use home, other or playlist as the argument for another mobile Lighthouse route. The script always checks all four views at five widths. It exits nonzero below 90/95/95 or on route mismatch. Keep raw evidence local. Review screenshots manually before committing.

The player test uses the repository’s existing local media in headless Chrome. Use automation/serve.cjs for byte range support via Express bundled with react-scripts. A simple Python server timed out on repeated media access. Playback checks include search, repeated entries, seek, mode transitions, track navigation and closing after a route change. Inspect the playing screenshots for clipped controls.

Keyboard checks run before the main route pass. Direct entry is evaluated separately with automation/deep-links.cjs using the same preview URL. The static host's initial 404 document is intentional. Require the restored route, query string, hash, page title and current navigation item to match.

The direct-link suite opens a filtered MyReactor note, checks selection of the single-project share URL, hides the field, switches filters, goes back and forward, then loads that link through the Pages fallback. Wait for disclosure visibility changes after keyboard input because URL updates render asynchronously.

Embedded and Systems each have three projects. Wait for the requested filter's pressed state as well as the count. In playback tests, seek just before the second entry ends and let Chrome fire ended. Require keyboard focus to survive both manual and automatic transitions. Closing should return to the active row, the search field when filtered out, or main on another route.

The recovery check intercepts one local media request with invalid bytes. Verify a disabled slider, a keyboard-accessible retry, playback of the original local file on the next request and retained focus. Include 640×320 landscape as a sixth player size. Never include the audio in evidence.

Rebuild PNG monograms with node automation/icons.cjs after exporting NODE_PATH. Each size renders independently and samples the white letter, navy counter and mint period. Verify.sh checks decoded dimensions via the production manifest and HTML. Inspect output visually.

After dependency changes, verify from a fresh lockfile installation and compare emitted JS and CSS with the previous build. Always check nonempty element counts before measuring overflow. The current unfiltered catalogue contains eight projects and 28 playlist entries. Keep test counts aligned with verified content.

The deep-link suite also opens a stale nested project path. Require a nonempty recovery view, preserved URL, no highlighted route, a temporary noindex marker, keyboard navigation to Projects, Back restoration and a working link Home. Keep the trailing-slash assertion for the real projects asset directory.

Check the home shortcut by keyboard, advance one tick, then use Back and assert focus restoration. At the four larger standard sizes both the demo and email fit above the fold. At 320×640 keep work and email visible and allow scrolling to the demo.

Motion checks temporarily allow animation, trigger hover, measure the name link during the scramble, switch to reduced motion and verify the fixed label and geometry. Restore reduced motion before subsequent route checks.

The 1440px scenario temporarily resizes to nine extra viewports before returning to standard route checks. Require work and email within the viewport, no overflow, and navigation separate from the wordmark on short screens.

The Jest asset suite checks directory entries with exact case and nonzero file sizes for every track, cover, milestone, project preview and manifest icon. A local filesystem may resolve incorrectly cased paths. Compare against git ls-files before publishing new assets. The Chrome test also checks track 17's encoded media URL and media clock at each standard viewport.

The current tab icon measures 16×16. Expect nine projects including three Applications. Check Open Parléo leads to the hosted app, then follow Guided demo. Select a reply and a highlighted phrase. Ask for a usage example and save it once. Switch lessons, add a second phrase, practice both without visible answers, reveal and finish. Check focus returns to the quoted phrase and the café reply survives lesson changes. Back must restore the homepage link.

Playlist checks expect all query tokens to match across title and artist regardless of order. Preserve queue order and duplicate entries. Clear must restore search focus for keyboard and mouse users.
