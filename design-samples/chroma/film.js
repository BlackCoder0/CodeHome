const $=id=>document.getElementById(id),cv=$('scene'),g=cv.getContext('2d',{alpha:false}),TAU=2*Math.PI
const cols=['#00f7ec','#ff205b','#ffee00','#3d60ff','#ff58ee','#74ff53','#ff6932','#e9faff']
const rnd=i=>{const n=Math.sin(132.74*i+3.91)*45767;return n-Math.floor(n)}
const sat=v=>Math.max(0,Math.min(1,v)),ease=v=>1-(1-sat(v))**3
const layers={},names=['rain','sky','lane','bay','sea','blue']
let w,h,S,mobile,x=.52,y=.45,hold=null,charge=0,burst=-5,now=0,t=0,last=0,playing=!matchMedia('(prefers-reduced-motion:reduce)').matches
const titles=['显影','越界','乘风','失重','超频','余夏']
function resize(){
 const d=Math.min(2,devicePixelRatio,2000/innerWidth)
 cv.width=innerWidth*d;cv.height=innerHeight*d
 w=cv.width;h=cv.height;S=Math.min(w,h);mobile=w<h
}
resize();addEventListener('resize',resize)
function box(X,Y,W,H,c){g.fillStyle=c;g.fillRect(X,Y,W,H)}
function txt(s,X,Y,size,c,face='900 Arial',align='left',max=w){
 g.textAlign=align;g.fillStyle=c
 const [weight,...family]=face.split(' ');g.font=weight+' '+size+'px '+family.join(' ')
 g.fillText(s,X,Y,max)
}
function path(vertices,c,width=0){
 g.beginPath();for(const [a,b] of vertices)g.lineTo(a,b)
 if(width){g.strokeStyle=c;g.lineWidth=width;g.stroke()}else{g.closePath();g.fillStyle=c;g.fill()}
}
function circle(a,b,r,c){g.beginPath();g.arc(a,b,r,0,TAU);g.fillStyle=c;g.fill()}
function still(src,filter){
 const el=document.createElement('canvas');el.width=src.width;el.height=src.height
 const c=el.getContext('2d');c.filter=filter;c.drawImage(src,0,0);return el
}
function photo(name,q,zoom=1){
 const n=Math.floor(sat(q)*15),z=Math.max(w/480,h/270)*zoom
 g.drawImage(layers[name],n%4*480,Math.floor(n/4)*270,480,270,(w-480*z)/2,(h-270*z)/2,480*z,270*z)
}
function ribbon(X,Y,angle,len,width,f,seed,color){
 const a=[],b=[],curv=(rnd(seed+33)-.5)*1.2,phase=rnd(seed+51)*TAU
 const N=30
 for(let j=0;j<=N;j++){
  const u=j/N,d=u*len
  const r=angle+curv*u+.125*Math.sin(u*5+phase+f*1.7)*u
  const A=X+d*Math.cos(r),B=Y+d*Math.sin(r)
  const th=width*Math.sin(Math.PI*u)**.72*(.6+.4*Math.cos(u*7+phase+f))
  a.push([A-Math.sin(r)*th,B+Math.cos(r)*th]);b.push([A+Math.sin(r)*th,B-Math.cos(r)*th])
 }
 path(a.concat(b.reverse()),color)
 if(width>S*.007)path(a,'#ffffffa8',S*.0011)
}
function spray(X,Y,p,f,amount=1){
 if(p<=0)return
 g.save()
 for(let i=1;i<=74*amount;i++){
  const angle=-1.25+(rnd(i)-.5)*2.1+(x-.5)*.5
  const len=S*(.15+rnd(i+88)*1.06)*p
  ribbon(X,Y,angle,len,S*(i%4?.001+.006*rnd(i+97):.023*rnd(i+55)),f,i,cols[i%8])
 }
 for(let i=0;i<340*amount;i++){
  const a=rnd(i+38)*TAU,dist=(.02+((rnd(i+876)+f*.16)%1)**1.5)*p
  const u=X+Math.cos(a)*S*dist*1.14,v=Y+Math.sin(a)*S*dist-S*dist*.46
  const r=S*(.001+Math.pow(rnd(i+93),4)*.023)*p
  g.save();g.translate(u,v);g.rotate(a+f*(rnd(i)-.5)*3)
  if(i%7===0)txt(['!','雨','＊','/','+'][i%5],0,0,Math.max(5,r*2),cols[i%8])
  else path([[0,-r],[r*(.6+i%3),0],[r*.3,r],[0,r*.4]],cols[i%8])
  g.restore()
 }
 g.restore()
}
function fan(X,Y,f){
 g.save();g.translate(X,Y);g.rotate(f*.09)
 for(let i=0;i<96;i++){g.rotate(TAU/96);box(S*.368,0,i%8?S*.01:S*.046,1.2,'#fff9')}
 g.restore()
}
function portrait(Q,final){
 const beat=(t*2)%1,p=ease((Q-.1)/.7),bw='#090b11'
 box(0,0,w,h,bw)
 const cX=w*(mobile?.5:.61)+(x-.5)*S*.045,cY=h*(mobile?.58:.575)+(y-.5)*S*.035
 const H=(mobile?w*1.19:h*1.08)*(final?1.04:1.13-.13*p)+S*.017*(1-beat)**4
 const W=H*1331/1080,X=cX-W*.553,Y=cY-H*.46
 const A=X+W*.68,B=Y+H*.36
 g.save();g.translate(w*.5,h*.5);g.rotate(-.20)
 for(let i=-4;i<6;i++)box(-w,i*S*.12,w*2,1,'#ffffff18')
 g.restore()
 fan(A,B,t)
 const intro=final?1:ease((Q-.52)*.83)
 spray(A,B,intro,t,1)
 if(final){
  for(let j=0;j<54;j++){
   const a=rnd(j+50)*TAU,d=S*(.16+rnd(j)*.81)
   ribbon(A,B,a,d,S*(.004+rnd(j+374)**3*.052),t*.5,j,cols[(j+1)%8])
  }
 }
 const M=mobile?w*.264:Math.min(w*.153,h*.295)
 const base=h*(mobile?.25:.42)
 const tx=mobile?.04*w:.033*w
 g.save();g.translate(tx,base);g.transform(1,0,-.115,1,0,0)
 txt(final?'色':'SUM',0,0,M,'#fffef1',final?'900 serif':'900 Arial')
 txt(final?'彩':'MER',0,M*(final?1:.735),M,final?'#f6ff21':'#fffef1',final?'900 serif':'900 Arial')
 g.restore()
 g.drawImage(final?layers.color:layers.gray,X,Y,W,H)
 if(final){
  for(let j=0;j<85;j++){
   const a=rnd(j+237)*TAU,r=S*(.25+.66*((rnd(j+199)+t*.12)%1))
   const u=A+Math.cos(a)*r,v=B+Math.sin(a)*r,l=S*(.01+rnd(j+40)**3*.065)
   if(Math.hypot(u-cX,v-cY)<S*.19)continue
   g.save();g.translate(u,v);g.rotate(a+Math.sin(t+j))
   path([[-l,0],[l*.75,-l*.3],[l*.5,l*.36]],cols[j%8])
   path([[-l,0],[l*.5,l*.36],[0,l*.46]],'#fff9');g.restore()
  }
 }
 const R=S*(.03+.105*p+.13*charge)
 g.save()
 g.translate(A,B);g.rotate(-.32+(y-.5)*.3)
 g.beginPath();g.moveTo(-w,-R*1.8);g.lineTo(w,-R*.18);g.lineTo(w,R*.38);g.lineTo(-w,R*1.25);g.closePath();g.clip()
 g.rotate(.32-(y-.5)*.3);g.translate(-A,-B)
 g.drawImage(layers.color,X,Y,W,H)
 g.globalCompositeOperation='screen'
 for(let i=0;i<9;i++)ribbon(A,B,-2.92+rnd(i)*.16,S*(.38+rnd(i)*.7),S*.004,t,i,cols[i%8])
 g.restore()
 
 for(let i=0;i<22;i++)ribbon(A,B,-1.25+(rnd(i+10)-.5)*1.68,S*intro*(.16+rnd(i+28)*.6),S*(i%3?.003:.013),t,i+4,cols[(i+3)%8])
 for(let i=0;i<14;i++)ribbon(A,B,.57+rnd(i+905)*1.06,S*(.2+.7*rnd(i+6))*intro,S*.004,t,i+17,cols[i%8])
 if(mobile){
  box(0,h*.8,w,h*.2,bw)
  txt('夏 日 超 频',w*.94,h*.86,w*.075,'#fcff3e','700 serif','right')
 }else{
  txt('夏 日 超 频',w*.055,h*.802,S*.054,'#00f7ec','700 serif')
  txt('OVERDRIVE    /    07',w*.055,h*.843,S*.018,'white','400 monospace')
 }
}
function coast(i,q){
 const b=Math.floor(q*2),u=q*.25,f=t*2%1
 const key=i===1?['lane','sky','bay','sea'][Math.floor(q)]:i===2?'bay':i===3?'sea':['sky','blue','lane','bay'][Math.floor(q)]
 photo(key,i===1||i===4?q%1:u,1.04+.08*u+.018*(1-f)**4)
 box(0,0,w,h,i===2?'#00374229':'#09254722')
 if(i===3){
  g.save();g.globalCompositeOperation='multiply';box(0,0,w,h,'#00e6ff');g.restore()
  const r=S*.19;circle(w*.73,h*.34,r,'#ff502a')
  g.save();g.translate(.23*w,.46*h);g.rotate(-.12)
  txt('风',0,0,S*.39,'white','300 serif')
  txt('从海面经过',0,S*.136,S*.067,'white','400 serif')
  g.restore()
 }
 const cx=w*.52+(x-.5)*S*.16,cy=h*(.51+.025*Math.sin(q*2))
 for(let j=1;j<=46;j++){
  const a=rnd(j+51)*TAU,d=Math.pow((rnd(j)+t*.42)%1,2)
  ribbon(cx,cy,a,d*Math.max(w,h)*.87,S*(j%6?.0025:.023),t*.63,j,cols[j%8])
 }
 if(i!==3){
  const words=i===1?['疾','走','一','夏']:i===2?['风','向','偏','南']:['雨','后','失','重']
  const count=i===2?4:1,size=S*(count===4?.178:.53)
  for(let j=0;j<count;j++){
   const letter=words[count===1?Math.floor(q):j],U=count===1?w*.5:w*(.17+j*.22),V=h*(.58+.04*Math.sin(j*1.5+t*3))
   if(q>.15*j){
    txt(letter,U+S*.006,V+S*.006,size,'#07366977','400 serif','center')
    txt(letter,U,V,size,'#fff','400 serif','center')
   }
  }
  if(i===4){
   g.save();g.globalCompositeOperation='difference'
   box(w*(1-f)-w*.16,0,w*.19,h,cols[b]);g.restore()
  }
 }
 for(let j=0;j<98;j++){
  const r=(rnd(j+210)+t*.36)%1,a=rnd(j+10)*TAU
  const X=cx+Math.cos(a)*w*r,Y=cy+Math.sin(a)*h*r
  g.save();g.translate(X,Y);g.rotate(a+t*(1+rnd(j)))
  box(0,0,S*r*.037,S*r*.013,cols[j%8]);g.restore()
 }
 for(const sy of [.14,.81])path([[w*.045,h*sy],[w*.955,h*sy]],'#fffe',1)
 txt(['','01    /    ACCELERATE','02    /    SOUTH WIND','03    /    FLOAT','04    /    AFTER RAIN'][i],w*.05,h*.795,S*.021,'white','600 monospace')
}
function paint(){
 const i=Math.min(5,Math.floor(t/4)),q=t-i*4
 if(i===0||i===5)portrait(q,i===5)
 else coast(i,q)
 if(i===0&&q>3.5||i===4&&q>3.5){
  const v=(q-3.5)*2
  for(let j=0;j<16;j++)ribbon(-w*.1,h*rnd(j+2),0,w*1.65*v,h*(.02+.09*rnd(j+92)),v,j,cols[j%8])
 }
 if(charge>.001){
  for(let j=0;j<50;j++){
   const a=j*2.4+now*3,r=S*(.11+.32*rnd(j))*(1-.75*charge)
   ribbon(x*w,y*h,a,r,S*.005*charge,now,j,cols[j%8])
  }
 }
 const age=now-burst
 if(age<1.45){g.save();g.globalAlpha=sat((1.45-age)*1.6);spray(bx,by,ease(age*2.5)*1.65,age,1);g.restore()}
 $('phase').textContent='0'+(i+1)+'　'+titles[i]
 $('seek').value=t*1000
 $('seek').style.background='linear-gradient(to right,#ebff35 '+t/24*100+'%,#ffffff44 0)'
 $('clock').textContent=String(Math.floor(t)).padStart(2,'0')+' / 24'
}
let bx=0,by=0,ac,master,sound=false,slot=-1
function hit(freq,at,len,type,level,end){
 const o=ac.createOscillator(),v=ac.createGain()
 o.type=type;o.frequency.setValueAtTime(freq,at)
 if(end)o.frequency.exponentialRampToValueAtTime(end,at+len)
 v.gain.setValueAtTime(.0001,at);v.gain.exponentialRampToValueAtTime(level,at+.006);v.gain.exponentialRampToValueAtTime(.0001,at+len)
 o.connect(v);v.connect(master);o.start(at);o.stop(at+len+.01)
}
function rhythm(){
 const s=Math.floor(t*8)
 if(!sound||s===slot||!playing)return
 slot=s
 const a=ac.currentTime,root=[110,146.83,130.81,98,164.81,110][Math.floor(s/32)]
 if(s%4===0)hit(137,a,.21,'sine',.47,40)
 if(s%8===4)hit(370,a,.1,'triangle',.18,124)
 if(s%4===2)hit(5900,a,.032,'square',.025,3000)
 if(s%4===0||s%8===3)hit(root/2,a,.27,'triangle',.29)
 if(s%4===1||s%8===6)hit(root*[2,3,4,5,6,4,3,2][Math.floor(s/4)%8],a,.29,'sine',.14)
}
$('sound').onclick=async()=>{
 if(!ac){ac=new AudioContext();master=ac.createGain();master.connect(ac.destination)}
 await ac.resume();sound=!sound;master.gain.value=sound?.54:0
 $('sound').textContent=sound?'声音 ON':'声音 OFF'
 $('sound').setAttribute('aria-pressed',sound)
}
function toggle(){playing=!playing;$('play').textContent=playing?'Ⅱ':'▶'}
$('play').onclick=toggle
$('play').textContent=playing?'Ⅱ':'▶'
$('seek').oninput=e=>{if(playing)toggle();t=Math.min(23.999,+e.target.value/1000);paint()}
function skip(n){t=(Math.floor(t/4)+n+6)%6*4;paint()}
$('previous').onclick=()=>skip(-1);$('next').onclick=()=>skip(1)
$('full').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.()
addEventListener('keydown',e=>{if(e.target!==document.body)return
 if(e.code==='Space'){e.preventDefault();toggle()}
 if(e.key==='ArrowLeft')skip(-1)
 if(e.key==='ArrowRight')skip(1)
})
function pointer(e){x=e.clientX/innerWidth;y=e.clientY/innerHeight}
cv.onpointermove=pointer
cv.onpointerdown=e=>{cv.setPointerCapture(e.pointerId);pointer(e);hold=now;$('hint').style.display='none'}
cv.onpointerup=e=>{pointer(e);hold=null;burst=now;bx=x*w;by=y*h;if(sound)hit(430,ac.currentTime,.36,'sine',.22,1280)}
cv.onpointercancel=()=>hold=null
function tick(ms){
 const dt=last?(ms-last)/1000:0
 if(dt<.027&&last){requestAnimationFrame(tick);return}
 last=ms;now=ms/1000
 if(playing&&!document.hidden)t=(t+Math.min(dt,.15))%24
 charge=hold===null?0:sat((now-hold)*1.5)
 paint();rhythm();requestAnimationFrame(tick)
}
Promise.all(names.map(async name=>{
 const src=new Image();src.src=window.embedded?.[name]||name+'.webp';await src.decode();layers[name]=src
})).then(()=>{
 layers.gray=still(layers.rain,'grayscale(1) contrast(1.35) brightness(.90)')
 layers.color=still(layers.rain,'saturate(2.4) contrast(1.1)')
 $('load').remove();requestAnimationFrame(tick)
}).catch(()=>{$('load').textContent='画面加载失败，点击刷新';$('load').style.pointerEvents='auto';$('load').onclick=()=>location.reload()})
