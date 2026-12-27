const assert = require('node:assert/strict');

module.exports = async function projects(page, width) {
  const filters = page.getByRole('group',{name:'Filter projects'});
  const cards = page.locator('.work');
  for (const [name, count] of [['Embedded',3],['Systems',3],['Applications',3],['All',9]]) {
    const button = filters.getByRole('button',{name,exact:true});
    await button.press('Enter');
    await filters.getByRole("button", {name, exact:true, pressed:true}).waitFor({timeout:3000});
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
    if (url.endsWith('/Parleo')) {
      const demo = card.locator('.reading');
      const words = demo.locator('.word-bank button');
      const result = demo.locator('output');
      await page.keyboard.press('Tab');
      assert(await demo.locator('.drafts button:first-child').evaluate(el => el === document.activeElement));
      const rewrite = demo.locator('.rewrite').first();
      const score = demo.locator('.drafts [aria-current]');
      await demo.locator('.translate').press('Enter');
      await demo.locator('.english').filter({hasText:'subway'}).waitFor();
      await rewrite.press('Enter');
      await score.filter({hasText:'90%'}).waitFor();
      assert.equal(await demo.locator('ins').count(),2);
      await demo.locator('.english').filter({hasText:'bus'}).waitFor();
      await rewrite.press('Enter');
      await score.filter({hasText:'95%'}).waitFor();
      assert.equal(await result.locator('b').innerText(),'Ready');
      await demo.locator('.drafts button').nth(1).press('Enter');
      await score.filter({hasText:'90%'}).waitFor();
      await demo.locator('.drafts button').last().press('Enter');
      await score.filter({hasText:'95%'}).waitFor();
      await rewrite.press('Enter');
      await demo.locator('.rewrite').filter({hasText:'musée'}).press('Enter');
      await score.filter({hasText:'85%'}).waitFor();
      await demo.locator('.rewrite').filter({hasText:'fleuve'}).press('Enter');
      await result.filter({hasText:'Needs revision'}).waitFor();
      assert.equal(await demo.locator('mark').count(),2);
      await demo.getByRole('checkbox').press('Space');
      await rewrite.press('Enter');
      await rewrite.press('Enter');
      await result.filter({hasText:'Needs revision'}).waitFor();
      await demo.getByText('Reset sample').press('Enter');
      for (let i = 0; i < 3; i++) {
        await words.nth(i).press('Space');
        await score.filter({hasText: (90 + i * 5) + '%'}).waitFor();
        assert.equal(await demo.locator('mark').count(), 2-i);
        assert.equal(await result.locator('b').innerText(), i ? 'Ready' : 'Retry');
        if (i === 1) {
          await demo.evaluate(el => el.scrollIntoView({block:'center'}));
          await page.screenshot({path:'evidence/parleo-' + width + '.png'});
        }
      }
      await demo.getByText('Reset sample').press('Enter');
      await score.filter({hasText:'80%'}).waitFor();
      await words.nth(1).press('Enter');
      await words.nth(2).press('Enter');
      await score.filter({hasText:'90%'}).waitFor();
      assert.equal(await result.locator('b').innerText(), 'Retry');
      assert.equal(await demo.locator('mark').count(), 2);
      await card.locator('summary').focus();
    }
    if (url.endsWith('/DesktopScreen')) {
      const lab = page.locator('.lab');
      const next = lab.getByRole('button',{name:'Next second'});
      const reset = lab.getByRole('button',{name:'Reset'});
      await page.keyboard.press('Tab');
      assert(await next.evaluate(el => el === document.activeElement));
      for (let step = 1; step <= 12; step++) {
        if (step === 1) await page.keyboard.press('Enter');
        else await next.click();
        const label = step % 6 ? 'Partial refresh ' + step % 6 + ' of 5' : 'Full refresh';
        assert.equal(await lab.locator('output').innerText(), '24:' + (60-step) + ' · ' + label);
        assert.equal(await lab.locator('.boundary.full').count(), Number(step % 6 === 0));
        if (step === 3 || step === 6) {
          await lab.evaluate(el => el.scrollIntoView({block:'center'}));
          await page.screenshot({path:'evidence/lab-' + step + '-' + width + '.png'});
        }
      }
      assert(await next.isDisabled());
      await reset.press('Enter');
      assert.equal(await lab.locator('output').innerText(), '25:00 · Full refresh');
      assert(await next.isEnabled());
      await card.locator('summary').focus();
      await page.evaluate(() => window.scrollTo(0,0));
      await page.screenshot({path:'evidence/notes-' + width + '.png'});
    }
    await page.keyboard.press('Space');
    await source.waitFor({state:"hidden", timeout:3000});
    assert.equal(await source.isVisible(),false);
  }
  await page.evaluate(() => window.scrollTo(0,0));
};
