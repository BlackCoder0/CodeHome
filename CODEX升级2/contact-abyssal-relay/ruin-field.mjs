import {camera,project,spring,clamp} from './math.mjs';

const PALETTE=[[133,168,173],[119,182,177],[167,132,99],[162,242,228],[72,114,128]];

export class RuinField {
  constructor(canvas,data,metadata){
    if(metadata.stride!==8||!Number.isInteger(metadata.count)||metadata.count<1||metadata.count>100000||data.length!==metadata.count*8)
      throw new Error('遗迹点云数据不完整');
    this.canvas=canvas;this.ctx=canvas.getContext('2d',{alpha:true});
    if(!this.ctx)throw new Error('当前浏览器无法绘制点阵');
    this.data=data;this.metadata=metadata;
    this.pointer={x:-1000,y:-1000,active:false};this.parallax={x:0,y:0};
    this.visible=true;this.manualPause=false;this.frame=null;this.last=0;
    this.scanAt=-100;this.scanOrigin={x:-1.5,z:0};
    this.stats={sourcePoints:metadata.count,visiblePoints:0,frames:0,elapsed:0,worstFrame:0};
    this.motion=matchMedia('(prefers-reduced-motion: reduce)');
    this.abort=new AbortController();const options={signal:this.abort.signal};
    this.bins=Array.from({length:50},()=>[]);
    this.styles=Array.from({length:50},(_,key)=>{
      const material=Math.floor(key/10),level=key%10,color=PALETTE[material];
      return `rgba(${color.join(',')},${material===4?.055+level*.035:.19+level*.079})`;
    });
    canvas.addEventListener('pointermove',event=>{
      if(event.pointerType==='touch')return;
      const rect=canvas.getBoundingClientRect();
      this.pointer={x:event.clientX-rect.left,y:event.clientY-rect.top,active:true};this.start();
    },options);
    canvas.addEventListener('pointerleave',()=>{this.pointer.active=false;this.start();},options);
    canvas.addEventListener('pointerup',event=>{
      const rect=canvas.getBoundingClientRect();
      this.scan((event.clientX-rect.left)/rect.width);
      canvas.dispatchEvent(new CustomEvent('ruin-scan',{bubbles:true}));
    },options);
    document.addEventListener('visibilitychange',()=>document.hidden?this.stop():this.start(),options);
    this.mediaChanged=()=>{this.stop();this.last=0;this.start();};
    this.motion.addEventListener('change',this.mediaChanged);
    this.resizeObserver=new ResizeObserver(()=>this.resize());this.resizeObserver.observe(canvas.parentElement);
    this.intersection=new IntersectionObserver(entries=>{
      this.visible=entries[0].isIntersecting;
      if(this.visible)this.start();else this.stop();
    },{threshold:.015});this.intersection.observe(canvas);
    this.resize();
  }

  resize(){
    const rect=this.canvas.parentElement.getBoundingClientRect();
    this.width=Math.max(1,rect.width);this.height=Math.max(1,rect.height);
    const ratio=Math.min(devicePixelRatio||1,1.5,Math.sqrt(1300000/(this.width*this.height)));
    this.canvas.width=Math.round(this.width*ratio);this.canvas.height=Math.round(this.height*ratio);
    this.ctx.setTransform(ratio,0,0,ratio,0,0);
    this.view=camera(this.width,this.height);
    const points=[],stride=this.width<700?3:1,gridWidth=Math.ceil(this.width/4)+1,gridHeight=Math.ceil(this.height/4)+1;
    const depthBuffer=new Float32Array(gridWidth*gridHeight);depthBuffer.fill(Infinity);
    for(let i=0;i<this.metadata.count;i+=stride){
      const j=i*8,d=this.data,material=Math.round(d[j+6]);
      const dx=this.view.eye[0]-d[j],dy=this.view.eye[1]-d[j+1],dz=this.view.eye[2]-d[j+2];
      if(d[j+3]*dx+d[j+4]*dy+d[j+5]*dz<-.02)continue;
      const p=project(d[j],d[j+1],d[j+2],this.view);
      if(!p||p.x<-10||p.x>this.width+10||p.y<-10||p.y>this.height+10)continue;
      const cell=clamp(Math.floor(p.y/4),0,gridHeight-1)*gridWidth+clamp(Math.floor(p.x/4),0,gridWidth-1);
      depthBuffer[cell]=Math.min(depthBuffer[cell],p.depth);
      const light=Math.max(0,d[j+3]*-.26+d[j+4]*.77+d[j+5]*.58);
      const fog=clamp(1-(p.depth-14)/68,.16,1);
      const level=clamp(Math.round((.21+light*.62+d[j+7]*.2)*fog*9),0,9);
      points.push({...p,cell,material,level,wx:d[j],wz:d[j+2],grain:d[j+7],
        size:clamp(33/p.depth*(.78+d[j+7]*.8),.65,2.35)});
    }
    this.points=points.filter(p=>p.depth<=depthBuffer[p.cell]+.8);
    this.offsets=new Float32Array(this.points.length*2);this.velocities=new Float32Array(this.points.length*2);
    this.stats.visiblePoints=this.points.length;this.last=0;this.start();
  }

