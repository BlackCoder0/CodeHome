const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const { chromium } = require('playwright');
const server = require('../serve-local.cjs');
const root = path.resolve(__dirname, '..');
const output = path.join(root, 'qa');
fs.mkdirSync(output, {recursive:true});
assert.ok(fs.existsSync(path.join(root, 'assets/deep-sea-ruins.png')), 'Local scene reference must be available');
const original = fs.readFileSync(path.join(root, 'source/previous.html'));
const baseline = JSON.parse(fs.readFileSync(path.join(root, 'source/baseline.json'), 'utf8'));
assert.equal(crypto.createHash('sha256').update(original).digest('hex'), baseline.original_sha256);
const field = fs.readFileSync(path.join(root, 'field.js'), 'utf8');
assert.match(field, /function drawReference\(/, 'Reference image sampling must be present');
assert.match(field, /function drawModeledColumn\(/, 'Modeled depth accents must be present');
assert.match(field, /modeled \? 'model'/, 'Modeled point layer must be exposed');

(async () => {
  await new Promise((resolve, reject) => { server.once('error', reject); server.listen(0, '127.0.0.1', resolve); });
  const base = `http://127.0.0.1:${server.address().port}`;
  let browser;
  const report = [];
  try {
    browser = await chromium.launch({headless:true});
    for (const [name, viewport] of [
      ['desktop', {width:1440,height:900}],
      ['laptop', {width:1280,height:800}],
      ['mobile', {width:390,height:844}],
      ['small', {width:320,height:700}],
      ['landscape', {width:844,height:390}],
    ]) {
      const context = await browser.newContext({viewport, deviceScaleFactor:1, hasTouch:viewport.width<700});
      const page = await context.newPage();
      const errors = [], external = [];
      page.on('pageerror', error => errors.push(error.message));
      page.on('request', request => { if (!request.url().startsWith(base) && !request.url().startsWith('data:')) external.push(request.url()); });
      await page.goto(base);
      await page.waitForFunction(() => { const state = window.contactField?.getState(); return state?.referenceLoaded && state.particles > 500 && state.imageDots > 300 && state.modelDots > 20; });
      await page.waitForTimeout(180);
      const dimensions = await page.evaluate(() => ({width:innerWidth,height:innerHeight,scrollWidth:document.documentElement.scrollWidth,scrollHeight:document.documentElement.scrollHeight,canvas:document.getElementById('fieldCanvas').getBoundingClientRect().toJSON()}));
      assert.equal(dimensions.scrollWidth, viewport.width, 'No horizontal overflow');
      assert.equal(dimensions.scrollHeight, viewport.height, 'Single-screen field');
      assert.equal(dimensions.canvas.width, viewport.width);
      assert.equal(dimensions.canvas.height, viewport.height);
      await page.screenshot({path:path.join(output, `${name}.png`)});
      if (name === 'desktop') {
        await page.mouse.move(viewport.width*.24, viewport.height*.74);
        await page.waitForTimeout(420);
        assert.ok((await page.evaluate(() => contactField.getState())).maxDisplacement > 4, 'Repulsion must actually move dots');
        await page.mouse.move(viewport.width-50, 40);
        await page.waitForTimeout(3600);
        assert.ok((await page.evaluate(() => contactField.getState())).maxDisplacement < 1, 'Dots must return to their original shape');
        await page.locator('#pause').click();
        await page.waitForTimeout(100);
        const frozen = await page.evaluate(() => contactField.getState().frames);
        await page.waitForTimeout(180);
        assert.equal(await page.evaluate(() => contactField.getState().frames), frozen, 'Pause must stop rendering');
        await page.locator('#compare').click();
        await page.frameLocator('#original').locator('#fieldCanvas').waitFor();
        await page.screenshot({path:path.join(output,'original-desktop.png')});
        assert.equal(await page.evaluate(() => contactField.getState().comparing), true);
        await page.locator('#compare').click();
        assert.equal(await page.locator('#original').getAttribute('src'), null, 'Hidden baseline must be unloaded');
        assert.equal(await page.locator('#pause').textContent(), '继续', 'Comparison must preserve manual pause');
        await page.locator('#pause').click();
        await page.mouse.click(viewport.width*.49, viewport.height*.7);
        await page.waitForTimeout(450);
        assert.ok((await page.evaluate(() => contactField.getState())).echoes > 0);
        await page.screenshot({path:path.join(output,'echo-desktop.png')});
        await page.locator('#fieldCanvas').focus();
        for(let i=0;i<8;i++) await page.keyboard.press('Enter');
        assert.equal((await page.evaluate(() => contactField.getState())).echoes, 5, 'Echo count must be bounded');
        await page.keyboard.press('Escape');
        assert.equal((await page.evaluate(() => contactField.getState())).echoes, 0);
      }
      if (name === 'mobile') {
        await page.touchscreen.tap(viewport.width*.49, viewport.height*.71);
        assert.equal((await page.evaluate(() => contactField.getState())).pointerActive, false, 'Touch release must not leave sticky repulsion');
        assert.ok((await page.evaluate(() => contactField.getState())).echoes > 0);
      }
      assert.deepEqual(errors, []);
      assert.deepEqual(external, [], 'Experiment must stay fully local');
      report.push({name,viewport,...await page.evaluate(() => { const {particles,imageDots,modelDots,waterDots}=contactField.getState(); return {particles,imageDots,modelDots,waterDots}; }),checks:'passed'});
      await context.close();
    }
    const page = await browser.newPage({viewport:{width:390,height:844}, reducedMotion:'reduce'});
    await page.goto(base);
    await page.waitForFunction(() => { const state = window.contactField?.getState(); return state?.referenceLoaded && state.particles > 500; });
    await page.waitForTimeout(120);
    const frozen = await page.evaluate(() => contactField.getState().frames);
    await page.waitForTimeout(220);
    assert.equal(await page.evaluate(() => contactField.getState().frames), frozen);
    assert.equal(await page.locator('#pause').isDisabled(), true);
    await page.locator('#fieldCanvas').focus(); await page.keyboard.press('Enter');
    await page.waitForTimeout(80);
    assert.equal((await page.evaluate(() => contactField.getState())).echoes,1, 'Reduced motion keeps a static interaction response');
    await page.screenshot({path:path.join(output,'reduced-motion.png')});
    report.push({name:'reduced-motion',checks:'passed'});
    fs.writeFileSync(path.join(output,'browser-report.json'), JSON.stringify(report,null,2)+'\n');
    console.log(JSON.stringify({checks:'passed',baselineHash:baseline.original_sha256,report},null,2));
  } finally {
    if (browser) await browser.close();
    await new Promise(resolve => server.close(resolve));
  }
})().catch(error => {console.error(error);process.exitCode=1;});
