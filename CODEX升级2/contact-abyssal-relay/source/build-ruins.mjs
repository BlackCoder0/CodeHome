// Offline surface sampling. The delivered page needs neither Three.js nor a CDN.
import * as T from 'three';
import { MeshSurfaceSampler } from 'three/examples/jsm/math/MeshSurfaceSampler.js';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
let seed=4920;
const random=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
const parts=[];
function add(name,geometry,material=0,weight=1){
  geometry.computeVertexNormals();
  parts.push({name,geometry,material,weight});
}
function box(name,w,h,d,x,y,z,material=0,rotation=0,weight=1){
  const g=new T.BoxGeometry(w,h,d);g.rotateZ(rotation);g.translate(x,y,z);add(name,g,material,weight);
}
function brokenPier(name,w,h,d,x,z,tilt=0){
  const outline=new T.Shape();
  const points=[[-w/2,0],[w/2,0],[w/2,h*.80],[w*.34,h*.82],[w*.43,h*.94],
    [w*.07,h],[-w*.08,h*.87],[-w*.29,h*.94],[-w/2,h*.88]];
  points.forEach(([a,b],i)=>i?outline.lineTo(a,b):outline.moveTo(a,b));outline.closePath();
  const g=new T.ExtrudeGeometry(outline,{depth:d,bevelEnabled:true,bevelSize:.055,bevelThickness:.045,bevelSegments:1,steps:1});
  g.translate(0,0,-d/2);g.rotateZ(tilt);g.translate(x,.9,z);add(name,g,0,1.4);
  box(name+' footing',w+1,.42,d+.8,x,.91,z,0,0,1.1);
  // Exposed straps make the stone structure read as an old machine, not a pure temple.
  for(const height of [1.7,3.4])if(height<h)
    box(name+' corroded collar',w+.14,.14,d+.15,x,height+.9,z,1,tilt,2.6);
}
function tube(name,points,radius,material=1,weight=4){
  const curve=new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p)));
  add(name,new T.TubeGeometry(curve,Math.max(20,points.length*9),radius,6,false),material,weight);
}
function beam(name,a,b,width,material=1){
  const start=new T.Vector3(...a),end=new T.Vector3(...b);
  const length=start.distanceTo(end);
  const g=new T.BoxGeometry(width,length,width);
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),end.clone().sub(start).normalize()));
  g.translate(...start.clone().add(end).multiplyScalar(.5).toArray());add(name,g,material,3);
}

const floor=new T.PlaneGeometry(42,33);floor.rotateX(-Math.PI/2);floor.translate(0,-.25,0);add('sediment basin',floor,4,.065);
box('buried foundation',16.4,.55,8.4,-1,.16,0,0,0,.55);
box('fractured raised slab',14.5,.46,6.8,-1,.65,0,0,0,.7);
box('front stair I',13.8,.23,1.1,-1,.26,4.25,0,0,.8);
box('front stair II',12.8,.23,.8,-1,.48,3.6,0,0,.8);
brokenPier('west fractured monolith',1.85,6.8,1.65,-5.25,-.65,-.025);
brokenPier('east broken monolith',1.72,4.65,1.8,2.0,-.65,.05);
box('remaining cantilever',4.15,1.0,1.75,-3.98,7.68,-.68,0,-.075,1.35);
box('split lintel leaning inward',3.0,.86,1.55,.72,5.95,-.52,0,-.83,1.4);
box('fallen lintel fragment',3.9,.85,1.4,1.75,1.55,2.65,0,-.16,1.1);
brokenPier('rear support remnant',1.2,3.0,1.3,-7,-4.6,.12);
box('rear scarred wall',6.8,1.65,.58,-2.9,1.5,-4.6,0,.02,.6);
for(let i=0;i<4;i++)box('rear rib '+i,.22,4.1,.27,-5.5+i*1.75,3.15,-3.3,1,(i-1.5)*.025,2.4);
beam('rear crosspiece',[-6,5.15,-3.3],[.6,4.85,-3.3],.22);
beam('broken diagonal strut',[-5.4,1.2,-3.2],[-1,4.8,-3.2],.15);

const ring=[];
for(let i=0;i<=48;i++){
  const angle=-.12+i/48*Math.PI*1.64;
  ring.push([-1.55+Math.cos(angle)*2.56,3.65+Math.sin(angle)*2.56,-1.5]);
}
tube('interrupted metal receiver',ring,.14,1,4.8);
for(let i=0;i<8;i++){
  const a=i/8*Math.PI*2+.22;
  beam('receiver brace '+i,[-1.55+Math.cos(a)*2.54,3.65+Math.sin(a)*2.54,-1.5],
    [-1.55+Math.cos(a)*2.87,3.65+Math.sin(a)*2.87,-1.5],.085);
}
box('receiver lower pedestal',3.2,1.25,1.5,-1.55,1.4,-1.15,1,0,1.8);
box('terminal face',2.5,.66,.12,-1.55,1.65,-.34,1,0,2.8);
for(let i=0;i<6;i++)box('surviving signal contact '+i,.12,.12,.065,-2.35+i*.31,1.66,-.24,3,0,7);

