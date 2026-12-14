const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const { gsap } = require('../vendor/gsap.min.js');
const geometry = require('../wake-geometry.js');
const source = fs.readFileSync(path.join(__dirname, '../wake.js'), 'utf8');
const flush = () => new Promise(resolve => setImmediate(resolve));

function fixture({ reduced = false } = {}) {
  let resolveImage, rejectImage;
  const imageReady = new Promise((resolve, reject) => { resolveImage = resolve; rejectImage = reject; });
  const nodes = new Map(), listeners = {}, timelines = [], events = [];
  const rendered = [];
  const context = new Proxy({}, { get: () => () => {} });
  const media = { matches: reduced, addEventListener() {} };
  const document = { hidden: false, activeElement: null,
    getElementById(id) {
      if (!nodes.has(id)) nodes.set(id, { style: {}, dataset: {}, hidden: false, inert: false, callbacks: {},
        addEventListener(name, fn) { this.callbacks[name] = fn; },
        getContext: () => context, decode: () => imageReady,
        querySelector: () => ({ style: {} }),
        focus() { document.activeElement = this; } });
      return nodes.get(id);
    },
    addEventListener(name, fn) { listeners[name] = fn; },
  };
  const window = { dispatchEvent(event) { events.push(event.type); } };
  vm.runInNewContext(source, { document, window, WakeGeometry: geometry,
    performance,
    OceanRenderer: class {
      resize() {}
      render(g, state, time) { rendered.push({ g, state: { ...state }, time }); }
    },
    gsap: { ticker: gsap.ticker, timeline(options) {
      const timeline = gsap.timeline(options); timelines.push(timeline); return timeline;
    } }, innerWidth: 1280, innerHeight: 720, devicePixelRatio: 1,
    matchMedia: () => media, Image: class { decode() { return imageReady; } },
    addEventListener(name, fn) { listeners[name] = fn; },
    requestAnimationFrame: fn => fn(), cancelAnimationFrame() {},
    CustomEvent: class { constructor(type) { this.type = type; } },
    console: { error() {} },
  });
  return { nodes, document, window, listeners, timelines, events, rendered, resolveImage, rejectImage,
    cleanup() { timelines.forEach(t => t.kill()); gsap.ticker.sleep(); } };
}

test('初次启航默认使用拖船及其实际场景尺寸', async () => {
  const f=fixture();
  try {
    f.resolveImage();await flush();
    const {g}=f.rendered.at(-1);
    assert.equal(g.type,'tug');
    assert.ok(Math.abs(g.length-94*14/8.8)<1e-10);
    assert.ok(Math.abs(g.rotation+125)<1e-10);
  } finally {f.cleanup();}
});

