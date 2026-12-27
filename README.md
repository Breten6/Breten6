# Bowen Shen

I’m a software developer interested in embedded systems and web applications. Away from the keyboard, I play guitar and lift weights.

[Visit my portfolio](https://breten6.github.io/Breten6/) · [Browse my public projects](https://github.com/Breten6?tab=repositories)

## Two projects to try

[Parléo](https://github.com/Breten6/Parleo) connects French reading, vocabulary and listening practice on macOS. Its story agent checks how much of a draft the learner knows before accepting it. Can you reach 95% coverage in two edits? Try replacing **musée** and **fleuve**. Then return to Draft 1 and replace **métro** first. Compare the full sentences and their English translations. This browser puzzle uses authored alternatives to demonstrate the agent’s validation rules.

[DesktopScreen](https://github.com/Breten6/DesktopScreen) is an ESP32 desk display with a clock, weather, French flashcards and a focus timer. How often should it redraw all 200 × 200 pixels?

In this branch, choose **Try the e-paper demo** on Home and step through the timer. A dashed outline marks the region being refreshed. After five partial updates, the next step refreshes the full panel. This is a simplified visualization of the firmware’s update policy.

## Run this branch locally

Use Node.js and npm. The verification environment used Node 23.5.0 and npm 10.9.2. From the repository root in a fresh checkout, run these commands.

```sh
npm ci --legacy-peer-deps --ignore-scripts
npm run build
node automation/serve.cjs 4173
```

Open [the local portfolio](http://127.0.0.1:4173/Breten6/) and press Ctrl+C to stop the server. The preview serves the production build under the same path as GitHub Pages. It supports audio seeking and the site's custom 404 fallback.

## Verify a change

With Google Chrome installed, run these commands in Bash. They keep Playwright and Lighthouse outside the application dependencies.

```sh
tools=$(mktemp -d)
npm install --prefix "$tools" --ignore-scripts playwright-core@1.55.0 lighthouse@12.8.2
export NODE_PATH="$tools/node_modules"
bash automation/verify.sh all
```

This runs Jest, builds once, checks interactions in Chrome and audits Home, Projects, Life and Playlist. For a shorter run, replace `all` with `home`, `projects`, `other` or `playlist`. The browser checks still cover all pages. Only the Lighthouse scope changes. Screenshots and raw reports stay in the ignored `evidence/` directory.

[Evaluation guide](automation/EVALUATION.md) · [Change history and comparisons](automation/CHANGELOG.md)

## Update the portfolio

- [Project data](src/work.js) pairs each engineering note with a public repository revision and source file. Verify descriptions against that revision.
- [Life](src/other.js) contains the gallery captions and public profile details.
- [Playlist data](src/tracks.js) uses a unique ID per entry, including repeated tracks. Search filters the view while playback follows the queue.
- [Routing](src/App.js) uses the `/Breten6/` base path. Keep [the Pages redirect](public/404.html) and [the URL restoration script](public/index.html) in sync. The preview and verification commands never publish the site.
