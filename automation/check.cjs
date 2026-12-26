const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const base = process.argv[2] || 'http://127.0.0.1:4173/Breten6/';
const stage = process.argv[3] || 'after';

async function check(browser, width, height) {
  const page = await browser.newPage({ viewport: {width, height}, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => {
    if (m.type() === 'error') errors.push(m.text() + ' ' + m.location().url);
  });
  await page.goto(base);
  await page.waitForSelector('main h2');
  if (stage === "after") await require("./keyboard.cjs")(page, width);
  if (stage === "after") await require("./motion.cjs")(page, width);
  if (stage === "after" && width === 1440) await require("./sizes.cjs")(page);
  for (const route of ['', 'projects', 'other', 'playlist']) {
    if (route) {
      const selector = route === 'projects' && stage !== 'before' ? 'main' : 'nav';
      await page.locator(selector + ' a[href$="/' + route + '"]').first().click();
      await page.waitForURL(base + route);
    }
    if (route) await page.locator("main h2").filter({hasText: {projects:"Projects", other:"Interests", playlist:"Playlist"}[route]}).waitFor();
    await page.waitForLoadState('networkidle');
    if (stage !== 'before') {
      const current = page.locator('nav [aria-current="page"]');
      assert.equal(await current.count(), 1);
      assert.equal(await current.innerText(), { '': 'Home', projects: 'Projects', other: 'Life', playlist: 'Playlist' }[route]);
      assert.equal(await page.locator('.site-title').innerText().then(t => t.replace(/\s/g, '')), 'BOWENSHEN');
      const selectors = {
        '': ['.intro', 1], projects: ['.work', 8],
        other: ['.life figure', 1], playlist: ['.track', 28]
      };
      const [selector, expected] = selectors[route];
      const items = page.locator(selector);
      assert.equal(await items.count(), expected, selector + ' coverage');
      const clipped = await items.evaluateAll(nodes => nodes.flatMap((node, i) =>
        node.scrollHeight > node.clientHeight || node.scrollWidth > node.clientWidth ? [i] : []));
      assert.deepEqual(clipped, [], selector + ' overflow at ' + width);
    }
    const overflow = await page.evaluate(() => Math.max(...['html','.app','main'].map(s => {
      const el = document.querySelector(s);
      return el.scrollWidth - el.clientWidth;
    })));
    console.log(width, route || 'home', {overflow});
    if (overflow) errors.push('overflow on /' + route);
    await page.screenshot({path: 'evidence/' + stage + '-' + width + '-' + (route || 'home') + '.png'});
    if (route === "projects" && stage === "after") await require("./projects.cjs")(page, width);
    if (route === "other" && stage === "after") await require("./life.cjs")(page, width);
    if (route === "playlist" && stage === "after") {
      await require("./player.cjs")(page, width);
      await require("./recovery.cjs")(page, width);
    }
  }
  await page.getByRole('link',{name:'Home', exact:true}).click();
  await page.waitForURL(url => url.pathname.replace(/\/$/, "") === new URL(base).pathname.slice(0,-1));
  if (stage !== 'before') {
    const mail = page.locator('main a[href="mailto:b8shen@uwaterloo.ca"]');
    await mail.waitFor();
    const box = await mail.boundingBox();
    assert(box.y + box.height <= height);
  }
  await page.close();
  if (errors.length) {
    console.error([...new Set(errors)]);
    process.exitCode = 1;
  }
}

(async () => {
  // Keep the media clock independent of an unavailable system output device.
  const browser = await chromium.launch({channel:'chrome', args:['--disable-audio-output']});
  try {
    await Promise.all([[1440,900],[1280,800],[768,1024],[390,844],[320,640]].map(size => check(browser,...size)));
  } finally {
    await browser.close();
  }
})();
