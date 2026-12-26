// Render the portfolio's original vector mark for home-screen clients.
const { chromium } = require('playwright-core');
const { readFileSync } = require('node:fs');

(async () => {
  const browser = await chromium.launch({channel:'chrome'});
  try {
    const mark = readFileSync('public/bowen.svg','utf8').replace('rx="12"','rx="0"');
    for (const size of [180,192,512]) {
      const page = await browser.newPage({viewport:{width:size,height:size}});
      await page.setContent('<style>body{margin:0}svg{width:100%;height:100%;display:block}</style>' + mark);
      const bytes = await page.screenshot({path:'public/bowen-' + size + '.png'});
      const colors = await page.evaluate(async data => {
        const image = new Image();
        image.src = 'data:image/png;base64,' + data;
        await image.decode();
        const ctx = document.createElement('canvas').getContext('2d');
        ctx.drawImage(image,0,0,64,64);
        return [[15,32],[51,48],[26,24]].map(([x,y]) =>
          [...ctx.getImageData(x,y,1,1).data].slice(0,3));
      },bytes.toString('base64'));
      require('node:assert/strict').deepEqual(colors,[[255,255,255],[135,231,207],[16,27,41]]);
      await page.close();
    }
  } finally { await browser.close(); }
})();
