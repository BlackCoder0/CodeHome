const test = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const G = require('../wake-geometry.js');
const source = fs.readFileSync(path.join(__dirname, '../ocean-renderer.js'), 'utf8');

function renderer({ webgl = false, search = '', driver = '' } = {}) {
  const calls = [], requested = [];
  const record = name => (...args) => { calls.push({ name, args }); };
  const context = new Proxy({}, { get: (_, name) => record(name) });
  const gl = new Proxy({
    getShaderParameter: () => true, getProgramParameter: () => true,
    getUniformLocation: (_, name) => name,
    getAttribLocation: () => 0,
    createShader: () => ({}), createProgram: () => ({}), createBuffer: () => ({}),
    getExtension: name => name === 'WEBGL_debug_renderer_info' ? {UNMASKED_RENDERER_WEBGL:1}
      : name === 'WEBGL_lose_context' ? {loseContext:record('loseContext')} : null,
    getParameter: () => driver,
  }, { get: (target, name) => target[name] || (/^[A-Z_]+$/.test(name) ? 1 : record(name)) });
  const canvas = { getContext(kind) {
    requested.push(kind);
    return kind === 'webgl' ? (webgl ? gl : null) : context;
  }, cloneNode(){return {...this};}, replaceWith:record('replaceWith') };
  const Renderer = vm.runInNewContext(source + '\nOceanRenderer;', {
    location: { search }, URLSearchParams, WakeGeometry: G, devicePixelRatio: 2,
  });
  return { instance: new Renderer(canvas, {}, {}), calls, requested, canvas };
}

test('WebGL 可初始化、限制像素量并在一次绘制中接收船尾位置', () => {
  const { instance, calls, canvas } = renderer({ webgl: true });
  const g = G.create(2560, 1440, { lengthMeters: 3.6, stern: .43 });
  instance.resize(g);
  assert.ok(canvas.width * canvas.height < 1302000);
  instance.render(g, { progress: .5, open: 0, fade: 1 }, 2.8);
  assert.equal(calls.filter(c => c.name === 'drawArrays').length, 1);
  const stern = calls.find(c => c.name === 'uniform2f' && c.args[0] === 'stern');
  assert.deepEqual(stern.args.slice(1), Object.values(G.pose(g, .5).stern));
  assert.ok(calls.some(c => c.name === 'uniform1f' && c.args[0] === 'sternOffset' && c.args[1] === .43));
  const openingCalls=calls.length;
  instance.render(g,{progress:1,open:.5,fade:1},6.1);
  const updated=calls.slice(openingCalls);
  const wake=G.front(g,1,.5);
  assert.deepEqual(updated.find(c=>c.name==='uniform2f'&&c.args[0]==='tip').args.slice(1),Object.values(wake.tip));
  assert.equal(updated.find(c=>c.name==='uniform1f'&&c.args[0]==='wakeSlope').args[1],wake.slope);
});

test('无 WebGL 时两侧裁切和动态波线均能绘制，所有坐标有限', () => {
  const { instance, calls, requested } = renderer();
  const g = G.create(390, 844);
  instance.resize(g);
  instance.render(g, { progress: .5, open: 0, fade: 1 }, 2.8);
  assert.deepEqual(requested, ['webgl', '2d']);
  assert.equal(calls.filter(c => c.name === 'clip').length, 2);
  assert.ok(calls.filter(c => c.name === 'drawImage').length > 4,'底图与泡沫纹理均参与绘制');
  const coordinates = calls.filter(c => ['moveTo', 'lineTo'].includes(c.name));
  assert.ok(coordinates.length > 50);
  assert.ok(coordinates.every(c => c.args.every(Number.isFinite)));
  const before = coordinates.map(c => c.args);
  const callCount = calls.length;
  instance.render(g, { progress: .5, open: 0, fade: 1 }, 3.8);
  const after = calls.slice(callCount).filter(c => ['moveTo', 'lineTo'].includes(c.name)).map(c => c.args);
  assert.notDeepEqual(after, before);
});

test('renderer=2d 显式选择备用效果，不申请 WebGL context', () => {
  const { requested } = renderer({ webgl: true, search: '?renderer=2d' });
  assert.deepEqual(requested, ['2d']);
});

test('软件 WebGL 自动采用 2D，显式 WebGL 参数仍可用于对比', () => {
  const automatic=renderer({webgl:true,driver:'ANGLE (Google, SwiftShader Device)'});
  assert.deepEqual(automatic.requested,['webgl','2d']);
  assert.equal(automatic.instance.gl,null);
  assert.notEqual(automatic.instance.canvas,automatic.canvas);
  assert.equal(automatic.calls.filter(c=>c.name==='replaceWith').length,1);
  assert.equal(automatic.calls.filter(c=>c.name==='loseContext').length,1);
  const explicit=renderer({webgl:true,driver:'SwiftShader',search:'?renderer=webgl'});
  assert.deepEqual(explicit.requested,['webgl']);
  assert.ok(explicit.instance.gl);
});