  scan(normalizedX=.5){
    this.scanAt=performance.now()/1000;
    this.scanOrigin={x:clamp((normalizedX-.5)*14,-7,7)-1.5,z:1};
    this.start();
  }

  toggleMotion(){this.manualPause=!this.manualPause;this.stop();this.last=0;this.start();return this.manualPause;}
  start(){
    if(this.frame!==null||!this.visible||document.hidden)return;
    this.frame=requestAnimationFrame(now=>this.paint(now));
  }
  stop(){if(this.frame!==null)cancelAnimationFrame(this.frame);this.frame=null;this.last=0;}
  paint(now){
    this.frame=null;if(!this.visible||document.hidden)return;
    const animate=!this.motion.matches&&!this.manualPause;
    const elapsed=this.last?now-this.last:16.667,dt=Math.min(34,elapsed),step=dt/16.667;
    if(this.last){this.stats.frames++;this.stats.elapsed+=elapsed;this.stats.worstFrame=Math.max(this.stats.worstFrame,elapsed);}
    this.last=now;
    const time=animate?now/1000:0,ctx=this.ctx;
    ctx.clearRect(0,0,this.width,this.height);
    const targetX=animate&&this.pointer.active?(this.pointer.x/this.width-.5)*10:0;
    const targetY=animate&&this.pointer.active?(this.pointer.y/this.height-.5)*5:0;
    this.parallax.x+=(targetX-this.parallax.x)*.035*step;this.parallax.y+=(targetY-this.parallax.y)*.035*step;
    const rawAge=now/1000-this.scanAt,age=animate?rawAge:(rawAge<5?.85:100);
    const radius=age*5.2,scan=age>=0&&age<5;
    this.bins.forEach(bin=>bin.length=0);
    this.points.forEach((p,i)=>{
      const parallax=25/p.depth;
      const x=p.x+this.parallax.x*parallax,y=p.y+this.parallax.y*parallax;
      if(animate)spring(this.offsets,this.velocities,i,x+this.offsets[i*2]-this.pointer.x,y+this.offsets[i*2+1]-this.pointer.y,this.pointer.active,step);
      const distance=scan?Math.hypot(p.wx-this.scanOrigin.x,p.wz-this.scanOrigin.z):0;
      const boost=scan?Math.max(0,1-Math.abs(distance-radius)/1.25)*(1-age/5):0;
      const material=boost>.24?3:p.material,level=clamp(p.level+Math.round(boost*5),0,9);
      p.drawX=x+this.offsets[i*2];p.drawY=y+this.offsets[i*2+1];p.drawSize=p.size*(1+boost*.7);
      this.bins[material*10+level].push(p);
    });
    this.bins.forEach((bin,key)=>{
      if(!bin.length)return;
      ctx.fillStyle=this.styles[key];ctx.beginPath();
      for(const p of bin)ctx.rect(p.drawX,p.drawY,p.drawSize,p.drawSize);
      ctx.fill();
    });
    if(scan)this.ring(radius,(1-age/5)*.24);
    ctx.fillStyle='rgba(167,207,210,.14)';ctx.beginPath();
    for(let i=0;i<48;i++){
      const x=((Math.sin(i*42.7)*.5+.5)*this.width+Math.sin(time*.12+i)*10);
      const y=((i*.618034%1)*this.height+time*(2+i%4))%this.height;
      ctx.rect(x,y,i%5===0?1.6:1,i%5===0?1.6:1);
    }ctx.fill();
    if(animate)this.start();
  }

  ring(radius,alpha){
    if(radius>.1&&radius<27){
      const ctx=this.ctx;ctx.beginPath();
      for(let i=0;i<=100;i++){
        const a=i/100*Math.PI*2;
        const p=project(this.scanOrigin.x+Math.cos(a)*radius,-.13,this.scanOrigin.z+Math.sin(a)*radius,this.view);
        if(p)i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y);
      }
      ctx.strokeStyle=`rgba(128,223,217,${alpha})`;ctx.lineWidth=.8;ctx.stroke();
    }
  }
  getStats(){return {...this.stats,fps:this.stats.elapsed?this.stats.frames*1000/this.stats.elapsed:0,rendering:this.frame!==null,reducedMotion:this.motion.matches};}
  dispose(){this.stop();this.abort.abort();this.resizeObserver.disconnect();this.intersection.disconnect();this.motion.removeEventListener('change',this.mediaChanged);}
}
