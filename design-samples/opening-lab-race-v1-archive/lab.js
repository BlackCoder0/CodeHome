const lab = document.querySelector('#lab');
const picture = document.querySelector('#picture');
const art = document.querySelector('#art');
const ink = document.querySelector('#ink');
const ctx = art.getContext('2d');
const pen = ink.getContext('2d');
const looks = ['night', 'aurora', 'silver', 'ember'];
const palettes = {
  night: ['#07101e','#10263b','#eaf7ff','#43d8e5','#f5b97c'],
  aurora: ['#10102a','#182b48','#f6f3ff','#76f5d5','#b28cff'],
  silver: ['#dedbd2','#aaa99e','#f8f5ed','#272c31','#77766e'],
  ember: ['#160f20','#382039','#fff0c8','#ffb04f','#f15d6b']
};
let w=0,h=0,seed=4,sceneSeed=4,pointer=null, raf=0, replay=0, reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const rnd=()=>{ seed=(seed*1664525+1013904223)>>>0; return seed/4294967296; };
function resize(){ const r=art.getBoundingClientRect(); if(!r.width||!r.height)return; if(w===Math.round(r.width*devicePixelRatio)&&h===Math.round(r.height*devicePixelRatio))return; w=Math.round(r.width*devicePixelRatio);h=Math.round(r.height*devicePixelRatio); for(const c of [art,ink]){c.width=w;c.height=h;} drawArt(); if(lab.classList.contains('is-intro')) start(false); }
function drawArt(){
 seed=sceneSeed;
 const p=palettes[lab.dataset.look];ctx.setTransform(1,0,0,1,0,0);ctx.clearRect(0,0,w,h);ctx.fillStyle=p[0];ctx.fillRect(0,0,w,h);
 const sky=ctx.createLinearGradient(0,0,0,h);sky.addColorStop(0,p[0]);sky.addColorStop(.65,p[1]);sky.addColorStop(1,p[0]);ctx.fillStyle=sky;ctx.fillRect(0,0,w,h);
 // Rain-lit moon and broken reflection
 const cx=w*.7,cy=h*.28,R=Math.min(w,h)*.105;let g=ctx.createRadialGradient(cx,cy,R*.05,cx,cy,R*1.5);g.addColorStop(0,p[2]+'dd');g.addColorStop(.23,p[3]+'99');g.addColorStop(1,p[3]+'00');ctx.fillStyle=g;ctx.fillRect(cx-R*1.6,cy-R*1.6,R*3.2,R*3.2);ctx.fillStyle=p[2];ctx.beginPath();ctx.arc(cx,cy,R,0,Math.PI*2);ctx.fill();
 // Distant layered skyline
 for(let layer=0;layer<3;layer++){let x=-w*.03;while(x<w){let bw=w*(.035+rnd()*.09),bh=h*(.12+rnd()*(.2+layer*.11)),y=h*.73-bh;ctx.fillStyle=layer===0?p[1]:layer===1?p[0]:p[1]+'cc';ctx.fillRect(x,y,bw,bh);if(layer<2){for(let wy=y+8;wy<h*.72;wy+=Math.max(9,h*.025))for(let wx=x+6;wx<x+bw-3;wx+=Math.max(8,w*.012))if(rnd()>.48){ctx.fillStyle=rnd()>.45?p[3]+'9a':p[4]+'99';ctx.fillRect(wx,wy,Math.max(2,w*.003),Math.max(3,h*.009));}}x+=bw*.82;}}
 // Wet street, luminous perspective
 g=ctx.createLinearGradient(0,h*.69,0,h);g.addColorStop(0,p[1]);g.addColorStop(1,p[0]);ctx.fillStyle=g;ctx.fillRect(0,h*.69,w,h*.31);
 for(let i=0;i<180;i++){let x=rnd()*w,y=h*(.7+rnd()*.3),len=(rnd()*rnd())*w*.09+2;ctx.globalAlpha=.15+rnd()*.55;ctx.strokeStyle=[p[2],p[3],p[4]][i%3];ctx.lineWidth=1+rnd()*Math.max(1,w*.0015);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x+(x-cx)*.08,y+len);ctx.stroke();}ctx.globalAlpha=1;
 // Fine rain, tilted strokes
 for(let i=0;i<1250;i++){let x=rnd()*w,y=rnd()*h;ctx.globalAlpha=.08+rnd()*.23;ctx.strokeStyle=p[2];ctx.lineWidth=Math.max(1,w*.0007);ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(x-w*.004,y+h*.012);ctx.stroke();}ctx.globalAlpha=1;
 // Foreground silhouette with umbrella
 ctx.fillStyle=p[0];ctx.beginPath();ctx.moveTo(w*.22,h);ctx.quadraticCurveTo(w*.23,h*.78,w*.39,h*.77);ctx.lineTo(w*.48,h*.8);ctx.lineTo(w*.51,h);ctx.fill();ctx.fillStyle=p[3];ctx.beginPath();ctx.arc(w*.42,h*.72,Math.min(w,h)*.018,0,7);ctx.fill();ctx.strokeStyle=p[2];ctx.lineWidth=Math.max(2,w*.002);ctx.beginPath();ctx.moveTo(w*.42,h*.74);ctx.lineTo(w*.42,h*.94);ctx.stroke();ctx.strokeStyle=p[4];ctx.lineWidth=Math.max(2,w*.0025);ctx.beginPath();ctx.arc(w*.42,h*.725,Math.min(w,h)*.073,Math.PI,Math.PI*2);ctx.stroke();
 // Subtle grain
 for(let i=0;i<2200;i++){ctx.globalAlpha=.035+rnd()*.07;ctx.fillStyle=rnd()>.5?'#fff':'#000';ctx.fillRect(rnd()*w,rnd()*h,1.2,1.2);}ctx.globalAlpha=1;
 if(pointer){const x=pointer.x*w,y=pointer.y*h;ctx.save();ctx.globalCompositeOperation='screen';let rg=ctx.createRadialGradient(x,y,0,x,y,Math.min(w,h)*.16);rg.addColorStop(0,p[3]+'99');rg.addColorStop(1,p[3]+'00');ctx.fillStyle=rg;ctx.fillRect(x-Math.min(w,h)*.16,y-Math.min(w,h)*.16,Math.min(w,h)*.32,Math.min(w,h)*.32);ctx.restore();}
}
function sketch(){seed=19;pen.setTransform(1,0,0,1,0,0);pen.clearRect(0,0,w,h);pen.fillStyle='#fff';pen.fillRect(0,0,w,h); // reveal image as many precise contour-like strokes
 const step=Math.max(4,Math.floor(Math.min(w,h)/115));const image=ctx.getImageData(0,0,w,h).data;let paths=[];
 for(let y=step;y<h-step;y+=step)for(let x=step;x<w-step;x+=step){const i=(y*w+x)*4;const lum=(image[i]*.3+image[i+1]*.59+image[i+2]*.11)/255;if(lum<.66||rnd()>.965)paths.push([x,y,lum]);}
 // strokes run from sky down through the same final composition
 paths.sort((a,b)=>a[1]-b[1]+(rnd()-.5)*h*.2);let n=0;pen.strokeStyle='#151719';pen.lineWidth=Math.max(1,devicePixelRatio*.75);pen.lineCap='round';
 function frame(){if(replay!==token)return;for(let k=0;k<(reduce?paths.length:Math.ceil(paths.length/155)) && n<paths.length;k++){const [x,y,l]=paths[n++];pen.globalAlpha=.24+(1-l)*.55;pen.beginPath();pen.moveTo(x,y);pen.lineTo(x+(rnd()-.5)*step*1.5,y+step*(.55+rnd()*.55));pen.stroke();}pen.globalAlpha=1;if(n<paths.length)raf=requestAnimationFrame(frame);else{setTimeout(()=>{if(replay!==token)return;lab.classList.add('is-developing');picture.classList.add('has-art');setTimeout(()=>{if(replay!==token)return;lab.classList.remove('is-intro','is-developing');lab.classList.add('is-revealed');},reduce?20:2600);},reduce?0:350);}}
 const token=replay;frame();
}
function start(){cancelAnimationFrame(raf);const token=++replay;picture.classList.remove('has-art');lab.classList.remove('is-revealed','is-developing');lab.classList.add('is-intro');raf=requestAnimationFrame(()=>{if(token!==replay)return;const r=art.getBoundingClientRect();w=Math.round(r.width*devicePixelRatio);h=Math.round(r.height*devicePixelRatio);for(const c of [art,ink]){c.width=w;c.height=h;}drawArt();sketch();});}
new ResizeObserver(resize).observe(art);resize();
if(reduce){lab.classList.remove('is-intro');lab.classList.add('is-revealed');picture.classList.add('has-art');}
document.querySelectorAll('.look-button').forEach(b=>b.addEventListener('click',()=>{lab.dataset.look=b.dataset.look;document.querySelectorAll('.look-button').forEach(x=>{const on=x===b;x.classList.toggle('is-active',on);x.setAttribute('aria-pressed',on);});drawArt();}));
document.querySelector('#replay').addEventListener('click',start);
document.querySelector('#recompose').addEventListener('click',()=>{sceneSeed=(Date.now()>>>0);drawArt();});
const toggle=document.querySelector('#motion-toggle');toggle.addEventListener('click',()=>{reduce=!reduce;toggle.textContent=reduce?'动态关':'动态开';toggle.setAttribute('aria-pressed',String(!reduce));if(reduce){pointer=null;drawArt();} });
picture.addEventListener('pointermove',e=>{if(reduce||lab.classList.contains('is-intro'))return;const r=picture.getBoundingClientRect();pointer={x:(e.clientX-r.left)/r.width,y:(e.clientY-r.top)/r.height};drawArt();});picture.addEventListener('pointerleave',()=>{pointer=null;drawArt();});
