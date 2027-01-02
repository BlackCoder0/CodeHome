(()=>{
 const html=document.documentElement,mode=html.dataset.study
 if(mode==='ink')return
 const frame=document.querySelector('#redesign-frame')
 const hero=document.querySelector('#landing')
 const reduced=matchMedia('(prefers-reduced-motion:reduce)')
 const clamp=t=>Math.max(0,Math.min(1,t))
 function scrollScene(){
  const top=document.querySelector('.masthead').offsetHeight
  const t=clamp((top-hero.getBoundingClientRect().top)/hero.offsetHeight)
  html.classList.toggle('day',t>.99)
  if(reduced.matches)return
  if(mode==='mist')hero.style.setProperty('--dawn',clamp(t*3))
  if(mode==='rail'){
   hero.style.setProperty('--copy',1-clamp(t*3))
  }
 }
 function room(){
  const doc=frame.contentDocument
  if(!doc?.querySelector('.room-backwall')||doc.documentElement.dataset.route)return
  doc.documentElement.dataset.route=mode
  const css=doc.createElement('link')
  css.rel='stylesheet';css.href=new URL('../landing-lab/studio-room.css',location.href).href
  doc.head.append(css)
  if(mode!=='rail')return
  const win=doc.createElement('div')
  win.className='window-view';win.setAttribute('aria-hidden','true')
  const view=doc.createElement('canvas'),ctx=view.getContext('2d')
  win.append(view);doc.querySelector('.room-backwall').prepend(win)
  const rain=hero.querySelector('canvas')
  const flight=document.createElement('canvas')
  flight.className='glass-flight'
  flight.hidden=true
  document.body.append(flight)
  const paint=flight.getContext('2d')
  function travel(){
   const top=document.querySelector('.masthead').offsetHeight
   const box=hero.getBoundingClientRect()
   const t=clamp((top-box.top)/box.height)
   flight.hidden=reduced.matches||t<=0||t>=1||html.classList.contains('pixel-intro')
   rain.style.opacity=flight.hidden?'1':'0'
   if(flight.hidden){win.style.opacity='1';return}
   const dest=win.getBoundingClientRect()
   const a=clamp((t-.08)/.69)
   const f=a*a*(3-2*a)
   const endY=dest.top+frame.getBoundingClientRect().top
   win.style.opacity=String(clamp((t-.68)/.09))
   Object.assign(flight.style,{
    left:dest.left*f+'px',top:top+(endY-top)*f+'px',
    width:box.width+(dest.width-box.width)*f+'px',
    height:box.height+(dest.height-box.height)*f+'px',
    borderWidth:Math.round(8*f)+'px',
    opacity:1-clamp((t-.77)/.19)
   })
  }
  addEventListener('scroll',travel,{passive:true})
  addEventListener('resize',travel)
  travel()
  let last=-100
  function draw(now){
   const pos=frame.getBoundingClientRect()
   if(pos.top<innerHeight&&pos.top>-innerHeight*1.3&&now-last>50&&rain.width){
    last=now
    if(view.width!==rain.width||view.height!==rain.height){view.width=rain.width;view.height=rain.height}
    ctx.drawImage(rain,0,0)
    if(!flight.hidden){
     if(flight.width!==rain.width||flight.height!==rain.height){flight.width=rain.width;flight.height=rain.height}
     paint.drawImage(rain,0,0)
    }
    if(!reduced.matches&&hero.querySelector('button').textContent.includes('暂停')){
     ctx.fillStyle='#bde0ff66'
     for(let i=0;i<view.width*.38;i++){
      const y=(i*79.6+now*(.035+i%65*.001))%view.height
      ctx.fillRect(Math.floor((i*33.73+view.width-y*.13)%view.width),Math.floor(y),1,2+i%3)
     }
    }
   }
   requestAnimationFrame(draw)
  }
  requestAnimationFrame(draw)
 }
 frame.addEventListener('load',room)
 window.addEventListener('load',room,{once:true})
 room()
 if(mode!=='blue'){
  addEventListener('scroll',scrollScene,{passive:true})
  addEventListener('resize',scrollScene)
  scrollScene()
 }
})()