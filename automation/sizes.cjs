const assert = require("node:assert/strict");

module.exports = async function sizes(page) {
  const original = page.viewportSize();
  const extra = [[769,768],[820,1180],[1024,768],[912,600],[844,390],[667,375],[568,320],[600,800],[430,932]];
  for (const [width,height] of extra) {
    await page.setViewportSize({width,height});
    const layout = await page.evaluate(() => {
      const box = selector => document.querySelector(selector).getBoundingClientRect();
      return {
        overflow: document.documentElement.scrollWidth - innerWidth,
        contact: box('.actions a:last-child').bottom,
        work: box('.actions a:first-child').bottom,
        navGap: box('.navbar').left - box('.site-title').right
      };
    });
    await page.screenshot({path:'evidence/size-' + width + '.png'});
    assert.equal(layout.overflow,0);
    assert(Math.max(layout.contact,layout.work) <= height, JSON.stringify({width,height,...layout}));
    if (height <= 500) assert(layout.navGap > 0);
  }
  await page.setViewportSize(original);
};