box('relay mast plinth',2.3,1.1,2.1,5.65,.55,-3,0,.05,.9);
beam('tilted mast',[5.7,.95,-3],[6.3,8.7,-3.1],.21);
beam('antenna boom',[4.5,7.95,-3.1],[7.5,8.17,-3.1],.12);
beam('antenna fractured upper arm',[5.3,8.7,-3.1],[6.15,8.76,-3.1],.10);
beam('mast support',[5.4,1.1,-3],[7,3.6,-3],.15);
tube('hanging copper cable',[[6.2,8,-3.1],[4.4,5.4,-2.9],[2.4,3.0,-2.3],[-.3,1.6,-.7]],.045,2,8);
tube('slack cable on seabed',[[-9.5,-.05,6],[-6.8,-.05,6.7],[-3.6,.05,5],[.8,.15,5.5],[4,-.02,4],[7,-.1,5]],.05,2,8);
tube('torn conduit',[[2.6,4.5,-.2],[3.4,2.8,.4],[3.7,1.7,1.3],[4.8,.6,2.6]],.12,1,5);
tube('loose wire',[[2.8,5,-.2],[4.1,3,.5],[4.2,1.3,1.4],[5.9,.06,2.8]],.026,2,9);

const fallen=new T.CylinderGeometry(.58,.72,5.1,9,1,false);fallen.rotateZ(-1.34);fallen.rotateY(.4);fallen.translate(-8.5,1.0,3.8);add('fallen stone column',fallen,0,1.4);
box('fallen column block',1.7,1.3,1.5,-6.1,.65,4.3,0,-.18,1);
for(let i=0;i<34;i++){
  const x=-10+random()*19,z=-1+random()*10;
  const w=.2+random()*.95,h=.18+random()*.75,d=.2+random()*.85;
  box('loose masonry '+i,w,h,d,x,h/2-.1,z,0,random()*.9-.45,1.35);
}
brokenPier('distant collapsed pier',1.3,3.5,1.2,-11,-7,-.16);
box('distant broken beam',4.2,.7,1.15,-9.9,3.8,-7,0,-.18,.6);

const triangle=new T.Triangle(),a=new T.Vector3(),b=new T.Vector3(),c=new T.Vector3();
function area(geometry){
  const pos=geometry.getAttribute('position'),index=geometry.index;let value=0;
  for(let i=0;i<(index?index.count:pos.count);i+=3){
    a.fromBufferAttribute(pos,index?index.getX(i):i);
    b.fromBufferAttribute(pos,index?index.getX(i+1):i+1);
    c.fromBufferAttribute(pos,index?index.getX(i+2):i+2);
    triangle.set(a,b,c);value+=triangle.getArea();
  }
  return value;
}
parts.forEach(part=>part.surface=area(part.geometry)*part.weight);
const total=parts.reduce((sum,part)=>sum+part.surface,0),records=[];
const position=new T.Vector3(),normal=new T.Vector3();
const manifest=[];
for(const part of parts){
  const count=Math.max(45,Math.round(34000*part.surface/total));
  const sampler=new MeshSurfaceSampler(new T.Mesh(part.geometry)).setRandomGenerator(random).build();
  manifest.push({name:part.name,material:part.material,points:count});
  for(let i=0;i<count;i++){
    sampler.sample(position,normal);
    const rough=part.material===0?.035:part.material===4?.075:.009;
    const shift=(random()-.5)*rough;
    position.addScaledVector(normal,shift);
    records.push([position.x,position.y,position.z,normal.x,normal.y,normal.z,part.material,random()]);
  }
  part.geometry.dispose();
}
// Shuffle once so the mobile subset retains every part rather than only the first meshes.
for(let i=records.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[records[i],records[j]]=[records[j],records[i]];}
const data=new Float32Array(records.flat());
fs.writeFileSync(path.join(root,'assets/ruins.points'),Buffer.from(data.buffer));
const metadata={version:1,stride:8,count:records.length,materials:['stone','old metal','exposed cable','signal contact','sediment'],parts:manifest};
fs.writeFileSync(path.join(root,'assets/ruins.json'),JSON.stringify(metadata,null,2)+'\n');
console.log(JSON.stringify({points:records.length,parts:parts.length,bytes:data.byteLength}));
