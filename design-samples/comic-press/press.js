import {traceOriginal,shuffleOriginal} from './original-sketch.js';
const $=s=>document.querySelector(s);
const host=$('#top'),book=$('#board'),cover=$('#cover'),g=cover.getContext('2d');
const reduce=matchMedia('(prefers-reduced-motion: reduce)');
const modes=['ink','pop','rain','pool'];
const query=new URLSearchParams(location.search);
let scene=modes.includes(query.get('mode'))?query.get('mode'):'ink';
const paper='#fff9e9',black='#0c1123',tau=2*Math.PI;
const rand=i=>Math.abs(Math.sin(i*15.343+1.23)*7614)%1;
const clamp=x=>Math.max(0,Math.min(1,x));
const ease=x=>clamp(x)**2*(3-2*clamp(x));
let W,H,S,L,t=0,mx=.5,my=.5,px=.5,py=.5,press=0,down,paused=reduce.matches,turning=false;
let visible=document.documentElement.classList.contains('in-intro'),drawn=0,plan=[],begin=0,colour=0,ready=false;
const palette={
 ink:['#070c16','#0e101c','#191d28','#4f5362','#ceccc3','#fff9ec','#fff9ec'],
 pop:['#10143a','#171742','#3c386a','#5c73ed','#a6cfff','#ffe8d6','#fffcef'],
 rain:['#090e31','#151e43','#292d65','#55529a','#9b96dc','#ffcede','#ffe5dd'],
 pool:['#10283a','#123450','#204e65','#42839a','#92ccce','#ffe8cc','#fffdf0']
};
function layer(w=1920,h=1080){
 const node=document.createElement('canvas');node.width=w;node.height=h;return node.getContext('2d');
}
const line=layer(),prints={},sticker=layer(),texture=layer(256,256);
const source=new Image(),mask=new Image();
function prepare(key){
 if(prints[key])return;
 const a=layer(),b=layer();
 a.drawImage(source,0,0);b.drawImage(mask,0,0);
 const src=a.getImageData(0,0,1920,1080).data,alpha=b.getImageData(0,0,1920,1080).data;
 {
  const plate=layer(),im=plate.createImageData(1920,1080),d=im.data;
  const colors=palette[key].map(hex=>hex.slice(1).match(/../g).map(v=>parseInt(v,16)));
  for(let i=0;i<d.length;i+=4){
   if(!alpha[i])continue;
   const v=src[i]*.3+src[i+1]*.59+src[i+2]*.11;
   const x=(i/4)%1920,y=Math.floor(i/7680);
   const dot=Math.cos((x+y)*.54)+Math.cos((x-y)*.54);
   let rgb=colors[v<53?0:v<88?1:v<118?2:v<155?3:v<190?4:v<220?5:6];
   if(v>109&&v<217&&dot>(v-123)/65+.4)rgb=colors[key==='ink'?1:2];
   const mix=key==='ink'?0:key==='pool'?.4:.19;
   for(let j=0;j<3;j++)d[i+j]=rgb[j]*(1-mix)+src[i+j]*mix;
   d[i+3]=alpha[i];
  }
  plate.putImageData(im,0,0);prints[key]=plate.canvas;
 }
 if(key==="pop"){
 for(let i=0;i<24;i++)sticker.drawImage(prints.pop,16*Math.cos(i*tau/24),16*Math.sin(i*tau/24));
 sticker.globalCompositeOperation='source-in';sticker.fillStyle=paper;sticker.fillRect(0,0,1920,1080);
 }
 if(Object.keys(prints).length>1)return;
 for(let i=0;i<12000;i++){
  texture.fillStyle=i%2?'#16091720':'#fff9e72a';texture.fillRect(rand(i)*256,rand(i+441)*256,1,1);
 }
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
function inkScene(front){
 const red='#ed3826';
 if(!front){
  rect(0,0,W,H,paper);
  const x=W*(.68+.12*(px-.5)),y=H*.4;
  oval(x,y,H*(.36+.07*press),red);
  for(let i=0;i<90;i++){
   const k=rand(i),v=(k+t*.02)%1;
   const yy=H*(.63+rand(i+8)*.49);
   shape([[0,yy],[W*v,yy-H*.2],[0,yy+H*rand(i+4)*.085]],i%4?black:paper);
  }
  for(let i=0;i<120;i++){
   const yy=rand(i+58)*H,x0=rand(i)*W;
   rect(x0,yy,W*rand(i+25)*.09,.9,i%2?paper:'#12102350');
  }
  return;
 }
 for(let i=0;i<24;i++){
  const u=(rand(i)+t*(.023+.044*rand(i+67)))%1;
  let x=W*(1.15-u*1.35),y=H*(rand(i+99)*.83+.15-.27*u+.07*Math.sin(u*8+i));
  if(Math.abs(x-W*.5)<H*.26&&y<H*.6)continue;
  const d=Math.hypot(x-W*px,y-H*py)/H,k=Math.max(0,.27-d)*(1+press);
  x+=(x-W*px)*k*4;y+=(y-H*py)*k*4;
  const s=H*(.013+.048*rand(i+24)),flap=Math.sin(i+t*(3+rand(i)*2));
  g.save();g.translate(x,y);g.rotate(-.27+.32*Math.sin(i+t));g.scale(s,s);
  shape([[-1,-flap],[-.55,-.25],[-.1,-.04],[.56,-.56],[1.3,-flap*1.2],[.6,.02],[.2,.15],[.36,.41],[-.23,.09]],i%6?black:red);g.restore();
 }
}
function popScene(front){
 if(!front){
  rect(0,0,W,H,'#ffd53d');
  g.save();g.translate(W*.49,H*.48);g.rotate(t*.035);
  for(let i=0;i<28;i++){
   const r=(W+H)*2;g.rotate(tau/28);
   shape([[0,0],[r,0],[r,r*.092]],'#ffac29');
  }g.restore();
  star(.5*W,.53*H,.75*H,17,black,.07,.63);
  star(.5*W,.53*H,.71*H,17,'#fa4e9e',.07,.62);
  for(let i=0;i<36;i++)star(rand(i)*W,rand(i+178)*H,H*(.008+rand(i+18)*.025),4,paper,t*.2+i);
  return;
 }
 for(let i=0;i<8;i++){
  const x=W*(i%2?.85:.13)+H*.04*Math.sin(t+i),y=H*(.12+Math.floor(i/2)*.24+.03*Math.cos(t*1.3+i));
  const size=H*(.059+.023*rand(i))*(1+.6*press+Math.max(0,.22-Math.hypot(x-px*W,y-py*H)/H)*4);
  g.save();g.translate(x,y);g.rotate(Math.sin(i*8+t)*.28);g.scale(size,size);
  if(i===2||i===5){
   shape([[-.1,-1.25],[.72,-1.1],[.14,-.16],[.73,-.23],[-.45,1.3],[-.22,.25],[-.83,.38]],'#71fff3',.1);
  }else if(i===1||i===6){
   oval(0,.08,1.04,black);oval(0,0,.96,paper);oval(0,0,.84,'#ffec41');
   for(const a of [-.29,.29])oval(a,-.2,.09,black,.22);
   g.beginPath();g.arc(0,.02,.53,.27,2.88);g.lineWidth=.09;g.strokeStyle=black;g.stroke();
  }else star(0,0,1.05,5,i%2?'#fc5caa':paper,-1.55,.47,.085);
  g.restore();
 }
 if(press>.02){
  g.save();g.globalAlpha=press;
  star(px*W,py*H,H*.128,12,black,t*.45,.68);
  star(px*W,py*H,H*.112,12,paper,t*.45,.68);
  star(px*W,py*H,H*.078,5,'#ff4886',t*.8,.45,.004*H);g.restore();
 }
}
function rainScene(front){
 if(!front){
  const grad=g.createLinearGradient(0,0,0,H);
  ['#17153f','#7447b0','#ff7598'].forEach((col,i)=>grad.addColorStop(i/2,col));
  rect(0,0,W,H,grad);
  oval(W*.22,H*.29,H*.18,'#ffb09c');
  for(let j=0;j<3;j++){
   const size=H*(.082+j*.049);
   for(let i=-1;i<W/size+2;i++){
    const n=i+50*j,x=i*size+(px-.5)*size*j*.42,y=H*(.25+.17*j+.32*rand(n));
    const col=['#5c408d','#272356','#10112f'][j];
    rect(x,y,size+1,H,col);rect(x+size*.23,y-H*.06,2,H*.07,col);
    for(let k=0;k<60;k++){
     if(rand(n*61+k)<.64)continue;
     rect(x+size*(.07+k%5*.18),y+size*(.14+Math.floor(k/5)*.24),size*.094,size*.099,k%4?'#ec78ac':'#69efff');
    }
    if(i%3===0)rect(x+size*.87,y+size*.1,size*.064,size*1.24,'#47eeff');
   }
  }
  for(let i=0;i<4;i++){
   g.beginPath();g.moveTo(0,i*H*.037);
   g.quadraticCurveTo(W*.42,H*(.4+i*.06),W,H*(.08+i*.023));g.lineWidth=i===0?5:2;g.strokeStyle=black;g.stroke();
  }return;
 }
 g.save();g.globalCompositeOperation='screen';
 const x=W*px,y=H*py,r=H*(.19+.23*press);
 const glow=g.createRadialGradient(x,y,0,x,y,r);glow.addColorStop(0,'#31cfff9c');glow.addColorStop(1,'#31daff00');
 rect(x-r,y-r,2*r,2*r,glow);g.restore();
 for(let i=0;i<260;i++){
  const y=H*((rand(i+83)+t*(.41+rand(i)*.56))%1);
  const x=(W*rand(i)+W-y*(.1+.2*px))%W;
  const k=H*(.01+.065*rand(i+45));
  shape([[x,y],[x+k*(.1+.2*px),y-k],[x+1.4,y]],i%5?'#b4e6ff68':'#ffbcdcbb');
 }
 for(let i=0;i<6;i++)star(W*rand(i+71),H*rand(i+59),H*(.021+.016*Math.cos(t*2+i)),4,'#fff6fa');
}
function poolScene(front){
 if(!front){
  rect(0,0,W,H,'#0c597c');oval(.48*W,.49*H,.46*H,'#f8eaca');
  for(let i=0;i<65;i++){
   const u=rand(i),x=u*W,y=rand(i+692)*H;
   g.beginPath();g.ellipse(x,y,H*(.04+.07*u),H*(.013+.01*Math.sin(t+i)),0,0,tau);
   g.strokeStyle='#8de4e48a';g.lineWidth=1.6;g.stroke();
  }
  return;
 }
 for(let i=0;i<7;i++){
  const a=t*.24+i*tau/7;
  const x=W*.5+W*.395*Math.cos(a),y=H*.51+H*.41*Math.sin(a);
  const dx=px*W-x,dy=py*H-y;
  const s=H*(.068+.029*rand(i));
  g.save();g.translate(x+dx*press*.59,y+dy*press*.59);
  g.rotate(Math.atan2(.41*H*Math.cos(a),-.395*W*Math.sin(a))+.12*Math.sin(t*4+i));g.scale(s,s);
  const col=i%2?'#ff6436':'#fff4d4',spot=i%2?paper:'#ef4c24';
  const wiggle=.34*Math.sin(t*4+i);
  shape([[-.5,0],[-1.57,wiggle-.52],[-1.29,wiggle],[-1.6,wiggle+.46]],col);
  for(const sign of [-1,1])shape([[.38,0],[-.2,sign*.59],[-.37,0]],spot);
  oval(0,0,.91,col,.34);oval(.41,-.04,.21,spot,.27);oval(-.26,.092,.29,spot,.19);
  for(const sign of [-1,1])oval(.68,sign*.15,.051,black);
  g.restore();
 }
 for(let i=0;i<3;i++){
  const k=(i/3+t*.42)%1;
  g.beginPath();g.ellipse(W*px,H*py,(.1+.22*press)*H*k,.082*H*k,0,0,tau);
  g.strokeStyle='rgba(236,255,255,'+(1-k)*.9+')';g.lineWidth=2;g.stroke();
 }
}
const scenes={ink:inkScene,pop:popScene,rain:rainScene,pool:poolScene};
function paint(){
 const draw=scenes[scene];
 draw(false);
 const dx=L+(px-.5)*S*32,dy=H*.008*Math.sin(t*1.3);
 const w=1920*S,h=H*1.03;
 if(scene==='pop'){
  g.save();g.shadowColor=black;g.shadowOffsetX=H*.017;g.shadowOffsetY=H*.018;
  g.drawImage(sticker.canvas,dx,dy-H*.01,w,h);g.restore();
 }
 g.drawImage(prints[scene],dx,dy-H*.01,w,h);
 draw(true);
 rect(0,0,W,H,g.createPattern(texture.canvas,'repeat'));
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
 host.style.setProperty('--accent',({ink:'#ff7860',pop:'#74f8ef',rain:'#fe8dc4',pool:'#86eddc'})[scene]);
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
