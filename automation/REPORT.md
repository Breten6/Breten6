# Bowen Shen’s portfolio · December 26, 2026

[PR #1](https://github.com/Breten6/Breten6/pull/1) is ready for review. It remains **unmerged and undeployed**. Overnight work started from [79f75c4](https://github.com/Breten6/Breten6/commit/79f75c4).

Start with **Try the e-paper demo** on the homepage. Press **Next second** six times to see five [partial refreshes](evidence/night/lab-3-390.png) followed by a [full refresh](evidence/night/lab-6-390.png). The simulation illustrates the firmware strategy. It does not measure hardware timing.

## Changes and screenshots

| Page | What changed | Desktop | Mobile |
| --- | --- | --- | --- |
| Home | Direct links to the demo and source code, with a consistent wordmark and icons | [Before](evidence/night/demobefore-1440-home.png) · [After](evidence/night/review-1440-home.png) | [Before](evidence/night/demobefore-390-home.png) · [After](evidence/night/review-390-home.png) |
| Projects | Category filters, shareable notes and source links for eight public repositories | [Before](evidence/night/baseline-1440-projects.png) · [After](evidence/night/review-1440-projects.png) | [Before](evidence/night/baseline-390-projects.png) · [After](evidence/night/review-390-projects.png) |
| Life | Fitness photos load one at a time with original captions and arrow-key navigation | [Before](evidence/night/baseline-1440-other.png) · [After](evidence/night/review-1440-other.png) | [Before](evidence/night/baseline-390-other.png) · [After](evidence/night/review-390-other.png) |
| Playlist | All 28 tracks, search, keyboard controls, continuous playback across pages and retry | [Before](evidence/night/baseline-1440-playlist.png) · [After](evidence/night/review-1440-playlist.png) | [Before](evidence/night/baseline-390-playlist.png) · [After](evidence/night/review-390-playlist.png) |

The numbered project list loads large images only when visitors expand a note. The revised CPU and MapReduce descriptions clarify the coursework and omit an unverified concurrency figure. Other updates include a [landscape layout](evidence/night/size-568.png), a [keyboard skip link](evidence/night/skip-390.png), [recovery from broken links](evidence/night/lost-after-390.png) and immediate support for changes to reduced-motion preferences.

## Verification

At 08:47 Toronto time, all eight desktop and mobile screenshots matched the After images above byte for byte. These mobile Lighthouse scores come from one local production build. Live results may vary.

| Page | Performance | Accessibility | SEO |
| --- | ---: | ---: | ---: |
| Home | 94 | 100 | 100 |
| Projects | 99 | 100 | 100 |
| Life | 95 | 100 | 100 |
| Playlist | 99 | 100 | 100 |

- The production build, five Jest tests and 20 Chrome checks passed across four pages at 1440×900, 1280×800, 768×1024, 390×844 and 320×640. Additional checks covered nine homepage sizes and landscape playback. No horizontal overflow or unexpected console errors appeared.
- Checks covered visibility, revisions and file paths for eight public repositories. Testing 69 asset references caught a filename case mismatch on track 17, now fixed. Local playback and automatic advancement passed. Full listening tests for every track remain outstanding.
- Removing five unused dependencies reduced a clean install from 1,391 packages to 1,338. Production JavaScript and CSS stayed byte-identical. [Reproduction steps](../README.md) · [Measurements](metrics.json)

## Experiments and references

Loading several large images at once gave the first Projects prototype a performance score of 79. Loading them on demand raised it to 99 in local testing.

The first preview server lacked range requests, causing timeouts when switching between duplicate tracks. The replacement supports byte ranges. Chrome’s playback clock also stalled without audio hardware, so tests now use an isolated silent output. Early icon exports lost strokes. Rendering each size separately and checking pixels resolved that issue.

[Brittany Chiang](https://brittanychiang.com/) inspired the direct navigation and [Josh Comeau](https://www.joshwcomeau.com/) the project categories. [Bruno Simon](https://bruno-simon.com/) and [Explorable Explanations](https://explorabl.es/) informed the interactive demo. [Linear](https://linear.app/docs/search) inspired search that filters results without changing the playback queue. [Research notes](RESEARCH.md) · [Changelog](CHANGELOG.md)

## Limitations and next steps

1. Check focus order, installed icons and audio on physical phones, in Safari and with screen readers. At 320×640, visitors need to scroll to reach the demo.
2. After an authorized deployment, verify deep links, caching and asset paths on GitHub Pages. Current tests simulate the Pages fallback locally.
3. Evaluate a separate migration from Create React App to address stale browser data and Babel dependency warnings.

## Commit history

[All PR commits, including this report](https://github.com/Breten6/Breten6/pull/1/commits)

<details>
<summary>Overnight commits</summary>

- [1f5ed12](https://github.com/Breten6/Breten6/commit/1f5ed123e02397eaa319b11dd8db445d2234a29e) feat: explore eight verified engineering projects by domain and source
- [5e91968](https://github.com/Breten6/Breten6/commit/5e91968475fee5ee28718b6cce3fcb33a52a12ca) docs: record project sources, performance experiment and overnight checkpoint
- [f063fc3](https://github.com/Breten6/Breten6/commit/f063fc30c2e92a7ca261ac1d3b6067ae85e6ae88) feat: let visitors step through DesktopScreen e-paper refresh cycles
- [7aad5b0](https://github.com/Breten6/Breten6/commit/7aad5b02de15eb0bb05fd977c3b5054b6ab4eba9) docs: capture refresh cycle checks and visual comparisons
- [d320db6](https://github.com/Breten6/Breten6/commit/d320db6d113b8442cf3641571d4f3dedc6f857af) feat: present sports milestones in a keyboard-controlled Life gallery
- [189a90a](https://github.com/Breten6/Breten6/commit/189a90a1bb9fb5464544ac6db87941cd3067b78a) docs: save Life gallery review and remaining accessibility work
- [820bbec](https://github.com/Breten6/Breten6/commit/820bbec423b7b2537d3736a6594e2c67c3992e27) test: automate production checks and enforce mobile Lighthouse thresholds
- [607497b](https://github.com/Breten6/Breten6/commit/607497bb878e44d676f37d6ca8c0b4c6a137c26f) docs: checkpoint browser results and Chinese overnight report
- [53e7df5](https://github.com/Breten6/Breten6/commit/53e7df539f16242612249936ca3d23dfa8aae9bd) test: serve local media with byte ranges during browser checks
- [df54e2b](https://github.com/Breten6/Breten6/commit/df54e2b9f91d3bde6446922052f49c808653cbae) feat: search the playlist and control playback with keyboard and touch
- [ec54111](https://github.com/Breten6/Breten6/commit/ec54111cf03194d9d4fbc7af5319fecdd4ec6765) docs: record playlist checks, performance and recovery steps
- [7ae3c7d](https://github.com/Breten6/Breten6/commit/7ae3c7d14f918ab14ada157aace676c1a3a1389e) feat: add skip navigation, route titles and predictable keyboard focus
- [ec66f6e](https://github.com/Breten6/Breten6/commit/ec66f6e23f1df8de6cfad81748c6f3985e6de4a6) test: check Pages fallback links at all five viewport sizes
- [f7cb228](https://github.com/Breten6/Breten6/commit/f7cb2280d0f75492cf1bc7bdce5604a00c0dcff0) docs: record keyboard and Pages navigation evidence
- [738bc47](https://github.com/Breten6/Breten6/commit/738bc47aa27e4d67bac33c9231f8d1a32b9d8031) feat: share individual project notes and navigate filters with browser history
- [5cd4708](https://github.com/Breten6/Breten6/commit/5cd4708d6d63bef03ea12a446399d7c81eda1acf) docs: checkpoint project sharing and history checks
- [1ab42cc](https://github.com/Breten6/Breten6/commit/1ab42ccc99d518cb964aef0f671e6878c2b3f8da) test: wait for selected filter when adjacent groups have equal counts
- [46a2d42](https://github.com/Breten6/Breten6/commit/46a2d4291a10383c103e442516a246640b27daf3) fix: preserve keyboard focus across track changes and player dismissal
- [7cd1493](https://github.com/Breten6/Breten6/commit/7cd14930dd04ab59671e799f325d3ba232035e50) docs: record keyboard playback transitions and focus evidence
- [bb91225](https://github.com/Breten6/Breten6/commit/bb912256d7e036efd81304416f349645edfe0653) fix: reload failed media on retry and compact the landscape player
- [c7e1655](https://github.com/Breten6/Breten6/commit/c7e165595a3f1a8aa4adc480b05c65056d980894) docs: capture playback recovery and landscape evidence
- [be7424c](https://github.com/Breten6/Breten6/commit/be7424c0c4eb75ec1a8c8ca6a5b11f618f811dbe) feat: unify portfolio icons and link the wordmark to Home
- [8c7c7f2](https://github.com/Breten6/Breten6/commit/8c7c7f233ce160d7ad437184e3eb9c6d84e07dd5) docs: save icon rendering checks and header comparisons
- [f1467c1](https://github.com/Breten6/Breten6/commit/f1467c1cf6d8dcb28587fb69b8a87f2c17f622d4) chore: remove five unused dependencies and retired portfolio components
- [9f8328d](https://github.com/Breten6/Breten6/commit/9f8328d406900ae4bf8ba390088aee0c257d906c) test: require current page elements in clipping checks
- [a78a602](https://github.com/Breten6/Breten6/commit/a78a6024aa318e13c89f4182d62a9d58150582c0) docs: record clean-install results and visual comparison
- [b3476d8](https://github.com/Breten6/Breten6/commit/b3476d8f58772df417c536f3d64a6a1e2c67308b) fix: recover stale portfolio links and normalize active navigation
- [8553ad7](https://github.com/Breten6/Breten6/commit/8553ad7fd6f71e8aad99a0be228c179e433c9986) docs: save missing-page verification and recovery evidence
- [be92d6a](https://github.com/Breten6/Breten6/commit/be92d6a0e34b73f8b178dce40a7cc479b8a01369) feat: open the interactive e-paper demo directly from Home
- [ee73609](https://github.com/Breten6/Breten6/commit/ee7360904eff12974feb2176aa2a6dc5c52bf6ba) docs: record direct demo navigation and mobile comparisons
- [4a52afd](https://github.com/Breten6/Breten6/commit/4a52afd1ec14c445e8ae8276ff14bda2b9a802d7) fix: stop the wordmark scramble when reduced motion is enabled
- [ca5734d](https://github.com/Breten6/Breten6/commit/ca5734d8e778d05cecce6c21b28d9060f6ba1c5a) fix: keep work and email visible on short landscape screens
- [5046387](https://github.com/Breten6/Breten6/commit/504638730899c1a0e3cd5b9cea835ca6d6501e57) docs: record live motion and landscape viewport checks
- [030018f](https://github.com/Breten6/Breten6/commit/030018f4753a0ce187f13d7b63598fd8dba4b0f6) test: audit four Lighthouse routes in a single production build
- [ffcacb9](https://github.com/Breten6/Breten6/commit/ffcacb95c310d052bb43741385dbd0d1cfc22956) docs: explain the firmware demo, local preview and repeatable checks
- [501b51d](https://github.com/Breten6/Breten6/commit/501b51d616196f24ede4411a9a8f2eea01473752) docs: checkpoint the clean four-route release audit
- [3693529](https://github.com/Breten6/Breten6/commit/36935295b7878f2cc089f7035af80385d68f228e) fix: match track 17 to the Pages filename and verify public asset paths
- [a608c74](https://github.com/Breten6/Breten6/commit/a608c7463e85ede30f20a57de69e9e2f499d1201) docs: record exact asset checks and verified public source revisions
- [8b79497](https://github.com/Breten6/Breten6/commit/8b79497e2f873d008192a27f928d4143e59c4bbb) docs: consolidate the Chinese review and four-page comparisons

</details>
