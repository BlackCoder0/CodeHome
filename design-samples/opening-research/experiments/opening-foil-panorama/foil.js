(() => {
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;
  const smooth = t => t * t * (3 - 2 * t);
  const easeOut = t => 1 - Math.pow(1 - t, 3);
  const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isPortrait = () => innerHeight > innerWidth * 1.08;

  function rng(seed) {
    let s = seed >>> 0;
    return () => {
      s = (s + 0x6D2B79F5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const scene = document.getElementById('scene');
  const card = document.getElementById('card');
  const frontFace = card;
  const floorShadow = document.getElementById('floorShadow');
  const dust = document.getElementById('dust');
  const dctx = dust.getContext('2d');
  const btnFlip = document.getElementById('btn-flip');
  const btnReplay = document.getElementById('btn-replay');
  const reduce=reduceMotion()
  const canvas=document.querySelector('.ink'), pen=canvas.getContext('2d')
  const buttons=[...document.querySelectorAll('nav button')]
  const modes=['infinite','peel','fold']
  let mode=0,epoch=0,drawn=false
  const paths=strokes.map((points,i)=>{
    const path=new Path2D()
    path.moveTo(points[0],points[1])
    let length=0
    for(let j=2;j<points.length;j+=2){
      length+=Math.hypot(points[j]-points[j-2],points[j+1]-points[j-1])
      path.lineTo(points[j],points[j+1])
    }
    return {path,length,start:3.22*i/strokes.length,duration:.13+length*.0012}
  })
  function layout(){
    const w=innerWidth,h=innerHeight
    const narrow=w/h<.85
    const width=w*[1.04,narrow?.98:1.02,.92][mode]
    const height=h*[1.04,narrow?.72:.95,.79][mode]
    card.style.setProperty('--w',width+'px')
    card.style.setProperty('--h',height+'px')
    const d=Math.min(devicePixelRatio,2,2300/Math.max(width,height))
    canvas.width=Math.round(width*d);canvas.height=Math.round(height*d)
    const scale=Math.max(canvas.width/1920,canvas.height/1080)
    pen.setTransform(scale,0,0,scale,(canvas.width-1920*scale)/2,(canvas.height-1080*scale)/2)
    drawn=false
  }
  function trace(now){
    const t=reduce||S.autoFlipped?6:(now-epoch)*.001
    document.body.classList.toggle('drawing',t<3.85)
    if(drawn)return
    pen.clearRect(0,0,1920,1080)
    pen.lineCap=pen.lineJoin='round'
    pen.strokeStyle=document.body.classList.contains('white')?'#1c2027':'#fffefa'
    let n=0
    for(const p of paths){
      if(t<p.start)break
      const amount=clamp((t-p.start)/p.duration)
      pen.setLineDash(amount===1?[]:[amount*p.length,p.length+1])
      pen.lineWidth=1.25+.7*Math.abs(Math.sin(++n*734.31))
      pen.globalAlpha=.78+.22*Math.abs(Math.sin(n*13.1))
      pen.stroke(p.path)
    }
    drawn=t>=4.1
  }
  function choose(i){
    mode=i;document.body.dataset.mode=i
    buttons.forEach((b,j)=>b.setAttribute('aria-pressed',i===j))
    history.replaceState(null,'','#'+modes[i])
    layout();reset()
  }
  buttons.forEach((b,i)=>b.onclick=()=>choose(i))
  document.querySelector('#tone').onclick=function(){
    const white=document.body.classList.toggle('white')
    this.textContent=white?'灰纸白线':'白纸黑线'
    drawn=false
    if(frontVisible())goBack()
  }
  document.querySelector('#hide').onclick=()=>document.body.classList.add('clean')
  document.querySelector('#restore').onclick=()=>document.body.classList.remove('clean')
  addEventListener('keydown',e=>{
    if(e.key==='Escape')document.body.classList.remove('clean')
    if(['1','2','3'].includes(e.key))choose(Number(e.key)-1)
  })
  addEventListener('resize',layout)
  const S = {
    rotX: 0, rotY: 180, targetY: 180, hoverX: 0, hoverY: 0,
    px: 0, py: 0, dragging: false, moved: 0, downT: 0, lastX: 0, lastY: 0, downX: 0, downY: 0,
    idleSince: performance.now(), autoFlipped: false, shownFront: false,
    leaving: false, leaveAt: 0, scale: 1,
  };

  const frontVisible = () => { const m = ((S.rotY % 360) + 360) % 360; return m < 90 || m > 270; };

  function goFront() { S.targetY = Math.round(S.rotY / 360) * 360; }
  function goBack() { S.targetY = Math.round((S.rotY - 180) / 360) * 360 + 180; }
  function toggleFlip(auto) {
    if (frontVisible()) goBack(); else { goFront(); if (!auto) S.autoFlipped = true; }
  }

  function reset(keepFront) {
    S.rotX = 0; S.rotY = 180; S.targetY = 180; S.hoverX = 0; S.hoverY = 0;
    S.dragging = false; S.leaving = false; S.scale = 1;
    S.autoFlipped = false; S.shownFront = false; S.idleSince = performance.now();
    epoch=performance.now();drawn=false;

    card.classList.remove('is-drag');
  }
  /* ---------------- 指针交互 ---------------- */
  scene.addEventListener('pointerdown', e => {
    S.dragging = true; S.moved = 0; S.downT = performance.now();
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
    if (e.type === "pointerup" && S.moved < 8 && performance.now() - S.downT < 420) {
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
    trace(now);
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000)); last = now;
    const t = now / 1000;
    const idleMs = now - S.idleSince;
    const idle = reduce ? 0 : smooth(clamp((idleMs - 1500) / 1400));

    if (!S.dragging && !S.leaving) {
      // 翻转弹簧
      S.rotY += (S.targetY - S.rotY) * Math.min(1, dt * 5.2);
      // 悬浮倾斜：指针 + 空闲时的自动摆动
      const swayY = (Math.sin(t * 0.55) * 9 + Math.sin(t * 0.31 + 1) * 4) * idle;
      const swayX = Math.sin(t * 0.43 + 0.6) * 6 * idle;
      const tx = (-S.py * 13) * (1 - idle * 0.55) + swayX;
      S.hoverX += (tx - S.hoverX) * Math.min(1, dt * 3.2);
      S.hoverY = swayY;
      // 长时间不碰：自己从原稿翻到彩色正面
      if (!S.autoFlipped && !frontVisible() && idleMs > 4200) {
        S.autoFlipped = true; goFront();
      }
    } else if (S.dragging) {
      S.hoverX += (0 - S.hoverX) * Math.min(1, dt * 10);
      S.hoverY = 0;
    }

    const ry = S.rotY + (S.dragging || S.leaving ? 0 : S.hoverY);
    const rx = S.rotX + (S.dragging || S.leaving ? 0 : S.hoverX);
    card.style.transform = `rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) scale(${S.scale.toFixed(3)})`;

    document.body.classList.toggle('color',frontVisible())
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
  choose(Math.max(0,modes.indexOf(location.hash.slice(1))))
  requestAnimationFrame(frame);
})();
