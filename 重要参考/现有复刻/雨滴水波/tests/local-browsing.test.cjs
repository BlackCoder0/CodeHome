const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const vm = require('node:vm');
const { test, before, after } = require('node:test');
const server = require('../serve-local.cjs');
const root = path.resolve(__dirname, '..');
let port;

before(async () => {
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  port = server.address().port;
});
after(async () => {
  await new Promise((resolve) => server.close(resolve));
});

function request(url, method = 'GET') {
  return new Promise((resolve, reject) => {
    const request = http.request({ hostname: '127.0.0.1', port, path: url, method }, (response) => {
      const chunks = [];
      response.on('data', (chunk) => chunks.push(chunk));
      response.on('end', () => resolve({ status: response.statusCode, headers: response.headers, body: Buffer.concat(chunks) }));
    });
    request.on('error', reject);
    request.end();
  });
}

test('ships only the standalone rain and water page', () => {
  const html = fs.readFileSync(path.join(root, 'InternalBeyond.html'), 'utf8');
  const source = fs.readFileSync(path.join(root, 'rain-water.js'), 'utf8');
  new vm.Script(source);
  assert.match(html, /data-water-mode="pane"/);
  assert.match(html, /data-water-mode="bg"/);
  assert.doesNotMatch(html + source, /indexedDB|localStorage|game_module|fonts.googleapis|https?:\/\/|gw-tool-pen|splash-welcome/);
});

test('serves the effect and both local background images', async () => {
  for (const [url, type] of [['/', 'text/html'], ['/bg-canvas.png', 'image/png'], ['/bg-internal.jpg', 'image/jpeg'], ['/rain-water.js', 'text/javascript'], ['/rain-water.css', 'text/css']]) {
    const response = await request(url);
    assert.equal(response.status, 200, url);
    assert.ok(response.headers['content-type'].startsWith(type), url);
    assert.ok(response.body.length > 0, url);
  }
  const head = await request('/', 'HEAD');
  assert.equal(head.status, 200);
  assert.equal(head.body.length, 0);
});

test('rejects invalid requests and paths outside the project', async () => {
  assert.equal((await request('/missing-file')).status, 404);
  assert.equal((await request('/%invalid')).status, 400);
  assert.equal((await request('/%00')).status, 400);
  assert.equal((await request('/%2e%2e%2fREADME.md')).status, 403);
  assert.equal((await request('/', 'POST')).status, 405);
});

function simulation(source) {
  const context = vm.createContext({ SW: 32, SH: 24, h1: new Float32Array(768), h2: new Float32Array(768), DAMP: 0.9855, REDUCED: false });
  vm.runInContext(source.slice(source.indexOf('function poke('), source.indexOf('function renderWater(')), context);
  return context;
}

test('retains the upstream wave propagation and disturbance math', () => {
  const source = fs.readFileSync(path.join(root, 'rain-water.js'), 'utf8');
  const original = fs.readFileSync(path.join(root, '_archive/before-rain-only/InternalBeyond.html'), 'utf8');
  const current = simulation(source), upstream = simulation(original);
  for (const context of [current, upstream]) {
    context.poke(16, 12, 2, 2.8);
    assert.ok(context.h1[12 * 32 + 16] > 0);
    assert.equal(context.h1[0], 0);
    for (let step = 0; step < 50; step++) context.stepWater();
  }
  assert.deepEqual([...current.h1], [...upstream.h1]);
  assert.ok([...current.h1].every(Number.isFinite));
  assert.ok(Math.abs(current.h1[12 * 32 + 20]) > 0);
});

test('maps clicks and drags to wave impulses in both modes', () => {
  const source = fs.readFileSync(path.join(root, 'rain-water.js'), 'utf8');
  const impulses = [];
  const context = vm.createContext({ mode: 'bg', W: 800, H: 400, SW: 200, SH: 100, tgtOk: true, stirPts: {}, idleNow: () => false, poke: (...args) => impulses.push(args), pane: {getBoundingClientRect: () => ({left: 100, top: 50, right: 900, bottom: 450, width: 800, height: 400})} });
  vm.runInContext(source.slice(source.indexOf('function toSim('), source.indexOf('var drawCv=')), context);
  const event = { pointerId: 1, clientX: 400, clientY: 200, button: 0, buttons: 1, target: {closest: () => null} };
  context.tap(event);
  assert.deepEqual(impulses[0], [100, 50, 2, 2.8]);
  context.stir({...event, clientX: 440});
  assert.ok(impulses.length > 1);
  context.lift(event);
  assert.equal(context.stirPts[1], undefined);
  context.mode = 'pane';
  context.tap({...event, clientX: 500, clientY: 250});
  assert.deepEqual(impulses.at(-1), [100, 50, 2, 2.8]);
  const count = impulses.length;
  context.tap({...event, button: 2});
  assert.equal(impulses.length, count);
});
