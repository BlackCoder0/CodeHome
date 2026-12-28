function passage(canvas){
 const blend='__STYLE__'==='blend'
 const c=canvas.getContext('2d'),ui=document.querySelector('.race-ui')
 const W=canvas.width,H=canvas.height
 const sat=x=>Math.max(0,Math.min(1,x))
 const ramp=x=>{const a=sat(x);return a*a*(3-2*a)}
 const rand=i=>{const n=Math.sin(i*17.312+3)*43758;return n-Math.floor(n)}
 function surface(w=W,h=H){
  const img=document.createElement('canvas')
  img.width=w;img.height=h
  return img.getContext('2d')
 }
 const frame=surface()
 frame.drawImage(canvas,0,0)
 // The reference has three distinct 120 ms exposures, with no tween between them.
 const bands=[
  [0,40,400,21,-15],[76,66,375,17,13],[6,97,286,23,-6],
  [89,127,339,31,9],[56,158,371,22,-13],[76,181,300,16,23],
  [0,199,254,31,-8],[82,233,397,13,16],[0,247,440,14,-10]
 ]
 const echoes=[[0,67,402,32,0],[95,187,264,9,38],[0,235,32,8,7],
  [335,227,61,8,-27],[264,243,108,5,45],[0,252,385,9,-34]]
 function signal(t){
  const pic=frame.canvas
  const sx=W/480,sy=H/261
  c.scale(sx,sy)
  function slice([x,y,w,h,dx],alpha=1){
   const src=Math.max(0,Math.min(480-w,x+dx))
   c.globalAlpha=alpha
   c.drawImage(pic,src*sx,y*sy,w*sx,h*sy,x,y,w,h)
  }
  if(t===0){slice([0,0,480,261,0]);return}
  if(t<1/3){
   slice([0,0,480,261,0])
   bands.forEach(b=>slice(b))
   return
  }
  if(t>=2/3){
   echoes.forEach(b=>slice(b,.94))
   return
  }
  // The actual landing page is already under the transparent intro.
  // Leave parts of it exposed through dark blue, interrupted by the outgoing frame.
  c.fillStyle='rgba(4,10,36,.87)';c.fillRect(0,0,480,261)
  for(let i=0;i<31;i++){
   c.fillStyle=i%3?'#01041b':'#1a367e'
   c.globalAlpha=.22+rand(i+9)*.47
   c.fillRect(Math.floor(rand(i)*565)-120,Math.floor(rand(i+6)*258),60+rand(i+3)*250,6+rand(i+15)*23)
  }
  slice([0,68,402,32,0],.73)
  slice([156,103,198,16,32],.49)
  slice([178,122,118,35,12],.28)
  slice([329,160,79,20,-68],.22)
  slice([95,187,263,9,38],.69)
  slice([0,252,385,9,-34],.84)
  c.globalCompositeOperation='screen'
  function fringe(x,y,length,weight){
   for(const [dy,color] of [[-1.6,'#eb164e'],[1.9,'#00cbff'],[0,'#e1faff']]){
    const fade=c.createLinearGradient(x,0,x+length,0)
    fade.addColorStop(0,'transparent');fade.addColorStop(.24,color)
    fade.addColorStop(.72,color);fade.addColorStop(1,'transparent')
    c.fillStyle=fade;c.globalAlpha=.85
    c.fillRect(x,y+dy,length,weight)
   }
  }
  fringe(35,62,70,2);fringe(134,122,141,2)
  fringe(80,189,339,4);fringe(207,227,94,2)
  fringe(155,246,257,2);fringe(0,255,194,3)
  c.save();c.translate(174,63);c.rotate(-.37);fringe(0,0,88,4);c.restore()
 }

 function soft(t){
  const a=ramp(t/.68),b=ramp((t-.22)/.78)
  c.globalAlpha=1-b
  c.drawImage(frame.canvas,0,0)
  c.globalAlpha=a*(1-b)*.9
  c.fillStyle='#00a4e7';c.fillRect(0,0,W,H)
  const m=c.createRadialGradient(W*.51,H*.38,0,W*.51,H*.38,Math.hypot(W,H)*.73)
  m.addColorStop(0,'#000');m.addColorStop(.6,'#0007');m.addColorStop(1,'#0000')
  c.globalCompositeOperation='destination-out'
  c.globalAlpha=ramp(t/.86);c.fillStyle=m;c.fillRect(0,0,W,H)
 }
 function paintAt(t){
  ui.style.opacity=blend?1-ramp(t/.19):Number(t<1/3)
  c.clearRect(0,0,canvas.width,canvas.height)
  if(t>=1)return
  c.save();c.scale(canvas.width/W,canvas.height/H)
  if(blend)soft(t);else signal(t)
  c.restore()
 }
 function settle(from,to,complete){
  const duration=(blend?1480:360)*Math.abs(to-from)
  let start
  function step(now){
   start??=now
   const p=duration?sat((now-start)/duration):1
   const pos=from+(to-from)*p
   paintAt(!blend && p===0 ? (to ? Math.max(.001,pos) : Math.min(.999,pos)) : pos)
   if(p<1)requestAnimationFrame(step)
   else{ui.style.removeProperty('opacity');complete()}
  }
  requestAnimationFrame(step)
 }
 return {paintAt,settle}
}