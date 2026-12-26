const assert = require('node:assert/strict');

module.exports = async function life(page, width) {
  const previous = page.getByRole('button', {name:'Previous photo'});
  const next = page.getByRole('button', {name:'Next photo'});
  const photo = page.locator('.photo img');
  const check = async (text) => {
    await page.locator('figcaption strong').filter({hasText:text}).waitFor();
    await photo.evaluate(img => img.decode());
    assert.equal(await photo.getAttribute('alt'),text);
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  };
  await check('2026 Fall Champions');
  await next.press('Enter');
  await check('225 lb Bench Press');
  await page.keyboard.press('ArrowRight');
  await check('Intramural Champion!');
  await page.screenshot({path:'evidence/intramural-' + width + '.png'});
  await next.click();
  await check('2026 Fall Champions');
  await previous.click();
  await check('Intramural Champion!');
  await previous.press('ArrowLeft');
  await check('225 lb Bench Press');
  await page.getByRole('link',{name:'Listen to my playlist →'}).press('Enter');
  await page.locator('main h2').filter({hasText:'Playlist'}).waitFor();
  await page.getByRole('link',{name:'Life',exact:true}).click();
  await check('2026 Fall Champions');
};
