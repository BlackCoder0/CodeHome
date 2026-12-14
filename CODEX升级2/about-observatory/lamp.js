// HTMLTexture + lit material + aligned live DOM, adapted from HTML-Light-Demo.
// The articulated desk lamp replaces the upstream pendant. See ATTRIBUTION.md.
import * as THREE from 'three';
import { InteractionManager } from './vendor/three/InteractionManager.js';
import { installHtmlInCanvasPolyfill } from './vendor/html/polyfill.mjs';

export async function createDeskLamp() {
  const canvas=document.querySelector('#lamp-canvas'), source=document.querySelector('#folio');
  const host=document.querySelector('#desk-scene'), status=document.querySelector('#lamp-status');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  canvas.setAttribute('layoutsubtree','');
  installHtmlInCanvasPolyfill({force:true});
  // Retain the r185 upload bridge from the existing local demo.
  if(window.__HTML_IN_CANVAS_POLYFILL__)for(const ctor of [window.WebGLRenderingContext,window.WebGL2RenderingContext]) {
    const upload=ctor?.prototype.texElementImage2D;
    if(upload?.length===3)Object.defineProperty(ctor.prototype,'texElementImage2D',{configurable:true,writable:true,value:function(target,level,internalFormat,format,type,element){upload.call(this,target,level,internalFormat,format,type,element);}});
  }
  const renderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:false,preserveDrawingBuffer:true,powerPreference:'low-power'});
  renderer.outputColorSpace=THREE.SRGBColorSpace;renderer.toneMapping=THREE.NeutralToneMapping;renderer.toneMappingExposure=1.08;
  renderer.setClearColor(0x203237);
  const scene=new THREE.Scene(), camera=new THREE.OrthographicCamera(-5,5,5,-5,.1,80);
  camera.position.set(0,0,15);camera.lookAt(0,0,0);
  canvas.appendChild(source);
  const texture=new THREE.HTMLTexture(source);texture.colorSpace=THREE.SRGBColorSpace;texture.generateMipmaps=false;texture.minFilter=texture.magFilter=THREE.LinearFilter;
  const paperMaterial=new THREE.MeshStandardMaterial({map:texture,color:0xffffff,roughness:.96,metalness:0,emissive:0xffffff,emissiveMap:texture,emissiveIntensity:.17});
  const paper=new THREE.Mesh(new THREE.PlaneGeometry(5,5*800/620),paperMaterial);paper.position.set(-.55,-.35,0);paper.visible=false;scene.add(paper);
  const back=new THREE.Mesh(new THREE.BoxGeometry(5.08,6.54,.08),new THREE.MeshStandardMaterial({color:0x675a43,roughness:.9}));back.position.set(-.55,-.35,-.06);scene.add(back);
  const ambient=new THREE.HemisphereLight(0xb9d1cf,0x6f6250,1.25);scene.add(ambient);
  const fill=new THREE.DirectionalLight(0xc2dfde,1);fill.position.set(-5,5,7);scene.add(fill);
  const metal=new THREE.MeshStandardMaterial({color:0x4a655f,metalness:.64,roughness:.32});
  const brass=new THREE.MeshStandardMaterial({color:0xb89358,metalness:.73,roughness:.35});
  const base=new THREE.Mesh(new THREE.CylinderGeometry(.65,.75,.18,40),metal);base.position.set(2.9,-3.5,1.2);base.rotation.x=.25;scene.add(base);
  const foot=new THREE.Vector3(2.9,-3.35,1.2), elbow=new THREE.Vector3(3.3,-.2,1.3);
  function rod(radius,material){const mesh=new THREE.Mesh(new THREE.CylinderGeometry(radius,radius,1,12),material);scene.add(mesh);return mesh;}
  const lower=rod(.09,metal),upper=rod(.075,metal),brace=rod(.035,brass);
  const joint=new THREE.Mesh(new THREE.SphereGeometry(.17,16,12),brass);joint.position.copy(elbow);scene.add(joint);
  const head=new THREE.Group();scene.add(head);
  const profile=[new THREE.Vector2(.12,.22),new THREE.Vector2(.23,.15),new THREE.Vector2(.5,-.12),new THREE.Vector2(.76,-.42),new THREE.Vector2(.78,-.49)];
  const shade=new THREE.Mesh(new THREE.LatheGeometry(profile,40),metal);head.add(shade);
  const rim=new THREE.Mesh(new THREE.TorusGeometry(.78,.035,8,40),brass);rim.rotation.x=Math.PI/2;rim.position.y=-.49;head.add(rim);
  const bulbMaterial=new THREE.MeshStandardMaterial({color:0xffe7b5,emissive:0xffd59b,emissiveIntensity:3,roughness:.3});
  const bulb=new THREE.Mesh(new THREE.SphereGeometry(.19,16,12),bulbMaterial);bulb.position.y=-.37;head.add(bulb);
  const inside=new THREE.Mesh(new THREE.CircleGeometry(.72,40),new THREE.MeshStandardMaterial({color:0xe8d3a6,emissive:0xffd59b,emissiveIntensity:.28,side:THREE.DoubleSide}));inside.rotation.x=Math.PI/2;inside.position.y=-.45;head.add(inside);
  const spot=new THREE.SpotLight(0xffd6a1,1,22,Math.PI/3,.82,2);spot.power=140;spot.position.set(0,-.5,0);spot.target.position.set(0,-8,0);head.add(spot,spot.target);
  const bulbLight=new THREE.PointLight(0xffd6a1,1,4,2);bulbLight.power=15;bulbLight.position.copy(bulb.position);head.add(bulbLight);
  const interaction=new InteractionManager();interaction.connect(renderer,camera);interaction.add(paper);
  const home=new THREE.Vector3(1.95,2.7,3.4),position=home.clone(),target=home.clone(),velocity=new THREE.Vector3();
  const down=new THREE.Vector3(0,-1,0),up=new THREE.Vector3(0,1,0),temp=new THREE.Vector3(),aim=new THREE.Vector3(-.6,-.5,0);
  const ray=new THREE.Raycaster(),pointer=new THREE.Vector2(),dragPlane=new THREE.Plane(new THREE.Vector3(0,0,1),-home.z);
  let enabled=true,ready=false,visible=true,dragging=false,pointerId=-1,raf=0,last=0,frames=0,disposed=false;
  const diagnostics={get ready(){return ready},get enabled(){return enabled},get dragging(){return dragging},get frames(){return frames},get head(){return position.toArray()},get running(){return !!raf},get screenHead(){const p=position.clone().project(camera),r=canvas.getBoundingClientRect();return {x:r.left+(p.x+1)*r.width/2,y:r.top+(1-p.y)*r.height/2};}};
  function link(mesh,a,b){mesh.position.copy(a).add(b).multiplyScalar(.5);mesh.scale.y=a.distanceTo(b);mesh.quaternion.setFromUnitVectors(up,temp.copy(b).sub(a).normalize());}
  function rig(){link(lower,foot,elbow);link(upper,elbow,position);link(brace,foot.clone().add(new THREE.Vector3(.2,.15,0)),elbow.clone().add(new THREE.Vector3(.2,-.15,0)));head.position.copy(position);head.quaternion.setFromUnitVectors(down,temp.copy(aim).sub(position).normalize());}
  function draw(now){raf=0;if(disposed||document.hidden||!visible)return;if(last&&now-last<30){wake();return;}const dt=Math.min((now-last)/1000||1/30,.04);last=now;
    if(reduced.matches){position.copy(target);velocity.set(0,0,0);}else{velocity.addScaledVector(temp.copy(target).sub(position),dt*38).multiplyScalar(Math.exp(-dt*6));position.addScaledVector(velocity,dt);}
    rig();scene.updateMatrixWorld(true);interaction.update();renderer.render(scene,camera);frames++;
    if(!reduced.matches&&(dragging||velocity.lengthSq()>.00001||position.distanceToSquared(target)>.00001))wake();
  }
  function wake(){if(!raf&&!disposed&&!document.hidden&&visible)raf=requestAnimationFrame(draw);}
  function stop(){cancelAnimationFrame(raf);raf=0;last=0;}
  function paint(){try{canvas.captureElementImage(source);}catch{return;}texture.needsUpdate=true;if(!ready){ready=true;paper.visible=true;status.textContent='暖灯已亮';clearTimeout(timeout);}wake();}
  function resize(){const w=host.clientWidth,h=host.clientHeight,viewH=Math.max(9.6,8.8*h/w),viewW=viewH*w/h;camera.left=-viewW/2;camera.right=viewW/2;camera.top=viewH/2;camera.bottom=-viewH/2;camera.updateProjectionMatrix();renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.4));renderer.setSize(w,h,false);camera.updateMatrixWorld();interaction.update();canvas.requestPaint?.();wake();}
  function ndc(e){const r=canvas.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(pointer,camera);}
  function onDown(e){if(e.button!==0||!e.isPrimary||e.target.closest?.('button'))return;const p=diagnostics.screenHead;if(Math.hypot(e.clientX-p.x,e.clientY-p.y)>65)return;dragging=true;pointerId=e.pointerId;canvas.setPointerCapture(e.pointerId);canvas.style.touchAction='none';wake();}
  function onMove(e){if(!dragging||e.pointerId!==pointerId)return;ndc(e);if(ray.ray.intersectPlane(dragPlane,temp)){target.set(THREE.MathUtils.clamp(temp.x,-2.7,3.5),THREE.MathUtils.clamp(temp.y,1.1,3.6),home.z);wake();}}
  function onUp(e){if(e.pointerId!==pointerId)return;dragging=false;pointerId=-1;target.lerp(home,.45);canvas.style.touchAction='pan-y';wake();}
  function onKey(e){if(e.target!==canvas)return;if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key)){e.preventDefault();if(e.key==='Home')reset();else{target.x=THREE.MathUtils.clamp(target.x+(e.key==='ArrowLeft'?-.35:e.key==='ArrowRight'?.35:0),-2.7,3.5);target.y=THREE.MathUtils.clamp(target.y+(e.key==='ArrowUp'?.25:e.key==='ArrowDown'?-.25:0),1.1,3.6);wake();}}}
  function reset(){target.copy(home);position.copy(home);velocity.set(0,0,0);dragging=false;pointerId=-1;wake();}
  function setEnabled(on){enabled=on;spot.power=on?140:0;bulbLight.power=on?15:0;bulbMaterial.emissiveIntensity=on?3:.02;inside.material.emissiveIntensity=on?.28:0;ambient.intensity=on?1.25:.9;status.textContent=on?'暖灯已亮':'熄灯 · 保留阅读光';wake();}
  function visibility(){stop();dragging=false;if(!document.hidden)wake();}
  function contextLost(e){e.preventDefault();fallback('灯光暂不可用，已切换纸面展示');}
  function fallback(message){dispose();source.removeAttribute('style');host.append(source);canvas.hidden=true;status.textContent=message;}
  const observer=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible){last=0;wake();}else stop();},{threshold:0});observer.observe(host);
  const resizeObserver=new ResizeObserver(resize);resizeObserver.observe(host);
  canvas.addEventListener('paint',paint);canvas.addEventListener('pointerdown',onDown);canvas.addEventListener('pointermove',onMove);canvas.addEventListener('pointerup',onUp);canvas.addEventListener('pointercancel',onUp);canvas.addEventListener('lostpointercapture',onUp);canvas.addEventListener('keydown',onKey);canvas.addEventListener('webglcontextlost',contextLost);document.addEventListener('visibilitychange',visibility);reduced.addEventListener('change',reset);
  const timeout=setTimeout(()=>{if(!ready)fallback('灯光加载较慢，先以纸面展示');},20000);
  function dispose(){if(disposed)return;disposed=true;stop();clearTimeout(timeout);observer.disconnect();resizeObserver.disconnect();interaction.disconnect();document.removeEventListener('visibilitychange',visibility);reduced.removeEventListener('change',reset);for(const [name,fn]of [['paint',paint],['pointerdown',onDown],['pointermove',onMove],['pointerup',onUp],['pointercancel',onUp],['lostpointercapture',onUp],['keydown',onKey],['webglcontextlost',contextLost]])canvas.removeEventListener(name,fn);texture.dispose();const materials=new Set();scene.traverse(o=>{o.geometry?.dispose();if(o.material)materials.add(o.material);});materials.forEach(m=>m.dispose());renderer.dispose();}
  await document.fonts.ready;await source.querySelector('img').decode().catch(()=>{});resize();rig();canvas.requestPaint?.();wake();
  return {setEnabled,reset,refresh:()=>canvas.requestPaint?.(),diagnostics,dispose};
}
