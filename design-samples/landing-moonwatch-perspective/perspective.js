/* Architectural surfaces are projected first; visible marks are ASCII glyphs.
   Dimensions are in model units. Depth recedes toward a shared vanishing point. */
function drawPerspectivePort(g,{w,h,m,shore,X,Y,R,lit,ink,gold}){
 const {sin,cos,abs,min,max,hypot,floor,round,PI}=Math
 const unit=w/(m?670:900),wide=w/unit,vp=wide*.60,focal=690
 const rnd=n=>abs(sin(n*157.83+8.3)*48271)%1
 const charW=m?3.4:3.5,charH=charW*1.78
 const colors={near:'#d5d5d5',side:'#747474',far:'#505050',edge:'#efefef',roof:'#a6a6a6'}
 let glyphs=0
 const project=([x,depth,z])=>{
  const scale=focal/(focal+depth)
  return [(vp+(x-vp)*scale)*unit,shore-(z+depth*.34)*scale*unit]
 }
 const lerp=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t)
 function path(points){
  const p=new Path2D()
  points.forEach((point,i)=>{const [x,y]=project(point);if(i)p.lineTo(x,y);else p.moveTo(x,y)})
  p.closePath();return p
 }
 function glyph(ch,a,b,c,color){
  const A=project(a),B=project(b),C=project(c)
  if(A[0]<-18||A[0]>w+18||A[1]<0||A[1]>shore+12)return
  g.save()
  g.transform((B[0]-A[0])/charW,(B[1]-A[1])/charW,(C[0]-A[0])/charH,(C[1]-A[1])/charH,A[0],A[1])
  g.font='bold '+(charW/.60)+'px Consolas,monospace'
  g.textBaseline='alphabetic';g.textAlign='left';g.fillStyle=color
  g.fillText(ch,0,charH*.79);g.restore();glyphs++
 }
 function edge(a,b,color=colors.edge,ch){
  const A=project(a),B=project(b),dx=B[0]-A[0],dy=B[1]-A[1]
  const n=max(1,round(hypot(dx,dy)/(m?4.5:5)))
  const letter=ch||(abs(dx)>abs(dy)*2.6?'_':abs(dy)>abs(dx)*2.4?'|':dx*dy>0?'\\':'/')
  g.fillStyle=color;g.font='bold '+(m?6:7)+'px Consolas,monospace';g.textBaseline='middle';g.textAlign='center'
  for(let i=0;i<=n;i++){
   const t=i/n
   g.fillText(letter,round(A[0]+dx*t),round(A[1]+dy*t))
   glyphs++
  }
 }
 function surface(points,type,shade,seed=1,{windowed=false,cut,outline=true}={}){
  const [a,b,,d]=points,A=project(a),B=project(b),D=project(d)
  const nx=max(1,round(hypot(B[0]-A[0],B[1]-A[1])/charW))
  const ny=max(1,round(hypot(D[0]-A[0],D[1]-A[1])/charH))
  const shape=path(points)
  if(cut){
   cut.forEach((uv,i)=>{const point=project(lerp(lerp(a,b,uv[0]),lerp(d,points[2],uv[0]),uv[1]));if(i)shape.lineTo(...point);else shape.moveTo(...point)})
   shape.closePath()
  }
  g.save();g.clip(shape,'evenodd');g.fillStyle=ink;g.fill(shape,'evenodd')
  for(let row=0;row<ny;row++)for(let col=0;col<nx;col++){
   const u=col/nx,v=row/ny,coin=rnd(col*13+row*97+seed)
   const q=(s,t)=>lerp(lerp(a,b,s),lerp(d,points[2],s),t)
   let ch='.',color=shade
   if(type==='roof')ch=coin>.36?(row%2?'///: ':'==-  ')[col%5]:' '
   else if(type==='stone')ch=coin>.88?'#':coin>.56?':':coin>.15?'.':' '
   else ch=coin>.88?':':coin>.6?'.':' '
   if(windowed&&col%4===1&&row%3===1&&v>.14&&u>.055&&u<.9){
    ch=lit?(coin>.3?'#':'='):':';color=lit?(coin>.8?'#fff6d4':gold):'#484848'
   }else if(windowed&&col%4===3&&row%3===1&&coin>.57){ch='|';color=shade}
   if(ch===' ')continue
   glyph(ch,q(u,v),q((col+1)/nx,v),q(u,(row+1)/ny),color)
  }
  g.restore()
  if(outline)for(let i=0;i<4;i++)edge(points[i],points[(i+1)%4],shade)
 }
 function triangle(points,color,seed){
  const A=project(points[0]),B=project(points[1]),C=project(points[2]),p=path(points)
  g.save();g.clip(p);g.fillStyle=ink;g.fill(p)
  g.font='bold '+(charW/.6)+'px Consolas,monospace';g.textAlign='left';g.textBaseline='middle'
  for(let y=min(A[1],B[1],C[1]);y<=max(A[1],B[1],C[1]);y+=charH){
   for(let x=min(A[0],B[0],C[0]);x<=max(A[0],B[0],C[0]);x+=charW){
    g.fillStyle=rnd(x+y+seed)>.9?'#aaa':color;g.fillText(rnd(x*7+y)>.7?':':'.',round(x),round(y));glyphs++
   }
  }
  g.restore();edge(points[0],points[1],color);edge(points[1],points[2],color);edge(points[2],points[0],color)
 }
 function house(x,depth,z,b,height,length,seed,bright=false){
  const peak=b*(.32+.15*rnd(seed)),ridge=x+b*.47
  const face=bright?colors.near:depth>70?'#777':'#b4b4b4',side=depth>70?'#404040':colors.side
  // The recessed side and two inclined roof planes meet the front gable.
  surface([[x+b,depth,height+z],[x+b,depth+length,height+z],[x+b,depth+length,z],[x+b,depth,z]],'wall',side,seed,{windowed:true})
  surface([[x,depth+length,height+z],[ridge,depth+length,height+peak+z],[ridge,depth,height+peak+z],[x,depth,height+z]],'roof',colors.roof,seed+1)
  surface([[ridge,depth+length,height+peak+z],[x+b,depth+length,height+z],[x+b,depth,height+z],[ridge,depth,height+peak+z]],'roof',side,seed+3)
  surface([[x,depth,height+z],[x+b,depth,height+z],[x+b,depth,z],[x,depth,z]],'wall',face,seed+7,{windowed:true})
  triangle([[x,depth,height+z],[ridge,depth,height+peak+z],[x+b,depth,height+z]],face,seed)
  edge([ridge,depth,height+peak+z],[ridge,depth+length,height+peak+z],'#bcbcbc')
  if(b>26&&rnd(seed)>.44){
   const c=x+b*.77,d=depth+length*.5,y=z+height+peak*.43
   surface([[c,d,y+10],[c+4,d,y+10],[c+4,d,y],[c,d,y]],'stone','#999',seed)
   edge([c-1,d,y+11],[c+6,d,y+11],'#ccc')
  }
 }
 function pine(x,d,z,height){
  edge([x,d,z],[x,d,z+height],colors.far,'|')
  for(let i=3;i<height;i+=3){
   const b=i*.22
   edge([x-b,d,z+height-i],[x,d,z+height-i+3],i%2?'#686868':'#919191','/')
   edge([x,d,z+height-i+3],[x+b,d,z+height-i],'#505050','\\')
  }
 }
 const left=wide*.395,bridgeEnd=X/unit-35
 // Back ridge uses smaller, dimmer glyphs. Terrain remains character shaded.
 for(let row=0;row<3;row++){
  const depth=160-row*49,z=13+(2-row)*11
  let x=-80
  while(x<left+20){
   const b=24+rnd(x+row*199)*23
   const hill=14+20*sin((x+70)/left*PI)+z
   house(x,depth,hill,b,15+rnd(x+44)*26,19+rnd(x+row)*17,x+row*100)
   x+=b*.9
  }
 }
 // The bridge narrows toward its distant right-hand bank.
 const bridgeDepth=31,deck=35
 surface([[left,bridgeDepth+15,deck],[bridgeEnd,bridgeDepth+15,deck],[bridgeEnd,bridgeDepth,deck],[left,bridgeDepth,deck]],'roof','#969696',33)
 const arches=m?4:7,span=(bridgeEnd-left)/arches
 for(let i=0;i<arches;i++){
  const a=left+i*span,b=a+span,points=[[a,bridgeDepth,deck],[b,bridgeDepth,deck],[b,bridgeDepth,0],[a,bridgeDepth,0]]
  const hole=[[.11,1]]
  for(let j=0;j<=24;j++){
   const u=.11+.78*j/24,rise=25*sin(j/24*PI)
   hole.push([u,1-rise/deck])
  }
  hole.push([.89,1])
  surface(points,'stone','#696969',i,{cut:hole,outline:false})
  for(let j=0;j<24;j++){
   const u=j/24,v=(j+1)/24
   edge([a+span*(.11+.78*u),bridgeDepth,25*sin(u*PI)],[a+span*(.11+.78*v),bridgeDepth,25*sin(v*PI)],'#bababa',u<.5?'/':'\\')
  }
  edge([a,bridgeDepth,0],[a,bridgeDepth,deck],'#777','|')
  edge([a,bridgeDepth,deck],[b,bridgeDepth,deck],'#ccc','=')
  edge([a,bridgeDepth,deck],[a,bridgeDepth,deck+6],'#aaa','|')
  const light=project([a,bridgeDepth,deck+7]);g.fillStyle=lit?gold:'#555';g.font='8px monospace';g.fillText('+',...light)
 }
 // Stepped foreground quay supports the near row without flattening the hillside.
 for(let x=-24;x<left;x+=19){
  const z=10+4*sin(x*.04)
  surface([[x,9,z],[x+19,9,z+1],[x+19,9,-2],[x,9,-2]],'stone','#5d5d5d',x)
 }
 for(let x=-22;x<left-9;){
  const b=31+rnd(x*2)*20
  house(x,5,11,b,22+rnd(x+487)*20,22+rnd(x+9)*14,x+101,true)
  x+=b*.88
 }
 // An octagonal lantern and tapered masonry shaft share the scene projection.
 const td=12,k=focal/(focal+td),tx=vp+(X/unit-vp)/k
 const lampHeight=(shore-(Y+R*.43))/(unit*k)-td*.34
 const towerBase=11,shaftTop=lampHeight-12
 function octagon(z,r){return Array.from({length:8},(_,i)=>[tx+cos(PI/8+i*PI/4)*r,td+sin(PI/8+i*PI/4)*r,z])}
 const base=octagon(towerBase,22),top=octagon(shaftTop,12)
 for(const i of [4,7,5,6]){
  const j=(i+1)%8,col=['#454545','#333','#444','#777','#bcbcbc','#d2d2d2','#999','#666'][i]
  surface([top[i],top[j],base[j],base[i]],'stone',col,i*57,{windowed:i===5||i===6})
 }
 const balcony=octagon(lampHeight-9,23),rim=octagon(lampHeight+14,18)
 for(let i=0;i<8;i++){
  const j=(i+1)%8
  edge(balcony[i],balcony[j],'#ddd','=')
  const railA=[...balcony[i]],railB=[...balcony[j]];railA[2]+=7;railB[2]+=7
  edge(railA,railB,'#aaa','_');edge(balcony[i],railA,'#bbb','|')
  if(i>=4){
   surface([rim[i],rim[j],[...rim[j].slice(0,2),lampHeight-3],[...rim[i].slice(0,2),lampHeight-3]],'wall',lit?gold:'#aaa',10+i,{windowed:true})
   triangle([rim[i],[tx,td,lampHeight+29],rim[j]],'#b9b9b9',i)
  }
 }
 edge([tx,td,lampHeight+29],[tx,td,lampHeight+43],'#c6c6c6','|')
 edge([tx-4,td,lampHeight+37],[tx+4,td,lampHeight+37],'#bbb','-')
 // The outer bank has a darker wooded ridge, a small hamlet and a rough seawall.
 for(let x=tx+22;x<wide+42;x+=8+7*rnd(x))pine(x,60+rnd(x)*26,16,20+rnd(x+77)*55)
 for(let x=tx+25;x<wide+30;x+=28)house(x,28,10,24,18+rnd(x+225)*15,22,x+200)
 house(tx-39,7,9,28,20,20,894,true)
 house(tx+13,6,9,25,18,24,397,true)
 for(let x=bridgeEnd-3;x<wide+20;x+=17)surface([[x,1,9],[x+17,1,9],[x+17,1,-2],[x,1,-2]],'stone','#626262',x)
 edge([left,0,0],[wide+50,0,0],'#aaa','=')
 const pixels=g.getImageData(0,0,w,shore).data
 const roof=Array.from({length:w},(_,x)=>{
  let y=0;while(y<shore&&pixels[(y*w+x)*4+3]<100)y++
  return y
 })
 const lightY=project([tx,td,lampHeight+4])[1]
 g.canvas.dataset.glyphs=String(glyphs)
 return {roof,lightY}
}
