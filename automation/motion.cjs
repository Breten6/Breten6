const assert = require('node:assert/strict');

module.exports = async function motion(page, width) {
  const title = page.getByRole('link',{name:'Bowen Shen home'});
  const label = 'BOWEN SHEN';
  const initial = await title.boundingBox();
  await page.mouse.move(1, 1);
  await page.emulateMedia({reducedMotion:'no-preference'});
  await title.hover();
  await page.waitForFunction(text => document.querySelector('.site-title a').textContent !== text, label, {timeout:2500});
  assert.deepEqual(await title.boundingBox(),initial);
  await page.emulateMedia({reducedMotion:'reduce'});
  await page.waitForFunction(text => document.querySelector('.site-title a').textContent === text, label, {timeout:400});
  await page.mouse.move(1,1);
  await title.hover();
  await page.waitForTimeout(160);
  assert.equal(await title.textContent(),label);
  assert.deepEqual(await title.boundingBox(),initial);
  await page.screenshot({path:'evidence/motion-after-' + width + '.png'});
  await page.mouse.move(1, 1);
};
