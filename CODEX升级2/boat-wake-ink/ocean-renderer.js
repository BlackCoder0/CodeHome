/* 漫画副本：纸底排线 + 原生曲线浪花；与原版共用航线和三角展开几何。 */
class OceanRenderer {
  constructor(canvas, texture) {
    this.canvas = canvas;
    this.texture = texture;
    this.gl = null;
    this.context = canvas.getContext('2d', { alpha: true });
    if (!this.context) throw new Error('无法创建线稿水面画布');
  }

  resize(g) {
    const ratio = Math.min(devicePixelRatio || 1, 1.5, Math.sqrt(1300000 / (g.width * g.height)));
    this.canvas.width = Math.round(g.width * ratio);
    this.canvas.height = Math.round(g.height * ratio);
    this.context.setTransform(ratio, 0, 0, ratio, 0, 0);
  }

  path(points) {
    const ctx=this.context;
    ctx.beginPath();
    points.forEach((p,i)=>i?ctx.lineTo(p.x,p.y):ctx.moveTo(p.x,p.y));
  }

  offset(edge, side, distance) {
    return edge.map((p,i)=>{
      const a=edge[Math.max(0,i-1)], b=edge[Math.min(edge.length-1,i+1)];
      const length=Math.hypot(b.x-a.x,b.y-a.y)||1;
      return {x:p.x-(b.y-a.y)/length*side*distance, y:p.y+(b.x-a.x)/length*side*distance};
    });
  }

  drawCrest(g, wake, s, side, time) {
    const point=along=>WakeGeometry.point(g,along,side*WakeGeometry.halfWidth(g,wake.along-along,wake.open,time,side,along));
    const p=point(s), a=point(s-3), b=point(s+3);
    const angle=Math.atan2(b.y-a.y,b.x-a.x);
    const seed=(Math.sin(s*1.37)+1)/2, size=.58+seed*.66;
    const ctx=this.context;
    ctx.save(); ctx.translate(p.x,p.y); ctx.rotate(angle); ctx.scale(size,side*size);
    ctx.translate(0,Math.sin(s*.2-time*.9)*.9);
    // A paper curl with an ink rim and two inside folds, not a blurred foam glow.
    ctx.beginPath(); ctx.moveTo(-32,2);
    ctx.bezierCurveTo(-18,1,-13,9,-6,15);
    ctx.bezierCurveTo(1,25,16,29,23,19);
    ctx.bezierCurveTo(14,23,10,16,16,14);
    ctx.bezierCurveTo(22,12,23,6,32,3);
    ctx.quadraticCurveTo(38,1,43,1);
    ctx.lineTo(43,-6); ctx.lineTo(-32,-6); ctx.closePath();
    ctx.fillStyle='#efeddc'; ctx.fill();
    ctx.beginPath(); ctx.moveTo(-32,2);
    ctx.bezierCurveTo(-18,1,-13,9,-6,15);
    ctx.bezierCurveTo(1,25,16,29,23,19);
    ctx.bezierCurveTo(14,23,10,16,16,14);
    ctx.bezierCurveTo(22,12,23,6,32,3);
    ctx.quadraticCurveTo(38,1,43,1);
    ctx.strokeStyle='#222d39'; ctx.lineWidth=1.35; ctx.stroke();
    ctx.beginPath(); ctx.moveTo(-18,2); ctx.quadraticCurveTo(-7,3,-2,12);
    ctx.moveTo(-7,1); ctx.quadraticCurveTo(2,1,7,9);
    ctx.moveTo(22,3); ctx.quadraticCurveTo(29,-1,36,0);
    ctx.lineWidth=.85; ctx.stroke();
    for(let i=0;i<4;i++){
      ctx.beginPath(); ctx.moveTo(-5+i*4,16+i*.9);
      ctx.lineTo(-1+i*4,12+i*.65); ctx.lineWidth=.7; ctx.stroke();
    }
    if(seed>.48) {
      ctx.beginPath(); ctx.ellipse(-10,25,2.1,1.1,-.4,0,Math.PI*2);
      ctx.moveTo(28,23); ctx.quadraticCurveTo(31,20,33,22);
      ctx.lineWidth=.8; ctx.stroke();
    }
    ctx.restore();
  }

