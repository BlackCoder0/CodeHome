(()=>{
 const landing=document.querySelector('#landing'),source=landing.querySelector('canvas')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let running=false
 function scroll(){
  const progress=Math.min(1,scrollY/landing.offsetHeight)
  if(reduced.matches||running)return
  source.style.transform='translateX('+(-progress*12)+'%) skewX('+(-progress*6)+'deg)'
 }
 addEventListener('scroll',scroll,{passive:true})
 document.addEventListener('click',event=>{
  if(!event.target.closest('a[href="#projects"]')||event.ctrlKey||event.shiftKey||event.metaKey||event.altKey||event.button||reduced.matches||scrollY>landing.offsetHeight*.25||running)return
  const layer=document.createElement('canvas')
  const box=source.getBoundingClientRect()
  layer.width=source.width;layer.height=source.height
  Object.assign(layer.style,{position:'fixed',top:box.top+'px',left:'0',width:'100%',height:box.height+'px',pointerEvents:'none',zIndex:9999})
  const pic=document.createElement('canvas')
  pic.width=source.width;pic.height=source.height;pic.getContext('2d').drawImage(source,0,0)
  const c=layer.getContext('2d')
  document.body.append(layer);running=true
  const start=performance.now()
  function paint(now){
   const t=Math.min(1,(now-start)/950)
   c.clearRect(0,0,layer.width,layer.height)
   c.save();c.globalAlpha=Math.min(1,(1-t)*10)
   routePaint(c,pic,t);c.restore()
   if(t<1)requestAnimationFrame(paint)
   else{layer.remove();running=false;scroll()}
  }
  paint(start)
 },true)
})()