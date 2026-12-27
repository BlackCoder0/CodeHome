// The page is already laid out behind the canvas. Open real holes in the poster.
const unit = x => Math.max(0, Math.min(1, x));
const ease = x => (x = unit(x), x*x*(3-2*x));

// Signed distance to the diagonal fold. Reflect only the lifted paper.
function comicTurn(c,pic,t,aim){
  const {width:w,height:h}=pic;
  const u=ease(t), slope=.21+.27*aim;
  const a=Math.atan(slope), extent=w+h;
  const x=w+h*slope-u*(2*w+2*h*slope);
  c.save();
  c.translate(x,0);c.rotate(a);
  function sheet(back){
    c.save();
    if(back)c.scale(-1,1);
    c.rotate(-a);c.translate(-x,0);
    if(back){
      c.fillStyle='#fffbef';c.fillRect(0,0,w,h);
      c.globalAlpha=.16;
    }
    c.drawImage(pic,0,0);
    c.restore();
  }
  c.save();
  c.beginPath();c.rect(-2*extent,-extent,2*extent,3*extent);c.clip();
  sheet(false);
  const width=.12*w*Math.sin(Math.PI*t);
  if(width>0){
    const shadow=c.createLinearGradient(-width,0,0,0);
    shadow.addColorStop(0,'#06132700');shadow.addColorStop(1,'#06132769');
    c.fillStyle=shadow;c.fillRect(-width,-extent,width,3*extent);
  }
  c.save();
  c.shadowColor='#10182870';c.shadowBlur=width*.33;c.shadowOffsetX=-width*.21;
  sheet(true);
  c.restore();
  c.scale(-1,1);c.rotate(-a);c.translate(-x,0);
  c.beginPath();c.rect(0,0,w,h);c.clip();
  c.translate(x,0);c.rotate(a);c.scale(-1,1);
  const curl=c.createLinearGradient(-Math.max(1,width*1.5),0,0,0);
  curl.addColorStop(0,'#fffbe900');curl.addColorStop(.52,'#ffffffae');curl.addColorStop(.96,'#88746158');curl.addColorStop(1,'#ffffffe0');
  c.fillStyle=curl;c.fillRect(-width*1.5,-extent,width*1.5,3*extent);
  c.restore();c.restore();
}
function skyTurn(c,pic,t,aim){
  const {width:w,height:h}=pic;
  const u=ease(t), x=w*(1-1.25*u),y=h*(.68-.34*aim);
  const spread=h*u*u*1.28;
  for(const side of [-1,1]){
    c.save();
    c.translate(x,y);c.scale(1,side);
    c.beginPath();c.moveTo(0,0);c.lineTo(-w*2,0);c.lineTo(-w*2,h*2);c.lineTo(w*2,h*2);
    c.lineTo(w*2,spread*2);c.closePath();c.clip();
    c.rotate(.17*u);c.translate(0,spread*.43);
    c.scale(1,side);c.drawImage(pic,-x,-y);
    c.restore();
  }
  c.save();
  c.translate(x,y);
  const z=Math.min(w,h)*(.13+.22*u)*Math.sin(t*Math.PI);
  c.scale(z,z);
  for(const [color,points] of [['#e3edff',[[0,0],[1.2,-.65],[.92,0]]],['#7399d5',[[0,0],[.92,0],[.79,.47]]],['#fffefa',[[0,0],[1.26,.53],[.84,.18]]]]){
    c.fillStyle=color;c.beginPath();points.forEach(([px,py])=>c.lineTo(px,py));c.fill();
  }
  c.restore();
}
function moonTurn(c,pic,t,aim){
  const {width:w,height:h}=pic;
  const x=w*(.5+(aim-.5)*.08),y=h*.44;
  const r=Math.hypot(w,h);
  for(let i=0;i<12;i++){
    const u=ease((t-.13*(i%3))/.74);
    if(u===1)continue;
    const angle=i*Math.PI/6;
    c.save();c.translate(x,y);c.rotate(angle+u*1.2);c.translate(r*u*.82,0);
    c.beginPath();c.moveTo(0,0);c.arc(0,0,r,-.263,.263);c.closePath();c.clip();
    c.rotate(-angle);c.drawImage(pic,-x,-y);
    c.globalAlpha=Math.sin(u*Math.PI);
    c.strokeStyle='#98edff';c.lineWidth=h*.005;c.stroke();
    c.restore();
  }
}
export function passage(canvas,mode,aim){
  const c=canvas.getContext('2d');
  const pic=document.createElement('canvas');
  pic.width=canvas.width;pic.height=canvas.height;
  pic.getContext('2d').drawImage(canvas,0,0);
  const paint={comic:comicTurn,sky:skyTurn,moon:moonTurn}[mode];
  const ui=document.querySelector('.race-ui');
  function paintAt(t){
    ui.style.opacity=1-ease(t/.23);
    c.clearRect(0,0,canvas.width,canvas.height);
    c.save();
    c.scale(canvas.width/pic.width,canvas.height/pic.height);
    c.globalAlpha=1-ease((t-.92)/.08);
    paint(c,pic,t,aim);
    c.restore();
  }
  function settle(from,to,complete){
    const duration=(to ? {comic:1650,sky:1450,moon:1670}[mode] : 900)*Math.abs(to-from);
    let start;
    function tick(now){
      start??=now;
      const progress=duration ? unit((now-start)/duration) : 1;
      paintAt(from+(to-from)*progress);
      if(progress<1)requestAnimationFrame(tick);
      else {ui.style.removeProperty('opacity');complete();}
    }
    requestAnimationFrame(tick);
  }
  return {paintAt,settle};
}
