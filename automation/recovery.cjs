const assert = require('node:assert/strict');

module.exports = async function recovery(page, width) {
  const initial = page.viewportSize();
  if (width === 320) await page.setViewportSize({width:640, height:320});
  for (const size of width === 320 ? [640,320] : [width]) {
    if (size === 320) await page.setViewportSize(initial);
    await page.getByRole('searchbox').fill('下过雨');
    const row = page.locator('.track');
    assert.equal(await row.count(),1);
    // One invalid response, then allow a fresh request for the local file.
    await page.route('**/audios/**', route => route.fulfill({
      status:200, contentType:'audio/mpeg', body:'invalid'
    }), {times:1});
    await row.press('Enter');
    const player = page.locator('.player');
    await player.getByText('Audio unavailable').waitFor({timeout:5000});
    assert(await player.getByRole('slider').isDisabled());
    const retry = player.getByRole('button',{name:'Retry'});
    await retry.focus();
    await page.screenshot({path:'evidence/recovery-after-' + size + '.png'});
    assert(await player.evaluate(el => el.scrollWidth <= el.clientWidth));
    if (size === 640) assert((await player.boundingBox()).height < 110);
    await page.keyboard.press('Enter');
    await page.waitForFunction(() => {
      const a = document.querySelector('audio');
      return a && !a.paused && !a.error && a.currentTime > 0;
    },null,{timeout:10000});
    assert(await player.getByRole('slider').isEnabled());
    assert(await player.getByText('Cicada').isVisible());
    assert(await player.getByRole('button',{name:'Pause'}).evaluate(el => el === document.activeElement));
    await player.getByRole('button',{name:'Close player'}).click();
    await player.waitFor({state:'detached'});
    await page.getByRole('searchbox').fill('');
  }
};
