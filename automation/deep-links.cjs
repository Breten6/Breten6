// Pages initially answers a direct route request with the app's 404.html redirect.
const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');

async function check(browser, width, height) {
  const page = await browser.newPage({viewport:{width,height}, reducedMotion:'reduce'});
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    if (message.type() === 'error' && !message.text().includes('404 (Not Found)')) {
      errors.push(message.text());
    }
  });
  page.on('response', response => {
    if (response.status() >= 400 && !(response.status() === 404 && response.request().isNavigationRequest())) {
      errors.push(response.url());
    }
  });
  for (const [route,title] of [['projects','Projects'],['other','Life'],['playlist','Playlist']]) {
    const target = new URL(route + '?one=1&two=2#content',process.argv[2]);
    await page.goto(target.href, {waitUntil:'commit'});
    await page.locator('main h2').waitFor({timeout:8000});
    await page.waitForLoadState('networkidle');
    const actual = new URL(page.url());
    assert.equal(actual.pathname.replace(/\/$/,''), target.pathname);
    assert.equal(actual.search, target.search);
    assert.equal(actual.hash, target.hash);
    assert.equal(await page.title(), title + ' | Bowen Shen');
    assert.equal(await page.locator('nav [aria-current]').innerText(), title);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  }
  assert.deepEqual(errors, []);
  await page.close();
  console.log(width, 'all direct routes passed');
}

(async () => {
  const browser = await chromium.launch({channel:'chrome'});
  try {
    await Promise.all([[1440,900],[1280,800],[768,1024],[390,844],[320,640]].map(size => check(browser,...size)));
  } finally {
    await browser.close();
  }
})();
