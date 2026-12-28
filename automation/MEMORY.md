# Working context

Breten6/Breten6 hosts Bowen Shen’s portfolio at https://breten6.github.io/Breten6/. React 18 and react-scripts use PUBLIC_URL and BrowserRouter. Keep public/404.html and the query restoration script in public/index.html together. The player provider wraps the router content and keeps listening state across views.

2026-12-25 local audit of 25a5fbe and Pages bundle main.8faa1349.js covered Home, Projects, Life, Playlist, shared styles, player and context, cards, metadata, media inventory, package scripts, tests and README. No previous automation records. Public pushes on Dec 13 added DesktopScreen and two Life updates. DesktopScreen is public at https://github.com/Breten6/DesktopScreen. WAVE and myRTOS also showed Dec 3 activity. Review their actual changes before revising descriptions. Use src/other.js for published education and interests and src/Projects.js for the project index. Do not infer graduation or employment status.

Public assets occupy about 206 MB on disk, mostly audio and cover art. This is distinct from initial network transfer. Never include new audio or personal documents in evidence.

Dec 25 overnight branch codex/portfolio-first-impression builds on open PR #1. Main remains 25a5fbe. The live page still uses main.8faa1349.js. Code for the project index is now in src/work.js. All project URLs use public repositories and revision-specific files. Avoid restoring thumbnail downloads on first paint.

DesktopScreen experiment matches the README refresh cadence at 2a392bc. Manual input avoids animation and timers. Keep it explicitly illustrative. The Projects browser tests step through both cycles.

Life retains the three public sports photos and original captions. The gallery never auto-advances. Preserve the existing degree wording without adding dates. The old ProjectCard component now has no callers.

Playlist data is in src/tracks.js. Keep duplicate entries by id, never fetch or publish additional music. Player visibility follows currentSong. Use the range-aware local server for testing. The former About.css and card components are no longer imported.

App handles pathname changes, with a stable main target and page-specific titles. Preserve query-only transitions without resetting scroll or focus. The projects static asset directory may add a trailing slash on direct entry.

Project notes use repeated project parameters with public repo names and an optional group parameter. Share fields produce a clean single-project link for the current origin. No clipboard permissions required.

The player deliberately keys the audio element alone. Changing the parent key discards keyboard focus. Only the selected entry in the visible results has aria-current.

Chrome can emit playing while the media clock stays at zero on a sleeping or unavailable audio device. Headless checks disable hardware audio output while asserting real clock progression. They verify media behavior, not speaker quality.

Source mark is public/bowen.svg. The app links to the new assets only. No imports found for axios, react-player, react-tsparticles, tsparticles, cra-template, legacy card components or About.css. Verify clean installation before removing unused packages.

Removed unused packages and retired components in f1467c1. Avoid reusing a stale validation directory after this change. Start from the current lockfile and source tree. CRA and gh-pages remain for compatibility.

App derives active links and title from the same normalized path. MissingPage adds noindex only while mounted. Keep the public 404 redirect intact and test both nested stale paths and the asset-backed projects directory.

Home links to /projects?project=DesktopScreen#refresh-lab and separately to the public repository. The fragment targets a focusable section nested inside an open disclosure. Keep both destinations accessible.

Wordmark owns its timer and media query listener. Keep the accessible name stable and cancel in-progress animation on a preference change.

Use bash automation/verify.sh all to generate fresh mobile reports for every route with one build. Raw reports in evidence are ignored. The README doubles as GitHub profile content, so keep the first paragraphs useful to a first-time visitor.

Case matters on Pages. Keep src/Assets.test.js independent of case-insensitive file lookup. The gallery data export supports the same path checks as projects and tracks. Track display names can differ from filename case.

2026-12-27 · PRs 1 and 2 are now merged and deployed. Baseline 577b4c5 has the Vault Boy 16px favicon and compact Codex footer. Parléo is spelled Parleo in repository paths and query parameters. Keep the vocabulary and e-paper demos keyboard accessible, including focus restoration on Back. A local fixed example illustrates two checks only. No private lessons, provider keys or model calls.

2026-12-27 · The owner found the original word counter too basic. Favor meaningful decisions with different outcomes. Parléo’s two-edit challenge allows visitors to revisit a draft, branch from it and compare the translated text. It uses fixed substitutions and illustrates vocabulary checks without running the full app.

Dec 27 · Owner correction supersedes the earlier story demo. Present Parléo as a Chat-centered French learning workspace. Prioritize the relationship between lesson context, quoted questions, vocabulary, recall and listening. Story coverage is a secondary implementation detail. Keep the original #vocabulary fragment working.

2026-12-27 · The owner launched https://parleo-practice.parleo.workers.dev/. Use Open Parléo for the hosted app and Guided demo for the account-free portfolio example. At baseline, Pages served PR #3 at 268d733 while main was still 577b4c5.

Dec 28 · Pages served the guided Chat build at 268d733. PR #3 at aa7bb05 contains additional hosted-app links and remains open. The playlist search work is based on that branch to keep its pending changes separate. No deployment in this run.
