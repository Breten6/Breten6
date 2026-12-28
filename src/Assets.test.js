import { readdirSync, readFileSync, statSync } from "fs";
import { join } from "path";
import { playlist } from "./tracks";
import { milestones } from "./other";
import { work } from "./work";
import manifest from "../public/manifest.json";

// A case-insensitive development volume can resolve URLs that fail on Pages.
function checkAsset(relative) {
  let directory = join(process.cwd(), "public");
  for (const part of relative.split("/")) {
    const entries = readdirSync(directory);
    if (!entries.includes(part)) {
      throw new Error("Missing exact public path: " + relative);
    }
    directory = join(directory, part);
  }
  const file = statSync(directory);
  expect(file.isFile()).toBe(true);
  expect(file.size).toBeGreaterThan(0);
}

function checkUrl(value) {
  const url = new URL(value, "https://example.org");
  const path = decodeURIComponent(url.pathname);
  const prefix = (process.env.PUBLIC_URL || "") + "/";
  expect(path.startsWith(prefix)).toBe(true);
  checkAsset(path.slice(prefix.length));
}

test("playlist URLs resolve to nonempty files with exact spelling", () => {
  for (const {audio, cover} of playlist) {
    checkUrl(audio);
    checkUrl(cover);
  }
});

test("gallery, project previews and install icons use exact published paths", () => {
  for (const item of milestones) checkUrl(item.image);
  for (const project of work) if (project.image) checkAsset("projects/" + project.image);
  for (const icon of manifest.icons) checkAsset(icon.src);
});

test("the browser tab keeps the original Vault Boy favicon", () => {
  const name = "icons8-fallout-vault-boy-16.png";
  checkAsset(name);
  const html = readFileSync(join(process.cwd(), "public", "index.html"), "utf8");
  const document = new DOMParser().parseFromString(html, "text/html");
  expect(document.querySelector('link[rel="icon"]').getAttribute("href")).toBe("%PUBLIC_URL%/" + name);
});
