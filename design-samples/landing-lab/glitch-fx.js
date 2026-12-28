function passage(canvas,mode,aim){
  const c=canvas.getContext('2d'),ui=document.querySelector('.race-ui')
  const W=canvas.width,H=canvas.height,blue='#2549ff'
  // Freeze the exact frame under the pointer; quantize only the transition copy.
  function copy(){
    const surface=document.createElement('canvas')
    surface.width=W;surface.height=H
    const ctx=surface.getContext('2d')
    ctx.drawImage(canvas,0,0)
    return ctx
  }
  const original=copy().canvas
  const tint=copy()
  tint.globalCompositeOperation='screen'
  tint.fillStyle=blue
  tint.fillRect(0,0,W,H)
  const ink=tint.canvas
  const hash=i=>{const n=Math.sin(i*73.23+13.2)*4358.71;return n-Math.floor(n)}
  const ramp=x=>Math.max(0,Math.min(1,x))
  const smooth=x=>{const v=ramp(x);return v*v*(3-2*v)}
  // Stable strip positions keep the same frame when scrubbing backwards.
  const rows=[]
  for(let y=0,i=0;y<H;i++){
    const h=Math.min(H-y,Math.max(1,Math.round(H*(.002+hash(i)**3*.044))))
    rows.push({y,h,i,seed:hash(i+11),delay:.27+.26*(1-y/H)+hash(i+3)*.19})
    y+=h
  }
  function paintAt(t){
    ui.style.opacity=1-smooth(t/.17)
    c.clearRect(0,0,canvas.width,canvas.height)
    if(t>=1)return
    c.save()
    c.scale(canvas.width/W,canvas.height/H)
    c.imageSmoothingEnabled=false
    const strength=smooth(t/.3)*(1-smooth((t-.55)/.44))
    const tick=Math.floor(t*21)
    const blend=smooth((t-.035)/.3)
    for(const {y,h,i,seed,delay} of rows){
      const open=smooth((t-delay)/.28)
      if(open>=1)continue
      const noise=hash(i+tick*71)
      const pulse=hash(Math.floor(y/H*11)+tick*9)
      const dx=Math.round(W*strength*((pulse-.5)*.095+(noise-.5)*.26*seed**3))
      const cut=Math.round(W*(1-open))
      const edge=seed>.14?0:W-cut
      c.save()
      c.beginPath();c.rect(edge,y,cut,h);c.clip()
      c.fillStyle=seed>.58?'#fff':blue;c.fillRect(edge,y,cut,h)
      function strip(source,offset,alpha){
        if(alpha<=0)return
        c.globalAlpha=alpha
        c.drawImage(source,0,y,W,h,offset,y,W,h)
      }
      strip(original,dx,1)
      strip(ink,dx,blend)
      strip(ink,dx+Math.round(W*.048*strength),.36*strength)
      if(strength>.12 && (noise>.84||i%13===0)){
        c.globalAlpha=strength*(noise>.95?1:.74)
        c.fillStyle=i%4===0?'white':blue
        const x=Math.floor(W*(hash(i+tick)-.1))
        c.fillRect(x,y,W*(.05+seed*.46),h)
        c.fillStyle='white'
        for(let j=0;j<8;j++)c.fillRect(x+j*8,y,3,Math.min(4,h))
      }
      c.restore()
      if(open>0){
        const x=edge?edge:cut
        const d=Math.ceil(W*(.022+.23*seed)*strength)
        c.fillStyle=blue;c.fillRect(x-d*.6,y,d,h)
        c.fillStyle='white';c.fillRect(x-d*.35,y,d*.23,h)
        if(i%4===0){c.fillStyle=blue;c.fillRect(x+d*.7,y,d*.42,Math.min(h,3))}
      }
    }
    c.restore()
  }
  function settle(from,to,complete){
    const duration=(to?960:790)*Math.abs(to-from)
    let start
    function tick(now){
      start??=now
      const progress=duration?ramp((now-start)/duration):1
      paintAt(from+(to-from)*progress)
      if(progress<1)requestAnimationFrame(tick)
      else{ui.style.removeProperty('opacity');complete()}
    }
    requestAnimationFrame(tick)
  }
  return {paintAt,settle}
}