test('实际 GSAP 时间轴：播放、暂停、继续、完成、重播、跳过', async () => {
  const f = fixture();
  try {
    f.resolveImage(); await flush();
    assert.equal(f.nodes.get('destination').inert, true);
    const first = f.timelines[0]; first.pause().time(2.8);
    assert.ok(f.rendered.length > 0);
    assert.match(f.nodes.get('boat').style.transform, /rotate\(/);
    f.nodes.get('pause').callbacks.click();
    assert.equal(first.paused(), false);
    f.nodes.get('pause').callbacks.click();
    assert.equal(first.paused(), true);
    first.time(first.duration());
    assert.equal(f.nodes.get('intro').hidden, true);
    assert.equal(f.nodes.get('destination').inert, false);
    assert.deepEqual(f.events, ['boat-wake-complete']);
    f.window.boatWake.play();
    assert.equal(first.parent, null, '重播必须 kill 旧时间轴');
    assert.equal(f.nodes.get('intro').hidden, false);
    f.window.boatWake.skip();
    assert.equal(f.nodes.get('intro').hidden, true);
    assert.equal(f.nodes.get('destination').inert, false);
  } finally { f.cleanup(); }
});

test('图片尚未就绪时跳过，不在 decode 完成后重新遮挡页面', async () => {
  const f = fixture();
  try {
    f.window.boatWake.skip();
    assert.equal(f.nodes.get('intro').hidden, true);
    f.resolveImage(); await flush();
    assert.equal(f.nodes.get('intro').hidden, true);
    assert.equal(f.timelines.length, 0);
    f.window.boatWake.play();
    assert.equal(f.timelines.length, 1);
  } finally { f.cleanup(); }
});

test('减少动态效果直接展示底层页面', async () => {
  const f = fixture({ reduced: true });
  try {
    f.resolveImage(); await flush();
    assert.equal(f.nodes.get('intro').hidden, true);
    assert.equal(f.nodes.get('destination').inert, false);
    assert.equal(f.timelines.length, 0);
  } finally { f.cleanup(); }
});

test('素材加载失败仍可展示底层页面', async () => {
  const f = fixture();
  try {
    f.rejectImage(new Error('missing image')); await flush();
    assert.equal(f.nodes.get('intro').hidden, true);
    assert.equal(f.nodes.get('destination').inert, false);
    assert.match(f.nodes.get('status').textContent, /加载失败/);
  } finally { f.cleanup(); }
});

test('切到后台会暂停，返回时保留手动暂停', async () => {
  const f = fixture();
  try {
    f.resolveImage(); await flush();
    const timeline = f.timelines[0];
    f.document.hidden = true; f.listeners.visibilitychange();
    assert.equal(timeline.paused(), true);
    f.document.hidden = false; f.listeners.visibilitychange();
    assert.equal(timeline.paused(), false);
    f.nodes.get('pause').callbacks.click();
    f.document.hidden = true; f.listeners.visibilitychange();
    f.document.hidden = false; f.listeners.visibilitychange();
    assert.equal(timeline.paused(), true);
  } finally { f.cleanup(); }
});

test('匀速：真实 GSAP 时间轴每 0.4 秒移动相同距离', async () => {
  const f = fixture();
  try {
    f.resolveImage(); await flush();
    const timeline = f.timelines[0]; timeline.pause();
    let previous, expected;
    for (let i = 1; i <= 11; i++) {
      timeline.time(.4 + i * .4);
      const { g, state } = f.rendered.at(-1);
      const center = geometry.pose(g, state.progress).center;
      if (previous) {
        const distance = Math.hypot(center.x - previous.x, center.y - previous.y);
        if (expected !== undefined) assert.ok(Math.abs(distance - expected) < .002);
        expected = distance;
      }
      previous = center;
    }
  } finally { f.cleanup(); }
});

test('固定拖船，窗口重绘和重播均不依赖船型选择器', async () => {
  const f=fixture();
  try {
    f.resolveImage();await flush();
    const timeline=f.timelines[0];timeline.pause().time(2.8);
    const before=f.rendered.at(-1);
    f.listeners.resize();
    const after=f.rendered.at(-1);
    assert.equal(after.g.type,'tug');
    assert.equal(after.g.length,before.g.length);
    assert.deepEqual(geometry.pose(after.g,after.state.progress).center,geometry.pose(before.g,before.state.progress).center);
    assert.equal(timeline.paused(),true);
    assert.equal(f.nodes.has('boat-picker'),false);
    f.window.boatWake.play();
    assert.equal(f.rendered.at(-1).g.type,'tug');
    assert.equal(f.timelines.length,2);
  } finally {f.cleanup();}
});

test('收尾没有停顿：虚拟三角尖端接续船速，海面不整体淡出', async () => {
  const f = fixture();
  try {
    f.resolveImage(); await flush();
    const timeline=f.timelines[0]; timeline.pause();
    const transition=.4+geometry.TRAVEL_SECONDS;
    timeline.time(transition-.01);
    const before=f.rendered.at(-1);
    const a=geometry.front(before.g,before.state.progress,before.state.open);
    timeline.time(transition+.01);
    const after=f.rendered.at(-1);
    const b=geometry.front(after.g,after.state.progress,after.state.open);
    assert.ok(Math.abs((b.along-a.along)/.02 - before.g.distance/geometry.TRAVEL_SECONDS)<.1);
    assert.equal(after.state.fade,1);
    assert.equal(timeline.duration(),.4+geometry.TRAVEL_SECONDS+geometry.OPEN_SECONDS);
  } finally {f.cleanup();}
});
