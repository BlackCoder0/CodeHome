import { passage } from './passage.js?v=2';
import { traceOriginal, shuffleOriginal } from './original-sketch.js?v=9';
const canvas = document.querySelector('#race-art');
const ctx = canvas.getContext('2d');
const ink = document.createElement('canvas');
ink.width = 1920;
ink.height = 1080;
const pen = ink.getContext('2d');
const replay = document.querySelector('#again');
const pause = document.querySelector('#pause');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const clamp = n => Math.max(0, Math.min(1, n));
const rand = n => Math.abs(Math.sin(n * 784.31 + 4) * 13943) % 1;
let image, sketchSource, sketchData, strokes, drawn = 0;
let w = 0, h = 0, scale = 1, artLeft = 0;
let startedAt = 0, lastFrame = 0, raf = 0, sketchFinishedAt = null;
let finished = false, held = false, paused = reducedMotion.matches;
let speed = 0, clock = 0, wind = 0.5, pointerX = 0.5;

function makeCanvas() {
  const node = document.createElement('canvas');
  node.width = 1920;
  node.height = 1080;
  return node.getContext('2d', { willReadFrequently: true });
}
function loadImage(url) {
  const node = new Image();
  node.src = url;
  return node.decode().then(() => node);
}
const root = document.documentElement;
const intro = document.querySelector('#top');
const page = document.querySelectorAll('.masthead, #content, .skip-link');
let busy = false, mode, drag = null;
function setMode(value) {
  mode = ['comic','sky','moon'].includes(value) ? value : 'comic';
  intro.dataset.mode=mode;
  const url = new URL(location.href);
  url.searchParams.set('mode', mode);
  history.replaceState(null, '', url);
  intro.querySelectorAll('[data-mode]').forEach(b => b.setAttribute('aria-pressed', b.dataset.mode === mode));
  wake();
}
function setVisible(visible){
  root.classList.toggle('in-intro', visible);
  page.forEach(el => el.inert = visible);
}
function buttonState(){
  const name = paused ? '继续动态' : '暂停动态';
  pause.textContent = paused ? '▶' : 'Ⅱ';
  pause.title = name;
  pause.setAttribute('aria-label',name);
}
const query = new URLSearchParams(location.search);
setMode(query.get('mode'));
setVisible(root.classList.contains('in-intro'));
async function prepare() {
  const [mask, source] = await Promise.all([
    loadImage('mask.png?v=7'),
    loadImage('race.webp?v=7')
  ]);
  sketchSource = source;
  const portrait = makeCanvas();
  portrait.drawImage(source, 0, 0);
  const maskCanvas = makeCanvas();
  maskCanvas.drawImage(mask, 0, 0);
  const alpha = maskCanvas.getImageData(0, 0, 1920, 1080).data;
  const pixels = portrait.getImageData(0, 0, 1920, 1080);
  for (let i = 0; i < alpha.length; i += 4) pixels.data[i + 3] = alpha[i];
  portrait.putImageData(pixels, 0, 0);
  image = portrait.canvas;
  printPlate();
  resize();
  intro.classList.add('loaded');
  begin(!paused && query.get('start') !== 'color' && root.classList.contains('in-intro'));
}
function resize() {
  const ratio = Math.min(devicePixelRatio, 2, 2100 / Math.max(innerWidth, innerHeight));
  w = canvas.width = Math.round(innerWidth * ratio);
  h = canvas.height = Math.round(innerHeight * ratio);
  scale = h / 1080;
  artLeft = w / 2 - 986 * scale;
  if (sketchSource && !finished) {
    sketchData = traceOriginal(sketchSource, Math.max(innerWidth,innerHeight*1.6), innerHeight);
    scheduleInk();
    drawn = 0;
    pen.clearRect(0, 0, 1920, 1080);
  }
  if (busy) return;
  if (finished) drawPoster();
  else wake();
}
function wake() { if (image && !raf && !busy && root.classList.contains('in-intro')) raf = requestAnimationFrame(frame); }

