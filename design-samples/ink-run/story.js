const find=s=>document.querySelector(s);
const topPage=find('#top'),paper=find('.paper'),canvas=find('#page'),ctx=canvas.getContext('2d');
const still=matchMedia('(prefers-reduced-motion: reduce)');
const params=new URLSearchParams(location.search);
const names=['sprint','last','surf'], plates={};
const pi=Math.PI, tau=2*pi, black='#080808',white='#fff';
const rand=i=>Math.abs(Math.sin(i*63.13+422)*9524.7)%1;
const clamp=x=>Math.max(0,Math.min(x,1));
const smooth=x=>clamp(x)**2*(3-2*clamp(x));
let story=names.includes(params.get('mode'))?params.get('mode'):names[0];
let W,H,small,time=0,px=.5,py=.5,targetX=.5,targetY=.5,power=0,grab=null;
let hidden=!document.documentElement.classList.contains('in-intro'),paused=still.matches,loaded=false;
let frameId=0,last=0,start=0,opening=0,turn=null,panels=[],focus=-1,hover=[0,0,0,0];
function rect(x,y,w,h,c=black){ctx.fillStyle=c;ctx.fillRect(x,y,w,h)}
function path(points,close=false){
 const p=new Path2D();for(const [x,y] of points)p.lineTo(x,y);if(close)p.closePath();return p;
}
function stroke(p,c=black,w=1){ctx.strokeStyle=c;ctx.lineWidth=w;ctx.stroke(p)}
function fill(p,c=black){ctx.fillStyle=c;ctx.fill(p)}
function poly(pts,c){fill(path(pts,true),c)}
function line(x,y,X,Y,c,w=1){stroke(path([[x,y],[X,Y]]),c,w)}
function dot(x,y,r,c=black){ctx.beginPath();ctx.arc(x,y,r,0,tau);ctx.fillStyle=c;ctx.fill()}
function type(s,x,y,width,height,c,outline=0){
 ctx.save();ctx.translate(x,y);ctx.font='italic 1000 100px "Arial Black",Impact,"Microsoft YaHei",sans-serif';ctx.textBaseline='alphabetic';ctx.textAlign='center';
 ctx.scale(width/ctx.measureText(s).width,height/72);
 ctx.lineJoin='round';
 if(outline){ctx.lineWidth=outline;ctx.strokeStyle=c===black?white:black;ctx.strokeText(s,0,0)}
 ctx.fillStyle=c;ctx.fillText(s,0,0);ctx.restore();
}
const dots=document.createElement('canvas');dots.width=dots.height=8;
const pen=dots.getContext('2d');pen.fillStyle=black;
for(const [x,y] of [[2,2],[6,6]]){pen.beginPath();pen.arc(x,y,1.4,0,tau);pen.fill()}
const tone=ctx.createPattern(dots,'repeat');
function rays(x,y,r,count,len,col){
 ctx.save();ctx.translate(x,y);
 for(let i=0;i<count;i++){
  ctx.rotate(2.4);const a=r*(.8+rand(i)*.9+.12*Math.sin(time*4+i));
  poly([[a,0],[len,-len*rand(i+232)*.009],[len,1]],col);
 }ctx.restore();
}
function panel(coords,draw){
 const i=panels.length,pts=coords.map(([x,y])=>[x*W,y*H]),p=path(pts,true);
 const xs=pts.map(a=>a[0]),ys=pts.map(a=>a[1]);
 const x=Math.min(...xs),y=Math.min(...ys),w=Math.max(...xs)-x,h=Math.max(...ys)-y;
 panels.push({p,x,y,w,h});
 const show=smooth((opening-i*.088)/.53);
 const shaded=smooth((opening-.48-i*.084)/.255);
 ctx.save();ctx.clip(p);ctx.translate(x,y);
 const zoom=1+hover[i]*.042+power*.019;
 ctx.translate(w*(1-zoom)/2,h*(1-zoom)/2);ctx.scale(zoom,zoom);
 if(show>0){
  ctx.save();
  if(show<1){
   const cuts=new Path2D();
   for(let k=0;k<72;k++){
    const u=k*.79+rand(k)*14;
    const run=clamp(show*2-u/72)*(w+2);
    cuts.rect(0,k*h/72,run,h/72+1);
   }
   ctx.clip(cuts);
  }
  draw(w,h,shaded,i);
  ctx.restore();
 }
 ctx.restore();
 ctx.save();
 if(opening<.17)ctx.setLineDash([Math.max(.01,6*(w+h)*opening/.17),100000]);
 stroke(p,black,Math.max(2,Math.min(W,H)*.005));ctx.restore();
}
function portrait(x,y,h,angle,shade){
 ctx.save();ctx.translate(x,y);ctx.rotate(angle);ctx.scale(h/1080,h/1080);
 ctx.translate(-986,-402);
 if(shade<1){
  const progress=smooth((opening-.23)/.51);
  ctx.drawImage(plates.silhouette,0,0);
  ctx.save();ctx.lineCap='round';ctx.strokeStyle=black;ctx.lineWidth=2.3;
  for(let k=0;k<outlines.length;k++){
   const u=clamp((progress-rand(k)*.865)/.135);
   if(!u)continue;
   const points=outlines[k];
   ctx.beginPath();ctx.moveTo(points[0],points[1]);
   for(let j=2;j<points.length*u;j+=2)ctx.lineTo(points[j],points[j+1]);
   ctx.stroke();
  }
  ctx.restore();
 }
 if(shade>0){
  ctx.globalAlpha=shade;
  if(story!=='sprint'){
   for(let a=0;a<tau;a+=pi/3)ctx.drawImage(plates.silhouette,5*Math.cos(a),5*Math.sin(a));
  }
  ctx.drawImage(plates[story],0,0);
 }
 if(shade===0){ctx.restore();return}
 const visor=new Path2D('M816 288 Q885 180 1076 214 Q1100 250 1080 277 Q1024 320 920 285 L853 358 L815 352Z');
 ctx.clip(visor);ctx.transform(1,0,-.45,1,127,0);
 const x0=800+px*210+Math.sin(time*1.45)*90;
 rect(x0,170,12,245,white);rect(x0+21,170,3,245,white);ctx.restore();
}
function caption(txt,x,y,width,height){
 ctx.save();ctx.translate(x,y);ctx.transform(1,0,-.16,1,0,0);
 rect(3,4,width,height);rect(0,0,width,height,white);stroke(path([[0,0],[width,0],[width,height],[0,height]],true),black,2);
 type(txt,width*.5,height*.75,width*.82,height*.53,black);ctx.restore();
}
function gauge(w,h,s,i){
 rect(0,0,w,h,black);
 const r=Math.min(w*.455,h*.70),cx=w*.435,cy=h*.582;
 const rev=.42+.09*Math.sin(3*time)+.22*hover[i]+.23*power;
 ctx.save();ctx.translate(cx,cy);
 for(let k=0;k<=64;k++){
  const a=pi*(.81+k/64*1.39);
  ctx.save();ctx.rotate(a);
  rect(r*.82,-1,r*(k%8?.092:.18),k%8?2:4,white);
  if(k%8===0){
   ctx.translate(r*.692,0);ctx.rotate(-a);type(String(k/8),0,.053*r,r*.082,r*.111,white);
  }ctx.restore();
 }
 ctx.rotate(pi*(.81+rev*1.39));poly([[-r*.2,-r*.039],[r*.989,0],[-r*.2,r*.038]],white);dot(0,0,r*.087,white);dot(0,0,r*.054);ctx.restore();
 type(String(Math.round(rev*306)),cx,h*.786,r*.62,r*.184,white);
}
function highway(w,h,s,i){
 const vx=w*(.42+(px-.5)*.22),vy=h*.38;
 rect(0,0,w,h,tone);rect(0,vy,w,h);
 for(let k=0;k<42;k++){
  const x=w*k/42,y=vy*(.26+.72*rand(k));
  rect(x,y,w*.036,vy-y+1);
  rect(x+4,y+3,2,3,white);
 }
 for(const v of [-1,-.63,-.21,.21,.63,1]){
  for(let k=0;k<10;k++){
   const u=((k/10+time*.48*(1+i*.02))%1)**3,b=u*.75;
   const X=v*w;
   poly([[vx+b*X,vy+b*h],[vx+u*X,vy+u*h],[vx+u*(X+.035*w),vy+u*h],[vx+b*(X+.035*w),vy+b*h]],white);
  }
 }
 rays(vx,vy,h*.31,38,w*2,white);
}
function speed(w,h,s,i){
 rect(0,0,w,h,tone);
 ctx.save();ctx.translate(0,h*.22);ctx.rotate(-.126);
 rect(-w*.1,0,w*1.4,h*.33);
 for(let k=0;k<38;k++)if(k%2)rect(k*h*.07,-h*.07,h*.07,h*.07);
 type('CODE',w*.58,.263*h,w*.81,.235*h,white);
 type('RAINS',w*.53,.647*h,w*.92,.258*h,black,3);
 ctx.restore();
 rays(w*.48,h*.46,h*.34,180,w*2,black);
 portrait(w*(.52+.026*(px-.5)),h*.403,h*(small?1.03:1.11),-.067,s);
 for(let k=0;k<45;k++){
  const x=((rand(k)+time*(.65+rand(k)))%1)*w*1.6-w*.35,y=h*rand(k+39);
  if(y<h*.65&&Math.abs(x-w/2)<w*.36)continue;
  line(x,y,x+w*.18,y-h*.042,k%3?white:black,1+rand(k)*3);
 }
}
function sprint(){
 const a=small?.31:.342;
 if(small){
  panel([[0,0],[.49,0],[.405,.238],[0,.269]],gauge);
  panel([[.52,0],[1,0],[1,.205],[.432,.237]],highway);
  panel([[0,.29],[1,.225],[1,1],[0,1]],speed);
 }else{
  panel([[0,0],[a,0],[.275,.419],[0,.516]],gauge);
  panel([[0,.539],[.271,.443],[.191,1],[0,1]],highway);
  panel([[a+.013,0],[1,0],[1,1],[.205,1]],speed);
 }
 if(opening>.81){
  ctx.save();ctx.translate(W*(small?.246:.238),H*(small?.262:.524));ctx.rotate(-.245);
  type('VROOOM!',0,H*.028,W*(small?.437:.243),H*(small?.049:.091),black,9);ctx.restore();
 }
}
function rain(w,h,n){
 for(let k=0;k<n;k++){
  const x=w*rand(k+24),y=h*((rand(k)+time*(.74+rand(k+2)))%1);
  line(x,y,x-(.13+px*.22)*h*.12,y+h*.12,white,k%5?.68:1.8);
 }
}
function train(w,h,s,i){
 rect(0,0,w,h);
 for(let k=0;k<48;k++){
  const x=k/48*w,y=h*(.1+.41*rand(k));
  rect(x,y,w/48,h-y,tone);
  rect(x+3,y+1,w/48-4,h-y);
  for(let j=0;j<6;j++)rect(x+5,y+5+j*6,3,2,white);
 }
 const size=Math.max(w*.105,h*.27);
 for(let k=-2;k<w/size+2;k++){
  const x=k*size+(time*size*1.3)%size;
  rect(x,h*.45,size,h*.39,white);rect(x+2,h*.487,size-5,h*.288);
  rect(x+size*.55,h*.48,2,h*.31,white);
  if(k%4!==0){
   const bodyX=x+size*(.24+.44*rand(k+3)),bodyY=h*(.59+.09*rand(k+444));
   dot(bodyX,bodyY,h*.037,white);
   poly([[bodyX-h*.03,bodyY+h*.033],[bodyX+h*.03,bodyY+h*.033],[bodyX+h*.052,h*.762],[bodyX-h*.05,h*.762]],white);
  }else rect(x+size*.48,h*.49,size*.08,h*.28,white);
  rect(x,h*.809,size-1,3);
 }
 for(let k=0;k<10;k++)rect(k*w/10,h*.85,5,h*.15,white);
 line(0,h*.24,w,h*.034,white,2);line(0,h*.19,w,h*.061,white,1);
 rain(w,h,175);
}
function glass(w,h,s,i){
 rect(0,0,w,h);
 for(let k=0;k<80;k++){
  const x=((rand(k)+time*.031)%1)*w,y=rand(k+42)*h;
  dot(x,y,rand(k+33)*h*.036,tone);dot(x,y,1.75,white);
 }
 portrait(w*.5,h*.445,Math.min(h*1.7,w*1.5),.078,s);
 rain(w,h,145);
 const x=px*canvas.width-panels[i].x-(canvas.width-W)/2,y=py*canvas.height-panels[i].y-canvas.height*.028;
 // Wipe the rain from a circle on the carriage window.
 ctx.save();ctx.beginPath();ctx.arc(x,y,h*(.09+.18*power)*hover[i],0,tau);ctx.clip();
 portrait(w*.5,h*.445,Math.min(h*1.7,w*1.5),.078,s);ctx.restore();
}
function signboard(w,h){
 rect(0,0,w,h,tone);
 ctx.save();ctx.translate(w*.5,h*.5);ctx.rotate(.063);
 rect(-w*.43,-h*.312,w*.86,h*.624,white);
 rect(-w*.41,-h*.28,w*.82,h*.56);
 type('23'+(Math.sin(time*4)>0?':':' ' )+'59',0,h*.07,w*.677,h*.32,white);
 type('LAST TRAIN',0,h*.216,w*.62,h*.069,white);ctx.restore();
}
function station(w,h){
 rect(0,0,w,h,black);
 const x=w*(.37+.18*px),y=h*.44;
 for(let i=-7;i<=8;i++)line(x,y,w*i*.22,h,white,i%4===0?4:1);
 for(let i=0;i<15;i++){
  const u=(i/15)**3;
  rect(0,y+u*h,w,1+u,white);
 }
 for(const side of [-1,1]){
  for(let i=0;i<11;i++){
   const u=i/10,z=u*u,xx=x+z*w*side*.77;
   rect(xx,y-z*h,1+z*6,z*h*1.16,white);
   line(xx,y-z*h*.7,xx-side*w*z*.133,y-z*h*.65,white,z*9+1);
  }
 }
 const r=h*(.04+.089*power);
 for(let i=-1;i<=1;i+=2){dot(x+i*r*1.7,y,r,white);line(x-w*.13,y,x+w*.13,y,white)}
 rain(w,h,58);
}
function lastTrain(){
 if(small){
  panel([[0,0],[1,0],[1,.21],[0,.21]],train);
  panel([[0,.225],[1,.225],[1,.75],[0,.75]],glass);
  panel([[0,.766],[.408,.766],[.408,1],[0,1]],signboard);
  panel([[.432,.766],[1,.766],[1,1],[.432,1]],station);
 }else{
  panel([[0,0],[.344,0],[.344,.326],[0,.326]],signboard);
  panel([[0,.35],[.344,.35],[.344,.989],[0,.989]],station);
  panel([[.357,0],[1,0],[1,.667],[.357,.667]],glass);
  panel([[.357,.692],[1,.692],[1,.989],[.357,.989]],train);
 }
 if(opening>.85){
  caption('CODE  RAINS',W*(small?.063:.385),H*(small?.204:.647),W*(small?.34:.176),H*.058);
  ctx.save();ctx.translate(W*(small?.77:.87),H*(small?.75:.695));ctx.rotate(-.1);
  type('哗——',0,0,W*.194,H*.083,white,6);ctx.restore();
 }
}
function ocean(w,h,s,i){
 rect(0,0,w,h,tone);
 const x=w*(.76-.22*px),y=h*.49;
 dot(x,y,h*.39,white);
 for(let k=0;k<16;k++){
  const yy=h*(.63+k*.03);
  rect(0,yy,w,h*.027);
  for(let j=0;j<19;j++)rect(((rand(k*23+j)+time*.022*(1+k))%1)*w,yy,w*.061,h*.007,white);
 }
 for(let k=0;k<10;k++){
  const xx=rand(k)*w,yy=h*(.15+.27*rand(k+42)),r=h*.041;
  const bird=new Path2D();bird.moveTo(xx-r,yy);bird.quadraticCurveTo(xx,yy+r*.14,xx,yy+r*(.37+.3*Math.sin(k+time*3)));bird.quadraticCurveTo(xx,yy,xx+r,yy-r*.1);stroke(bird,black,2);
 }
}
function waves(w,h,front){
 for(let j=0;j<(front?3:6);j++){
  const y0=h*((front?.79:.4)+j*.087);
  const crest=x=>y0+h*(.06*Math.cos(x/w*8+j+time)+.035*Math.sin(x/w*18+time*1.8+j*.91)-(.47+power*.13)*Math.pow(Math.abs(x/w-.5)*2,2.8));
  const p=new Path2D();p.moveTo(-3,h*1.2);
  for(let x=-3;x<w+5;x+=3)p.lineTo(x,crest(x));p.lineTo(w+5,h*1.2);p.closePath();
  fill(p,j%3===1?white:black);stroke(p,j%3===1?black:white,3);
  for(let k=0;k<68;k++){
   const x=w*((rand(k+j*141)+time*.026)%1),yy=crest(x);
   const r=h*(.004+.015*rand(k*j+33));
   dot(x,yy,r*1.22,black);dot(x,yy-r*.39,r,white);
   const a=(rand(k+319)+time*.36)%1;
   dot(x,yy-h*.145*Math.sin(pi*a)*rand(k+31),r*.26,white);
  }
 }
}
function breakwater(w,h,s){
 rect(0,0,w,h,black);
 rays(w*.5,h*.36,h*.23,186,w*2,white);
 waves(w,h,false);
 portrait(w*(.51+.06*(px-.5)),h*.387,h*1.16,.043,s);
 waves(w,h,true);
}
function surf(){
 if(small){
  panel([[0,0],[1,0],[1,.237],[0,.18]],ocean);
  panel([[0,.2],[1,.255],[1,1],[0,1]],breakwater);
 }else{
  panel([[0,0],[.23,0],[.31,1],[0,1]],ocean);
  panel([[.242,0],[1,0],[1,1],[.323,1]],breakwater);
 }
 if(opening>.79){
  ctx.save();ctx.translate(W*(small?.72:.29),H*(small?.26:.77));ctx.rotate(-.18);
  type('SPLASH!',0,0,W*(small?.44:.293),H*(small?.064:.12),white,9);ctx.restore();
 }
}
const scenes={sprint,last:lastTrain,surf};
function paint(){
 ctx.clearRect(0,0,W,H);rect(0,0,W,H,white);
 panels=[];
 const pad=Math.max(8,W*.018),bottom=Math.max(H*.073,44*W/innerWidth),y=Math.max(10,H*.028);
 ctx.save();ctx.translate(pad,y);
 const realW=W,realH=H;
 W-=2*pad;H-=y+bottom;
 scenes[story]();
 W=realW;H=realH;ctx.restore();
 focus=panels.findIndex(({p})=>ctx.isPointInPath(p,targetX*W-pad,targetY*H-y));
 if(opening===1&&!small){
  const text=['BREAK THE WIND','AFTER HOURS','HIGH TIDE'][names.indexOf(story)];
  type('CODERAINS   /   '+text,W*.5,H-bottom*.37,Math.min(W*.255,H*.39),H*.017,black);
 }
}
function resize(){
 const ratio=Math.min(devicePixelRatio,2,1920/Math.max(innerWidth,innerHeight));
 W=canvas.width=Math.round(innerWidth*ratio);H=canvas.height=Math.round(innerHeight*ratio);small=W/H<1.02;
 if(loaded){paint();wake()}
}
function wake(){if(loaded&&!hidden&&!turn&&!frameId)frameId=requestAnimationFrame(loop)}
function loop(now){
 frameId=0;if(turn||hidden)return;
 const dt=Math.min(.05,(now-last)/1000);last=now;
 if(!paused&&opening===1)time+=dt*(1+power*2.8);
 if(opening<1){
  opening=clamp((now-start)/5800);
  if(opening===1)topPage.classList.add('ready');
 }
 px+=(targetX-px)*.135;py+=(targetY-py)*.135;
 power+=((grab?1:0)-power)*.13;
 hover=hover.map((v,i)=>v+((i===focus?1:0)-v)*.13);
 paint();
 if(!paused||opening<1||Math.abs(px-targetX)+Math.abs(py-targetY)>.005||Math.abs(power-(grab?1:0))>.01)wake();
}
function visible(on){
 hidden=!on;
 document.documentElement.classList.toggle('in-intro',on);
 document.querySelectorAll('.masthead,#content,.skip-link').forEach(el=>el.inert=on);
 if(on)wake();
}
function replay(skip=false){
 start=performance.now();opening=skip?1:0;
 topPage.classList.toggle('ready',skip);paint();wake();
}
function choose(value){
 if(turn||!loaded)return;
 story=value;
 for(const btn of topPage.querySelectorAll('[data-story]'))btn.setAttribute('aria-pressed',btn.dataset.story===story);
 const url=new URL(location.href);url.searchParams.set('mode',story);
 if(!review)history.replaceState(null,'',url);
 time=0;replay(true);
}
function locate(){
 if(review)window.scrollTo(0,0);
 else window.navigateSite('#about',true);
}
function snapshot(){
 const leaf=document.createElement('canvas');
 leaf.width=W;leaf.height=H;leaf.className='leaf';
 leaf.getContext('2d').drawImage(canvas,0,0);
 topPage.appendChild(leaf);
 return leaf;
}
function beginTurn(reverse=false){
 if(reverse){visible(true);paint()}else locate();
 const leaves=[];
 if(story==='last'){
  const gutter=canvas.width*.018;
  const split=small?0:(panels[0].w+panels[2].x)*.5+gutter;
  const regions=small?[[0,0,1,.224],[0,.224,1,.71],[0,.71,1,1]]:
    [[0,0,split/W,.33],[0,.33,split/W,1],[split/W,0,1,.637],[split/W,.637,1,1]];
  for(const [l,a,r,b] of regions){
   const leaf=snapshot();leaf.style.clipPath='inset('+a*100+'% '+(1-r)*100+'% '+(1-b)*100+'% '+l*100+'%)';
   leaf.style.transformOrigin=l*100+'% 50%';
   leaves.push(leaf);
  }
 }else leaves.push(snapshot());
 turn={leaves,progress:reverse?1:0,reverse};
 topPage.classList.add('flipping');pose(turn.progress);
}
function pose(u){
 turn.progress=u;
 // First issue opens on the spine, second folds out in timed horizontal strips.
 if(story!=='surf'){
  turn.leaves.forEach((leaf,i)=>{
   const v=story==='last'?clamp((u-i*.106)/(1-(turn.leaves.length-1)*.106)):u;
   const lift=Math.sin(pi*v);
   leaf.style.transform='translateZ('+(-.2*lift*innerWidth)+'px) rotateY('+(-102*v)+'deg)';
   leaf.style.filter='brightness('+(1-.43*lift)+')';
   leaf.style.boxShadow='12px 0 '+(lift*54)+'px #0006';
  });
  return;
 }
 // A diagonal fold reflects the printed face on the verso.
 const c=turn.leaves[0].getContext('2d');
 const x=W+.38*H-u*(W*2+.76*H);
 c.clearRect(0,0,W,H);c.save();c.translate(x,0);c.rotate(.36);
 c.beginPath();c.rect(-4*W,-3*H,4*W,H*6);c.clip();
 function sheet(back){
  c.save();if(back)c.scale(-1,1);c.rotate(-.36);c.translate(-x,0);
  if(back){
   c.shadowBlur=30;c.shadowOffsetX=-14;c.shadowColor='#0009';c.fillStyle=white;c.fillRect(0,0,W,H);
   c.shadowBlur=0;c.shadowColor='transparent';c.globalAlpha=.16;
  }
  c.drawImage(canvas,0,0);c.restore();
 }
 sheet(false);sheet(true);
 const shine=c.createLinearGradient(-W*.13,0,0,0);
 shine.addColorStop(0,'#fff0');shine.addColorStop(.5,'#fff8');shine.addColorStop(1,'#0004');
 c.globalCompositeOperation='source-atop';c.fillStyle=shine;c.fillRect(-W*.13,-3*H,W*.13,H*6);c.restore();
}
function settle(to){
 const from=turn.progress,at=performance.now(),duration=still.matches?0:Math.abs(to-from)*(story==='last'?1370:1120);
 function step(now){
  const u=duration?clamp((now-at)/duration):1;
  pose(from+(to-from)*smooth(u));
  if(u<1){requestAnimationFrame(step);return}
  turn.leaves.forEach(el=>el.remove());turn=null;topPage.classList.remove('flipping');
  visible(!to);
  const hash=to?'#about':'#top';
  if(!review&&location.hash!==hash)history.pushState(null,'',hash);
  if(to){locate();const el=find('#about');el.tabIndex=-1;el.focus({preventScroll:true})}
  else{window.scrollTo(0,0);paint()}
 }
 requestAnimationFrame(step);
}
function enter(){
 if(!loaded||turn||grab)return;
 if(opening<1){replay(true);return}
 beginTurn();settle(1);
}
function point(e){targetX=e.clientX/innerWidth;targetY=e.clientY/innerHeight;wake()}
canvas.onpointerdown=e=>{
 if(!loaded||turn||grab)return;
 if(opening<1){replay(true);return}
 point(e);canvas.setPointerCapture(e.pointerId);
 grab={id:e.pointerId,x:e.clientX,y:e.clientY,at:performance.now()};
};
canvas.onpointermove=e=>{
 if(!turn)point(e);
 if(!grab||grab.id!==e.pointerId)return;
 const dx=grab.x-e.clientX,dy=grab.y-e.clientY;
 if(!turn&&Math.max(dx,dy)>18&&(grab.x>innerWidth*.82||performance.now()-grab.at<310))beginTurn();
 if(turn)pose(clamp(Math.max(dx/(innerWidth*.83),dy/(innerHeight*.72))));
};
canvas.onpointercancel=canvas.onpointerup=e=>{
 if(!grab||grab.id!==e.pointerId)return;
 const age=performance.now()-grab.at;
 const moved=Math.hypot(e.clientX-grab.x,e.clientY-grab.y);
 grab=null;
 if(turn)settle(e.type==='pointerup'&&(turn.progress>.32||age<300&&turn.progress>.1)?1:0);
 else if(age<280&&moved<10&&e.type==='pointerup')enter();
 wake();
};
canvas.onpointerleave=()=>{if(!grab){targetX=.5;targetY=.5;focus=-1;wake()}};
topPage.onwheel=e=>{if(e.deltaY>9&&!e.ctrlKey&&opening===1)enter()};
document.addEventListener('click',e=>{
 if(e.target.closest('a[href="#top"]')&&loaded&&hidden&&!turn){
  e.preventDefault();e.stopPropagation();beginTurn(true);settle(0);
 }
},true);
find('#read').onclick=enter;
find('#restart').onclick=()=>replay();
function pauseIcon(){find('#pause').textContent=paused?'▶':'Ⅱ';find('#pause').setAttribute('aria-label',paused?'播放':'暂停')}
find('#pause').onclick=()=>{paused=!paused;pauseIcon();wake()};
for(const btn of topPage.querySelectorAll('[data-story]'))btn.onclick=()=>choose(btn.dataset.story);
addEventListener('keydown',e=>{
 if(hidden||turn||e.altKey||e.ctrlKey||e.metaKey)return;
 if(names[Number(e.key)-1])choose(names[Number(e.key)-1]);
 if(['Enter',' ','ArrowLeft','ArrowDown'].includes(e.key)&&!e.target.closest('button')){e.preventDefault();enter()}
});
addEventListener('popstate',()=>{if(!turn)visible(!location.hash||location.hash==='#top')});
addEventListener('resize',resize);
const review=false;
visible(!hidden);
Promise.all([...names,'silhouette'].map(async key=>{
 const im=new Image();im.src=key+'.png';await im.decode();plates[key]=im;
})).then(()=>{
 resize();loaded=true;pauseIcon();choose(story);topPage.classList.add('loaded');
 if(!hidden&&!still.matches&&params.get('start')!=='color')replay();
}).catch(err=>{console.error(err);visible(false)});
