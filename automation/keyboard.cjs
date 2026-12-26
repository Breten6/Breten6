const assert = require("node:assert/strict");

module.exports = async function keyboard(page, width) {
  const focused = selector => page.locator(selector + ':focus').waitFor({timeout:3000});
  await page.keyboard.press("Tab");
  await focused(".skip");
  await page.screenshot({path:"evidence/skip-" + width + ".png"});
  await page.keyboard.press("Enter");
  await focused("main");
  await page.keyboard.press("Tab");
  await focused(".actions a");
  await page.keyboard.press("Enter");
  await focused("main");
  assert.equal(await page.title(), "Projects | Bowen Shen");
  await page.keyboard.press("Tab");
  await focused(".filters button:first-child");
  await page.getByRole("link",{name:"Life",exact:true}).press("Enter");
  await focused("main");
  assert.equal(await page.title(), "Life | Bowen Shen");
  for (const selector of [".life a", "figure button:first-child", "figure button:last-child", ".contacts a:first-child"]) {
    await page.keyboard.press("Tab");
    await focused(selector);
  }
  await page.getByRole("link",{name:"Playlist",exact:true}).press("Enter");
  await focused("main");
  assert.equal(await page.title(), "Playlist | Bowen Shen");
  await page.keyboard.press("Tab");
  await focused(".lookup input");
  await page.getByRole("link",{name:"Home",exact:true}).click();
  await focused("main");
  assert.equal(await page.title(),"Bowen Shen | Software Developer");
};
