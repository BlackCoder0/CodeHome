import { createAsciiRenderer } from './renderer.js';

const canvas=document.querySelector('#fieldCanvas'),pause=document.querySelector('#pause');
const compare=document.querySelector('#compare'),original=document.querySelector('#original');
const motion=matchMedia('(prefers-reduced-motion: reduce)');
const orbit={x:0,y:0},target={x:0,y:0};
let view,frame=0,last=0,time=0,frames=0,paused=false,comparing=false,dragging=false,scan=-100,ready=false;
let dragX=0,dragY=0;
function wake(){if(!frame&&!document.hidden&&!comparing&&ready)frame=requestAnimationFrame(draw);}
function stop(){cancelAnimationFrame(frame);frame=0;last=0;}
function draw(now){
  frame=0;if(document.hidden||comparing||!ready)return;
  if(last&&now-last<1000/30-2){wake();return;}
  const dt=last?Math.min((now-last)/1000,.06):1/30;last=now;
  const moving=!paused&&!motion.matches;
  if(moving){time+=dt;if(scan>-100){scan+=dt*9;if(scan>35)scan=-100;}}
  const damping=motion.matches?1:1-Math.exp(-dt*9);
  orbit.x+=(target.x-orbit.x)*damping;orbit.y+=(target.y-orbit.y)*damping;
  view.render(time,orbit,scan);frames++;
  if(moving||Math.abs(target.x-orbit.x)+Math.abs(target.y-orbit.y)>.001)wake();
}
function reset(){target.x=target.y=orbit.x=orbit.y=0;scan=-100;wake();}
function sync(){pause.textContent=motion.matches?'静态预览':paused?'继续':'暂停';pause.disabled=comparing||motion.matches;pause.setAttribute('aria-pressed',String(paused));}
function comparison(on){comparing=on;dragging=false;stop();document.body.classList.toggle('comparing',on);original.hidden=!on;compare.textContent=on?'返回 ASCII':'原版对照';compare.setAttribute('aria-pressed',String(on));if(on)original.src='./source/previous.html';else{original.removeAttribute('src');wake();}sync();}
canvas.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.button!==0)return;dragging=true;dragX=e.clientX;dragY=e.clientY;canvas.setPointerCapture(e.pointerId);});
canvas.addEventListener('pointermove',e=>{if(!dragging)return;target.x=Math.max(-1,Math.min(1,target.x+(e.clientX-dragX)/260));target.y=Math.max(-1,Math.min(1,target.y+(e.clientY-dragY)/260));dragX=e.clientX;dragY=e.clientY;wake();});
for(const name of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(name,()=>{dragging=false;});
canvas.addEventListener('dblclick',reset);
canvas.addEventListener('keydown',e=>{
  if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Enter','Home'].includes(e.key))e.preventDefault();
  if(e.key==='ArrowLeft')target.x=Math.max(-1,target.x-.15);
  if(e.key==='ArrowRight')target.x=Math.min(1,target.x+.15);
  if(e.key==='ArrowUp')target.y=Math.max(-1,target.y-.15);
  if(e.key==='ArrowDown')target.y=Math.min(1,target.y+.15);
  if(e.key==='Enter')scan=motion.matches?8:0;
  if(e.key==='Home')reset();wake();
});
pause.addEventListener('click',()=>{paused=!paused;stop();sync();wake();});
compare.addEventListener('click',()=>comparison(!comparing));
window.addEventListener('keydown',e=>{if(e.key==='Escape'){if(comparing)comparison(false);else reset();}});
window.addEventListener('blur',()=>{dragging=false;});
document.addEventListener('visibilitychange',()=>{stop();dragging=false;if(!document.hidden)wake();});
motion.addEventListener('change',()=>{stop();scan=-100;sync();wake();});
window.addEventListener('resize',()=>{if(view){view.resize(innerWidth,innerHeight);wake();}});
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();stop();ready=false;document.querySelector('.subtitle').textContent='图形上下文已中断，请刷新页面恢复。';});
window.contactField={getState:()=>({ready,frames,paused,comparing,reducedMotion:motion.matches,rendering:!!frame,dragging,orbit:{...orbit},scan,width:innerWidth,height:innerHeight}),inspectGlyphs:()=>view.inspect()};
sync();
try{view=await createAsciiRenderer(canvas);view.resize(innerWidth,innerHeight);ready=true;document.body.classList.add('ready');wake();}
catch(error){console.error(error);document.querySelector('.subtitle').textContent='ASCII 初始化失败：请使用本地服务打开，并确认浏览器支持 WebGL 2。';pause.disabled=compare.disabled=true;}
