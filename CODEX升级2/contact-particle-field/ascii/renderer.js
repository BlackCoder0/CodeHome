// Shape search and glyph atlas adapted from Edoardo Lunardi / Codrops (MIT).
// See LICENSE-Codrops. The scene is rendered only to an offscreen target.
import * as THREE from 'three';
import { loadGlyphAtlas } from './glyph-atlas.js';
import { createRuins } from './ruins.js';

export async function createAsciiRenderer(canvas) {
  const shader = async name => {
    const response=await fetch(new URL(`./shaders/${name}`,import.meta.url));
    if(!response.ok) throw new Error(`Shader ${name}: ${response.status}`);
    return response.text();
  };
  const [atlas,vertex,cellFragment,postFragment]=await Promise.all([
    loadGlyphAtlas('Consolas, "Courier New", monospace', '400', .6),
    shader('quad.vert.glsl'),shader('cell.frag.glsl'),shader('post.frag.glsl'),
  ]);
  const renderer=new THREE.WebGLRenderer({canvas,alpha:true,antialias:false,powerPreference:'high-performance'});
  renderer.outputColorSpace=THREE.LinearSRGBColorSpace;
  renderer.setClearColor(0,0);
  renderer.debug.onShaderError=(_gl,_program,vs,fs)=>{
    console.error(_gl.getShaderInfoLog(vs),_gl.getShaderInfoLog(fs));
    throw new Error('ASCII shader compilation failed');
  };
  const world=createRuins();
  const camera=new THREE.PerspectiveCamera(44,1,.1,110);
  const sceneTarget=new THREE.WebGLRenderTarget(1,1,{samples:2,depthBuffer:true});
  const cellTarget=new THREE.WebGLRenderTarget(1,1,{minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,depthBuffer:false,generateMipmaps:false});
  const pass=(fragmentShader,uniforms)=>new THREE.ShaderMaterial({glslVersion:THREE.GLSL3,vertexShader:vertex,fragmentShader,uniforms,depthTest:false,depthWrite:false,blending:THREE.NoBlending});
  const cellMaterial=pass(cellFragment,{
    tScene:{value:sceneTarget.texture},tShapes:{value:atlas.shapes},uResolution:{value:new THREE.Vector2()},
    uCellPx:{value:new THREE.Vector2()},uGlyphCount:{value:atlas.count},
  });
  const postMaterial=pass(postFragment,{
    tCells:{value:cellTarget.texture},tAtlas:{value:atlas.sheet},uCellsPerUv:{value:new THREE.Vector2()},
    uGrid:{value:new THREE.Vector2()},uAtlasGrid:{value:atlas.grid},uAtlasPad:{value:atlas.pad},uAtlasInner:{value:atlas.inner},
    uColor:{value:new THREE.Color(.78,.92,.91)},
  });
  const frame=new THREE.Scene(), frameCamera=new THREE.Camera();
  const quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2),cellMaterial);quad.frustumCulled=false;frame.add(quad);
  let width=1,height=1,cols=1,rows=1;
  function resize(w,h) {
    width=w;height=h;
    // Fixed cell grid budget keeps the 95-glyph search bounded on wide displays.
    const cellW=Math.max(w<700?5.5:6,Math.sqrt(w*h/(14500*1.6667)));
    const cellH=cellW/ .6;
    cols=Math.ceil(w/cellW); rows=Math.ceil(h/cellH);
    renderer.setPixelRatio(Math.min(devicePixelRatio||1,1.5)); renderer.setSize(w,h,false);
    const scale=12/cellH, sw=Math.round(w*scale),sh=Math.round(h*scale);
    sceneTarget.setSize(sw,sh);cellTarget.setSize(cols,rows);
    camera.aspect=w/h; camera.updateProjectionMatrix();
    cellMaterial.uniforms.uResolution.value.set(sw,sh);cellMaterial.uniforms.uCellPx.value.set(cellW*scale,cellH*scale);
    postMaterial.uniforms.uCellsPerUv.value.set(w/cellW,h/cellH);postMaterial.uniforms.uGrid.value.set(cols,rows);
  }
  function render(time,orbit,scan) {
    const portrait=width/height<.85;
    const distance=portrait?Math.max(39,25/(width/height)):29;
    camera.position.set(6.0+orbit.x*3.5,6.0+orbit.y*2,distance);
    camera.lookAt(portrait?0:0.6,portrait?3.6:4.6,-4);
    world.material.uniforms.uTime.value=time;world.material.uniforms.uScan.value=scan;
    renderer.setRenderTarget(sceneTarget);renderer.render(world.scene,camera);
    quad.material=cellMaterial;renderer.setRenderTarget(cellTarget);renderer.render(frame,frameCamera);
    quad.material=postMaterial;renderer.setRenderTarget(null);renderer.render(frame,frameCamera);
  }
  function inspect() {
    const bytes=new Uint8Array(cols*rows*4);renderer.readRenderTargetPixels(cellTarget,0,0,cols,rows,bytes);
    const hist=new Array(95).fill(0);
    for(let i=3;i<bytes.length;i+=4) if(bytes[i]<95) hist[bytes[i]]++;
    return {cols,rows,glyphs:95,occupied:cols*rows-hist[0],distinct:hist.filter((n,i)=>i>0&&n>0).length,objects:world.objectCount};
  }
  return {resize,render,inspect};
}
