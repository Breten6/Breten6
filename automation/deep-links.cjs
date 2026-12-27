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
  const base = process.argv[2];
  await page.goto(new URL('projects?group=Systems&project=MyReactor',base).href,{waitUntil:'commit'});
  const card = page.locator('#MyReactor');
  const note = card.locator('details[open]');
  await note.waitFor({timeout:8000});
  assert.equal(await page.locator('.work').count(),3);
  await note.getByRole('button',{name:'Share link'}).press('Enter');
  const input = note.getByRole('textbox');
  await input.waitFor();
  assert(await input.evaluate(el => document.activeElement === el &&
    el.selectionStart === 0 && el.selectionEnd === el.value.length));
  const link = await input.inputValue();
  assert.equal(link, new URL('projects?project=MyReactor', base).href);
  await input.evaluate(el => el.scrollIntoView({block:'center'}));
  await page.screenshot({path:'evidence/share-' + width + '.png'});
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await note.getByRole('button',{name:'Hide link'}).click();
  await input.waitFor({state:'detached'});
  await page.getByRole('button',{name:'Embedded',exact:true}).click();
  await card.waitFor({state:'detached'});
  assert(!new URL(page.url()).searchParams.has('project'));
  await page.goBack();
  await note.waitFor();
  assert.equal(await page.locator('.filters [aria-pressed=true]').innerText(),'Systems');
  await page.goForward();
  await card.waitFor({state:'detached'});
  await page.goto(link,{waitUntil:'commit'});
  await note.waitFor();
  assert.equal(await page.locator('.work').count(),9);
  await page.waitForLoadState('networkidle');
  assert(await card.evaluate(el => el.getBoundingClientRect().top < innerHeight));
  const missing = new URL('projects/archive?from=old#note',base);
  await page.goto(missing.href,{waitUntil:'commit'});
  const recovery = page.locator('.missing');
  await recovery.waitFor({timeout:8000});
  await page.waitForLoadState('networkidle');
  assert.equal(page.url(),missing.href);
  assert.equal(await page.title(),'Page not found | Bowen Shen');
  assert.equal(await page.locator('nav [aria-current]').count(),0);
  assert.equal(await page.locator('meta[name="robots"]').getAttribute('content'),'noindex');
  assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await page.screenshot({path:'evidence/lost-after-' + width + '.png'});
  await recovery.getByRole('link',{name:'View projects'}).press('Enter');
  await page.locator('.catalog').waitFor();
  await page.locator('meta[name="robots"]').waitFor({state:'detached'});
  assert.equal(page.url(),base+'projects');
  await page.goBack();
  await recovery.waitFor();
  assert.equal(page.url(),missing.href);
  await recovery.getByRole('link',{name:'Back home'}).click();
  await page.locator('.intro').waitFor();
  assert.equal(await page.locator('meta[name="robots"]').count(),0);
  assert.equal(await page.title(),'Bowen Shen | Software Developer');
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
