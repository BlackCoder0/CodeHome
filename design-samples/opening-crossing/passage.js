// The page is already laid out behind the canvas. Open real holes in the poster.
const unit = x => Math.max(0, Math.min(1, x));
const ease = x => (x = unit(x), x*x*(3-2*x));
const visor = new Path2D('M806 292 Q921 177 1074 217 Q1100 242 1081 280 Q1056 314 923 286 Q879 367 818 351 Z');
const random = i => (Math.sin(i * 746.13) * 451.7 + 452) % 1;

function lens(c, pic, t, aim) {
  const {width:w,height:h} = pic;
  const scale = h / 1080;
  const x = w/2 - 20*scale, y = 268*scale;
  const travel = ease(t/.86);
  const grow = Math.exp(Math.log(23+8*w/h)*Math.pow(travel,1.45));
  c.save();
  c.translate(x+(w/2-x)*travel, y+(h/2-y)*travel);
  c.scale(grow,grow);
  c.drawImage(pic,-x,-y);
  c.scale(scale,scale);
  c.translate(-966,-268);
  c.save();
  c.clip(visor);
  const flash = c.createLinearGradient(796,330,1100,230);
  const sweep = unit(t*2+.14*(aim-.5));
  flash.addColorStop(0,'#1d80e9');
  flash.addColorStop(sweep,'#f0ffff');
  flash.addColorStop(1,'#25b8f6');
  c.globalAlpha = ease(t*8)*(1-ease((t-.22)*3));
  c.fillStyle = flash;
  c.fillRect(780,160,360,240);
  c.globalCompositeOperation='destination-out';
  c.globalAlpha=ease((t-.13)/.42);
  c.fillRect(780,160,360,240);
  c.restore();
  c.lineWidth=2.5;
  c.strokeStyle='white';
  c.globalAlpha=Math.sin(t*Math.PI);
  c.stroke(visor);
  c.restore();
  // The glints travel out with the edge of the lens.
  c.save();
  c.translate(w/2,h/2);
  c.globalAlpha=.75*Math.sin(t*Math.PI);
  for(let i=0;i<52;i++){
    c.rotate(2.4);
    const r=(.14+random(i)*.47+t*t*.69)*h;
    c.fillStyle=i%4?'#d8f7ff':'#43bfff';
    c.fillRect(r,0,h*(.02+random(71+i)*.12)*travel,1.2+random(i)*2);
  }
  c.restore();
}
function flag(c,pic,t,aim){
  const {width:w,height:h}=pic;
  const side=Math.max(w/14,h/10);
  const rows=Math.ceil(h/side);
  const cols=Math.ceil(w/side);
  for(let j=0;j<rows;j++) for(let i=0;i<cols;i++){
    const x=i*side,y=j*side;
    const order=.31*i/cols+.15*(1-j/rows)+.09*((i+j)%2)+.055*Math.abs(j/rows-aim);
    const p=ease((t-order)/.4);
    if(p===1)continue;
    const a=Math.cos(Math.PI*p);
    c.save();
    c.translate(x+side/2 + side*p*p*1.6,y+side/2-side*p*p*.46);
    c.transform(a,.18*Math.sin(p*Math.PI),0,1,0,0);
    const half=side/2+.45;
    if(a>0){
      c.beginPath(); c.rect(-half,-half,2*half,2*half); c.clip();
      c.drawImage(pic,-x-side/2,-y-side/2);
      c.fillStyle='rgba(0,30,80,'+(.4*(1-a))+')';
    }else{
      c.globalAlpha=1-ease((p-.65)/.35);
      c.fillStyle=(i+j)%2?'#133666':'#83eaff';
    }
    c.fillRect(-half,-half,2*half,2*half);
    c.restore();
  }
}
function tide(c,pic,t,aim){
  const {width:w,height:h}=pic;
  const y0=h*(1.16-1.34*ease(t));
  const wave=x=>y0+h*(.044*Math.sin(x/w*7+t*9)+.019*Math.sin(x/w*16-t*7)+.056*Math.cos((x/w-aim)*4+t*4));
  c.drawImage(pic,0,0);
  for(let layer=0;layer<4;layer++){
    const path=new Path2D();
    for(let x=0;x<=w+5;x+=5){
      const y=wave(x)+h*(layer*.024+.009*Math.sin(x/w*31+t*14+layer*2));
      path.lineTo(x,y);
    }
    path.lineTo(w,h+1);path.lineTo(0,h+1);path.closePath();
    c.save();
    if(layer===3)c.globalCompositeOperation='destination-out';
    c.fillStyle=['#2284dcaf','#59daf7','#e5fcff','#fff'][layer];
    c.fill(path);c.restore();
  }
  c.save();
  c.globalAlpha=Math.sin(t*Math.PI);
  for(let i=0;i<130;i++){
    const x=w*random(i+1),life=(t*2+random(i+132))%1;
    const y=wave(x)-Math.sin(Math.PI*life)*h*random(i+245)*.12;
    const r=h*(.0015+.005*random(i+35));
    c.fillStyle=i%3?'#e3ffff':'#48d5ff';
    c.fillRect(x,y,r,r);
  }
  c.restore();
}

export function passage(canvas,mode,aim){
  const c=canvas.getContext('2d');
  const pic=document.createElement('canvas');
  pic.width=canvas.width;pic.height=canvas.height;
  pic.getContext('2d').drawImage(canvas,0,0);
  const paint={lens,flag,tide}[mode];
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
    const duration=(to ? {lens:1550,flag:1280,tide:1780}[mode] : 900)*Math.abs(to-from);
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
