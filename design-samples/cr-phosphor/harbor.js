function makeHarbor(tube){
let density=1
const glyphs={C:[15,16,16,16,16,16,15],O:[14,17,17,17,17,17,14],D:[30,17,17,17,17,17,30],E:[31,16,16,30,16,16,31],R:[30,17,17,30,20,18,17],A:[14,17,17,31,17,17,17],I:[31,4,4,4,4,4,31],N:[17,25,25,21,19,19,17],S:[15,16,16,14,1,1,30]}
const title=Array.from({length:7},(_,y)=>Array.from('CODERAINS',ch=>Array.from({length:5},(_,x)=>glyphs[ch][y]&(16>>x)?['##','@@','##','%%','##','++','=='][y]:'  ').join('')).join('  ')).join('\n')

const c=document.createElement('canvas'),g=c.getContext('2d'),sky=document.createElement('canvas'),s=sky.getContext('2d')
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
let wind=0,target=0,clock=0,stamp=0,flash=-5,bolt=[],waves=[],visible=false
let W,H,cols,rows,dx,dy,shore,rain,lights,reflection
const bg='#0b0b0b',ice='#fff',gold='#fff'
let seed
function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function mark(ctx,x,y,str,color){
 ctx.fillStyle=color
 ctx.fillText(str,Math.round(x*dx),Math.round((y+.5)*dy))
}
function build(){
 W=tube.clientWidth;H=tube.clientHeight
 if(!W||!H)return
 const ratio=density
 for(const ctx of [g,s]){
  ctx.canvas.width=Math.round(W*ratio);ctx.canvas.height=Math.round(H*ratio)
  ctx.scale(ratio,ratio)
 }
 const mobile=W<=700
 seed=739
 const size=Math.max(9,Math.min(15,Math.round(W/105),Math.floor(H/49)))
 dx=size*.575;dy=size*1.04
 cols=Math.ceil(W/dx);rows=Math.ceil(H/dy);shore=Math.floor(rows*.73)
 for(const ctx of [g,s]){ctx.font='bold '+size+'px Consolas, monospace';ctx.textBaseline='middle'}
 const black='#090909'
 s.fillStyle=black;s.fillRect(0,0,W,H)
 const m=(x,y,ch,col=ice)=>mark(s,x,y,ch,col)
 const lampX=Math.round(cols*.794),lampY=Math.floor(rows*(mobile?.395:.245)),bulb=lampY+6
 const R=Math.min(W*.156,H*(mobile?.115:.176))
 const cx=(lampX+.5)*dx,cy=(lampY+2)*dy
 const inMoon=(x,y)=>Math.hypot((x+.5)*dx-cx,(y+.5)*dy-cy)<R
 for(let i=0;i<cols*rows*.029;i++)m(Math.floor(rnd()*cols),Math.floor(rnd()*shore),i%11?'.':'+',i%3?'#626262':ice)
 // Cut the moon into the same type grid as the skyline.
 for(let y=0;y<shore;y++)for(let x=0;x<cols;x++){
  if(!inMoon(x,y))continue
  s.fillStyle=ice;s.fillRect(Math.floor(x*dx),Math.floor(y*dy),Math.ceil(dx)+1,Math.ceil(dy)+1)
  if(rnd()<.06)m(x,y,'.','#aaa')
 }
 for(let k=0;k<2;k++)for(let x=0;x<cols;x++){
  const d=(x-lampX)/cols,y=Math.floor(lampY-3+k*2+rows*(.25*d-1.5*d*d))
  if(y<1||mobile&&y<rows*.31)continue
  m(x,y,k?'-':'_',inMoon(x,y)?black:'#999')
 }
 for(let y=mobile?lampY-3:0;y<lampY;y++)m(lampX,y,'|',inMoon(lampX,y)?black:ice)
 const shade=['[=]','/###\\','/##@##\\','/##@@@##\\','/##@@@@@##\\','=============','|###|','\\_/']
 shade.forEach((v,i)=>m(lampX-Math.floor(v.length/2),lampY+i,v,black))
 lights=[];reflection=Array(cols).fill(0)
 const roofline=Array(cols).fill(shore)
 // Three receding blocks of warehouses, aerials and narrow lit windows.
 for(let tier=0;tier<3;tier++){
  for(let x=-2;x<cols;){
   const w=4+Math.floor(rnd()*9)
   const top=shore-Math.floor(rows*((mobile?.046:.075)+rnd()*.09+.06*Math.abs(x/cols-.5))*(1-tier*.24))
   const color=['#676767','#bcbcbc',ice][tier]
   const peak=rnd()<.45
   if(!tier&&rnd()<.48){m(x+1,top-2,'+','white');m(x+1,top-1,'|')}
   for(let j=0;j<w;j++){
    const u=x+j
    if(u<0||u>=cols)continue
    const v=top-(peak?Math.floor(Math.min(j,w-j)*.57):0)
    roofline[u]=Math.min(roofline[u],v)
    s.fillStyle=black;s.fillRect(Math.floor(u*dx),Math.floor(v*dy),Math.ceil(dx)+1,(shore-v+1)*dy)
    m(u,v,peak?(j<w/2?'/':'\\'):'=',color)
    for(let z=v+1;z<shore;z++){
     if(j===0)m(u,z,'|',color)
     else if(tier===0)m(u,z,rnd()<.46?'#':':',color)
     else if(j%2&&z%2&&rnd()<.7){lights.push([u,z]);reflection[u]++}
     else if(rnd()<.28)m(u,z,'.','#888')
    }
   }
   x+=w
  }
 }
 // A long arc of light across the quay.
 s.fillStyle=ice;s.fillRect(0,shore*dy,W,H)
 m(0,shore,'#'.repeat(cols),black)
 m(0,shore+1,'='.repeat(cols),black)
 rain=Array.from({length:Math.floor(cols*.8)},()=>[rnd()*cols,rnd()*shore,5+rnd()*11])
 harbor={lampX,bulb,roofline,inMoon}
 waves=[];flash=-5
 render(performance.now()/1000)
}
let lit=true,harbor
function render(now){
 if(!W)return
 const {lampX,bulb,inMoon}=harbor
 g.drawImage(sky,0,0,W,H)
 const m=(x,y,str,col=bg)=>mark(g,x,y,str,col)
 if(lit){
  for(const [x,y] of lights)m(x,y,Math.sin(clock+x*2+y)>.74?'#':'=',gold)
  m(lampX-1,bulb,'@@@',gold);m(lampX,bulb+1,'#',gold)
  for(let j=2;j<=5;j++){
   m(lampX-j,bulb+j-1,'/',gold);m(lampX+j,bulb+j-1,'\\',gold)
  }
 }
 waves=waves.filter(w=>now-w.t<1.6)
 for(let y=shore+2;y<rows;y++){
  const z=y-shore-2
  for(let x=0;x<cols;x++){
   const drift=(.6+z*.2)*Math.sin(z*35+clock*1.5+x*.14)
   const i=Math.round(x+drift)
   const crest=waves.some(w=>Math.abs(Math.hypot((x-w.x)*.5,(y-w.y)*1.7)-(now-w.t)*14)<1)
   const k=Math.sin(x*.75+z*89+clock*.83)+.35*Math.cos(x*3.5+z)
   if(crest)m(x,y,'#')
   else if(lit&&Math.abs(i-lampX)<2+z*.5&&k>-.4)m(x,y,'#','#080808')
   else if(k>-.85+z*.16+(reflection[i]?-.3:0))m(x,y,z<2?'#':k>.8?'=':'~')
  }
 }
 for(const [x,y,v] of rain){
  const j=Math.floor((y+clock*v)%shore),i=Math.floor((cols+x+j*wind)%cols)
  if(!inMoon(i,j))m(i,j,wind<-.1?'/':wind>.1?'\\':"'",'#828282')
 }
 if(now-flash<.48){
  g.globalAlpha=1-(now-flash)/.48
  for(const [x,y,ch] of bolt)m(x,y,ch,inMoon(x,y)?bg:ice)
  g.globalAlpha=1
 }
}

 return {
  title,
  size(ratio){density=ratio;build()},
  paint(t,x){clock=t;wind=x*.35;render(t);return c}
 }
}
