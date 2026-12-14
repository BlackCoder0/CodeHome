const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { chromium } = require('playwright');
const sharp = require('sharp');
const server = require('../serve-local.cjs');
const root = path.resolve(__dirname, '..');
const output = path.join(root, 'qa');
const quick = process.argv.includes('--quick');
const report = [];

(async () => {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const base = `http://127.0.0.1:${server.address().port}`;
  let browser;
  try {
    browser = await chromium.launch({ headless: true });
    const page = await browser.newPage({ viewport: { width: 1440, height: 960 }, reducedMotion: 'reduce' });
    page.setDefaultTimeout(60000);
    const errors = [], external = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('console', (message) => { if (message.type() === 'error') errors.push(message.text()); });
    page.on('request', (request) => { if (!request.url().startsWith(base) && !/^(blob|data):/.test(request.url())) external.push(request.url()); });
    await page.goto(base);
    await page.waitForFunction(() => window.livingAsciiLab?.getState().ready);
    async function state() { return page.evaluate(() => livingAsciiLab.getState()); }
    async function visible(name) {
      const png = await page.locator('#canvas').screenshot();
      const stats = await sharp(png).stats();
      assert.ok(stats.channels.some((channel) => channel.stdev > 10), `${name} must contain visible variation`);
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth), (await page.viewportSize()).width, 'No horizontal overflow');
      await page.screenshot({ path: path.join(output, `${name}.png`), fullPage: true });
      report.push({ name, state: await state(), channelDeviation: stats.channels.map((c) => +c.stdev.toFixed(2)) });
      console.log(name, JSON.stringify((await state())));
      return png;
    }
    const grass = await visible('desktop-grass-ascii');
    const frozen = (await state()).frames;
    await page.waitForTimeout(300);
    assert.equal((await state()).frames, frozen, 'Reduced motion defaults to static rendering');
    assert.equal((await state()).paused, true);
    if (!quick) {
      await page.locator('[data-mode="flow"]').click();
      const flow = await visible('desktop-grass-flow');
      assert.notEqual(Buffer.compare(grass, flow), 0, 'ASCII and flow must render differently');
      await page.locator('[data-mode="image"]').click();
      assert.equal(await page.locator('#canvas').isVisible(), false);
      assert.equal(await page.locator('#original').isVisible(), true);
      assert.equal((await state()).rendering, false);
      await page.locator('[data-mode="ascii"]').click();
      await page.locator('#pause').click();
      const running = (await state()).frames;
      await page.waitForFunction((before) => livingAsciiLab.getState().frames > before, running);
      await page.locator('#pause').click();
      const stopped = (await state()).frames;
      await page.waitForTimeout(400);
      assert.equal((await state()).frames, stopped, 'Pause stops GPU work');
      let memory;
      for (const sample of ['water', 'ruins', 'grass']) {
        await page.locator(`[data-sample="${sample}"]`).click();
        await page.waitForFunction((key) => livingAsciiLab.getState().ready && livingAsciiLab.getState().sample === key, sample);
        await visible(`desktop-${sample}-ascii`);
        const currentMemory = (await state()).memory;
        if (memory) assert.deepEqual(currentMemory, memory, 'Changing images must release old GPU allocations');
        else memory = currentMemory;
      }
      await page.locator('#amplitude').press('Home');
      for (let index = 0; index < 7; index++) await page.locator('#amplitude').press('ArrowRight');
      assert.equal((await state()).amplitude, 0.35);
      await page.locator('#file').setInputFiles(path.join(root, 'assets/water.png'));
      await page.waitForFunction(() => livingAsciiLab.getState().ready && livingAsciiLab.getState().sample === 'custom');
      assert.match(await page.locator('#original').getAttribute('src'), /^blob:/);
      await page.locator('#file').setInputFiles({ name: 'bad.png', mimeType: 'image/png', buffer: Buffer.from('not an image') });
      await page.waitForFunction(() => document.querySelector('#upload-status').textContent.includes('无法读取'));
      assert.equal((await state()).ready, true, 'Invalid upload retains the current scene');
      for (const size of [{ width: 390, height: 844 }, { width: 320, height: 700 }, { width: 844, height: 390 }]) {
        await page.setViewportSize(size);
        await page.waitForTimeout(350);
        await page.waitForFunction(() => livingAsciiLab.getState().ready);
        await visible(`viewport-${size.width}x${size.height}`);
      }
      await page.setViewportSize({ width: 1440, height: 960 });
      await page.waitForTimeout(350);
      await page.waitForFunction(() => livingAsciiLab.getState().ready);
      await page.locator('[data-sample="grass"]').click();
      await page.waitForFunction(() => livingAsciiLab.getState().ready && livingAsciiLab.getState().sample === 'grass');
      assert.deepEqual((await state()).memory, memory, 'Resize releases prior resources');
      const traversal = await fetch(`${base}/%2e%2e%5cREADME.md`);
      assert.equal(traversal.status, 403);
      assert.equal((await fetch(base, { method: 'POST' })).status, 405);
    }
    assert.deepEqual(errors, []);
    assert.deepEqual(external, [], 'Preview makes no network requests outside its local server');
    fs.writeFileSync(path.join(output, quick ? 'smoke-report.json' : 'browser-report.json'), JSON.stringify({ passed: true, errors, external, checks: report }, null, 2) + '\n');
  } finally { await browser?.close(); await new Promise((resolve) => server.close(resolve)); }
})().catch((error) => { console.error(error); process.exitCode = 1; });
