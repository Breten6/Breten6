# 2026-12-25 · First visit and evaluation baseline

On Pages, the white introduction blended into a light stock photo, contact was plain text and the newest project spilled out of its mobile card. Prioritized the path from introduction to evidence of work and contact.

Replaced the remote backdrop and mouse tracking with a solid surface and DesktopScreen photograph linking to the public repository. Added project and email actions, compact current-page navigation, reduced-motion handling, flexible cards and portfolio metadata. Replaced the starter test and resolved hook warnings.

Acceptance passed on the clean production build. Project and email actions fit above the fold at all three tested sizes. All four routes rendered with correct active navigation and no horizontal or card overflow or console errors. Jest passed. Mobile Lighthouse on Home scored 95 performance, 100 accessibility and 100 SEO. The local test disables Watchman. Browser checks accept both root URL forms and wait for the new heading before measuring React navigation.

| View | Live before | Local after |
| --- | --- | --- |
| Desktop | [Home](evidence/2026-12-25/before-1440-home.png) | [Home](evidence/2026-12-25/after-1440-home.png) |
| Phone | [Home](evidence/2026-12-25/before-390-home.png) | [Home](evidence/2026-12-25/after-390-home.png) |
| Phone | [Projects](evidence/2026-12-25/before-390-projects.png) | [Projects](evidence/2026-12-25/after-390-projects.png) |

Next verify project descriptions and keyboard access. Playback, every external destination, secondary-route Lighthouse scores and real-device testing remain outside this baseline. CRA reports stale browser data.

## 2026-12-25 · Project explorer · 1f5ed12

Replaced repeated course copy and unsupported performance language with eight source-linked descriptions. Added domain filters and native keyboard disclosures. Twenty route/viewport checks, four filters and all eight notes passed at each size, with no overflow or console errors. CI and Jest passed. Thumbnail-heavy prototype scored 79/100/100 on mobile Projects. Moving images into disclosures yielded 99/100/100. These are local prototype comparisons.

[Desktop before](evidence/night/baseline-1440-projects.png) · [after](evidence/night/after-1440-projects.png) · [Phone before](evidence/night/baseline-390-projects.png) · [after](evidence/night/after-390-projects.png)

Next demonstrate a real firmware decision visually. Browser tests check source hrefs. Public files were fetched via Git, not tested through GitHub’s rendered UI.

## Dec 25 · E-paper experiment · f063fc3

Added manual countdown steps to the first project's notes so readers can try the firmware's refresh rule. CI build, two Jest tests, five viewport checks on four routes and twelve steps plus reset on each viewport passed. No errors or overflow observed. Mobile Projects stayed at 99/100/100. No failed experiment this round. Simplified boundaries illustrate the update policy and do not measure real panel timing or exact byte ranges.

[Desktop](evidence/night/lab-3-1440.png) · [Phone partial](evidence/night/lab-3-390.png) · [Phone full](evidence/night/lab-6-390.png)

## Dec 25 · Life gallery · d320db6

Replaced cropped thumbnails with one photo at a time and a readable profile. The first photo is 132 KB on disk and the 1.3 MB intramural image loads on selection. Tested both wrap directions, arrow keys, Enter, image decoding, and the playlist link at all five sizes. CI, two Jest tests and 20 route checks passed without overflow or console errors. Local mobile Life scored 95/100/100. No failed experiments. Original framing retained, including the partial face in the first photo. The next priority is the player.

[Desktop before](evidence/night/baseline-1440-other.png) · [after](evidence/night/after-1440-other.png) · [Phone before](evidence/night/baseline-390-other.png) · [after](evidence/night/after-390-other.png)

## Dec 25 · Reusable evaluation · 820bbec

Combined build, Jest, five-width Chrome checks and a chosen Lighthouse route into one command. Isolated install passed home 94/100/100 with 20 route checks and two tests. Local workspace dependency reads were slow, so use a fresh lockfile install for repeatability. Next work remains player accessibility.

## Dec 26 · Playlist · 53e7df5 and df54e2b

Retained 28 entries and 25 distinct audio files. Search by artist or title filters the view independently of playback. Track IDs disambiguate repeats. Cover art loads only for the current track. A native slider supports arrow keys, shuffle preserves the current entry and repeat uses the audio loop property. The local Python server timed out on a repeated track. Range-aware static serving resolved it.

