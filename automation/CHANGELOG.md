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
