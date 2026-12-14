import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {camera,project,spring,progressAt} from '../math.mjs';
import {FRIENDS,EMAIL} from '../site-data.mjs';
const metadata=JSON.parse(fs.readFileSync(new URL('../assets/ruins.json',import.meta.url),'utf8'));
const file=fs.readFileSync(new URL('../assets/ruins.points',import.meta.url));
const points=new Float32Array(file.buffer,file.byteOffset,file.byteLength/4);

test('点云来自真实三维部件，石构、金属、线缆与沉积均存在',()=>{
  assert.equal(metadata.stride,8);assert.equal(points.length,metadata.count*8);
  assert.ok(metadata.count>20000&&metadata.count<50000);
  assert.ok(points.every(Number.isFinite));
  assert.ok(metadata.parts.length>50);
  const kinds=new Set();let minZ=Infinity,maxZ=-Infinity,maxY=-Infinity;
  for(let i=0;i<points.length;i+=8){
    kinds.add(points[i+6]);minZ=Math.min(minZ,points[i+2]);maxZ=Math.max(maxZ,points[i+2]);maxY=Math.max(maxY,points[i+1]);
    assert.ok(Math.abs(Math.hypot(points[i+3],points[i+4],points[i+5])-1)<.025);
  }
  assert.equal(kinds.size,5);assert.ok(maxZ-minZ>20);assert.ok(maxY>8);
  assert.ok(metadata.parts.some(p=>p.name.includes('hanging copper cable')));
  assert.ok(metadata.parts.some(p=>p.name.includes('fractured monolith')));
});
test('四种视口投影坐标有限，目标点位于构图中心且透视随距离变化',()=>{
  for(const [width,height] of [[1440,900],[390,660],[768,660],[2560,1080]]){
    const view=camera(width,height),p=project(-1,2.6,0,view);
    assert.ok(Math.abs(p.x-view.cx)<1e-9);assert.ok(Math.abs(p.y-view.cy)<1e-9);
    assert.ok(p.depth>0);
    for(let i=0;i<points.length;i+=8*73){const q=project(points[i],points[i+1],points[i+2],view);if(q)assert.ok(Object.values(q).every(Number.isFinite));}
    assert.equal(project(...view.eye,view),null);
  }
});
test('鼠标排斥后，点阵按原 Contact 的弹簧阻尼回到原位',()=>{
  const offsets=new Float32Array(2),velocities=new Float32Array(2);
  for(let i=0;i<12;i++)spring(offsets,velocities,0,20+offsets[0],0,true,1);
  assert.ok(offsets[0]>1);
  for(let i=0;i<700;i++)spring(offsets,velocities,0,0,0,false,1);
  assert.equal(offsets[0],0);assert.equal(offsets[1],0);assert.equal(velocities[0],0);
});
test('时间刻度由真实日期计算，范围有界',()=>{
  for(const date of [new Date(2026,10,29,12),new Date(2028,1,29,23,59),new Date(2027,0,1)]){
    const p=progressAt(date);assert.equal(p.length,4);assert.ok(p.every(x=>x>=0&&x<=1));
  }
  assert.equal(progressAt(new Date(2026,10,29,12))[0],.5);
});
test('联络与友链沿用真实本地项目数据，不填造邮箱或访客数字',()=>{
  assert.equal(EMAIL,'2943984952@qq.com');assert.equal(FRIENDS.length,5);
  FRIENDS.forEach(friend=>assert.equal(new URL(friend.url).protocol,'https:'));
  const html=fs.readFileSync(new URL('../index.html',import.meta.url),'utf8');
  assert.ok(html.includes('https://github.com/BlackCoder0'));
  assert.ok(!html.includes('在线人数'));
  assert.equal((html.match(/<canvas\b/g)||[]).length,1);
});
