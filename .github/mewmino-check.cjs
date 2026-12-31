const { chromium } = require('playwright-core');
const assert = require('node:assert/strict');
const base = process.env.PUBLISHED === 'true'
  ? 'https://shuyuanwei4-jpg.github.io/wei-shuyuan-portfolio/' : 'http://127.0.0.1:8090/';

async function check(browser, edition, mobile) {
  const tag = (edition ? 'classic' : 'current') + (mobile ? '-mobile' : '-desktop');
  const viewport = mobile ? {width:375,height:812} : {width:1366,height:850};
  const context = await browser.newContext({viewport,isMobile:mobile,hasTouch:mobile,reducedMotion:'reduce'});
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.setDefaultTimeout(15000);
  const click = el => mobile ? el.tap() : el.click();
  const art = page.locator('#mewmino .recent-art');
  const details = page.locator('#mewmino .project-detail-trigger');
  try {
    await page.goto(base + edition, {waitUntil:'domcontentloaded'});
    await click(page.locator('[data-filter="games"]'));
    const grid = page.locator('[data-collection="games"] .recent-grid');
    await grid.waitFor();
    assert.equal(await grid.locator('.recent-card').count(),4);
    assert.equal(await grid.locator('.recent-card').first().getAttribute('id'),'mewmino');
    assert.equal(await art.getAttribute('target'),'_blank');
    await grid.scrollIntoViewIfNeeded();
    await grid.locator('img').evaluateAll(images=>Promise.all(images.map(i=>i.decode())));
    await page.evaluate(()=>document.fonts.ready);
    await grid.screenshot({path:'shots/'+tag+'.png'});
    const expected = await art.getAttribute('href');
    assert.equal(new URL(expected).pathname,'/snow-kitty/');
    assert.equal(new URL(expected).searchParams.get('v'),'24');
    const popup = context.waitForEvent('page');
    await click(mobile ? art.locator('.play-now') : art);
    const game = await popup;
    await game.locator('.tile.open').first().waitFor();
    assert.equal(await game.title(),'Mewmino 喵喵藏藏');
    assert.equal(await game.locator('meta[name="meow-release"]').getAttribute('content'),'24');
    assert.equal(await game.locator('#delivery').count(),1);
    assert.equal(await game.locator('.tile').count(),25);
    const tile=game.locator('.tile[data-i="0"]');
    await click(tile);
    await game.locator('.tile[data-i="0"].marked').waitFor();
    await game.close();
    await click(details);
    await page.locator('#detail[open]').waitFor();
    assert.equal(await page.locator('#detail-title').textContent(),'Mewmino 喵喵藏藏');
    assert.equal(await page.locator('#detail .detail-actions a').first().getAttribute('href'),expected);
    assert.equal(await page.locator('#detail .phones img').count(),3);
    await page.locator('#detail .phones img').evaluateAll(imgs=>Promise.all(imgs.map(i=>{i.loading='eager';return i.decode()})));
    if(!edition)await page.screenshot({path:'shots/detail-'+tag+'.png'});
    await click(page.locator('#detail .close').first());
    await page.locator('#detail[open]').waitFor({state:'detached'});
    await page.goto(base + edition + '#snow-kitty',{waitUntil:'domcontentloaded'});
    await page.locator('#detail[open]').waitFor();
    assert.equal(new URL(page.url()).hash,'#mewmino');
    await page.reload({waitUntil:'domcontentloaded'});
    await page.locator('#detail[open] #detail-title').waitFor();
    assert.equal(await page.locator('#detail-title').textContent(),'Mewmino 喵喵藏藏');
    assert.deepEqual(errors,[]);
    console.log('PASS',tag,'cover to board, mark, details, images, previous and new links');
  } catch(e) {
    console.log(tag,errors);
    await page.screenshot({path:'shots/error-'+tag+'.png'});
    throw e;
  } finally {
    await context.close();
  }
}
(async()=>{
  const browser=await chromium.launch({executablePath:'/usr/bin/google-chrome',args:['--no-sandbox']});
  try {
    for(const edition of ['', 'old-version.html']) {
      for(const mobile of [true,false]) await check(browser,edition,mobile);
    }
  } finally {await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
