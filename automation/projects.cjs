const assert = require('node:assert/strict');

module.exports = async function projects(page, width) {
  const filters = page.getByRole('group',{name:'Filter projects'});
  const cards = page.locator('.work');
  for (const [name, count] of [['Embedded',3],['Systems',3],['Applications',2],['All',8]]) {
    const button = filters.getByRole('button',{name,exact:true});
    await button.press('Enter');
    await page.locator('.catalog [role=status]').getByText(count + ' projects').waitFor();
    assert.equal(await cards.count(),count);
    assert.equal(await button.getAttribute('aria-pressed'),'true');
  }
  for (const card of await cards.all()) {
    const link = card.locator('h3 a');
    const url = await link.getAttribute('href');
    assert(url.startsWith('https://github.com/Breten6/'));
    await link.focus();
    await page.keyboard.press('Tab');
    assert(await card.locator('summary').evaluate(el => el === document.activeElement));
    await page.keyboard.press('Enter');
    const source = card.locator('details a');
    await source.waitFor();
    assert((await source.getAttribute('href')).startsWith(url + '/blob/'));
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    if (url.endsWith('/DesktopScreen')) {
      await page.evaluate(() => window.scrollTo(0,0));
      await page.screenshot({path:'evidence/notes-' + width + '.png'});
    }
    await page.keyboard.press('Space');
    assert.equal(await source.isVisible(),false);
  }
  await page.evaluate(() => window.scrollTo(0,0));
};