CI, three Jest tests, all four views at five sizes and playlist interactions passed twice with Chrome. Tested search, clearing, switching identical titles, play and pause, seeking, mode changes, next, previous, navigation during playback and close. No overflow or console errors. Mobile Lighthouse Playlist 99/100/100. Actual end-of-track transition, physical touch input, all audio durations and Safari remain untested.

[Desktop before](evidence/night/baseline-1440-playlist.png) · [after](evidence/night/after-1440-playlist.png) · [Phone before](evidence/night/baseline-390-playlist.png) · [after](evidence/night/after-390-playlist.png) · [320px player](evidence/night/playing-320.png)

## Dec 26 · Keyboard navigation · 7ae3c7d and ec66f6e

Added first-Tab skip access, route-specific document titles and focus on main after navigation. Mobile Life tab order now follows the visible gallery then contact links. First skip placement overlapped the name. Centered the focused link in the header and temporarily hid the mobile wordmark while focused. Visually reviewed all five widths.

CI build, three Jest tests, 20 route checks and 15 local direct links passed. The latter preserved two query parameters and a fragment through the Pages fallback. No unexpected browser errors. Mobile Lighthouse on Home measured 94/100/100 and Life 95/100/100 in separate runs. The expected initial 404 on direct entry is handled by the existing Pages script. No deployed branch or physical screen reader test.

[Desktop idle](evidence/night/focusbefore-1440-home.png) · [first Tab](evidence/night/skip-1440.png) · [Phone idle](evidence/night/focusbefore-390-home.png) · [first Tab](evidence/night/skip-390.png)

## Dec 26 · Project note links · 738bc47

Visitors can open several notes, share a single project via a preselected URL and use browser history to restore a filtered view. Filtering removes hidden notes from the address. The first test checked the old DOM before React Router finished switching. Waiting for the link to hide retained the original assertion.

Production build, three Jest tests, 20 route checks, 15 direct routes and all five share/history scenarios passed. Reviewed five screenshots, no page overflow or unexpected browser errors. Local mobile Projects 98/100/100, previously 99/100/100. The selected field scrolls internally on narrow phones. Copying is manual. No public deployment was tested.

[Desktop list](evidence/night/linkbefore-1440-projects.png) · [sharing](evidence/night/share-1440.png) · [Phone list](evidence/night/linkbefore-390-projects.png) · [sharing](evidence/night/share-390.png)

## Dec 26 · Player keyboard focus · 46a2d42

The keyboard lost focus to the document body after Next at all five widths. Remount only the audio element on a track change. The transport stays focused through manual and automatic changes. On close, focus goes to the active track, search if filtered out, or the current main region on another page.

The first validation run hit a race between two three-item filters. Commit 1ab42cc waits for the intended pressed button before verifying count and state. CI build, three Jest tests, all 20 route checks, five playback scenarios and Pages direct links passed. Mobile Playlist scored 99/100/100. Ended was tested by seeking near the end of a local track, without listening through the entire library. No unexpected console errors or horizontal overflow.

[Desktop before](evidence/night/transport-before-1440.png) · [after](evidence/night/transport-after-1440.png) · [Phone before](evidence/night/transport-before-390.png) · [after](evidence/night/transport-after-390.png)

## Dec 26 · Player recovery · bb91225

Before the fix, all six sizes retained a media error after pressing Play again. Retry now reloads failed media and keeps focus on the same control. The landscape player uses two rows instead of three, occupying less than 110px at 640×320 instead of 151px. Tested with a Chinese track title.

The first two validation runs stalled on repeated entries. Serializing browser playback did not help. A focused probe confirmed the Chrome playback clock remained at zero despite playing events. Disabling hardware audio output for the headless test fixed the clock without changing the system volume. The production build, three Jest tests, 20 route checks, five direct-link suites and six recovery scenarios passed, with no unexpected console errors. Playlist mobile scored 99/100/100. No speaker or physical phone testing.

[Desktop before](evidence/night/recovery-before-1440.png) · [after](evidence/night/recovery-after-1440.png) · [Phone before](evidence/night/recovery-before-390.png) · [after](evidence/night/recovery-after-390.png) · [Landscape before](evidence/night/recovery-before-640.png) · [after](evidence/night/recovery-after-640.png)

## Dec 26 · Browser identity · be7424c

