export const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const normalize=a=>{const n=Math.hypot(...a)||1;return a.map(x=>x/n);};
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
export function camera(width,height){
  const eye=[17,11.5,24],target=[-1,2.6,0];
  const forward=normalize(target.map((x,i)=>x-eye[i]));
  const right=normalize(cross(forward,[0,1,0])),up=cross(right,forward);
  return {eye,forward,right,up,focal:Math.min(width*.94,height*1.33),cx:width*(width>1000?.40:.5),cy:height*(width>1000?.66:.69)};
}
export function project(x,y,z,view){
  const dx=x-view.eye[0],dy=y-view.eye[1],dz=z-view.eye[2];
  const depth=dx*view.forward[0]+dy*view.forward[1]+dz*view.forward[2];
  if(depth<=.2)return null;
  const scale=view.focal/depth;
  return {x:view.cx+(dx*view.right[0]+dy*view.right[1]+dz*view.right[2])*scale,
    y:view.cy-(dx*view.up[0]+dy*view.up[1]+dz*view.up[2])*scale,depth,scale};
}
// Same repel -> damp -> return model as the existing Contact particle system.
export function spring(offsets,velocities,index,dx,dy,active,step=1){
  const i=index*2;
  if(offsets[i]===0&&offsets[i+1]===0&&velocities[i]===0&&velocities[i+1]===0&&(!active||dx*dx+dy*dy>=84*84))return;
  if(active){
    const distance2=dx*dx+dy*dy;
    if(distance2<84*84&&distance2>.01){
      const distance=Math.sqrt(distance2),force=(1-distance/84)**2*2.1;
      velocities[i]+=dx/distance*force*step;velocities[i+1]+=dy/distance*force*step;
    }
  }
  velocities[i]=(velocities[i]-offsets[i]*.01*step)*(.92**step);
  velocities[i+1]=(velocities[i+1]-offsets[i+1]*.01*step)*(.92**step);
  offsets[i]+=velocities[i]*step;offsets[i+1]+=velocities[i+1]*step;
  if(!active&&Math.abs(offsets[i])+Math.abs(offsets[i+1])+Math.abs(velocities[i])+Math.abs(velocities[i+1])<.015){
    offsets[i]=offsets[i+1]=velocities[i]=velocities[i+1]=0;
  }
}
export function progressAt(now=new Date()){
  const seconds=now.getHours()*3600+now.getMinutes()*60+now.getSeconds();
  const day=(now.getDay()+6)%7,monthDays=new Date(now.getFullYear(),now.getMonth()+1,0).getDate();
  const start=new Date(now.getFullYear(),0,1),end=new Date(now.getFullYear()+1,0,1);
  return [seconds/86400,(day*86400+seconds)/(7*86400),((now.getDate()-1)*86400+seconds)/(monthDays*86400),(now-start)/(end-start)].map(x=>clamp(x,0,1));
}
