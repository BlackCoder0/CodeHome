const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const sharp = require('sharp');
const server = require('../serve-local.cjs');
const root = path.resolve(__dirname, '..');
const quick = process.argv.includes('--quick');
const output = path.join(root, 'qa');

(async () => {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
    page.setDefaultTimeout(60000);
    const errors = [], outside = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
    page.on('request', (request) => { if (!request.url().startsWith(base) && !/^(blob|data):/.test(request.url())) outside.push(request.url()); });
    await page.goto(base);
    try { await page.waitForFunction(() => window.boatWake?.getState().ready, { timeout: 60000 }); }
    catch { throw new Error(`Initialization failed: ${await page.locator('#status').textContent()}, ${JSON.stringify(errors)}`); }
    const initial = await page.evaluate(() => boatWake.getState());
    assert.equal(initial.asciiMode, true);
    assert.equal(initial.surface.width, 384);
    assert.equal(initial.surface.height, 384);
    assert.equal(initial.surface.field > 4000, true);
    assert.equal(initial.finished, false);
    await page.evaluate(() => document.querySelector('#pause').click());
    assert.equal((await page.evaluate(() => boatWake.getState())).paused, true);
    await page.screenshot({ path: path.join(output, 'wake-ascii-start.png') });
    const asciiShot = await sharp(path.join(output, 'wake-ascii-start.png')).raw().toBuffer();
    const variation = await sharp(path.join(output, 'wake-ascii-start.png')).stats();
    assert.ok(variation.channels.some((channel) => channel.stdev > 30), 'The opening frame has a visible water surface');
    assert.ok(Buffer.compare(asciiShot, Buffer.alloc(asciiShot.length)) !== 0, 'The opening frame must not be black');

    if (!quick) {
      const paused = await page.evaluate(() => boatWake.getState());
      assert.equal(paused.paused, true);
      assert.equal(paused.surface.paused, true);
      const ticks = paused.surface.tickCount;
      await page.waitForTimeout(300);
      assert.equal((await page.evaluate(() => boatWake.getState())).surface.tickCount, ticks, 'Pausing freezes the animated source texture');

      await page.locator('#surface-toggle').click();
      assert.equal(await page.locator('#surface-toggle').getAttribute('aria-pressed'), 'false');
      await page.screenshot({ path: path.join(output, 'wake-original-surface.png') });
      const originalShot = await sharp(path.join(output, 'wake-original-surface.png')).raw().toBuffer();
      assert.notEqual(Buffer.compare(asciiShot, originalShot), 0, 'Surface toggle changes the sea source');
      await page.locator('#surface-toggle').click();
      await page.locator('#pause').click();
      await page.waitForFunction(() => boatWake.getState().surface.tickCount > 0 && !boatWake.getState().surface.paused);

      await page.locator('#boat-picker label').last().click();
      assert.equal(await page.locator('#boat').getAttribute('src'), './assets/boat-tug-a.png');
      await page.evaluate(() => boatWake.skip());
      assert.equal((await page.evaluate(() => boatWake.getState())).finished, true);
      assert.equal(await page.locator('#intro').isVisible(), false);
      await page.locator('#replay').click();
      await page.waitForFunction(() => !boatWake.getState().finished && !boatWake.getState().paused);
      await page.waitForTimeout(900);
      await page.screenshot({ path: path.join(output, 'wake-ascii-trail.png') });
      await page.evaluate(() => document.querySelector('#pause').click());
      await page.setViewportSize({ width: 390, height: 844 });
      await page.waitForTimeout(250);
      assert.ok(await page.locator('#boat').isVisible());
      assert.ok(await page.locator('#surface-toggle').isVisible());
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), 390);
      await page.screenshot({ path: path.join(output, 'wake-ascii-mobile.png') });
      await page.evaluate(() => document.querySelector('#pause').click());
      await page.waitForTimeout(7300);
      assert.equal((await page.evaluate(() => boatWake.getState())).finished, true, 'The wake completes and reveals the destination');
      assert.equal(await page.locator('#destination').evaluate((node) => node.inert), false);
      assert.deepEqual(errors, []);
      assert.deepEqual(outside, []);
    }
    fs.writeFileSync(path.join(output, quick ? 'smoke-report.json' : 'browser-report.json'), JSON.stringify({ passed: true, initial, errors, outside }, null, 2) + '\n');
  } finally { await browser?.close(); await new Promise((resolve) => server.close(resolve)); }
})().catch((error) => { console.error(error); process.exitCode = 1; });
