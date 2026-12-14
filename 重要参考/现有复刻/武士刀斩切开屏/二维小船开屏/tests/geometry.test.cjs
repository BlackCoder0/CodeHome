const test = require('node:test');
const assert = require('node:assert/strict');
const G = require('../wake-geometry.js');

test('航线至少倾斜 35°，自然角度更大时保留更大的角度', () => {
  for(const [width,height] of [[1280,720],[1920,1080],[1440,1024],[2560,1080],[3840,720],[844,390],[720,720]]) {
    const g=G.create(width,height,{lengthMeters:14});
    const angle=Math.atan2(-g.direction.y,g.direction.x);
    assert.ok(angle>=G.MIN_ROUTE_ANGLE-1e-12);
    assert.ok(Math.abs(angle-Math.max(Math.atan2(height,width),G.MIN_ROUTE_ANGLE))<1e-12);
    const middle=G.pose(g,.5).center;
    assert.ok(Math.abs(middle.x-width/2)<1e-9);
    assert.ok(Math.abs(middle.y-height/2)<1e-9);
  }
});

test('竖屏保留原来的航向，船首与船尾共用同一方向', () => {
  for(const [width,height] of [[390,844],[320,640],[768,1024]]){
    const g=G.create(width,height,{lengthMeters:14});
    assert.ok(Math.abs(Math.atan2(-g.direction.y,g.direction.x)-Math.atan2(height,width))<1e-12);
  }
});

function contains(points, x, y) {
  let inside = false;
  for (let i = 0, j = points.length - 1; i < points.length; j = i++) {
    const a = points[i], b = points[j];
    if ((a.y > y) !== (b.y > y) && x < (b.x - a.x) * (y - a.y) / (b.y - a.y) + a.x) inside = !inside;
  }
  return inside;
}

for (const [width,height] of [[1280,720],[390,844],[844,390],[2560,1080]]) {
  test(`${width} × ${height}: 三角尖端连续前行、开口单调扩大且最终清空四角`, () => {
    for (const lengthMeters of [3.6,6,8.8,10.6,14]) {
      const g=G.create(width,height,{lengthMeters,stern:.48});
      let previous=G.front(g,1,0);
      for(let i=1;i<=30;i++) {
        const open=i/30, current=G.front(g,1,open);
        assert.ok(current.along>previous.along);
        assert.ok(current.slope>=previous.slope);
        assert.equal(G.halfWidth(g,0,open,0,0),0,'始终保留三角尖端，不能变成全线平移');
        for(const [x,y] of [[0,0],[width,0],[0,height],[width,height],[width/2,height/2]]) {
          const dx=x-g.start.x,dy=y-g.start.y;
          const along=dx*g.direction.x+dy*g.direction.y;
          const behind=current.along-along;
          const prevBehind=previous.along-along;
          assert.ok(G.halfWidth(g,behind,open,0,1,along)>=G.halfWidth(g,prevBehind,(i-1)/30,0,1,along)-.001);
          if(i===30) assert.ok(G.halfWidth(g,behind,open,0,1,along)>Math.abs(dx*g.normal.x+dy*g.normal.y)+25);
        }
        previous=current;
      }
    }
  });
}

function polygons(g, progress, open) {
  const e = G.boundaries(g, progress, open, 2);
  return [-1, 1].map(side => [G.point(g, e.rear, side * g.diagonal * 4),
    ...(side === -1 ? e.left : e.right), G.point(g, e.ahead, side * g.diagonal * 4)]);
}

for (const [width, height] of [[1280, 720], [390, 844], [844, 390], [2560, 1080]]) {
  test(`${width} × ${height}: 船头沿航线、船尾和尾流在后`, () => {
    const g = G.create(width, height);
    const pose = G.pose(g, .5);
    const angle = g.rotation * Math.PI / 180;
    // 素材船头在 +Y，CSS 旋转后应该恰好平行于航行方向。
    assert.ok(Math.abs(-Math.sin(angle) - g.direction.x) < 1e-12);
    assert.ok(Math.abs(Math.cos(angle) - g.direction.y) < 1e-12);
    assert.ok((pose.center.x - pose.stern.x) * g.direction.x
      + (pose.center.y - pose.stern.y) * g.direction.y > 0);
    assert.equal(G.halfWidth(g, -50, 0, 1, 1), 0, '船前不能出现切口');
    assert.ok(G.halfWidth(g, 200, 0, 1, 1) > G.halfWidth(g, 100, 0, 1, 1));
    const end=G.pose(g,1).center, radius=g.length*.8;
    assert.ok(end.x-radius>width || end.y+radius<0,'船应完整驶出右侧或上方后再收尾');
  });

  test(`${width} × ${height}: 遮罩起初无漏缝，结束后完全露出页面`, () => {
    const start = polygons(G.create(width, height), 0, 0);
    const end = polygons(G.create(width, height), 1, 1);
    for (let y = .5; y <= 20; y++) for (let x = .5; x <= 20; x++) {
      const px = x * width / 21, py = y * height / 21;
      assert.ok(start.some(p => contains(p, px, py)), `初始漏缝 ${px},${py}`);
      assert.ok(!end.some(p => contains(p, px, py)), `结束残留 ${px},${py}`);
    }
    for (const progress of [0, .25, .5, .75, 1]) {
      const g = G.create(width, height), e = G.boundaries(g, progress, 0, progress * 5);
      assert.ok([...e.left, ...e.right].every(p => Number.isFinite(p.x) && Number.isFinite(p.y)));
      assert.ok(!G.polygon(g, e.left, -1, e.rear, e.ahead).includes('NaN'));
    }
  });
}
