import {traceOriginal,shuffleOriginal} from './original-sketch.js';
const $=s=>document.querySelector(s);
const host=$('#top'),book=$('#board'),cover=$('#cover'),g=cover.getContext('2d');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const modes=['bloom','moon','spring'];
const query=new URLSearchParams(location.search);
let scene=modes.includes(query.get('mode'))?query.get('mode'):'bloom';
const paper='#fff9e9',black='#0c1123',tau=2*Math.PI;
const rand=i=>Math.abs(Math.sin(i*15.343+1.23)*7614)%1;
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=x=>clamp(x)**2*(3-2*clamp(x));
let W,H,S,L,t=0,mx=.5,my=.5,px=.5,py=.5,press=0,down,paused=reduce.matches,turning=false;
let visible=document.documentElement.classList.contains('in-intro'),drawn=0,plan=[],begin=0,colour=0,ready=false;
function layer(w=1920,h=1080){
 const node=document.createElement('canvas');node.width=w;node.height=h;return node.getContext('2d');
}
const line=layer(),prints={},flowers=new Map();
const source=new Image(),mask=new Image();
function prepare(key){
 if(prints[key])return;
 const plate=layer(),a=layer();
 plate.drawImage(source,0,0);a.drawImage(mask,0,0);
 const im=plate.getImageData(0,0,1920,1080),d=im.data,m=a.getImageData(0,0,1920,1080).data;
 const grey=new Float32Array(d.length/4);
 for(let i=0;i<grey.length;i++)grey[i]=.3*d[4*i]+.59*d[4*i+1]+.11*d[4*i+2];
 for(let i=0;i<grey.length;i++){
  const j=4*i;
  d[j+3]=m[j];
  if(!m[j])continue;
  const x=i%1920,y=i/1920|0,v=grey[i];
  // Thin contour ink and a separate, diagonal screen for shadows.
  const diff=Math.max(Math.abs(grey[i-1]-grey[i+1]),Math.abs(grey[i-1920]-grey[i+1920]))||0;
  const local=(grey[i-3]+grey[i+3]+grey[i-5760]+grey[i+5760])/4-v||0;
  const edge=clamp(Math.max(diff/64,local/29)-.115);
  const boundary=m[j-8]<90||m[j+8]<90||m[j-15360]<90||m[j+15360]<90;
  const ink=Math.max(edge,boundary?.72:0);
  const screen=Math.cos((x+y)*.77)+Math.cos((x-y)*.77);
  if(key==='spring'){
   const wash=Math.sin(x*.025+y*.013)*4+Math.cos(y*.054)*2;
   const tone=[22+v*1.04+19*Math.sin(y*.007),13+v*.99,40+v*.99+16*Math.sin(x*.01)];
   for(let c=0;c<3;c++)d[j+c]=(tone[c]*.64+d[j+c]*.36+wash)*(1-.68*ink)+[57,23,29][c]*ink;
  }else{
   const darkness=clamp((178-v)/112);
   const dot=clamp((screen-1.94+darkness*1.83)*3);
   const base=255-darkness*31-dot*106-167*clamp((84-v)/35);
   const luma=Math.max(26,base*(1-ink)+ink*20);
   d[j]=d[j+1]=d[j+2]=luma;
  }
 }
 plate.putImageData(im,0,0);
 // Retain the gaze and the asymmetric glints in the commissioned portrait.
 for(const [x,y,rx,ry,angle] of [[925,413,11,14,-.52],[1050,395,15,17,.19]]){
  plate.save();plate.translate(x,y);plate.rotate(angle);
  const iris=plate.createLinearGradient(0,-ry,0,ry);
  iris.addColorStop(0,key==='spring'?'#392338':'#15151a');
  iris.addColorStop(.6,key==='spring'?'#59477a':'#414048');
  iris.addColorStop(1,key==='spring'?'#91b3da':'#98979c');
  plate.fillStyle=iris;plate.beginPath();plate.ellipse(0,0,rx,ry,0,0,tau);plate.fill();
  plate.fillStyle='#fff';
  for(const [dx,dy,r] of [[-.19,-.68,.37],[.44,.35,.15],[-.55,.61,.09]]){
   plate.beginPath();plate.arc(dx*rx,dy*ry,rx*r,0,tau);plate.fill();
  }
  plate.restore();
 }
 prints[key]=plate.canvas;
}
function rect(x,y,w,h,col){g.fillStyle=col;g.fillRect(x,y,w,h)}
function oval(x,y,r,col,b=r){g.beginPath();g.ellipse(x,y,r,b,0,0,tau);g.fillStyle=col;g.fill()}
function shape(pts,col,width=0){
 g.beginPath();for(const [x,y] of pts)g.lineTo(x,y);g.closePath();
 g.fillStyle=col;g.fill();if(width){g.strokeStyle=black;g.lineWidth=width;g.stroke()}
}
function star(x,y,r,n,col,rot=0,ratio=.26,stroke=0){
 const pts=[];for(let i=0;i<n*2;i++){
  const a=rot+i*Math.PI/n,s=i%2?r*ratio:r;pts.push([x+s*Math.cos(a),y+s*Math.sin(a)]);
 }shape(pts,col,stroke);
}
function stroke(path,col,width=1){
 g.lineWidth=width;g.strokeStyle=col;g.stroke(path);
}
const petal=new Path2D('M0 0 C-9 -6 -37 -15 -33 -43 Q-30 -61 -8 -62 L0 -53 L8 -63 Q34 -62 32 -39 C29 -19 13 -7 0 0Z');
const vein=new Path2D('M0 -3 Q-15 -24 -11 -37 M1 -7 Q10 -17 12 -33 M0 -5 L-1 -24');
const white='#fff',charcoal='#353239';
function flower(x,y,r,spin,colourful,bud=1){
 const id=String(colourful)+bud+Math.round(r/18);
 if(!flowers.has(id)){
  const c=layer(160,160);
  stamp(c,80,80,68,id.length,colourful,bud);
  flowers.set(id,c.canvas);
 }
 g.save();g.translate(x,y);g.rotate(spin);g.drawImage(flowers.get(id),-r*1.18,-r*1.18,2.36*r,2.36*r);g.restore();
}
function stamp(g,x,y,r,spin,colourful,bud){
 function stroke(p,col,w){g.lineWidth=w;g.strokeStyle=col;g.stroke(p)}
 function oval(x,y,r,col){g.beginPath();g.arc(x,y,r,0,tau);g.fillStyle=col;g.fill()}
 g.save();g.translate(x,y);g.rotate(spin);g.scale(r/60,r/60);
 const outline=colourful?'#a55368':charcoal;
 const grad=g.createRadialGradient(0,0,1,0,0,65);
 grad.addColorStop(0,colourful?'#d94168':'#a3a0a4');
 grad.addColorStop(.38,colourful?'#ffa0b2':'#eee');
 grad.addColorStop(.9,colourful?'#fff5ed':white);
 grad.addColorStop(1,colourful?'#ffdee6':white);
 for(let i=0;i<5;i++){
  g.rotate(tau/5);g.save();g.scale(bud,.93+.12*Math.sin(i+spin));
  g.fillStyle=grad;g.fill(petal);stroke(petal,outline,1.2);stroke(vein,outline+'88',.75);g.restore();
 }
 for(let i=0;i<15;i++){
  g.rotate(2.4);const length=10+rand(i)*12;
  const stem=new Path2D();stem.moveTo(0,0);stem.quadraticCurveTo(2,-7,4,-length);
  stroke(stem,outline,.85);oval(4,-length,1.65,colourful?'#ffd746':outline);
 }
 g.restore();
}
function branches(front){
 const color=scene==='spring';
 for(const side of [0,1]){
  g.save();
  g.translate(side?W:0,side?H:0);if(side)g.rotate(Math.PI);
  const span=Math.min(W*.41,H*.78);
  const sway=.013*Math.sin(t*.85+side)+(px-.5)*.043;
  g.rotate(sway);
  for(let branch=0;branch<3;branch++){
   if((branch===1)!==front)continue;
   const len=span*[1,.48,.7][branch];
   const start=H*[.36,.71,.22][branch],end=H*[.038,.39,-.08][branch];
   const curve=u=>start+(end-start)*u-.052*H*Math.sin(u*3.1)+.006*H*Math.sin(u*17+branch);
   const stem=new Path2D();
   for(let j=0;j<=32;j++)stem.lineTo(len*j/32,curve(j/32));
   stroke(stem,color?'#966641':'#56525a',H*.0022);
   for(let j=0;j<13;j++){
    const seed=j+branch*60+side*100,u=j===12?1:rand(seed)*.94;
    const sign=j%2?1:-1;
    const r=H*(.012+.043*rand(seed+71))*(1.12-.43*u);
    const x=len*u,y=curve(u)+sign*r*.98;
    const twig=new Path2D();twig.moveTo(x-r*.7,curve(u));twig.lineTo(x,y);
    stroke(twig,color?'#97704a':'#45414d',.9);
    flower(x,y,r*(1+.1*Math.sin(t+seed)+.26*press),seed+.065*Math.sin(t+seed),color,j%4?1:.63);
   }
  }
  g.restore();
 }
}
function bubbles(){
 for(let i=0;i<22;i++){
  const x=rand(i)*W,y=rand(99+i)*H+H*.026*Math.sin(i+t*.48);
  const r=H*(.014+rand(120+i)*.069);
  const glow=g.createRadialGradient(x,y,0,x,y,r*1.38);
  glow.addColorStop(0,white);glow.addColorStop(.68,'#ffffffdd');
  glow.addColorStop(.73,scene==='spring'?'#ffedddd9':'#77738127');glow.addColorStop(1,'#ffffff00');
  oval(x,y,r*1.38,glow);
 }
}
function moonlight(){
 const grad=g.createLinearGradient(0,0,0,H);
 grad.addColorStop(0,'#131318');grad.addColorStop(.74,'#414148');grad.addColorStop(1,'#c4c4ca');
 rect(0,0,W,H,grad);
 const moonX=W*.186+(px-.5)*W*.08,moonY=H*.24;
 for(let i=0;i<640;i++){
  const x=rand(i)*W,y=rand(i+130)*H;
  oval(x,y,H*.0015*(.84+.6*Math.sin(i+t)),white);
 }
 g.save();g.translate(moonX,moonY);g.rotate(-.64+.24*px);
 const r=Math.min(H*.134,W*.16)*(1+.2*press);
 g.beginPath();g.arc(0,0,r,0,tau);g.clip();g.fillStyle=white;
 g.beginPath();g.arc(0,0,r+1,0,tau);g.moveTo(1.22*r,-.14*r);g.arc(.31*r,-.14*r,.91*r,0,tau);g.fill('evenodd');g.restore();
 for(let i=0;i<65;i++){
  const x=i*W/64,y=H*(.81+.16*rand(i));
  rect(x,y,W/64+1,H,'#15151b');
  for(let j=0;j<13;j++)rect(x+W*.012*rand(i*13+j),y+rand(i+j*41)*H*.2,1.6,1.5,white);
 }
 g.save();g.translate(W*.84,H*.94);g.scale(H/720,H/720);
 shape([[-59,0],[-21,-92],[-8,-172],[0,-319],[9,-172],[21,-92],[59,0]],'#16161b');
 for(let i=0;i<13;i++){
  const y=-15-i*15,a=48*Math.exp(y*.011);
  stroke(new Path2D('M'+(-a)+' '+y+'l'+(a*2)+' -14 M'+a+' '+y+'l'+(-a*2)+' -14'),'#fff9',1);
 }
 for(const [y,b] of [[-114,25],[-199,12],[-289,3]])rect(-b,y,2*b,4,white);
 g.restore();
}
function filigree(){
 const x=W*.5,y=H*.48,r=Math.min(H*.45,W*.44);
 g.save();g.translate(x,y);g.rotate(t*.032+px*.17);
 for(const k of [.93,1,1.03,1.18]){
  g.beginPath();g.arc(0,0,r*k,0,tau);g.strokeStyle='#bd853c';g.lineWidth=k===1?2:1;g.stroke();
 }
 for(let i=0;i<48;i++){
  g.rotate(tau/48);
  star(0,r*1.1,r*(i%4?.024:.071),4,'#fff6d3',0,.28);
  stroke(new Path2D('M0 '+r+'q'+(r*.11)+' '+(r*.1)+' 0 '+(r*.18)+'q'+(-r*.11)+' '+(-r*.08)+' 0 '+(-r*.18)),'#bd853c',.95);
 }
 g.restore();
}
function drift(){
 const color=scene==='spring',night=scene==='moon';
 for(let i=0;i<52;i++){
  const u=(rand(i)+t*(.021+.03*rand(i+42)))%1;
  let x=W*((rand(i+32)+u*.42+.042*Math.sin(7*u+i))%1),y=H*(u*1.2-.1);
  const dx=x-W*px,dy=y-H*py,k=clamp(1-Math.hypot(dx,dy)/(.32*H));
  x+=k*(dx*(.8+press)-dy*press*2);y+=k*(dy*(.8+press)+dx*press*2);
  if(Math.abs(x-W*.5)<H*.19&&y>H*.09&&y<H*.5)continue;
  g.save();g.translate(x,y);g.rotate(i+u*5);
  const s=H*(.00009+.00032*rand(i+36));
  g.scale(s*(.55+.45*Math.sin(i+u*8)),s);
  g.fillStyle=color?'#ffcedc':'#fff';g.fill(petal);stroke(petal,night?'#ddd':color?'#ac4767':'#504f54',.65/s);g.restore();
 }
 for(let i=0;i<25;i++){
  const x=W*rand(i+63),y=H*rand(i+173),r=H*(.004+.026*(.5+.5*Math.sin(t*1.6+i))**4);
  if(Math.abs(x-W*.5)<H*.19&&y<H*.5)continue;
  star(x,y,r,4,white,0,.105);if(!night){g.strokeStyle=color?'#c08847':'#908d93';g.lineWidth=.5;g.stroke()}
 }
 if(press>.035){
  g.save();g.globalAlpha=press;
  for(let i=0;i<9;i++){
   const a=t*.76+tau*i/9,r=H*press*(.106+.024*Math.sin(i+t));
   if(night)star(px*W+r*Math.cos(a),py*H+r*Math.sin(a),H*.026,4,white,a);
   else flower(px*W+r*Math.cos(a),py*H+r*Math.sin(a),H*.025,a,color);
  }g.restore();
 }
}
function paint(){
 if(scene==='moon')moonlight();
 else{
  const bg=g.createLinearGradient(0,0,W,H);
  const cols=scene==='spring'?['#ffd4da','#fff3dc','#c0e8e4','#fad8e7']:['#f5f4f4','#fff','#fff','#f3f2f3'];
  cols.forEach((v,i)=>bg.addColorStop(i/3,v));rect(0,0,W,H,bg);
  bubbles();if(scene==='spring')filigree();branches(false);
 }
 const dx=L+(px-.5)*S*30,dy=H*.006*Math.sin(t);
 g.drawImage(prints[scene],dx,dy-H*.01,1920*S,H*1.03);
 if(scene!=='moon')branches(true);
 drift();
}
function sketch(){
 const data=traceOriginal(source,Math.max(innerWidth,innerHeight*1.6),innerHeight);
 const paths=shuffleOriginal(data.paths);
 const weights=paths.reduce((sum,p)=>sum+Math.sqrt(p.length),0);
 const span=Math.max(8500,Math.ceil(paths.length/3)*1000/60)/1.3;
 plan=[];drawn=0;line.clearRect(0,0,1920,1080);
 let when=0;
 for(const path of paths){
  const step=Math.sqrt(path.length)*(span-225)/weights;
  const length=Math.min(step+220,48+path.length*4);
  path.forEach((s,i)=>plan.push({...s,time:when+i/path.length*length,width:data.lineWidth*s.pressure}));
  when+=step;
 }
 plan.sort((a,b)=>a.time-b.time);
 begin=performance.now();colour=0;
 host.classList.remove('coloured');
}
function trace(now){
 const elapsed=now-begin;
 line.lineCap='round';
 while(drawn<plan.length&&plan[drawn].time<=elapsed){
  const {start,b,end,width}=plan[drawn++];
  line.lineWidth=width;line.strokeStyle='rgba(15,18,29,'+(.57+.36*rand(drawn))+')';
  line.beginPath();line.moveTo(...start);line.quadraticCurveTo(...b,...end);line.stroke();
  line.lineWidth=width*.32;line.strokeStyle='#19152050';
  line.beginPath();line.moveTo(start[0]+1,start[1]);line.lineTo(end[0]+rand(drawn),end[1]-.7);line.stroke();
 }
 colour=ease((elapsed-(plan.at(-1)?.time||0)-420)/1600);
 rect(0,0,W,H,'#fffdf7');g.drawImage(line.canvas,L,-H*.01,1920*S,H*1.03);
 if(colour>0){
  g.save();g.beginPath();
  const edge=(W+H*.3)*colour;
  for(let i=0;i<80;i++){
   const y=i*H/80;
   g.rect(0,y,edge-y*.2-H*.08*rand(i),H/80+1);
  }
  g.clip();paint();g.restore();
 }
 if(colour===1)host.classList.add('coloured');
}
function resize(){
 const ratio=Math.min(2,devicePixelRatio,1900/Math.max(innerWidth,innerHeight));
 W=cover.width=Math.round(innerWidth*ratio);H=cover.height=Math.round(innerHeight*ratio);
 S=H*1.03/1080;L=W/2-986*S;
 request();
}
let raf=0,last=0;
function request(){if(!raf&&visible&&ready&&!turning)raf=requestAnimationFrame(frame)}
function frame(now){
 raf=0;if(!visible||turning)return;
 const dt=Math.min(.045,(now-last)/1000);last=now;
 px+=(mx-px)*.125;py+=(my-py)*.125;
 press+=((down?1:0)-press)*.1;
 if(!paused)t+=dt*(1+.65*press);
 if(colour<1)trace(now);else paint();
 if(!paused||colour<1||Math.abs(px-mx)+Math.abs(py-my)>.005||Math.abs(press-(down?1:0))>.01)request();
}
function show(value){
 visible=value;
 document.documentElement.classList.toggle('in-intro',value);
 document.querySelectorAll('.masthead,#content,.skip-link').forEach(el=>el.inert=value);
 if(value)request();
}
function applyMode(value){
 prepare(value);
 scene=value;
 host.style.setProperty('--accent',({bloom:'#f3eef0',moon:'#ced2df',spring:'#ffd4df'})[scene]);
 document.querySelectorAll('[data-id]').forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.id===scene));
 const url=new URL(location.href);url.searchParams.set('mode',scene);
 history.replaceState(null,'',url);
 request();
}
// A rigid board rotates as one piece. Camera pulls back to reveal the fore-edge.
let progress=0;
function pose(u){
 progress=u;
 const lift=Math.sin(u*Math.PI);
 book.style.transform='translate3d('+(lift*10)+'vw,0,'+(-lift*29)+'vw) rotateY('+(-128*u)+'deg)';

 $('#shade').style.opacity=String((1-u)*.94);
 $('#shade').style.background='linear-gradient(90deg,rgba(6,11,26,.76),rgba(7,15,32,.08) '+(105-88*u)+'%,transparent)';
 $('#finish').style.setProperty('--foil',(100-220*u)+'%');
}
function startTurn(){
 turning=true;
 host.classList.add('turning');
 if(!visible){show(true);paint()}
 else window.navigateSite('#about',true);
}
function settle(to){
 const start=performance.now(),from=progress;
 const duration=reduce.matches?0:Math.abs(to-from)*(to?1290:990);
 function step(now){
  const u=duration?clamp((now-start)/duration):1;
  pose(from+(to-from)*ease(u));
  if(u<1){requestAnimationFrame(step);return}
  turning=false;host.classList.remove('turning');
  show(!to);
  if(to){
   window.navigateSite('#about',true);
   const target=$('#about');target.tabIndex=-1;target.focus({preventScroll:true});
  }else window.scrollTo(0,0);
  const hash=to?'#about':'#top';
  if(location.hash!==hash)history.pushState(null,'',hash);
 }
 requestAnimationFrame(step);
}
function enter(){
 if(!ready||turning)return;
 if(colour<1){colour=1;host.classList.add('coloured');request();return}
 startTurn();settle(1);
}
function point(e){mx=e.clientX/innerWidth;my=e.clientY/innerHeight;request()}
cover.onpointerdown=e=>{
 if(!ready||turning||down)return;
 if(colour<1){enter();return}
 point(e);cover.setPointerCapture(e.pointerId);
 down={id:e.pointerId,x:e.clientX,y:e.clientY,start:performance.now()};
};
cover.onpointermove=e=>{
 if(!turning)point(e);
 if(!down||down.id!==e.pointerId)return;
 const dx=down.x-e.clientX,dy=down.y-e.clientY;
 if(!turning&&Math.max(dx,dy)>20&&(down.x>innerWidth*.8||performance.now()-down.start<350))startTurn();
 if(turning)pose(clamp(Math.max(dx/(innerWidth*.83),dy/(innerHeight*.72))));
};
function release(e){
 if(!down||down.id!==e.pointerId)return;
 const age=performance.now()-down.start;down=null;
 if(turning)settle(e.type==='pointerup'&&(progress>.32||age<320&&progress>.07)?1:0);
 else if(e.type==='pointerup'&&age<270)enter();
 request();
}
cover.onpointerup=cover.onpointercancel=release;
host.onwheel=e=>{if(!e.ctrlKey&&e.deltaY>8&&colour===1&&!down)enter()};
document.addEventListener('click',e=>{
 if(e.target.closest('a[href="#top"]')&&ready&&!visible&&!turning){
  e.preventDefault();e.stopPropagation();startTurn();settle(0);
 }
},true);
for(const button of document.querySelectorAll('[data-id]'))button.onclick=()=>applyMode(button.dataset.id);
$('#turn').onclick=enter;
$('#restart').onclick=()=>{sketch();request()};
function pauseIcon(){
 $('#stop').textContent=paused?'▶':'Ⅱ';$('#stop').setAttribute('aria-label',paused?'播放':'暂停');
}
$('#stop').onclick=()=>{paused=!paused;pauseIcon();request()};
addEventListener('keydown',e=>{
 if(!visible||turning||e.ctrlKey||e.altKey||e.metaKey)return;
 if(modes[Number(e.key)-1])applyMode(modes[Number(e.key)-1]);
 if(['ArrowLeft','ArrowDown','Enter',' '].includes(e.key)&&!e.target.closest('button')){e.preventDefault();enter()}
});
addEventListener('popstate',()=>{
 if(turning)return;
 const back=!location.hash||location.hash==='#top';
 pose(back?0:1);show(back);
});
addEventListener('resize',resize);
source.src='race.webp?v=7';mask.src='mask.png?v=7';
Promise.all([source.decode(),mask.decode()]).then(()=>{
 resize();applyMode(scene);pauseIcon();
 if(visible&&!paused&&query.get('start')!=='color')sketch();
 else{colour=1;host.classList.add('coloured');paint()}
 ready=true;pose(visible?0:1);show(visible);host.classList.add('primed');
}).catch(error=>{console.error(error);show(false)});