Replaced the linked starter icons with an original B and mint period, matching the header and headline. The wordmark now links home with a stable accessible label and fixed-width letters during hover. An early 192px export had a broken middle stroke. Rendering each size in a new viewport and checking pixels resolved it. Inspected all three exports.

CI, three Jest tests, 20 route checks, six player recovery checks and five direct link suites passed. Mobile Home 94/100/100. Chrome decoded all four icons and activated the wordmark by keyboard at each width. Physical home-screen installation remains untested.

[Desktop before](evidence/night/brandbefore-1440-home.png) · [after](evidence/night/brandafter-1440-home.png) · [Phone before](evidence/night/brandbefore-390-home.png) · [after](evidence/night/brandafter-390-home.png)

## Dec 26 · Clean installation · f1467c1 and 9f8328d

Removed five unused direct dependencies and six orphaned source files. A clean offline npm installation resolved 1,338 packages, down from 1,391, with no retained version changes. The generated JS and CSS matched the previous production build byte for byte. This reduces installation work without changing the delivered bundle size.

The original element overflow test silently matched no retired cards. It now requires and measures one intro, eight projects, one gallery and 28 tracks at each of five widths. CI, three Jest tests, route, direct-link and playback checks passed. Home 94/100/100. Nineteen of twenty initial route screenshots matched exactly. The only pixel differences were inside the desktop Life photo at x584–1299 and y184–629. Same image bytes and layout. No unexpected console errors or horizontal overflow. Legacy build tooling warnings remain.

[Desktop before](evidence/night/cleanbefore-1440-other.png) · [after](evidence/night/cleanafter-1440-other.png) · [Phone before](evidence/night/cleanbefore-390-other.png) · [after](evidence/night/cleanafter-390-other.png)

## Dec 26 · Stale link recovery · b3476d8

An unknown nested URL rendered only the header and incorrectly marked Projects active. Added a clear explanation, links to Projects and Home, and temporary noindex metadata. The initial exact-match navigation lost the active state when Pages added a trailing slash. Matching normalized paths fixed this while preserving the public URL.

CI, three Jest tests, 20 route checks, all five direct-link suites and five missing-page recovery scenarios passed. Checked query and fragment restoration, keyboard entry, browser Back, removal of noindex and zero overflow. Mobile Home scored 94/100/100. Hosting still returns the expected first 404 before the client redirect. Production remains unchanged.

[Desktop before](evidence/night/lost-before-1440.png) · [after](evidence/night/lost-after-1440.png) · [Phone before](evidence/night/lost-before-390.png) · [after](evidence/night/lost-after-390.png)

## Dec 26 · Home to interactive firmware · be92d6a

The featured device previously linked only to GitHub. Added a direct route to the open simulator and retained the photo and repository link. Focus lands on the lab, then Tab reaches Next second. Back restores focus to the original shortcut. The initial 4:3 photo pushed the demo below the first viewport at 390 and 768px. A mobile 16:9 crop keeps the device display readable and makes the shortcut visible at all four larger test sizes. At 320×640 it requires scrolling.

CI, three Jest tests, five keyboard round trips and all route, player and direct-entry checks passed with no page overflow or unexpected console errors. Mobile Home scored 94/100/100.

[Desktop before](evidence/night/demobefore-1440-home.png) · [after](evidence/night/demoafter-1440-home.png) · [Phone before](evidence/night/demobefore-390-home.png) · [after](evidence/night/demoafter-390-home.png)

## Dec 26 · Live motion preference · 4a52afd

The baseline still showed scrambled letters 100ms after switching on reduced motion. Replaced eight intervals and delayed stops with one timer and a preference listener. The five Chrome sizes all kept the link's position and dimensions unchanged on hover, restored the real name within the 400ms test window and ignored subsequent hover in reduced mode. CI, three Jest tests and the full harness passed. Home measured 94/100/100. Still frames show the settled state only. The additional landscape audit found the contact link below the fold on short phones.

[Desktop before](evidence/night/motion-before-1440.png) · [after](evidence/night/motion-after-1440.png) · [Phone before](evidence/night/motion-before-390.png) · [after](evidence/night/motion-after-390.png)

## Dec 26 · Short landscape screens · ca5734d

On 568×320 the initial email ended at y419 and the demo at y831. A two-column introduction, compact header and shorter crop now show work, contact and the experiment together. The first attempt lost a CSS cascade conflict with the mobile header. Moved the header rule into the shared stylesheet. Checked all nine additional screenshots, entry actions and overflow. CI, three Jest tests, five full browser scenarios and mobile Home 94/100/100 passed.

