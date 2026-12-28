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
    if (url.endsWith('/Parleo')) {
      assert.equal(await card.locator('.open-app:focus').getAttribute('href'), 'https://parleo-practice.parleo.workers.dev/');
      await page.keyboard.press('Tab');
    }
    assert(await card.locator('summary').evaluate(el => el === document.activeElement));
    await page.keyboard.press('Enter');
    const source = card.locator('details a');
    await source.waitFor();
    assert((await source.getAttribute('href')).startsWith(url + '/blob/'));
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
    if (url.endsWith('/Parleo')) {
      const demo = card.locator('.study');
      const action = name => demo.getByRole('button', { name, exact: true }).press('Enter');
      await action('À emporter, merci.');
      await demo.getByText('Bien sûr. Voici votre café, bonne journée !').waitFor();
      await action('Je voudrais');
      await action('How else can I use it?');
      await demo.getByText('I’d like a glass of water.').waitFor();
      await action('Save to word bank');
      assert(await demo.getByText('Saved ✓').isDisabled());
      await demo.locator('.study-panel').evaluate(el => el.scrollIntoView({block:'center'}));
      await page.screenshot({path:'evidence/parleo-' + width + '.png'});
      await action('Train station');
      await action('la voie');
      await action('Save to word bank');
      await action('Practice saved phrases →');
      await demo.getByText('I would like',{exact:true}).waitFor();
      assert.equal(await demo.locator('.thread').isVisible(),false);
      await action('Reveal answer');
      await demo.locator('.recall').getByText('Je voudrais',{exact:true}).waitFor();
      await action('Next phrase');
      await demo.getByText('the track',{exact:true}).waitFor();
      await action('Reveal answer');
      await action('Finish');
      await demo.locator('.turn button:focus').waitFor({timeout:3000});
      assert.equal(await demo.locator('.turn button:focus').innerText(),'la voie');
      await action('Café');
      await demo.getByText('Bien sûr. Voici votre café, bonne journée !').waitFor();
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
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
