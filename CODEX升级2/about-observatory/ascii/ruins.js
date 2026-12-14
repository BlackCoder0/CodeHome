import * as THREE from 'three';

// Geometry is shaded offscreen. Only the ASCII pass reaches the visible canvas.
export function createRuins() {
  const scene = new THREE.Scene();
  let state = 719;
  const random = () => { state = (state * 1664525 + 1013904223) >>> 0; return state / 4294967296; };
  const material = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uScan: { value: -100 } },
    vertexShader: `
      varying vec3 vWorld; varying vec3 vNormal;
      void main() {
        vec4 world = modelMatrix * vec4(position, 1.0);
        vWorld = world.xyz; vNormal = normalize(mat3(modelMatrix) * normal);
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,
    fragmentShader: `
      varying vec3 vWorld; varying vec3 vNormal;
      uniform float uTime; uniform float uScan;
      float hash(vec3 p) { return fract(sin(dot(p,vec3(127.1,311.7,74.7))) * 43758.5453); }
      float noise(vec3 p) {
        vec3 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
        return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),
        mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);
      }
      void main() {
        vec3 n=normalize(vNormal);
        float key=max(0.0,dot(n,normalize(vec3(-.65,1.0,.75))));
        float rim=max(0.0,dot(n,normalize(vec3(.7,.25,-.5))));
        float grain=noise(vWorld*2.8)*.65+noise(vWorld*8.0)*.35;
        float erosion=smoothstep(.32,.72,grain);
        float shade=.15+key*.64+rim*.1;
        shade *= .86 + .14*erosion;
        float seam=abs(sin(vWorld.y*5.1+noise(vWorld*1.2)*1.5));
        shade *= .93+.07*smoothstep(.03,.14,seam);
        float distanceFade=mix(.48,1.0,smoothstep(-18.0,5.0,vWorld.z));
        shade = pow(shade,.72)*1.17*distanceFade;
        // Sediment stays quiet so the upright masonry carries the composition.
        shade *= mix(.32,1.0,smoothstep(.15,.48,vWorld.y));
        float caustic=pow(max(0.0,sin(vWorld.x*1.9+vWorld.z*.7+uTime*.12)*sin(vWorld.z*2.1-vWorld.x*.4-uTime*.1)),8.0);
        shade += caustic*.07*key;
        shade += exp(-pow((length(vWorld.xz)-uScan)*1.2,2.0))*.18;
        gl_FragColor=vec4(vec3(clamp(shade,0.0,.95)),1.0);
      }`,
  });
  const add = (geometry, position, scale, rotation = [0,0,0]) => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(...position); mesh.scale.set(...scale); mesh.rotation.set(...rotation);
    scene.add(mesh); return mesh;
  };
  const cube = new THREE.BoxGeometry(1,1,1);
  const rock = new THREE.DodecahedronGeometry(1,0);
  const block = (x,y,z,w,h,d,rotation=[0,0,0]) => add(cube,[x,y,z],[w,h,d],rotation);

  function shaft(radius, height, seed) {
    const geometry = new THREE.CylinderGeometry(radius*.84,radius,height,64,24,false);
    const pos=geometry.attributes.position;
    for(let i=0;i<pos.count;i++) {
      const x=pos.getX(i), y=pos.getY(i), z=pos.getZ(i);
      const angle=Math.atan2(z,x);
      const flute=1-.037*(.5+.5*Math.cos(angle*16));
      const chip=1-.022*Math.sin(angle*7+y*4+seed)*Math.sin(angle*11-y*3);
      const brokenTop=y>height*.48 ? (.12+.12*Math.sin(angle*3+seed)+.08*Math.sin(angle*7)) : 0;
      pos.setXYZ(i,x*flute*chip,y-brokenTop,z*flute*chip);
    }
    geometry.computeVertexNormals(); return geometry;
  }
  function column(x,z,h,r,lean=0,capital=true) {
    const group=new THREE.Group(); scene.add(group); group.position.set(x,0,z); group.rotation.z=lean;
    function part(geometry,y,sx=1,sy=1,sz=1) { const m=new THREE.Mesh(geometry,material); m.position.y=y; m.scale.set(sx,sy,sz); group.add(m); }
    part(cube,.18,r*2.9,.36,r*2.9);
    part(new THREE.CylinderGeometry(r*1.15,r*1.32,.26,24),.49);
    part(shaft(r,h,random()*12),h*.5+.64);
    for(let i=1;i<h/1.7;i++) part(new THREE.TorusGeometry(r*(1-.15*i*1.7/h),.027,4,48),i*1.7+.63);
    // Cylinder drum joints lie horizontally.
    for(const child of group.children) if(child.geometry.type==='TorusGeometry') child.rotation.x=Math.PI/2;
    if(capital) {
      const profile=[[.0,.0],[r*.83,.0],[r*.92,.12],[r*1.1,.3],[r*1.48,.5],[r*1.5,.65],[0,.65]];
      part(new THREE.LatheGeometry(profile.map(([a,b])=>new THREE.Vector2(a,b)),48),h+.59);
      part(cube,h+1.34,r*2.9,.24,r*2.9);
    }
  }

  // The reference's tall right colonnade, smaller left ruins, and central passage.
  column(6.0,2.0,10.4,.91,-.025);
  column(4.5,-4.2,8.9,.63,.018);
  column(6.2,-10.5,7.8,.61,-.02);
  column(-6.0,1.0,5.7,.82,.065,false);
  column(-5.0,-5.0,7.2,.55,-.04);
  column(-8.2,-10.2,5.1,.60,.10,false);
  column(1.1,-16.0,6.8,.52);
  column(9.2,-16.0,5.5,.55,.06,false);

  const gateZ=-6.5, spring=3.4, inner=1.65, outer=2.32;
  for(const side of [-1,1]) {
    for(let row=0;row<6;row++) block(side*1.99,row*.56+.28,gateZ,.72,.53,1.25,[0,side*.025,0]);
    block(side*1.99,.15,gateZ,1.05,.30,1.6);
  }
  for(let i=0;i<13;i++) {
    const a=i*Math.PI/13+.014, b=(i+1)*Math.PI/13-.014;
    const shape=new THREE.Shape();
    shape.moveTo(Math.cos(a)*inner,Math.sin(a)*inner);
    shape.absarc(0,0,inner,a,b,false);
    shape.lineTo(Math.cos(b)*outer,Math.sin(b)*outer);
    shape.absarc(0,0,outer,b,a,true); shape.closePath();
    const geo=new THREE.ExtrudeGeometry(shape,{depth:1.25,bevelEnabled:true,bevelSize:.035,bevelThickness:.035,bevelSegments:1,steps:1,curveSegments:5});
    add(geo,[0,spring,gateZ-.625],[1,1,1]);
  }
  // Broken masonry alongside the gate leaves the opening as actual empty space.
  for(const side of [-1,1]) for(let row=0;row<4;row++) for(let i=0;i<3;i++) {
    if(random()<.17 && row>1) continue;
    block(side*(2.9+i*1.05+(row%2)*.22),.32+row*.61,-7.0,1.0,.56,.8,[0,random()*.08,random()*.04]);
  }
  // A second, distant opening reinforces the depth of the first.
  for(const side of [-1,1]) block(side*1.3,1.6,-15,.65,3.2,.8);
  block(0,3.5,-15,3.3,.55,.8);

  const floor=new THREE.PlaneGeometry(54,58,90,90); floor.rotateX(-Math.PI/2);
  const vertices=floor.attributes.position;
  for(let i=0;i<vertices.count;i++) {
    const x=vertices.getX(i),z=vertices.getZ(i);
    const path=Math.exp(-x*x/9);
    vertices.setY(i,-.22+(Math.sin(x*.45+z*.31)*.21+Math.cos(z*.7-x*.24)*.12)*(1-path*.7));
  }
  floor.computeVertexNormals(); add(floor,[0,-.12,-5],[1,1,1]);
  for(let z=-16;z<12;z+=1.5) for(let x=-2.0;x<=2.1;x+=1.4) {
    if(random()<.18) continue;
    block(x+(random()-.5)*.14,-.055,z,1.31,.16,1.38,[0,(random()-.5)*.05,0]);
  }
  for(let i=0;i<155;i++) {
    const x=(random()-.5)*26,z=random()*32-18;
    if(Math.abs(x)<2.5) continue;
    const s=.12+Math.pow(random(),2)*.9;
    add(rock,[x,s*.35-.12,z],[s*(1+random()),s*.7,s],[random()*2,random()*5,random()]);
  }
  // Fallen column drums; their circular end faces and flutes remain readable in ASCII.
  for(let i=0;i<3;i++) {
    const drum=shaft(.58,1.35,3+i);
    add(drum,[-5.6+i*.35,.52,6.0+i*1.4],[1,1,1],[Math.PI/2,0,.35]);
  }
  return { scene, material, objectCount: scene.children.length };
}