[568 before](evidence/night/motion-before-568.png) · [after](evidence/night/size-568.png) · [844 before](evidence/night/motion-before-844.png) · [after](evidence/night/size-844.png)

## Dec 26 · Reproducible release check · 030018f and ffcacb9

Added a single-build audit of Home, Projects, Life and Playlist with explicit missing-score and route checks. Replaced the placeholder README with a public introduction, interactive example and verified setup instructions. A fresh offline lockfile installation, production build, three Jest tests and full Chrome checks passed. All 20 route screenshots matched the baseline byte for byte, so no duplicate images were committed. Local mobile performance was 94, 99, 95 and 99 respectively. All accessibility and SEO scores were 100. Synthetic report tests accepted the boundary and rejected low, missing and misrouted scores. No failed experiment. Legacy CRA warnings remain. Next check asset paths and public links.

## Dec 26 · Exact asset paths · 3693529

A fresh case-sensitive filename test failed on track 17. The URL now uses “My Little Wish.mp3” exactly as stored in both Git trees. No media files changed. The new tests check all 56 playlist references, eight project previews, three gallery images and two manifest icons. The original and fixed track look the same on a case-insensitive volume, so the failing and passing path checks are the evidence of the fix.

Five Jest tests, production compilation, all standard Chrome scenarios and the additional screen sizes passed. Track 17 played locally at each standard width with the correctly encoded URL. All eight public source links matched the corresponding repository HEAD and file. No unexpected console errors or overflow. Mobile performance scores were 94, 99, 95 and 99 for Home, Projects, Life and Playlist. Accessibility and SEO were 100 throughout. The remote audio was not requested.

[Desktop playback](evidence/night/local-track-1440.png) · [Phone playback](evidence/night/local-track-390.png)

## Dec 26 · 08:47 Toronto

Repeated the production audit on an isolated archive of 8b79497 before handoff. All five tests and 20 Chrome route and viewport checks passed. All eight desktop and mobile review screenshots matched byte for byte. Local mobile performance stayed at 94 / 99 / 95 / 99 for Home, Projects, Life and Playlist. Accessibility and SEO stayed at 100. Pages still serves main.8faa1349.js. No deployment.

## Home · Codex development loops

Replaced the long draft with a compact footer. The outer loop selects work through an audit and prioritization. The inner loop implements, tests and refines each change. The Codex credit links to the experiment report. PR #1 was merged and deployed before this change.

[Desktop before](evidence/agent-note/agent-before-1440.png) · [After](evidence/agent-note/agent-after-1440.png) · [Mobile before](evidence/agent-note/agent-before-390.png) · [After](evidence/agent-note/agent-after-390.png)

The build, Jest and five Chrome sizes passed. Tab reached the report after the demo and Enter opened the public report. Local mobile Lighthouse scored 94 performance, 100 accessibility and 100 SEO. Physical device checks remain open.

## Browser tab icon

Restored the original Vault Boy PNG at the owner’s request. The file matches 25a5fbe. The production build and six tests passed. All four routes in local Chrome referenced the same byte-identical icon. Install icons remain unchanged.

## 2026-12-27 · Parléo

The live site at 577b4c5 omitted a newly public application. Added Parléo first in Projects and a Home link, keeping the existing e-paper project, compact footer and original favicon. The initial example used three single occurrences. The revision repeats métro so a visitor can distinguish one unknown form from two unknown occurrences. It also moves focus directly to the activity and restores it on Back.

| View | Live baseline | Local build | Activity |
| --- | --- | --- | --- |
| Desktop | [Home](evidence/parleo/before-1440-home.png) · [Projects](evidence/parleo/before-1440-projects.png) | [Home](evidence/parleo/after-1440-home.png) · [Projects](evidence/parleo/after-1440-projects.png) | [95%](evidence/parleo/parleo-1440.png) |
| Phone | [Home](evidence/parleo/before-390-home.png) · [Projects](evidence/parleo/before-390-projects.png) | [Home](evidence/parleo/after-390-home.png) · [Projects](evidence/parleo/after-390-projects.png) | [95%](evidence/parleo/parleo-390.png) |

