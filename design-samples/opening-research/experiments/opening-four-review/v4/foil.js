/* 03 原稿 · 色纸：一张悬浮的全息色纸。背面是黑底烫金线稿原稿，正面是全息彩色插画。
   拖动旋转、点击翻面、倾斜时全息膜泛出彩光；不操作时它会自己翻到正面并缓慢漂浮。 */
(() => {
  const { clamp, lerp, smooth, setHint, rng } = Lab;
  const stage = document.getElementById('stage');
  const scene = document.getElementById('scene');
  const card = document.getElementById('card');
  const frontFace = document.getElementById('frontFace');
  const floorShadow = document.getElementById('floorShadow');
  const flash = document.getElementById('flash');
  const heroTitle = document.getElementById('heroTitle');
  const dust = document.getElementById('dust');
  const dctx = dust.getContext('2d');
  const btnFlip = document.getElementById('btn-flip');
  const btnReplay = document.getElementById('btn-replay');
  const btnEnter = document.getElementById('btn-enter');
  const reduce = Lab.reduceMotion();

  const ink=document.querySelector('#ink'), pen=ink.getContext('2d')
  const glint=document.querySelector('#glint')
  const curves=strokes.map((line,i)=>{
    const path=new Path2D()
    path.moveTo(line[0],line[1])
    let length=0
    for(let k=2;k<line.length;k+=2){
      path.lineTo(line[k],line[k+1])
      length+=Math.hypot(line[k]-line[k-2],line[k+1]-line[k-1])
    }
    return {path,length,start:3.85*i/strokes.length,duration:.13+length*.0013}
  })
  const gold=pen.createLinearGradient(0,0,350,1500)
  ;['#fff6c1','#c28e43','#ffedb2','#c18b3b','#ffe7a2'].forEach((c,i)=>gold.addColorStop(i/4,c))
  let epoch=performance.now(), turn=null, finished=false
  function trace(now){
    const sec=reduce?9:(now-epoch)/1000
    if(!finished){
      pen.clearRect(0,0,1920,1080)
      pen.strokeStyle="#fffefa";pen.lineWidth=3.3;pen.lineJoin=pen.lineCap='round'
      for(const c of curves){
        if(sec<c.start)break
        const part=clamp((sec-c.start)/c.duration)
        pen.setLineDash(part===1?[]:[part*c.length,c.length+1])
        pen.stroke(c.path)
      }
      ink.style.opacity=1-smooth(clamp((sec-4.1)/.85))
      if(sec>=4.95){finished=true;ink.style.opacity=0}
    }
    if(!S.autoFlipped&&!S.dragging&&!S.leaving){
      S.scale=1+.13*(1-smooth(clamp((sec-3.5)/2.3)))
      glint.style.transform='translateX('+(-130+260*smooth(clamp((sec-5.22)/1.04)))+'%)'
      if(sec>=6.26){turn=now;S.autoFlipped=true;S.targetY=0}
    }
    if(turn!==null){
      const f=reduce?1:clamp((now-turn)/1260)
      S.rotY=180*(1-smooth(f))-7*Math.sin(Math.PI*f)**2
      if(f===1)turn=null
    }
    document.body.classList.toggle('ready',sec>7.38||S.shownFront)
  }
  function manual(){
    turn=null;S.scale=1;S.autoFlipped=true;glint.style.transform='translateX(-130%)'
  }
  const S = {
    rotX: 0, rotY: 180, targetY: 180, hoverX: 0, hoverY: 0,
    px: 0, py: 0, dragging: false, moved: 0, downT: 0, lastX: 0, lastY: 0, downX: 0, downY: 0,
    idleSince: performance.now(), autoFlipped: false, shownFront: false,
    leaving: false, leaveAt: 0, scale: 1,
  };

  const frontVisible = () => { const m = ((S.rotY % 360) + 360) % 360; return m < 90 || m > 270; };

  function goFront() { S.targetY = Math.round(S.rotY / 360) * 360; }
  function goBack() { S.targetY = Math.round((S.rotY - 180) / 360) * 360 + 180; }
  function toggleFlip(auto) { manual();
    if (frontVisible()) goBack(); else { goFront(); if (!auto) S.autoFlipped = true; }
  }

  function reset(keepFront) {
    epoch=performance.now();turn=null;finished=false;document.body.classList.remove('ready');
    S.rotX = 0; S.rotY = 180; S.targetY = 180; S.hoverX = 0; S.hoverY = 0;
    S.dragging = false; S.leaving = false; S.scale = 1;
    S.autoFlipped = false; S.shownFront = false; S.idleSince = performance.now();
    heroTitle.classList.remove('is-on');
    flash.classList.remove('is-on');
    card.classList.remove('is-drag');
    setHint('hint', '轻点翻面 · 拖动旋转 · 移动追光');
  }

  /* ---------------- 指针交互 ---------------- */
  scene.addEventListener('pointerdown', e => {
    manual(); S.dragging = true; S.moved = 0; S.downT = performance.now();
    S.lastX = S.downX = e.clientX; S.lastY = S.downY = e.clientY;
    S.idleSince = performance.now();
    card.classList.add('is-drag');
    try { scene.setPointerCapture(e.pointerId); } catch {}
  });
  scene.addEventListener('pointermove', e => {
    S.px = (e.clientX / innerWidth - 0.5) * 2;
    S.py = (e.clientY / innerHeight - 0.5) * 2;
    S.idleSince = performance.now();
    if (!S.dragging) return;
    const dx = e.clientX - S.lastX, dy = e.clientY - S.lastY;
    S.lastX = e.clientX; S.lastY = e.clientY;
    S.moved += Math.abs(dx) + Math.abs(dy);
    S.rotY += dx * 0.45;
    S.rotX = clamp(S.rotX - dy * 0.4, -52, 52);
    if (S.moved > 10) S.autoFlipped = true;
  });
  function endDrag(e) {
    if (!S.dragging) return;
    S.dragging = false;
    card.classList.remove('is-drag');
    S.idleSince = performance.now();
    if (S.moved < 8 && performance.now() - S.downT < 420) {
      toggleFlip(false);
      return;
    }
    const nearest = Math.round(S.rotY / 180) * 180;
    S.targetY = nearest;
  }
  scene.addEventListener('pointerup', endDrag);
  scene.addEventListener('pointercancel', endDrag);
  scene.addEventListener('pointerleave', () => { if (!S.dragging) { S.px = 0; S.py = 0; } });

  addEventListener('keydown', e => {
    if (e.key === 'ArrowLeft') { S.rotY -= 18; S.autoFlipped = true; S.idleSince = performance.now(); }
    else if (e.key === 'ArrowRight') { S.rotY += 18; S.autoFlipped = true; S.idleSince = performance.now(); }
    else if (e.key === ' ' || e.key === 'Enter') { if (document.activeElement === document.body) { e.preventDefault(); toggleFlip(false); } }
  });

  btnFlip.addEventListener('click', () => toggleFlip(false));
  btnReplay.addEventListener('click', () => reset());
  btnEnter.addEventListener('click', () => {
    if (S.leaving) return;
    manual(); S.leaving = true; S.leaveAt = performance.now();
    S.targetY = Math.round(S.rotY / 360) * 360;
    S.idleSince = performance.now();
    flash.classList.add('is-on');
  });
  Lab.setLeaveHandler(r => {
    if (r) reset();
    else { S.leaving = false; S.scale = 1; flash.classList.remove('is-on'); }
  });

  /* ---------------- 背景浮尘 ---------------- */
  const random = rng(303);
  let motes = [];
  function sizeDust() {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    dust.width = Math.round(innerWidth * dpr); dust.height = Math.round(innerHeight * dpr);
    dctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    motes = Array.from({ length: innerWidth < 600 ? 34 : 60 }, () => ({
      x: random() * innerWidth, y: random() * innerHeight, r: 0.6 + random() * 1.8,
      vy: 4 + random() * 10, ph: random() * 6.28, sp: 0.4 + random() * 1.2, a: 0.15 + random() * 0.5,
    }));
  }
  sizeDust();
  addEventListener('resize', sizeDust);

  /* ---------------- 主循环 ---------------- */
  let last = performance.now();
  function frame(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000)); last = now;
    trace(now); const t = now / 1000;
    const idleMs = now - S.idleSince;
    const idle = reduce ? 0 : smooth(clamp((idleMs - 1500) / 1400));

    if (!S.dragging && !S.leaving) {
      // 翻转弹簧
      if(turn===null) S.rotY += (S.targetY - S.rotY) * Math.min(1, dt * 5.2);
      // 悬浮倾斜：指针 + 空闲时的自动摆动
      const swayY = (Math.sin(t * 0.55) * 9 + Math.sin(t * 0.31 + 1) * 4) * idle;
      const swayX = Math.sin(t * 0.43 + 0.6) * 6 * idle;
      const tx = (-S.py * 13) * (1 - idle * 0.55) + swayX;
      S.hoverX += (tx - S.hoverX) * Math.min(1, dt * 3.2);
      S.hoverY += (swayY + S.px*12 - S.hoverY)*Math.min(1,dt*4);
    } else if (S.dragging) {
      S.hoverX += (0 - S.hoverX) * Math.min(1, dt * 10);
      S.hoverY = 0;
    } else if (S.leaving) {
      if(turn===null) S.rotY += (S.targetY - S.rotY) * Math.min(1, dt * 6);
      S.scale = lerp(S.scale, 1.16, Math.min(1, dt * 4.5));
      if (now - S.leaveAt > 620) { S.leaving = false; location.href='../../../../index-extended/index.html'; }
    }

    const ry = S.rotY + (S.dragging || S.leaving ? 0 : S.hoverY);
    const rx = S.rotX + (S.dragging || S.leaving ? 0 : S.hoverX);
    card.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${S.scale.toFixed(3)})`;

    // 正面首次清晰出现 → 标题
    const mod = ((S.rotY % 180) + 180) % 180;
    const flatFront = mod < 24 || mod > 156;
    if (!S.shownFront && frontVisible() && flatFront) {
      S.shownFront = true;
      heroTitle.classList.add('is-on');
      if (!S.leaving) setHint('hint', '轻点翻面 · 拖动旋转 · 移动追光');
    }

    // 全息 / 高光随倾斜变化
    const mod180 = ((S.rotY % 180) + 180) % 180;
    const dev = Math.min(mod180, 180 - mod180); // 0 = 平放，90 = 侧立
    const tilt = clamp(dev / 70, 0, 1) * 0.85 + clamp(Math.abs(rx) / 42, 0, 1) * 0.55;
    const beat = idle > 0.2 ? (0.5 + 0.5 * Math.sin(t * 0.8)) : 0.3;
    const sx = 50 + S.px * 30 + Math.sin(t * 0.5) * 8 * idle;
    const sy = 50 + S.py * 26 + Math.cos(t * 0.4) * 8 * idle;
    frontFace.style.setProperty('--sx', sx.toFixed(1) + '%');
    frontFace.style.setProperty('--sy', sy.toFixed(1) + '%');
    frontFace.style.setProperty('--hx', (sx * 1.25).toFixed(1) + '%');
    frontFace.style.setProperty('--hy', (sy * 1.25).toFixed(1) + '%');
    frontFace.style.setProperty('--gx', (30 + S.px * 26 + Math.sin(t * 0.6) * 10 * idle).toFixed(1) + '%');
    frontFace.style.setProperty('--gy', (18 + S.py * 22).toFixed(1) + '%');
    frontFace.style.setProperty('--sheenO', (0.14 + 0.30 * tilt + 0.10 * beat * idle).toFixed(3));
    frontFace.style.setProperty('--holoO', (0.03 + 0.32 * tilt + 0.07 * beat * idle).toFixed(3));

    // 地面阴影随倾斜缩放
    const shScale = 0.82 + 0.2 * Math.cos((ry * Math.PI) / 180);
    floorShadow.style.transform = `translate(-50%, 132%) scaleX(${shScale.toFixed(3)})`;
    floorShadow.style.opacity = (0.72 + 0.28 * Math.cos((rx * Math.PI) / 180)).toFixed(3);

    // 浮尘
    dctx.clearRect(0, 0, innerWidth, innerHeight);
    for (const m of motes) {
      if (!reduce) { m.y -= m.vy * dt; m.x += Math.sin(t * m.sp + m.ph) * 6 * dt; }
      if (m.y < -8) { m.y = innerHeight + 8; m.x = Math.random() * innerWidth; }
      const a = m.a * (0.55 + 0.45 * Math.sin(t * m.sp * 1.4 + m.ph));
      dctx.fillStyle = `rgba(255, 232, 178, ${Math.max(0, a).toFixed(3)})`;
      dctx.beginPath(); dctx.arc(m.x, m.y, m.r, 0, 7); dctx.fill();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
