(()=>{
const host=document.getElementById('landing')
host.className='ascii ink'
document.title='雨落之前 · 灯下 · ASCII / CodeRains'
host.innerHTML=`<canvas aria-label="黑白字符港湾，点击天空打闪，点击水面泛起涟漪"></canvas>
<div class="readout"><span>+　<time></time>　/　<a href="https://github.com/BlackCoder0">GitHub ↗</a></span><div class="controls"><button id="weather"></button><button id="palette" aria-pressed="false">[ 关灯 ]</button></div></div>
<article><h2 aria-label="CodeRains"></h2><p>你好，我是晓雨。</p></article>
<div class="bottom"><span>点天空打闪　/　点水面起波纹</span><a href="#projects">电脑桌面 ↓</a></div>`
const find=s=>host.querySelector(s)
const glyphs={C:[15,16,16,16,16,16,15],O:[14,17,17,17,17,17,14],D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],R:[30,17,17,30,20,18,17],A:[14,17,17,31,17,17,17],I:[31,4,4,4,4,4,31],N:[17,25,25,21,19,19,17],S:[15,16,16,14,1,1,30]}
const title=Array.from({length:7},(_,y)=>Array.from('CODERAINS',ch=>Array.from({length:5},(_,x)=>glyphs[ch][y]&(16>>x)?['##','@@','##','%%','##','++','=='][y]:'  ').join('')).join('  ')).join('\n')
find('h2').textContent=title
const c=find('canvas'),g=c.getContext('2d'),sky=document.createElement('canvas'),s=sky.getContext('2d')
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
let paused=reduced,wind=0,target=0,clock=0,stamp=0,flash=-5,bolt=[],waves=[],visible=false
let W,H,cols,rows,dx,dy,shore,rain,lights,reflection
const bg='#0b0b0b',ice='#fff',gold='#ffca21'
let seed
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function mark(ctx,x,y,str,color){
 ctx.fillStyle=color
 ctx.fillText(str,Math.round(x*dx),Math.round((y+.5)*dy))
}
function build(){
 W=host.clientWidth;H=host.clientHeight
 if(!W||!H)return
 const ratio=Math.min(2,devicePixelRatio)
 for(const ctx of [g,s]){
  ctx.canvas.width=Math.round(W*ratio);ctx.canvas.height=Math.round(H*ratio)
  ctx.scale(ratio,ratio)
 }
 const heading=find('h2')
 const mobile=W<=700
 heading.style.setProperty('--fit',Math.min(1,W*(mobile ? .89:.59)/heading.offsetWidth))
 seed=739
 const size=Math.max(9,Math.min(15,Math.round(W/105),Math.floor(H/49)))
 dx=size*.575;dy=size*1.04
 cols=Math.ceil(W/dx);rows=Math.ceil(H/dy);shore=Math.floor(rows*.73)
 for(const ctx of [g,s]){ctx.font='bold '+size+'px Consolas, monospace';ctx.textBaseline='middle'}
 s.fillStyle='#fff';s.fillRect(0,0,W,H)
 const m=(x,y,ch,col=bg)=>mark(s,x,y,ch,col)
 const lampX=Math.round(cols*.794),lampY=Math.floor(rows*(mobile ? .395:.245))
 const roofline=Array(cols).fill(shore)
 lights=[];reflection=Array(cols).fill(0)
 // The roofs are stepped character silhouettes, with uneven brick courses.
 for(let layer=0;layer<2;layer++){
  let x=-2
  while(x<cols){
   const w=Math.floor(rnd()*8)+6
   const middle=x+Math.floor(w/2)
   const top=shore-Math.floor(rows*((layer?.043:.078)+rnd()*.074+.045*Math.abs(x/cols-.5)))
   const rise=rnd()<.65?Math.floor(w*.32):0
   if(!layer){
    const stack=x+2
    for(let n=0;n<4;n++)m(stack,top-n,'||')
    m(stack-1,top-4,'-++-')
    if(!rise)m(stack,top-5,' +')
   }
   for(let j=0;j<w;j++){
    const u=x+j
    if(u<0||u>=cols)continue
    const roof=top-Math.round(rise*(1-Math.abs(j-w/2)/(w/2)))
    roofline[u]=Math.min(roof,roofline[u])
    s.fillStyle=layer?bg:'#fff'
    s.fillRect(Math.floor(u*dx),roof*dy,Math.ceil(dx)+1,(shore-roof)*dy+1)
    for(let v=roof;v<shore;v++){
     if(v===roof)m(u,v,rise?(u<middle?'/':'\\'):'=',layer?'#bbb':bg)
     else if(!layer)m(u,v,j===0?'|':rnd()<.3?'#':':')
     else m(u,v,j===0?'|':rnd()<.38?'.':' ', '#555')
    }
   }
   if(layer){
    for(let j=1;j<w-1;j+=2)for(let y=top+1;y<shore-1;y+=2){
     const u=x+j
     if(u>=0&&u<cols&&rnd()<.57){lights.push([u,y]);reflection[u]++}
    }
   }
   x+=w
  }
 }
 s.fillStyle=bg;s.fillRect(0,shore*dy-1,W,H)
 m(0,shore,'='.repeat(cols),'#aaa')
 // Two hanging wires, a ribbed metal shade and a bare bulb.
 const bulb=lampY+6
 for(let x=0;x<cols;x++){
  const d=(x-lampX)/cols
  const y=lampY-2+rows*(.21*d-1.42*d*d)
  if(y<rows*(mobile ? .344:.085))continue
  const f=y-Math.floor(y)
  m(x,Math.floor(y),f<.3?"'":f<.65?'-':'_')
 }
 for(let y=mobile?lampY-2:0;y<lampY;y++)m(lampX,y,'|')
 const shade=['[=]','/###\\','/##@##\\','/##@@@##\\','/##@@@@@##\\','=============', '|###|','\\_/']
 shade.forEach((v,i)=>m(lampX-Math.floor(v.length/2),lampY+i,v))
 const birds=[[.48,.126],[.515,.145],[.549,.113]]
 if(!mobile)for(const [x,y] of birds)m(Math.round(cols*x),Math.round(rows*y),'v')
 rain=Array.from({length:Math.floor(cols*.93)},()=>[rnd()*cols,rnd()*shore,6+rnd()*14])
 harbor={lampX,bulb,roofline}
 waves=[];flash=-5
 render(performance.now()/1000)
}
let lit=true,harbor
function render(now){
 if(!W)return
 const {lampX,bulb,roofline}=harbor
 g.drawImage(sky,0,0,W,H)
 const m=(x,y,str,col)=>mark(g,x,y,str,col)
 if(lit){
  for(const [x,y] of lights)m(x,y,Math.sin(clock+x*2+y)>.74?'#':'=',gold)
  g.save();g.shadowBlur=10;g.shadowColor=gold
  m(lampX-1,bulb,'@@@',gold);m(lampX,bulb+1,'#',gold)
  g.restore()
  for(let n=0;n<(W<=700?4:6);n++){
   const j=n+2
   m(lampX-j,bulb+j-1,'/',gold);m(lampX+j,bulb+j-1,'\\',gold)
  }
 }
 waves=waves.filter(w=>now-w.t<1.6)
 for(let y=shore+1;y<rows;y++){
  const z=y-shore
  for(let x=0;x<cols;x++){
   let drift=(.6+z*.13)*(Math.sin(z*45+clock*2+x*.12)+Math.cos(x*.17-clock*1.3+z*11))
   let crest=0
   for(const wave of waves){
    const age=now-wave.t
    const d=Math.hypot((x-wave.x)*.5,(y-wave.y)*1.6)-age*15
    if(Math.abs(d)<2){crest=Math.max(crest,(1-age/1.6)*(1-Math.abs(d)/2));drift+=crest*6}
   }
   const i=Math.round(x+drift)
   const bright=lit&&(Math.abs(i-lampX)<2+z*.16||reflection[i]>z*.32)
   const k=Math.cos(x*2.7+z*127+clock*1.3)
   if(crest>.18)m(x,y,crest>.48?'=':'~',ice)
   else if(k>.12||bright&&k>-.45)m(x,y,k>.83?'=':k>.45?'~':'-',bright?gold:z<4?'#999':'#484848')
  }
 }
 for(const [x,y,v] of rain){
  const row=Math.floor((y+clock*v)%shore),col=Math.floor((cols+x+row*wind)%cols)
  const ch=wind<-.1?'/':wind>.1?'\\':"'"
  m(col,row,ch,row<roofline[col]?'#bababa':'#777')
 }
 if(now-flash<.48){
  g.globalAlpha=1-(now-flash)/.48
  for(const [x,y,ch] of bolt)m(x,y,ch,y<roofline[x]?bg:ice)
  g.globalAlpha=1
 }
}
function strike(e){
 const x=Math.floor(e.offsetX/dx),y=Math.floor(e.offsetY/dy),t=performance.now()/1000
 const {lampX,bulb}=harbor
 if(Math.abs(x-lampX)<8 && Math.abs(y-bulb)<7){find('#palette').click();return}
 if(y>=shore){waves.push({x,y,t});waves=waves.slice(-6)}
 else{
  bolt=[];flash=t
  let a=x
  for(let j=0;j<shore;j++){
   const step=Math.round(Math.random()*4-2)
   a+=step
   bolt.push([a,j,step<0?'/':step>0?'\\':'|'])
   if(j%7===2)for(let k=1;k<5;k++)bolt.push([a-k,j+k,'/'])
  }
 }
}
c.addEventListener('click',strike)
c.onpointermove=e=>{target=(e.offsetX/W-.5)*.8}
c.onpointerleave=()=>target=0
const button=find('#weather')
function label(){button.textContent=paused?'[ 继续 ]':'[ 暂停 ]'}
button.onclick=()=>{paused=!paused;label()}
find('#palette').onclick=e=>{
 lit=!lit
 e.currentTarget.textContent=lit?'[ 关灯 ]':'[ 开灯 ]'
 e.currentTarget.setAttribute('aria-pressed',String(!lit))
 render(performance.now()/1000)
}
label()
new ResizeObserver(build).observe(host)
new IntersectionObserver(([entry])=>visible=entry.isIntersecting).observe(host)
function tick(ms){
 if(visible&&!document.hidden&&ms-stamp>60){
  const now=ms/1000
  if(!paused){clock+=Math.min(.1,(ms-stamp)/1000);wind+=(target-wind)*.16}
  stamp=ms
  if(!paused||now-flash<.6||waves.length)render(now)
  const time=new Date().toTimeString().slice(0,5)
  if(find('time').textContent!==time)find('time').textContent=time
 }
 requestAnimationFrame(tick)
}
requestAnimationFrame(tick)
})()