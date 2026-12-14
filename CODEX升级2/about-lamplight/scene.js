// Live HTMLTexture on lit paper meshes, using HTML-Light-Demo's r185 compatibility bridge.
import * as THREE from 'three';
import { installHtmlInCanvasPolyfill } from './vendor/html/polyfill.mjs';

export async function createScene(onLight) {
 const host=document.querySelector('.stage'),canvas=document.querySelector('#scene-canvas'),handle=document.querySelector('#lamp-handle');
 const sources=[0,1,2].map(i=>document.querySelector(`#sheet-${i}`));
 const sourceContainer=document.querySelector('#paper-sources'),status=document.querySelector('#scene-status');
 const reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let disposed=false,ready=false,frames=0,raf=0,last=0,light=1,lightTarget=1,flipStart=-1,flipTime=1,dragging=false,pointerId=-1;
 let w=1,h=1,layout,timeout,visible=true;
 const drag=new THREE.Vector2(),dragTarget=new THREE.Vector2(),velocity=new THREE.Vector2();
 const canvasRenderer=new THREE.WebGLRenderer({canvas,antialias:true,alpha:true,preserveDrawingBuffer:true,powerPreference:'low-power'});
 canvasRenderer.outputColorSpace=THREE.SRGBColorSpace;canvasRenderer.toneMapping=THREE.NeutralToneMapping;canvasRenderer.toneMappingExposure=1;
 canvasRenderer.setClearColor(0x111318,0);canvasRenderer.shadowMap.enabled=true;canvasRenderer.shadowMap.type=THREE.PCFSoftShadowMap;
 const scene=new THREE.Scene(),camera=new THREE.OrthographicCamera(-8,8,4,-4,.1,100);camera.position.set(0,0,30);
 canvas.setAttribute('layoutsubtree','');installHtmlInCanvasPolyfill({force:true});
 if(window.__HTML_IN_CANVAS_POLYFILL__)for(const ctor of [window.WebGLRenderingContext,window.WebGL2RenderingContext]){const upload=ctor?.prototype.texElementImage2D;if(upload?.length===3)Object.defineProperty(ctor.prototype,'texElementImage2D',{configurable:true,writable:true,value:function(target,level,internal,format,type,element){upload.call(this,target,level,internal,format,type,element);}});}
 // These HTML sheets contain no controls. Native controls stay outside the texture overlay.
 sources.forEach(source=>canvas.appendChild(source));
 const paperGroup=new THREE.Group();scene.add(paperGroup);
 const papers=sources.map((source,i)=>{
  const texture=new THREE.HTMLTexture(source);texture.colorSpace=THREE.SRGBColorSpace;texture.generateMipmaps=false;texture.minFilter=texture.magFilter=THREE.LinearFilter;
  const material=new THREE.MeshStandardMaterial({map:texture,roughness:.93,metalness:0,emissive:0xffffff,emissiveMap:texture,emissiveIntensity:.08});
  const mesh=new THREE.Mesh(new THREE.PlaneGeometry(560/820,1),material);mesh.visible=false;mesh.castShadow=true;mesh.receiveShadow=true;paperGroup.add(mesh);
  return {texture,material,mesh,painted:false};
 });
 const ambient=new THREE.AmbientLight(0xf1e7d8,.75);scene.add(ambient);
 const coolFill=new THREE.DirectionalLight(0xc4d6ff,.45);coolFill.position.set(8,6,10);scene.add(coolFill);
 const metal=new THREE.MeshStandardMaterial({color:0x55514a,roughness:.38,metalness:.7});
 const darkMetal=new THREE.MeshStandardMaterial({color:0x191b1d,roughness:.4,metalness:.64});
 const brass=new THREE.MeshStandardMaterial({color:0x9e8257,roughness:.37,metalness:.68});
 const lamp=new THREE.Group();scene.add(lamp);
 function cylinder(radius,material){const mesh=new THREE.Mesh(new THREE.CylinderGeometry(radius,radius,1,16),material);mesh.castShadow=true;lamp.add(mesh);return mesh;}
 const lower=cylinder(.045,darkMetal),upper=cylinder(.05,metal),lowerBrace=cylinder(.023,brass),upperBrace=cylinder(.023,brass);
 const base=new THREE.Mesh(new THREE.CylinderGeometry(.45,.53,.13,48),metal);base.rotation.x=.53;base.castShadow=true;lamp.add(base);
 const jointA=new THREE.Mesh(new THREE.SphereGeometry(.11,20,12),brass),jointB=jointA.clone();lamp.add(jointA,jointB);
 const head=new THREE.Group();lamp.add(head);
 const profile=[new THREE.Vector2(.09,.16),new THREE.Vector2(.17,.13),new THREE.Vector2(.23,.04),new THREE.Vector2(.41,-.21),new THREE.Vector2(.52,-.37),new THREE.Vector2(.53,-.41)];
 const shade=new THREE.Mesh(new THREE.LatheGeometry(profile,48),metal);shade.castShadow=true;head.add(shade);
 const lip=new THREE.Mesh(new THREE.TorusGeometry(.52,.018,8,48),brass);lip.rotation.x=Math.PI/2;lip.position.y=-.41;head.add(lip);
 const reflectorMaterial=new THREE.MeshStandardMaterial({color:0xe9dfc9,emissive:0xffd8a1,emissiveIntensity:.5,side:THREE.DoubleSide,roughness:.8});
 const reflector=new THREE.Mesh(new THREE.CircleGeometry(.5,48),reflectorMaterial);reflector.rotation.x=Math.PI/2;reflector.position.y=-.39;head.add(reflector);
 const bulbMaterial=new THREE.MeshStandardMaterial({color:0xffe8b5,emissive:0xffd59b,emissiveIntensity:2.2});
 const bulb=new THREE.Mesh(new THREE.SphereGeometry(.11,20,12),bulbMaterial);bulb.position.y=-.4;head.add(bulb);
 const spot=new THREE.SpotLight(0xffe9c9,1,25,.72,.9,2);spot.castShadow=true;spot.shadow.mapSize.set(1024,1024);spot.shadow.bias=-.00015;spot.shadow.normalBias=.02;spot.position.y=-.46;head.add(spot);scene.add(spot.target);
 const lampFill=new THREE.DirectionalLight(0xffe5ba,1.5);lampFill.position.set(-5,4,8);scene.add(lampFill);
 const up=new THREE.Vector3(0,1,0),down=new THREE.Vector3(0,-1,0),temp=new THREE.Vector3(),headPosition=new THREE.Vector3(),basePosition=new THREE.Vector3(),elbowPosition=new THREE.Vector3(),paperPosition=new THREE.Vector3();
 function world(x,y,z=0){return new THREE.Vector3((x-w/2)/100,(h/2-y)/100,z);}
 function link(mesh,a,b,offset=0){const shift=new THREE.Vector3(offset,0,0);mesh.position.copy(a).add(b).multiplyScalar(.5).add(shift);mesh.scale.y=a.distanceTo(b);mesh.quaternion.setFromUnitVectors(up,temp.copy(b).sub(a).normalize());}
 function rig(){
  const scale=layout.lampScale;
  headPosition.copy(world(layout.headX+drag.x,layout.headY+drag.y,2.7));basePosition.copy(world(layout.baseX,layout.baseY,1.6));elbowPosition.copy(world(layout.elbowX,layout.elbowY,1.8));
  link(lower,basePosition,elbowPosition);link(upper,elbowPosition,headPosition);link(lowerBrace,basePosition,elbowPosition,.1*scale);link(upperBrace,elbowPosition,headPosition,.09*scale);
  base.position.copy(basePosition);base.scale.setScalar(scale);jointA.position.copy(elbowPosition);jointB.position.copy(headPosition);jointA.scale.setScalar(scale);jointB.scale.setScalar(scale);
  head.position.copy(headPosition);head.scale.setScalar(scale);head.quaternion.setFromUnitVectors(down,temp.copy(paperPosition).sub(headPosition).normalize());
  spot.target.position.copy(paperPosition).add(new THREE.Vector3(.15,0,0));
  handle.style.left=`${layout.headX+drag.x}px`;handle.style.top=`${layout.headY+drag.y}px`;
 }
 function arrangePapers(){
  const offsets=[[0,0,-.045,0],[22,4,.1,-.08],[-18,-8,-.14,-.16]];
  papers.forEach(({mesh},i)=>{const [x,y,angle,z]=offsets[i];const move=i===0?Math.sin(Math.PI*flipTime):0;mesh.position.copy(world(layout.paperX+x*layout.paperH/470+move*24,layout.paperY+y*layout.paperH/470-move*35,z));mesh.scale.setScalar(layout.paperH/100*(i? .98:1));mesh.rotation.z=angle+move*.1;});
 }
 function applyLight(){
  onLight(light);spot.power=40*light;ambient.intensity=.6+.12*light;coolFill.intensity=.35+.35*(1-light);lampFill.intensity=.45+.25*light;
  bulbMaterial.emissiveIntensity=.03+light*2.2;reflectorMaterial.emissiveIntensity=.015+.38*light;papers.forEach(p=>p.material.emissiveIntensity=.1+.01*light);
 }
 function draw(now){raf=0;if(disposed||document.hidden||!visible)return;if(last&&now-last<30){wake();return;}const dt=last?Math.min((now-last)/1000,.04):1/30;last=now;
  if(reduced.matches){drag.copy(dragTarget);velocity.set(0,0);light=lightTarget;flipTime=1;}else{velocity.addScaledVector(temp2.copy(dragTarget).sub(drag),dt*48).multiplyScalar(Math.exp(-dt*7));drag.addScaledVector(velocity,dt);light+=(lightTarget-light)*(1-Math.exp(-dt*7));if(Math.abs(light-lightTarget)<.001)light=lightTarget;if(flipStart>=0)flipTime=Math.min(1,(now-flipStart)/520);}
  rig();arrangePapers();applyLight();canvasRenderer.render(scene,camera);frames++;
  if(dragging||velocity.lengthSq()>.01||drag.distanceToSquared(dragTarget)>.01||light!==lightTarget||flipTime<1)wake();
 }
 const temp2=new THREE.Vector2();
 function wake(){if(!raf&&!disposed&&!document.hidden&&visible)raf=requestAnimationFrame(draw);}
 function stop(){cancelAnimationFrame(raf);raf=0;last=0;}
 function resize(){
  w=host.clientWidth;h=host.clientHeight;const mobile=w<=700;
  layout=mobile?{paperX:w*.61,paperY:h*.59,paperH:Math.min(h*.40,w*.88),baseX:w*.17,baseY:h*.76,elbowX:w*.12,elbowY:h*.49,headX:w*.31,headY:h*.36,lampScale:.68}:{paperX:w*.49,paperY:h*.51,paperH:Math.min(h*.60,w*.39),baseX:w*.22,baseY:h*.8,elbowX:w*.17,elbowY:h*.49,headX:w*.32,headY:h*.34,lampScale:Math.min(1.25,w/1280)};
  paperPosition.copy(world(layout.paperX,layout.paperY));camera.left=-w/200;camera.right=w/200;camera.top=h/200;camera.bottom=-h/200;camera.updateProjectionMatrix();
  canvasRenderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5));canvasRenderer.setSize(w,h,false);
  const paperW=layout.paperH*560/820,hit=document.querySelector('#art-open');Object.assign(hit.style,{left:`${layout.paperX}px`,top:`${layout.paperY}px`,width:`${paperW}px`,height:`${layout.paperH}px`});
  const controls=document.querySelector('.card-controls');controls.style.left=`${layout.paperX}px`;controls.style.top=`${layout.paperY+layout.paperH/2+20}px`;
  host.style.setProperty('--paper-left',`${layout.paperX-paperW/2}px`);host.style.setProperty('--paper-top',`${layout.paperY-layout.paperH/2}px`);host.style.setProperty('--paper-scale',layout.paperH/820);
  drag.set(0,0);dragTarget.set(0,0);velocity.set(0,0);arrangePapers();rig();canvas.requestPaint?.();wake();
 }
 function onPaint(){for(let i=0;i<sources.length;i++){try{canvas.captureElementImage(sources[i]);}catch{continue;}papers[i].texture.needsUpdate=true;papers[i].painted=true;papers[i].mesh.visible=true;}if(papers.every(p=>p.painted)){ready=true;clearTimeout(timeout);status.textContent='';}wake();}
 let startX=0,startY=0,startDrag=new THREE.Vector2();
 function onDown(e){if(!e.isPrimary||e.button!==0)return;dragging=true;pointerId=e.pointerId;startX=e.clientX;startY=e.clientY;startDrag.copy(dragTarget);handle.setPointerCapture(e.pointerId);wake();}
 function onMove(e){if(!dragging||e.pointerId!==pointerId)return;const limit=w<=700?45:95;dragTarget.set(THREE.MathUtils.clamp(startDrag.x+e.clientX-startX,-limit,limit),THREE.MathUtils.clamp(startDrag.y+e.clientY-startY,-limit*.65,limit*.8));wake();}
 function onUp(e){if(e.pointerId!==pointerId)return;dragging=false;pointerId=-1;wake();}
 function reset(){dragging=false;pointerId=-1;dragTarget.set(0,0);wake();}
 function key(e){if(['ArrowLeft','ArrowRight','ArrowUp','ArrowDown','Home'].includes(e.key)){e.preventDefault();if(e.key==='Home')reset();else{const limit=w<=700?45:95;dragTarget.x=THREE.MathUtils.clamp(dragTarget.x+(e.key==='ArrowLeft'?-15:e.key==='ArrowRight'?15:0),-limit,limit);dragTarget.y=THREE.MathUtils.clamp(dragTarget.y+(e.key==='ArrowUp'?-15:e.key==='ArrowDown'?15:0),-limit*.65,limit*.8);wake();}}}
 function visibility(){stop();dragging=false;if(!document.hidden)wake();}
 function fallback(message){dispose();for(const source of sources){canvas.removeChild(source);source.removeAttribute('style');sourceContainer.append(source);}canvas.removeAttribute('layoutsubtree');sourceContainer.classList.add('fallback');canvas.hidden=true;handle.hidden=true;document.querySelector('#lamp-reset').disabled=true;status.textContent=message;window.dispatchEvent(new Event('scene-fallback'));}
 function lost(e){e.preventDefault();fallback('灯光不可用，当前显示纸面原稿。');}
 const observer=new ResizeObserver(resize);observer.observe(host);
 const visibilityObserver=new IntersectionObserver(entries=>{visible=entries[0].isIntersecting;if(visible)wake();else stop();});visibilityObserver.observe(host);
 canvas.addEventListener('paint',onPaint);canvas.addEventListener('webglcontextlost',lost);handle.addEventListener('pointerdown',onDown);handle.addEventListener('pointermove',onMove);handle.addEventListener('pointerup',onUp);handle.addEventListener('pointercancel',onUp);handle.addEventListener('lostpointercapture',onUp);handle.addEventListener('keydown',key);document.addEventListener('visibilitychange',visibility);reduced.addEventListener('change',wake);
 timeout=setTimeout(()=>{if(!ready)fallback('灯光加载未完成，当前显示纸面原稿。');},18000);
 function dispose(){if(disposed)return;disposed=true;stop();clearTimeout(timeout);observer.disconnect();visibilityObserver.disconnect();canvas.removeEventListener('paint',onPaint);canvas.removeEventListener('webglcontextlost',lost);for(const [name,fn]of [['pointerdown',onDown],['pointermove',onMove],['pointerup',onUp],['pointercancel',onUp],['lostpointercapture',onUp],['keydown',key]])handle.removeEventListener(name,fn);document.removeEventListener('visibilitychange',visibility);reduced.removeEventListener('change',wake);const materials=new Set(),geometries=new Set();scene.traverse(o=>{if(o.geometry)geometries.add(o.geometry);if(o.material)materials.add(o.material);});materials.forEach(m=>m.dispose());geometries.forEach(g=>g.dispose());papers.forEach(p=>p.texture.dispose());canvasRenderer.dispose();}
 await document.fonts.ready;await Promise.all(sources.map(s=>s.querySelector('img').decode().catch(()=>{})));resize();canvas.requestPaint?.();wake();
 return {setLight(on){lightTarget=on?1:0;if(disposed){light=lightTarget;onLight(light);}else wake();},reset,refresh(){canvas.requestPaint?.();flipStart=performance.now();flipTime=reduced.matches?1:0;wake();},dispose,getState(){return {ready,frames,running:!!raf,light,lightTarget,drag:drag.toArray(),dragging,layout,disposed,painted:papers.filter(p=>p.painted).length};}};
}
