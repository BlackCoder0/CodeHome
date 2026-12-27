import {traceOriginal,shuffleOriginal} from './original-sketch.js';
const $=s=>document.querySelector(s);
const host=$('#top'),book=$('#board'),cover=$('#cover'),g=cover.getContext('2d');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const modes=['wing','clock','race'];
const query=new URLSearchParams(location.search);
let scene=modes.includes(query.get('mode'))?query.get('mode'):'wing';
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
const dress=new Image();
const paperTone='#fffef9',deep='#181726';
function paintDress(){
 if(prints.dress)return;
 const c=layer(1188,1880);c.imageSmoothingQuality='high';
 c.drawImage(dress,0,0,1188,1880);
 const im=c.getImageData(0,0,1188,1880),d=im.data;
 for(let j=0;j<d.length;j+=4){
  const v=d[j]*.32+d[j+1]*.57+d[j+2]*.11;
  const lum=v>230?252:v<100?v*.53:v*1.01;
  d[j]=lum;d[j+1]=lum;d[j+2]=lum;
 }
 c.putImageData(im,0,0);
 c.scale(2,2);
 for(const x of [276,318]){
  c.save();c.translate(x,116);
  c.beginPath();c.ellipse(0,0,9.3,10.4,0,0,tau);c.clip();
  const grad=c.createLinearGradient(0,-10,0,10);
  grad.addColorStop(0,'#090814');grad.addColorStop(.58,'#373343');grad.addColorStop(1,'#b3b0b7');
  c.fillStyle=grad;c.fillRect(-10,-11,20,22);
  for(const [a,b,r] of [[0,-1,4.7],[-3.4,-4.1,3.4],[4,.3,1.35],[-2,6,1.2]]){
   c.fillStyle=a===0?'#100f17':'white';c.beginPath();c.arc(a,b,r,0,tau);c.fill();
  }
  c.restore();
 }
 strokeMouth(c);
 prints.dress=c.canvas;
 function strokeMouth(ctx){
  ctx.strokeStyle='#514d59';ctx.lineWidth=.85;ctx.beginPath();
  ctx.moveTo(293,146);ctx.quadraticCurveTo(297,147.2,301,145.5);ctx.stroke();
 }
}
function stroke(path,col,width=1){g.strokeStyle=col;g.lineWidth=width;g.stroke(path)}
function fillPath(path,col,line=null,width=1){
 g.fillStyle=col;g.fill(path);if(line)stroke(path,line,width)
}
function shine(x,y,r,alpha=1){
 g.save();g.translate(x,y);g.scale(r,r);g.globalAlpha*=alpha;
 fillPath(new Path2D('M0 -1.65 Q.028 -.06 .95 0 Q.028 .045 0 1.65 Q-.028 .045 -.95 0 Q-.028 -.06 0 -1.65'),'white');g.restore();
}
const feather=new Path2D('M0 0 C12 -19 40 -17 62 -9 L56 -6 L66 -8 Q85 -1 100 -13 Q90 2 65 6 L54 4 L59 7 Q51 9 44 9 L32 6 L36 10 Q7 15 0 0Z');
const shaft=new Path2D('M-8 1 Q25 -6 48 -2 T93 -7 M24 -3 Q29 -6 32 -10 M39 -2 L50 -7 M51 -1 L58 -5 M47 -1 L52 3 M32 -2 L40 5');
function plume(x,y,length,angle,depth,ink){
 g.save();g.translate(x,y);g.rotate(angle);g.scale(length/100,depth);
 const grad=g.createLinearGradient(0,0,76,0);grad.addColorStop(0,'#cccbd1');grad.addColorStop(.49,'#faf9f7');grad.addColorStop(1,'#fff');
 fillPath(feather,grad,ink,.56/Math.sqrt(depth));stroke(shaft,'#625f7199',.33/Math.sqrt(depth));g.restore();
}
function wing(side,cx,cy){
 g.save();g.translate(cx,cy);g.scale(side,1);
 const reach=Math.min(W*.46,H*.77);
 const spread=.08*Math.sin(t*.92)+press*.28;
 g.rotate(-spread+(py-.5)*.24+side*(px-.5)*.17);
 for(let row=0;row<3;row++){
  const n=14-row*2;
  for(let i=n-1;i>=0;i--){
   const u=i/(n-1),len=reach*(.62+.25*(1-u)-.21*row);
   const x=reach*(.04+(.22-.05*row)*Math.sin(u*2.9)),y=reach*(.18*u-.14+.065*row);
   const a=-.42+u*1.21+.047*Math.sin(t+i*.51)+row*.13;
   plume(x,y,len,a,reach*(.0058-row*.00125)*(1+.12*Math.cos(i*3)), '#383744');
  }
 }
 g.restore();
}
function dial(x,y,r,spin,night){
 const tone=night?'#ffffffb5':'#252432';
 g.save();g.translate(x,y);g.rotate(spin);
 for(const k of [.61,.65,.79,.815,.976,1]){
  g.beginPath();g.arc(0,0,k*r,0,tau);g.strokeStyle=tone;g.lineWidth=k===.815?2.8:1;g.stroke();
 }
 for(let j=0;j<60;j++){
  g.rotate(tau/60);
  rect(-.8,r*.83,1.6,r*(j%5?.046:.127),tone);
  if(j%5===0){
   star(0,r*.717,r*.06,4,tone,.0,.27);
   const loop=new Path2D();loop.moveTo(0,r*.645);loop.bezierCurveTo(-r*.31,r*.37,-r*.04,r*.34,0,r*.08);loop.bezierCurveTo(r*.04,r*.34,r*.31,r*.37,0,r*.645);
   stroke(loop,tone,1);
  }
 }
 for(const a of [t*.022+px*1.5,t*.17+py*3.1]){
  g.save();g.rotate(a);
  shape([[0,-r*.935],[r*.024,-r*.63],[r*.009,-r*.55],[r*.009,r*.18],[-r*.009,r*.18],[-r*.009,-r*.55],[-r*.024,-r*.63]],tone);
  g.restore();
 }
 g.restore();
}
function ribbon(front,light){
 const phase=t*.67+(front?1.75:0)+px*1.3;
 const path=new Path2D();
 const point=(u,off)=>{
  const y=(front?.87:.43)+.155*Math.sin(phase+u*7.7)+.043*Math.cos(phase+u*12);
  return [u*W,H*(y+off*(.58+.42*Math.cos(phase+u*11)))];
 };
 for(let i=0;i<=150;i++)path.lineTo(...point(i/150,0));
 for(let i=150;i>=0;i--)path.lineTo(...point(i/150,.054));
 path.closePath();
 const grad=g.createLinearGradient(0,0,W,0);
 for(let i=0;i<11;i++){
  const level=(Math.sin(phase+i*1.6)+1)*.5;
  const v=Math.floor(light?188+level*67:22+level*72);
  grad.addColorStop(i/10,'rgb('+v+','+v+','+(v+4)+')');
 }
 fillPath(path,grad,deep,.8);
 for(const k of [.006,.046]){
  const line=new Path2D();for(let i=0;i<=120;i++)line.lineTo(...point(i/120,k));stroke(line,light?'#6c6774':'white',.8);
 }
}
function snow(count){
 for(let i=0;i<count;i++){
  const u=(rand(i+16)+t*(.006+.012*rand(i)))%1;
  const x=(rand(i+41)+.034*Math.cos(9*u+i))*W,y=u*H;
  const r=H*(.001+.007*rand(i+17)**5);
  g.globalAlpha=.6+.32*Math.sin(i+t*1.22);
  oval(x,y,r,'white');
  if(i%9===0)shine(x,y,r*5);
 }
 g.globalAlpha=1;
}
function flying(){
 for(let i=0;i<25;i++){
  const u=(rand(i+46)+t*(.015+.025*rand(i)))%1;
  const a=u*tau+i;
  const x=W*(rand(i+18)+.086*Math.sin(a)),y=u*H;
  const faceX=scene==='clock'?W*(W/H<1.1?.61:.686):scene==='race'?W*(W<H?.43:.37):W*.5;
  if(Math.abs(x-faceX)<H*.235&&y<H*.6)continue;
  const dx=x-W*px,dy=y-H*py,k=clamp(1-Math.hypot(dx,dy)/(.36*H));
  const size=H*(.035+.103*rand(i+99));
  plume(x+dx*k-dy*press*k*2,y+dy*k+dx*press*k*2,size,1.4*Math.sin(a)+press*k*4,size*.009,'#555261');
 }
}
function spread(){
 const cx=W*.5,cy=H*(.385+.009*Math.sin(t));
 const shade=g.createRadialGradient(cx,cy,0,cx,cy,Math.max(W*.56,H*.78));
 shade.addColorStop(0,'#fdfcf9');shade.addColorStop(.29,'#94929c');shade.addColorStop(.65,'#353441');shade.addColorStop(1,'#12111a');
 rect(0,0,W,H,shade);snow(420);
 dial(cx,cy,H*.52,t*.019,true);
 ribbon(false,true);
 for(const side of [-1,1])wing(side,cx+side*H*.047,cy);
 const h=Math.min(H*.87,W*1.59);
 g.drawImage(prints.dress,cx-h*.316,cy-h*.37,h*.632,h);
 ribbon(true,true);
 flying();
}
function timepiece(){
 rect(0,0,W,H,'#fff');
 const slim=W/H<1.1,x=slim?W*.32:W*.235,y=H*(.32+.052*py);
 const r=Math.min(W*(slim?.62:.315),H*.55);
 g.save();g.beginPath();g.rect(W*.025,H*.048,W*.95,H*.90);g.clip();
 const bg=g.createLinearGradient(0,0,W,H);bg.addColorStop(0,'#a8a6b2');bg.addColorStop(.45,'#eeeef2');bg.addColorStop(1,'#fff');
 rect(0,0,W,H,bg);
 dial(x,y,r,px*.52-t*.044-press*.75,false);
 for(let i=0;i<3;i++){
  const a=(i*.215+.44)*W;
  const path=new Path2D();path.moveTo(a,0);path.lineTo(a-H*.37,H);stroke(path,'white',H*.022);stroke(path,deep,1);
 }
 const shade=new Path2D();shade.moveTo(0,H*.82);shade.lineTo(W,H*.54);shade.lineTo(W,H);shade.lineTo(0,H);
 fillPath(shade,'#1d1b27','white',10);snow(230);g.restore();
 g.strokeStyle=deep;g.lineWidth=1.6;g.strokeRect(W*.025,H*.048,W*.95,H*.90);
 ribbon(false,false);
 const h=Math.min(H*2.56,W*2.4),cx=(slim?.61:.686)*W+(px-.5)*H*.043;
 g.save();g.translate(cx,H*.337);g.rotate(-.119+.013*Math.sin(t*.5));
 g.drawImage(prints.dress,-h*.316,-h*.124,h*.632,h);g.restore();
 ribbon(true,false);flying();
}
function chase(){
 rect(0,0,W,H,'#fff');
 const w=W*.95,h=H*.9;
 g.save();g.translate(W*.025,H*.05);g.beginPath();g.rect(0,0,w,h);g.clip();
 rect(0,0,w,h,'#22212c');snow(320);
 const r=Math.min(W*.153,H*.204);
 const x=w*.808,y=h*.323;
 oval(x,y,r,'#fff');oval(x+r*.26,y-r*.27,r*.886,'#22212c');
 for(let i=0;i<140;i++){
  const k=rand(i),x=k*w,y=h*(.75+.26*rand(i+31));
  rect(x,y,w*.034,h,'#080810');for(let j=0;j<12;j++)rect(x+w*.025*rand(j+i),y+j*5,2,2,'#eee');
 }
 for(let i=0;i<22;i++){
  const y=h*(.59+.42*rand(i));
  shape([[w,y],[w*.32,y+h*.17],[w,y+h*.012]],'#ffffffab');
 }
 g.restore();g.strokeStyle=deep;g.strokeRect(.025*W,.05*H,w,h);
 const s=H*1.26/1080;
 g.save();g.translate(W*(W<H?.43:.37),H*.4);g.rotate(-.17);
 g.drawImage(prints.race,-984*s,-387*s,1920*s,1080*s);g.restore();
 flying();
}
function paint(){
 if(scene==='wing')spread();else if(scene==='clock')timepiece();else chase();
 if(press>.02){
  for(let i=0;i<10;i++){
   const a=t*1.8+i*tau/10,r=press*H*(.12+rand(i)*.08);
   shine(px*W+r*Math.cos(a),py*H+r*Math.sin(a),H*.024,press);
  }
 }
}
function sketch(){
 paint();
 const sheet=layer();
 const left=986-540*W/H;
 sheet.drawImage(cover,left,0,1080*W/H,1080);

 const data=traceOriginal(sheet.canvas,innerWidth,innerHeight);
 const paths=shuffleOriginal(data.paths);
 const weights=paths.reduce((sum,p)=>sum+Math.sqrt(p.length),0);
 const span=8500/1.3;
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
 rect(0,0,W,H,'#fffdf7');g.drawImage(line.canvas,W/2-H*986/1080,0,H*1920/1080,H);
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
 if(!paused&&colour===1)t+=dt*(1+.65*press);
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
 if(value==='race')prepare(value);else paintDress();
 scene=value;
 host.style.setProperty('--accent',({wing:'#d1ccda',clock:'#dedde5',race:'#c4cae5'})[scene]);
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
 if(modes[Number(e.key)-1]){applyMode(modes[Number(e.key)-1]);if(colour<1)sketch()}
 if(['ArrowLeft','ArrowDown','Enter',' '].includes(e.key)&&!e.target.closest('button')){e.preventDefault();enter()}
});
addEventListener('popstate',()=>{
 if(turning)return;
 const back=!location.hash||location.hash==='#top';
 pose(back?0:1);show(back);
});
addEventListener('resize',resize);
source.src='race.webp?v=7';mask.src='mask.png?v=7';
dress.src='white.png?v=7';
Promise.all([dress.decode(),source.decode(),mask.decode()]).then(()=>{
 resize();applyMode(scene);pauseIcon();
 if(visible&&!paused&&query.get('start')!=='color')sketch();
 else{colour=1;host.classList.add('coloured');paint()}
 ready=true;pose(visible?0:1);show(visible);host.classList.add('primed');
}).catch(error=>{console.error(error);show(false)});