let duration=0;
function scheduleInk(){
  const shuffled=shuffleOriginal(sketchData.paths);
  duration=Math.max(8500,Math.ceil(shuffled.length/3)*1000/60)/1.3;
  const total=shuffled.reduce((n,path)=>n+Math.sqrt(path.length),0);
  let cursor=0;
  strokes=[];
  for(const path of shuffled){
    const span=(duration-220)*Math.sqrt(path.length)/total;
    const sweep=Math.min(span+215,48+path.length*4);
    path.forEach((step,i)=>strokes.push({step,time:cursor+sweep*i/path.length}));
    cursor+=span;
  }
  strokes.sort((a,b)=>a.time-b.time);
}
function drawSketch(elapsed){
  pen.lineCap=pen.lineJoin='round';
  while(drawn<strokes.length && strokes[drawn].time<=elapsed){
    const {start,b,end,pressure}=strokes[drawn++].step;
    pen.strokeStyle='rgba(20,23,32,'+(.55+.34*rand(drawn))+')';
    pen.lineWidth=sketchData.lineWidth*pressure;
    pen.beginPath();pen.moveTo(...start);
    pen.quadraticCurveTo(...b,...end);pen.stroke();
    pen.lineWidth*=.37;
    pen.strokeStyle='#29262b55';
    const grain=(rand(drawn+72)-.5)*2;
    pen.beginPath();pen.moveTo(start[0]+grain,start[1]-.7);
    pen.lineTo(end[0]+grain,end[1]-.5);pen.stroke();
  }
  if(mode==='comic'){comic(0);return;}
  fill(0,0,w,h,'white');
  ctx.drawImage(ink,artLeft,0,1920*scale,h);
}
function fill(x, y, width, height, color) {
  ctx.fillStyle = color;
  ctx.fillRect(x, y, width, height);
}
function radialGlow(x, y, radius, color) {
  const gradient = ctx.createRadialGradient(x, y, 0, x, y, radius);
  gradient.addColorStop(0, color);
  gradient.addColorStop(1, color.slice(0, 7) + '00');
  fill(x - radius, y - radius, radius * 2, radius * 2, gradient);
}
const night='#0c182d', paper='#fffaf0';
let manga, dots;
function printPlate(){
  const plate=makeCanvas();
  plate.drawImage(image,0,0);
  const im=plate.getImageData(0,0,1920,1080),d=im.data;
  const palette=[[7,17,32],[18,41,70],[34,88,143],[107,184,230],[204,233,249],[255,252,241]];
  for(let i=0;i<d.length;i+=4){
    const value=(d[i]*.3+d[i+1]*.59+d[i+2]*.11);
    const rgb=palette[value<62?0:value<108?1:value<148?2:value<185?3:value<220?4:5];
    d[i]=rgb[0];d[i+1]=rgb[1];d[i+2]=rgb[2];
  }
  plate.putImageData(im,0,0);
  manga=plate.canvas;
  const dot=document.createElement('canvas');
  dot.width=dot.height=8;
  const dc=dot.getContext('2d');
  dc.fillStyle='#06173175';
  for(const [x,y] of [[2,2],[6,6]]){
    dc.beginPath();dc.arc(x,y,1.2,0,Math.PI*2);dc.fill();
  }
  dots=ctx.createPattern(dot,'repeat');
}
function polygon(points,color){
  ctx.beginPath();
  points.forEach(([x,y])=>ctx.lineTo(x,y));
  ctx.closePath();
  ctx.fillStyle=color;
  ctx.fill();
}
function disc(x,y,r,color){
  ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2);ctx.fillStyle=color;ctx.fill();
}
function comic(t){
  const mobile=w<h*.96;
  const gap=Math.max(4,Math.min(w,h)*.011);
  fill(0,0,w,h,paper);
  const drift=t*((pointerX-.5)*.045+Math.sin(clock*.001)*.009);
  function panel(points,x,y,s,cx,cy,bg,delay){
    ctx.save();
    ctx.translate(gap*1.7,gap*1.7);
    ctx.scale(1-3.4*gap/w,1-3.4*gap/h);
    const border=new Path2D();
    points.forEach(([u,v])=>border.lineTo(u*w,v*h));border.closePath();
    ctx.fillStyle='#fffdf7';ctx.fill(border);
    ctx.save();ctx.clip(border);
    const f=clamp((t-delay)*1.55);
    ctx.globalAlpha=f;
    fill(0,0,w,h,bg);
    ctx.save();ctx.translate(x*w,y*h);
    const len=Math.max(w,h)*1.6;
    for(let i=0;i<172;i++){
      ctx.rotate(2.4);
      const r=h*(.12+.29*rand(i))*(1+.12*Math.sin(clock*.004+i));
      polygon([[r,0],[len,-len*rand(i+63)*.016],[len,2]],i%4?'#ffffffad':night);
    }
    ctx.restore();
    ctx.globalAlpha=1;
    const z=s*h/1080;
    const dx=x*w-cx*z,dy=y*h-cy*z;
    if(f<1)ctx.drawImage(ink,dx,dy,1920*z,1080*z);
    if(f){
      ctx.globalAlpha=f;
      ctx.drawImage(manga,dx,dy,1920*z,1080*z);
      ctx.globalAlpha=f*.66;
      fill(0,0,w,h,dots);
    }
    ctx.restore();
    ctx.strokeStyle='#081323';ctx.lineWidth=gap*.57;ctx.lineJoin='round';ctx.stroke(border);
    ctx.restore();
  }
  if(mobile){
    panel([[0,0],[1,0],[1,.17],[0,.24]],.48+drift,.114,.99,982,405,'#ffe045',0);
    panel([[0,.26],[1,.19],[1,.83],[0,.93]],.49,.51,.79,975,446,'#0989ec',.16);
    panel([[0,.95],[1,.85],[1,1],[0,1]],.63-drift,.938,1.35,928,262,'#ffe045',.34);
  }else{
    panel([[0,0],[.295,0],[.143,1],[0,1]],.21+drift,.46,2.24,687,326,'#ffcf32',0);
    panel([[.311,0],[.831,0],[.683,1],[.16,1]],.501,.39,1.06,982,410,'#0989ec',.16);
    panel([[.847,0],[1,0],[1,1],[.699,1]],.866-drift,.50,3.28,1032,397,'#ffe045',.34);
  }
}
function skyScene(){
  const sky=ctx.createLinearGradient(0,0,0,h);
  ['#347ada','#74cefa','#fee5c3','#ff9783'].forEach((col,i)=>sky.addColorStop(i/3,col));
  fill(0,0,w,h,sky);
  const x=w*(.74+.06*pointerX);
  radialGlow(x,h*.32,h*.43,'#fff4bbbd');
  disc(x,h*.32,.112*h,'#ffffef');
  for(let k=0;k<3;k++){
    const shade=['#fffdf1','#ffdfcd','#fdb7b1'][k];
    for(let i=0;i<46;i++){
      const px=((rand(i+80*k)+clock*.000009*(1+k))%1*1.8-.4)*w;
      const py=h*(.45+.14*k+.17*rand(i+27)+.22*Math.sin(px/w*3.14));
      const r=h*(.042+.104*rand(i+120));
      disc(px,py,r,shade);
      fill(px-r,py,2*r,h,shade);
    }
  }
  for(let i=0;i<12;i++){
    const z=i%3+1;
    const u=(rand(i)+clock*.000033*z)%1;
    ctx.save();
    ctx.translate((u*1.4-.2)*w,h*(rand(i+69)*.94+.14-.34*u+.06*Math.sin(u*6+i)));
    ctx.rotate(-.21+.18*Math.cos(u*6+i)+(pointerX-.5)*.32);
    const size=h*(i===0?.14:.018*z);
    ctx.scale(size,size);
    polygon([[0,0],[-1,-.35],[-.74,0],[-.62,.39]],'#fffdf4');
    polygon([[0,0],[-.74,0],[-.62,.39]],'#5493d4');
    polygon([[0,0],[-.69,.15],[-.4,.38]],'#d3eeff');
    ctx.restore();
  }
}
function orbit(front){
  const x=w*.5+(pointerX-.5)*w*.08,y=h*.44;
  if(!front){
    fill(0,0,w,h,'#060c24');
    radialGlow(x,y,h*.89,'#25398ffe');
    for(let i=0;i<360;i++){
      const sx=(rand(i)*w+clock*.004*(1+i%3))%w,sy=h*rand(i+78);
      const r=(1.2+Math.sin(clock*.002+i))*h*.00084;
      disc(sx,sy,r,'#dceaff');
      if(i%41===0){fill(sx-5*r,sy,10*r,1,'white');fill(sx,sy-5*r,1,10*r,'white');}
    }
    radialGlow(x,y,h*.65,'#98eaff');
    disc(x,y,h*.389,'#d1faff');
    disc(x-h*.007,y+h*.006,h*.381,'#101936');
  }
  ctx.save();
  ctx.translate(x,y);
  ctx.rotate(-.34+.14*(pointerX-.5)+.05*Math.sin(clock*.00047));
  for(let i=0;i<5;i++){
    const a=h*(.58+i*.078),b=h*(.16+i*.031);
    ctx.beginPath();ctx.ellipse(0,0,a,b,0,front?0:Math.PI,front?Math.PI:Math.PI*2);
    ctx.strokeStyle=i===1?'#a1f9ffad':'#87bcff50';ctx.lineWidth=i===1?2:1;ctx.stroke();
    for(let j=0;j<9;j++){
      const phi=(clock*.00023*(1+i*.13)+j*.698+i)%(Math.PI*2);
      if((phi<Math.PI)!==front)continue;
      const px=a*Math.cos(phi),py=b*Math.sin(phi);
      const size=h*(j===1?.011:.0025);
      radialGlow(px,py,size*4,'#61d7ffba');
      disc(px,py,size,j===1?'#ffe5bd':'#e4ffff');
    }
  }
  ctx.restore();
}
function drawPoster(){
  if(mode==='comic'){comic(1);return;}
  if(mode==='sky')skyScene();else orbit(false);
  ctx.drawImage(image,artLeft,0,1920*scale,h);
  if(mode==='moon'){
    fill(0,0,w,h,'#08164746');
    orbit(true);
  }else{
    const glow=ctx.createLinearGradient(0,.72*h,0,h);
    glow.addColorStop(0,'#fff5e000');glow.addColorStop(1,'#ffccb8b0');
    fill(0,.72*h,w,.28*h,glow);
  }
  ctx.save();
  ctx.translate(artLeft,0);ctx.scale(scale,scale);
  ctx.clip(new Path2D('M816 288 Q885 180 1076 214 Q1100 250 1080 277 Q1024 320 920 285 L853 358 L815 352Z'));
  const flare=810+pointerX*280+Math.sin(clock*.0012)*55;
  radialGlow(flare,264,127,mode==='sky'?'#ffdda2ed':'#7accffef');
  ctx.transform(1,0,-.5,1,140,0);
  fill(flare,160,10,240,'#fffefa');
  ctx.restore();
}
function frame(now) {
  raf = 0;
  if (busy || !root.classList.contains('in-intro')) return;
  const elapsedFrame = Math.min(50, now - lastFrame);
  lastFrame = now;
  speed += ((held ? 1 : 0) - speed) * 0.08;
  if (!paused) clock += elapsedFrame * (1 + speed * 4);
  if (!finished) {
    const elapsed = now - startedAt;
    drawSketch(elapsed);
    if (elapsed>=duration) sketchFinishedAt ??= now;
    const transition = sketchFinishedAt === null ? 0 : clamp((now - sketchFinishedAt - 500) / 1900);
    if(mode==='comic' && transition>0) comic(transition);
    else if (transition > 0) {
      // Keep the character registered with the sketch as colour develops.
      ctx.save();
      ctx.globalAlpha = Math.min(1, transition*2.6);
      ctx.drawImage(image, artLeft, 0, 1920*scale, h);
      ctx.restore();
      const t = clamp((transition-.12)/.88);
      const edge = (w+h*.32+w*.26)*t*t*(3-2*t) - w*.13;
      ctx.save();
      ctx.beginPath();
      for (let i=0; i<9; i++) {
        const y = h*i/9, bottom = h*(i+1)/9+1;
        const x = edge + (rand(i)-.5)*w*.15;
        ctx.moveTo(0,y);
        ctx.lineTo(x-.32*y,y);
        ctx.lineTo(x-.32*bottom,bottom);
        ctx.lineTo(0,bottom);
        ctx.closePath();
      }
      ctx.clip();
      drawPoster();
      ctx.restore();
      ctx.save();
      ctx.transform(1,0,-.32,1,0,0);
      for (let i=0;i<9;i++) {
        const x = edge + (rand(i)-.5)*w*.15;
        const light = ctx.createLinearGradient(x-w*.08,0,x+w*.04,0);
        light.addColorStop(0,'#bfeaff00');
        light.addColorStop(.66,'#d6f4ffc0');
        light.addColorStop(1,'#ffffff00');
        fill(x-w*.08,i*h/9,w*.12,h/9+1,light);
      }
      ctx.restore();
    }
    if (transition === 1) {
      finished = true;
      document.body.classList.add('ready');
    }
  } else drawPoster();
  if (!finished || !paused) wake();
}
function begin(animate = true) {
  startedAt = performance.now();
  sketchFinishedAt = null;
  drawn = 0;
  finished = !animate;
  held = false;
  speed = 0;
  pen.clearRect(0, 0, ink.width, ink.height);
  document.body.classList.toggle('ready', finished);
  buttonState();
  wake();
}
function setPointer(event) {
  pointerX = event.clientX / innerWidth;
  wind = pointerX;
  wake();
}
function skip(){
  if(!image || busy) return;
  finished=true;
  document.body.classList.add('ready');
  drawPoster();
}
function go(id='about',reverse=false,preview=null){
  if((busy && !preview) || !image) return;
  if(!finished){skip();return;}
  busy=true;
  held=false;
  drag=null;
  intro.classList.add('busy');
  const hash=reverse?'#top':'#'+id;
  if(location.hash!==hash) history.pushState(null,'',hash);
  if(reverse){
    setVisible(true);
    drawPoster();
  }else window.navigateSite(hash,true);
  function done(){
    busy=false;
    intro.classList.remove('busy');
    setVisible(reverse);
    if(reverse){
      window.scrollTo({top:0,behavior:'instant'});
      drawPoster();
      replay.focus({preventScroll:true});
      wake();
    }else{
      window.navigateSite(hash,true);
      const target=document.getElementById(id);
      target.tabIndex=-1;
      target.focus({preventScroll:true});
    }
  }
  if(reducedMotion.matches) done();
  else {
    const fx=preview?.fx || passage(canvas,mode,pointerX);
    fx.settle(preview?.amount ?? (reverse ? 1 : 0), reverse ? 0 : 1, done);
  }
}
intro.querySelectorAll('[data-mode]').forEach(b=>b.onclick=()=>setMode(b.dataset.mode));
intro.querySelectorAll('[data-go]').forEach(b=>b.onclick=()=>go(b.dataset.go));
canvas.addEventListener('pointerdown', e=>{
  if(!image || busy || drag)return;
  if(!finished){skip();return;}
  canvas.setPointerCapture(e.pointerId);
  setPointer(e);
  drag={x:e.clientX,y:e.clientY,time:performance.now()};
  held=true;
});
canvas.addEventListener('pointermove',e=>{
  if(!busy)setPointer(e);
  if(!drag || reducedMotion.matches)return;
  const distance=mode==='comic'?Math.max(drag.y-e.clientY,drag.x-e.clientX):drag.y-e.clientY;
  if(!drag.fx && distance>14){
    busy=true;
    held=false;
    intro.classList.add('busy');
    window.navigateSite('#about',true);
    drag.fx=passage(canvas,mode,pointerX);
  }
  if(drag.fx){
    drag.amount=clamp((distance-14)/Math.max(130,Math.min(innerHeight*.53,drag.y*.85)));
    drag.fx.paintAt(drag.amount);
  }
});
function release(e){
  held=false;
  if(!drag)return;
  const start=drag;
  drag=null;
  const cancel=e.type==='pointercancel';
  const dy=mode==='comic'?Math.max(start.y-e.clientY,start.x-e.clientX):start.y-e.clientY;
  const elapsed=performance.now()-start.time;
  if(start.fx){
    if(!cancel && (start.amount>.36 || (dy>45 && elapsed<400)))go('about',false,start);
    else start.fx.settle(start.amount,0,()=>{
      busy=false;
      intro.classList.remove('busy');
      drawPoster();
      wake();
    });
  }else if(!cancel && (dy>45 || (Math.hypot(start.x-e.clientX,dy)<10 && elapsed<400)))go();
}
canvas.addEventListener('pointerup',release);
canvas.addEventListener('pointercancel',release);
intro.addEventListener('wheel',e=>{
  if(e.ctrlKey)return;
  e.preventDefault();
  if(finished && !busy && e.deltaY>5)go();
},{passive:false});
addEventListener('keydown',e=>{
  if(!root.classList.contains('in-intro') || busy || e.altKey || e.ctrlKey || e.metaKey)return;
  if(['ArrowDown','PageDown','Enter',' '].includes(e.key) && !e.target.closest('button')){
    e.preventDefault();if(!e.repeat)go();
  }
  if(e.key==='Escape' && !finished)skip();
  if(['1','2','3'].includes(e.key))setMode(['comic','sky','moon'][Number(e.key)-1]);
});
document.addEventListener('click',e=>{
  if(e.target.closest('a[href="#top"]') && !e.ctrlKey && !e.metaKey && image){
    e.preventDefault();
    e.stopPropagation();
    go('about',true);
  }
},true);
addEventListener('popstate',()=>{
  if(!image)return;
  const back=!location.hash || location.hash==='#top';
  setVisible(back);
  if(back)skip();
  wake();
});
window.addEventListener('resize',resize);
replay.onclick=()=>{if(!busy){finished=false;resize();begin(true);}};
pause.onclick=()=>{paused=!paused;buttonState();wake();};
reducedMotion.onchange=e=>{paused=e.matches;if(paused)skip();buttonState();wake();};
prepare().catch(error=>{
  console.error(error);
  setVisible(false);
});
