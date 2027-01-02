function drawPerspectivePort(g,{w,m,h,shore,X,lit,ink}){
 const {sin,cos,min,max,round,PI}=Math
 const scale=m?min(1.35,h*.0017):min(w/870,h*.00222)
 const left=698-X/scale,right=698+(w-X)/scale
 const start=m?left+(698-left)*.42:min(359,left+(698-left)*.53)
 let seed=413
 const rand=()=> (seed=seed*16807%2147483647)/2147483647
 const gray=n=>'rgb('+[n,n,n].join(',')+')'
 // Each digit is a three-bit row of the miniature terminal font.
 const font={'/':'11244','\\':'44211','+':'22722','-':'00700','_':'00007',
  '=':'07070','|':'22222','I':'72227','H':'55755','#':'57575','%':'51245',
  '.':'00002',':':'02020','^':'25000','*':'25752','~':'03500','M':'57555',
  "'":'22000',',':'00024','(':'24442',')':'21112'}
 const stamps={}
 function type(ch,x,y,v,size=1){
  const color=typeof v==='number'?gray(round(v)):v
  const key=ch+color
  let tile=stamps[key]
  if(!tile){
   tile=stamps[key]=document.createElement('canvas')
   tile.width=3;tile.height=5
   const c=tile.getContext('2d')
   c.fillStyle=color
   for(let j=0;j<5;j++)for(let i=0;i<3;i++)if(font[ch][j]&(4>>i))c.fillRect(i,j,1,1)
  }
  // Snap glyph boundaries once, so a fine stroke never disappears on a small screen.
  const width=max(3,round(3*size*scale)),height=max(5,round(5*size*scale))
  g.drawImage(tile,round(X+(x-698)*scale-width/2),round(shore+(y-220)*scale-height/2),width,height)
 }
 function mask(...points){
  g.beginPath()
  for(const [x,y] of points)g.lineTo(X+(x-698)*scale,shore+(y-220)*scale)
  g.fillStyle=ink;g.fill()
 }
 function row(x,end,y,ch,v,step=3){
  for(;x<end;x+=step)type(ch,x,y,v)
 }
 function slope(x,y,u,t,v){
  const n=Math.ceil(max(Math.abs(u-x)/2.6,Math.abs(t-y)/4.8))
  for(let j=0;j<n;j++){
   const k=(j+.5)/n
   type(u>x?'\\':'/',x+(u-x)*k,y+(t-y)*k,v)
  }
 }
 function windowAt(x,y,k,p=.65){
  const on=rand()<p,shade=['#fff4cd','#f9d585','#c49e63'][Math.floor(rand()*3)]
  type(rand()<.32?'I':'H',x,y,on&&lit?shade:43,k)
 }
 function fir(x,y,height){
  mask([x,y-height],[x-height*.18,y],[x+height*.18,y])
  for(let j=3;j<height;j+=3){
   const r=j*(.09+rand()*.105)
   row(x-r,x+r,y-height+j,'=',13+rand()*9)
   if(rand()<.44)type('.',x-r,y-height+j,95)
  }
 }
 // Project each terrace towards the same point above the bridge.
 const vp=m?start+82:475, horizon=137
 function house(x,y,b,d,k){
  const high=y-d,peak=high-(8+rand()*6)*k
  const a=x+b*.32,corner=x+b*.59
  const rise=(high-horizon)*(b*.41)/(Math.abs(vp-x)+b*.41)
  mask([x,y],[x,high],[a,peak],[x+b*.8,peak-rise],[x+b,high-rise],[x+b,y])
  for(let j=high+3*k;j<y;j+=5*k){
   for(let i=x+1.6*k;i<x+b;i+=3.2*k)
    type(i<corner?'M':':',i,j,i<corner?32:22,k)
  }
  slope(a,peak,x-1,high,158*k)
  slope(a,peak,corner,high,67*k)
  row(a+2,x+b*.8,peak,'-',97*k)
  row(x,corner,high,'-',80*k)
  if(rand()<.45)type('I',x+b*.7,peak-2,64)
  for(let i=x+3*k;i<x+b-1.6*k;i+=5.7*k){
   const dy=max(0,(i-corner)/(b*.41))*rise
   for(let j=high+4*k;j<y-2*k;j+=8*k)windowAt(i,j-dy,k*.98,.7)
  }
 }
 for(let x=left;x<right;x+=3){
  const y=166+9*sin(x*.034)+3*cos(x*.112)+rand()*3
  mask([x-2,y],[x+2,y],[x+2,220],[x-2,220])
  for(let j=y;j<220;j+=5)type(j<y+6?'%':'.',x,j,j<y+6?35:13+rand()*20)
 }
 const count=m?3:7,span=(643-start)/count
 for(let n=0;n<count;n++){
  const x=start+n*span
  mask([x-1,171],[x+span+1,171],[x+span,220],...Array.from({length:33},(_,i)=>
   [x+span*(1+cos(i*PI/32))/2,220-31*sin(i*PI/32)]))
  for(let i=0;i<32;i++){
   const angle=PI*(i+.5)/32
   const ch=i<4||i>=28?'|':i<12?'\\':i<20?'-':'/'
   type(ch,x+span*(1+cos(angle))/2,220-31*sin(angle),112,.86)
  }
  row(x,x+span,172,'-',151)
  row(x,x+span,168,'-',89)
  row(x,x+span,170,'|',59,4)
  type('|',x+4,166,125);type('#',x+4,163,214,.85)
 }
 for(let x=left;x<start;x+=7)fir(x,177+15*cos(x*.021),26+rand()*38)
 for(let depth of [340,200,85,34,0]){
  const k=620/(620+depth)
  let u=vp+(left-vp)/k-22
  while(true){
   const x=vp+(u-vp)*k
   if(x>start-14)break
   const b=18+rand()*15
   const base=depth?215-depth*.16+(17*cos(x*.021)+6*sin(x*.057)+x*.022)*min(1,depth/150):218
   const y=horizon+(base-horizon)*k
   house(x,y,b*k,(depth?15+rand()*14:9+rand()*10)*k,k)
   u+=b-.7
  }
  if(depth===85){
   for(const f of (m?[.18,.68]:[.12,.4,.72])){
    const x=left+(start-left)*f,y=f===.4?129:m?152:153
    mask([x-7,201],[x-7,y],[x-10,y],[x,y-32],[x+10,y],[x+7,y],[x+7,201])
    for(let i=0;i<8;i++)type(i%2?'|':'/',x-1.25*i,y-30+i*4,157,.84)
    for(let j=y;j<197;j+=5)type('|',x-6,j,86)
    for(let j=y-42;j<y-30;j+=5)type('|',x,j,143)
    row(x-4,x+5,y-39,'-',171)
    windowAt(x-2,y+6,1,1);windowAt(x+3,y+6,1,.8)
   }
  }
 }
 for(let x=602;x<right;x+=3){
  const y=max(160,215-(x-602)*.76)+10*sin(x*.042)+rand()*6
  mask([x-2,y],[x+2,y],[x+2,220],[x-2,220])
  for(let j=y;j<220;j+=5)type('|',x,j,13+rand()*13)
  type('.',x,y+rand()*15,74)
 }
 for(let x=620;x<683;x+=7)fir(x,198,26+rand()*27)
 for(let x=747;x<right+10;x+=5)fir(x,183,29+rand()*57)
 for(let x=715;x<808;x+=21)house(x,185+rand()*9,22,18+rand()*16,1)
 // The tower is backlit. Keep the centre dark and break the rim into bands.
 mask([681,181],[689,88],[682,88],[682,85],[688,85],[688,70],[683,70],
      [698,57],[713,70],[708,70],[708,85],[714,85],[714,88],[707,88],[715,181])
 for(let j=92;j<178;j+=5){
  const r=8+(j-92)*.08
  type('I',698-r,j,Math.floor(j/17)%2?100:46)
  type('|',698+r,j,60)
 }
 for(let j=104;j<158;j+=19)windowAt(698,j,1.25,.36)
 for(let j=47;j<=59;j+=5)type('|',698,j,8)
 row(694,704,50,'-',8)
 row(682,716,80,'-',8)
 row(682,716,83,'|',8,4)
 row(681,716,86,'=',102)
 for(let i=-1;i<=1;i++){
  const color=i===0&&lit?'#fff4ce':49
  type('#',698+i*6,75,color,1.45);type('#',698+i*6,79,color,1.45)
 }
 for(let x=662;x<724;x+=21)house(x,187,22,17,1)
 row(left,right,219,'=',119)
 const pixels=g.getImageData(0,0,w,shore).data
 const roof=Array.from({length:w},(_,x)=>{
  let y=0
  while(y<shore&&pixels[(y*w+x)*4+3]<100)y++
  return y
 })
 return {roof,lightY:shore-143*scale}
}