  drawWake(g, edges, state, time, side) {
    const ctx=this.context;
    const edge=(side<0?edges.left:edges.right).slice(0,-1);
    ctx.save(); ctx.globalAlpha=state.fade;
    ctx.lineJoin='round'; ctx.lineCap='round';
    this.path(edge); ctx.strokeStyle='#efeddc'; ctx.lineWidth=17; ctx.stroke();
    this.path(this.offset(edge,side,-7)); ctx.strokeStyle='#27333f'; ctx.lineWidth=1.2; ctx.stroke();
    this.path(this.offset(edge,side,6)); ctx.lineWidth=.8; ctx.setLineDash([17,7,4,13]); ctx.stroke();
    this.path(this.offset(edge,side,15)); ctx.lineWidth=.65; ctx.setLineDash([29,19,8,25]); ctx.stroke();
    ctx.setLineDash([]);
    const wake={...edges.wake,open:state.open};
    for(let cell=Math.ceil(edges.rear/96);cell*96<edges.wake.along-48;cell++) {
      const s=cell*96+Math.sin(cell*7.3)*19;
      const gap=WakeGeometry.halfWidth(g,wake.along-s,state.open,time,side,s);
      const p=WakeGeometry.point(g,s,side*gap);
      if(p.x < -90 || p.x > g.width+90 || p.y < -90 || p.y > g.height+90) continue;
      this.drawCrest(g,wake,s,side,time);
    }
    ctx.restore();
  }

  drawBow(g, progress, fade) {
    const ctx=this.context, boat=WakeGeometry.pose(g,progress);
    if(boat.center.x<-g.length || boat.center.x>g.width+g.length || boat.center.y<-g.length || boat.center.y>g.height+g.length)return;
    ctx.save(); ctx.translate(boat.center.x,boat.center.y);
    ctx.rotate(Math.atan2(g.direction.y,g.direction.x));
    ctx.globalAlpha=fade; ctx.lineCap='round';
    for(const side of [-1,1]) {
      ctx.beginPath(); ctx.moveTo(g.length*.43,side*2);
      ctx.quadraticCurveTo(g.length*.16,side*g.length*g.beam*.37,-g.length*.34,side*g.length*g.beam*.6);
      ctx.strokeStyle='#efeddc'; ctx.lineWidth=5; ctx.stroke();
      ctx.strokeStyle='#2b3540'; ctx.lineWidth=.9; ctx.stroke();
    }
    ctx.restore();
  }

  render(g, state, time) {
    const ctx=this.context;
    ctx.clearRect(0,0,g.width,g.height);
    const edges=WakeGeometry.boundaries(g,state.progress,state.open,time);
    // A shared phase keeps the two clipped halves aligned and preserves tile scale on mobile.
    const driftX=time*1.6+Math.sin(time*.45)*1.2, driftY=time*1.25;
    const tileWidth=this.texture.naturalWidth||1024, tileHeight=this.texture.naturalHeight||1024;
    for(const side of [-1,1]) {
      const edge=side<0?edges.left:edges.right;
      const points=[WakeGeometry.point(g,edges.rear,side*g.diagonal*4),...edge,
        WakeGeometry.point(g,edges.ahead,side*g.diagonal*4)];
      ctx.save(); this.path(points); ctx.closePath(); ctx.clip();
      for(let y=-(driftY%tileHeight);y<g.height;y+=tileHeight)
        for(let x=-(driftX%tileWidth);x<g.width;x+=tileWidth)ctx.drawImage(this.texture,x,y,tileWidth,tileHeight);
      ctx.restore();
    }
    if(state.progress>0) {
      this.drawWake(g,edges,state,time,-1);
      this.drawWake(g,edges,state,time,1);
      this.drawBow(g,state.progress,state.fade);
    }
  }
}