Both builds passed seven tests. Five Chrome sizes passed across four routes, including filtering, keyboard controls and history. Direct vocabulary links landed with the first control visible at all five sizes. Final local mobile Lighthouse performance was 94, 99, 95 and 99 for Home, Projects, Life and Playlist. All accessibility and SEO scores were 100. No physical device or native Parléo run. Legacy CRA warnings remain.

## 2026-12-27 · Two edits to 95%

The first version only asked visitors to mark known words. A sequential rewrite prototype revealed the retry loop but still gave every reader the same result. The revised challenge asks the reader to choose two edits. Substituting two single occurrences leaves the repeated word unfamiliar and stops at 90%. Replacing the repeated word and one other reaches 95%. A stricter budget can reject that same draft. Draft navigation allows comparison and branching. English follows the selected draft.

[Previous demo](evidence/parleo/initial-390.png) · [Desktop](evidence/parleo/draft0-1440.png) · [Phone](evidence/parleo/draft0-390.png) · [Final draft](evidence/parleo/draft2-390.png) · [Small phone](evidence/parleo/entry-320.png)

The demo follows two of the public validator’s rules. The browser uses prepared word swaps and translations. No live model, native audio or user data is involved.

Final production build, eight Jest tests, 20 route checks, five keyboard and deep link suites passed. The entry scroll now aligns tall activities with the top on small phones. Local mobile Projects Lighthouse was 99 performance, 100 accessibility and 100 SEO. Physical devices remain untested.

## 2026-12-27 · Chat and study tools

Owner feedback identified Chat as the core of Parléo. Replaced the rewriting puzzle with two scripted conversations, contextual Side Chat, a shared word bank and recall practice. The first test caught a lost selection on return. Restoring focus after rendering now preserves the quote. Seven Jest tests, production build, 20 Chrome route checks and five direct-link suites passed. Local mobile Projects Lighthouse was 99 / 100 / 100. No live inference, private lessons, native playback or persistent learning history in this preview.

[Previous desktop](evidence/chat/prechat-1440.png) · [Side Chat](evidence/chat/side-1440.png) · [Previous phone](evidence/chat/prechat-390.png) · [Chat](evidence/chat/chat-390.png) · [Recall](evidence/chat/recall-390.png)

## 2026-12-27 · Hosted Parléo

The portfolio linked only to the guided example and source. Prioritized direct access to the newly launched app. Both Home and Projects now offer Open Parléo with a separate account-free walkthrough. Keyboard activation reached the hosted sign-in page from both routes at 390 and 1440 pixels. No registration or authenticated actions were attempted.

[Desktop before](evidence/practice/practice-before-1440.png) · [After](evidence/practice/after-1440-home.png) · [Phone before](evidence/practice/practice-before-390.png) · [After](evidence/practice/after-390-home.png) · [Projects before](evidence/practice/practice-before-projects-390.png) · [After](evidence/practice/after-390-projects.png)

Clean production build, seven Jest tests, 20 Chrome checks and five direct-link suites passed. Local mobile performance was 94 / 99 / 95 / 99. Accessibility and SEO were 100 on all four routes.

## 2026-12-28 · Playlist search

The deployed build main.b899b063.js returned zero rows for “radiohead 15 step” on desktop and phone. Keyboard activation of Clear moved focus to the document body. These issues also applied to pending PR #3, whose playlist source was unchanged. The new search matches every term in any order across title and artist, retains the original queue IDs and returns focus to the search box.

| View | Search before | Search after | Clear before | Clear after |
| --- | --- | --- | --- | --- |
| Desktop | [No results](evidence/search/query-before-1440.png) | [Two tracks](evidence/search/query-after-1440.png) | [Lost focus](evidence/search/reset-before-1440.png) | [Restored](evidence/search/reset-after-1440.png) |
| Phone | [No results](evidence/search/query-before-390.png) | [Two tracks](evidence/search/query-after-390.png) | [Lost focus](evidence/search/reset-before-390.png) | [Restored](evidence/search/reset-after-390.png) |

The Chrome suite at five sizes verified original IDs 06 and 26, reordered mixed-case terms, mixed Chinese and English, clearing by keyboard and click, playback controls, track transitions and recovery. No audio files or playback logic changed. Physical phones and Safari remain untested.

Clean production build, seven Jest tests and all 20 route checks passed with no horizontal overflow or unexpected console errors. Local mobile Lighthouse performance was 94 / 99 / 95 / 99. Accessibility and SEO were 100 across all four routes.
