# References reviewed Dec 25

- [Brittany Chiang](https://brittanychiang.com/) puts identity and links first. Keep work destinations one keyboard action away.
- [Josh Comeau](https://www.joshwcomeau.com/) gives readers categories and descriptive headlines. Use a short project summary with optional technical detail.
- [Bruno Simon](https://bruno-simon.com/) invites exploration through direct manipulation. Keep the main route usable without an immersive scene.
- [Explorable Explanations](https://explorabl.es/) suggests an experiment visitors can control. Show when DesktopScreen switches between partial and full display refresh.
- [React Three Fiber](https://github.com/pmndrs/react-three-fiber) provides a possible route to a future spatial demo. No 3D runtime is necessary for this display simulation.

Reviewed public README files, recent history and the implementation files pinned in src/work.js for all eight projects. MapReduce covers the coordinator only. No assertion of benchmark results, production deployment, authorship of every lab component or physical hardware validation.

[Linear search](https://linear.app/docs/search) separates finding items from the rest of the workspace. The playlist filters by artist or track without changing the playback queue. Awwwards gallery access failed during this review, so no award attribution was inferred.

[W3C G1](https://www.w3.org/WAI/WCAG22/Techniques/general/G1) describes a first-focus link to bypass repeated navigation. Verified that the next Tab reaches the first control inside main, including the project filters.

[React Router search parameters](https://reactrouter.com/api/hooks/useSearchParams) provide navigation history for URL state. Sharing one project's URL omits unrelated filters, other open notes and tracking parameters. A selected read-only field avoids overwriting a visitor's clipboard.

[React state preservation](https://react.dev/learn/preserving-and-resetting-state) explains how keys control component identity. Keep the player controls mounted and give the media element alone a per-entry key so the active button survives a track change.

[MDN media loading](https://developer.mozilla.org/en-US/docs/Web/API/HTMLMediaElement/load) documents resetting a media element before selecting its source again. Use it only after a media error, preserving playback position for ordinary pause and resume.

[Manifest icons on MDN](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Manifest/Reference/icons) informed the PNG sizes and relative manifest paths. Preserve the Pages subdirectory.

[Google Search Central’s JavaScript guidance](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics) informed the missing-page noindex marker. The Pages fallback redirects to a client-rendered app, so the marker belongs only on the missing view and must be removed on successful navigation.

[React Router navigation types](https://reactrouter.com/api/hooks/useNavigationType) distinguish browser history traversal from Home link clicks. Use that distinction to restore focus to the simulator shortcut on Back.

[MediaQueryList change events](https://developer.mozilla.org/en-US/docs/Web/API/MediaQueryList/change_event) allow the wordmark to react while an animation is in progress. Checking the preference only at startup left an active scramble running.

Dec 26 recheck: the eight public GitHub repository HEAD revisions matched the citations in src/work.js and each referenced file was present in its pinned Git tree. The old track 17 URL used lowercase “little” while both source and Pages Git trees store “Little”. This was verified through file metadata only, with no remote music requests.

## 2026-12-27 · Parléo

The public [README](https://github.com/Breten6/Parleo/blob/79a7e8f0386f57c424c1d9b14cd9d9b6cb3aac53/README.md) documents macOS, Swift OCR, the vocabulary bank and listening practice. [measure](https://github.com/Breten6/Parleo/blob/79a7e8f0386f57c424c1d9b14cd9d9b6cb3aac53/coverage_demo.py) counts token hits separately from unique unknown forms. [validate](https://github.com/Breten6/Parleo/blob/79a7e8f0386f57c424c1d9b14cd9d9b6cb3aac53/story.py) checks those metrics alongside other constraints in a LangGraph loop capped at three attempts. The portfolio uses an original fixed French sentence and the README example thresholds. It runs no generator and accepts no personal data.

The story validator at the pinned Parléo revision returns needs_revision on the third unsuccessful attempt. The browser activity uses that same limit and distinguishes token frequency from distinct unknown forms. The choice of substitutions is an interaction designed for this portfolio.

## Parléo Chat · Dec 27

The [product notes](https://github.com/Breten6/Parleo/blob/79a7e8f0386f57c424c1d9b14cd9d9b6cb3aac53/docs/product.md) distinguish current lesson selection and history from proposed future voice features. The public [Chat implementation](https://github.com/Breten6/Parleo/blob/79a7e8f0386f57c424c1d9b14cd9d9b6cb3aac53/web/chat.js) supports contextual replies, quote actions, a separate side thread, saved words, glossary recall and returning to Chat. The portfolio combines these ideas in an original guided exercise, without private course content or server calls.

Dec 27 · The owner-supplied [Parléo web app](https://parleo-practice.parleo.workers.dev/) returned HTTP 200 and displayed Sign in and Register. The page describes syncing vocabulary, progress and history. No account was created or authenticated behavior verified.
