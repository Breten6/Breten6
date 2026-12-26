const assert = require("node:assert/strict");

module.exports = async function keyboard(page, width) {
  const focused = selector => page.locator(selector + ':focus').waitFor({timeout:3000});
  const sizes = await page.evaluate(async () => {
    const link = rel => document.querySelector('link[rel="' + rel + '"]').href;
    const manifest = await fetch(link("manifest")).then(r => r.json());
    const icons = [link("icon"),link("apple-touch-icon"),...manifest.icons.map(icon => new URL(icon.src,link("manifest")).href)];
    return Promise.all(icons.map(async url => {
      const img = new Image();
      img.src = url;
      await img.decode();
      return [img.naturalWidth, img.naturalHeight];
    }));
  });
  assert.deepEqual(sizes, [[64,64],[180,180],[192,192],[512,512]]);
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
  const home = page.getByRole("link",{name:"Bowen Shen home",exact:true});
  await home.hover();
  assert.equal((await home.innerText()).replace(/\s/g,''),'BOWENSHEN');
  await home.press("Enter");
  await focused("main");
  assert.equal(await page.title(),"Bowen Shen | Software Developer");
  await page.getByRole("link",{name:"Playlist",exact:true}).click();
  await focused("main");
  await page.getByRole("link",{name:"Home",exact:true}).click();
  await focused("main");
  assert.equal(await page.title(),"Bowen Shen | Software Developer");
  const demo = page.getByRole("link",{name:"Try the e-paper demo"});
  await demo.press("Enter");
  await focused("#refresh-lab");
  assert.equal(new URL(page.url()).search,"?project=DesktopScreen");
  assert.equal(await page.locator("details[open]").count(),1);
  await page.keyboard.press("Tab");
  await focused("#refresh-lab button:first-of-type");
  await page.keyboard.press("Enter");
  await page.locator(".lab output").filter({hasText:"24:59"}).waitFor();
  assert(await page.locator(".lab button:first-of-type").evaluate(el => {
    const rect = el.getBoundingClientRect();
    return rect.top >= 0 && rect.bottom <= innerHeight;
  }));
  await page.screenshot({path:"evidence/demo-" + width + ".png"});
  await page.goBack();
  await focused(".demo-link");
  assert.equal(await page.locator(".feature").getAttribute("href"),"https://github.com/Breten6/DesktopScreen");
  await page.screenshot({path:"evidence/demo-return-" + width + ".png"});
  await page.getByRole("link",{name:"Home",exact:true}).click();
  await page.evaluate(() => window.scrollTo(0,0));
  const rect = await demo.boundingBox();
  if (width >= 390) assert(rect.y + rect.height <= page.viewportSize().height);
};
