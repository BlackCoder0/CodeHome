const test=require('node:test');
const assert=require('node:assert/strict');
const fs=require('node:fs'),path=require('node:path'),vm=require('node:vm');
const G=require('../wake-geometry.js');
const source=fs.readFileSync(path.join(__dirname,'../ocean-renderer.js'),'utf8');
function fixture(texture={}){
  const calls=[],requested=[];
  const ctx=new Proxy({}, {get:(_,name)=>(...args)=>calls.push({name,args}),set:(target,name,value)=>{calls.push({name:'set:'+name,args:[value]});return true;}});
  const canvas={getContext(name){requested.push(name);return ctx;}};
  const Renderer=vm.runInNewContext(source+'\nOceanRenderer;',{WakeGeometry:G,devicePixelRatio:2});
  return {instance:new Renderer(canvas,texture),canvas,calls,requested};
}
test('线稿使用 Canvas 2D，限制画布像素数量',()=>{
  const f=fixture();f.instance.resize(G.create(2560,1440));
  assert.deepEqual(f.requested,['2d']);
  assert.ok(f.canvas.width*f.canvas.height<1302000);
  assert.equal(f.instance.gl,null);
});
test('两侧遮罩共用纸底，墨线浪花有真实贝塞尔卷曲与内部折线',()=>{
  const f=fixture(),g=G.create(1280,720);f.instance.resize(g);
  f.instance.render(g,{progress:.5,open:0,fade:1},2.8);
  assert.equal(f.calls.filter(c=>c.name==='clip').length,2);
  assert.ok(f.calls.filter(c=>c.name==='drawImage').length>=2);
  assert.ok(f.calls.filter(c=>c.name==='bezierCurveTo').length>12);
  assert.ok(f.calls.filter(c=>c.name==='quadraticCurveTo').length>4);
  assert.ok(f.calls.some(c=>c.name==='set:strokeStyle'&&c.args[0]==='#222d39'));
  assert.ok(!f.calls.some(c=>c.name==='set:shadowBlur'));
});
test('不同进度、四种屏幕和展开阶段的所有曲线坐标有限',()=>{
  for(const [w,h] of [[1280,720],[390,844],[844,390],[2560,1080]]){
    const f=fixture(),g=G.create(w,h);f.instance.resize(g);
    for(const [progress,open] of [[0,0],[.5,0],[1,0],[1,.5],[1,1]])
      f.instance.render(g,{progress,open,fade:1-open},progress*4.8+open*1.8);
    const coords=f.calls.filter(c=>['moveTo','lineTo','bezierCurveTo','quadraticCurveTo','translate','rotate','scale','ellipse'].includes(c.name));
    assert.ok(coords.every(c=>c.args.every(Number.isFinite)));
  }
});
test('暂停画面可重复，时间前行会改变笔触位置',()=>{
  const f=fixture(),g=G.create(390,844);f.instance.resize(g);f.calls.length=0;
  f.instance.render(g,{progress:.5,open:0,fade:1},2.8);
  const first=JSON.stringify(f.calls);f.calls.length=0;
  f.instance.render(g,{progress:.5,open:0,fade:1},2.8);
  assert.equal(JSON.stringify(f.calls),first);f.calls.length=0;
  f.instance.render(g,{progress:.5,open:0,fade:1},3.8);
  assert.notEqual(JSON.stringify(f.calls),first);
});

test('非正方形扫描纹理按原比例平铺，横竖屏均不拉伸',()=>{
  const texture={naturalWidth:1532,naturalHeight:663};
  for(const [width,height] of [[1280,720],[390,844]]){
    const f=fixture(texture),g=G.create(width,height);f.instance.resize(g);
    f.instance.render(g,{progress:.5,open:0,fade:1},2.8);
    const tiles=f.calls.filter(c=>c.name==='drawImage');
    assert.ok(tiles.length>=2);
    assert.ok(tiles.every(c=>c.args[0]===texture&&c.args[3]===1532&&c.args[4]===663));
    assert.ok(tiles.every(c=>c.args.slice(1).every(Number.isFinite)));
  }
});
