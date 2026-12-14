// Offline only: render the supplied CC0 models; the live page does not need Three.js.
const fs = require('node:fs');
const path = require('node:path');
const http = require('node:http');
const sharp = require('sharp');
const { chromium } = require('playwright');

const root = path.resolve(__dirname, '..');
const three = path.resolve(path.dirname(require.resolve('three')), '..');
const models = ['boat-row-small', 'boat-speed-a', 'boat-sail-a', 'boat-fishing-small', 'boat-tug-a'];
const html = `<!doctype html><script type="importmap">{"imports":{"three":"/three/build/three.module.js"}}</script>
<script type="module">
import * as THREE from 'three';
import { GLTFLoader } from '/three/examples/jsm/loaders/GLTFLoader.js';
const renderer = new THREE.WebGLRenderer({alpha:true, antialias:true, preserveDrawingBuffer:true});
renderer.setSize(768, 768); renderer.setClearColor(0, 0);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.28;
const scene = new THREE.Scene();
scene.add(new THREE.HemisphereLight(0xe9f5ff, 0x5d6c73, 2.5));
const key = new THREE.DirectionalLight(0xfff5df, 3.4); key.position.set(-5, 10, -4); scene.add(key);
const camera = new THREE.OrthographicCamera(-3, 3, 3, -3, .1, 80);
camera.position.set(6, 20, 0); camera.up.set(0, 0, -1); camera.lookAt(0, 0, 0);
camera.updateMatrixWorld();
const loader = new GLTFLoader(); let model;
window.renderBoat = async name => {
  if (model) scene.remove(model);
  model = (await loader.loadAsync('/models/' + name + '.glb')).scene;
  scene.add(model); model.updateMatrixWorld(true);
  const box = new THREE.Box3().setFromObject(model);
  const corners = [];
  for(const x of [box.min.x,box.max.x]) for(const y of [box.min.y,box.max.y]) for(const z of [box.min.z,box.max.z])
    corners.push(new THREE.Vector3(x,y,z).applyMatrix4(camera.matrixWorldInverse));
  const lo = new THREE.Vector2(Math.min(...corners.map(p=>p.x)),Math.min(...corners.map(p=>p.y)));
  const hi = new THREE.Vector2(Math.max(...corners.map(p=>p.x)),Math.max(...corners.map(p=>p.y)));
  const span = Math.max(hi.x-lo.x,hi.y-lo.y)*1.12;
  camera.left=(hi.x+lo.x-span)/2; camera.right=(hi.x+lo.x+span)/2;
  camera.bottom=(hi.y+lo.y-span)/2; camera.top=(hi.y+lo.y+span)/2;
  camera.updateProjectionMatrix(); renderer.render(scene,camera);
  const hullCenter=new THREE.Vector3(0,.3,0).project(camera);
  return {png:renderer.domElement.toDataURL('image/png').split(',')[1],hullX:(hullCenter.x+1)*384};
};
</script>`;

const server = http.createServer((req, res) => {
  const url = decodeURIComponent(new URL(req.url, 'http://localhost').pathname);
  if (url === '/') { res.setHeader('Content-Type', 'text/html'); res.end(html); return; }
  const base = url.startsWith('/three/') ? three : path.join(__dirname, 'kenney_watercraft-pack/Models/GLB format');
  const file = path.resolve(base, '.' + (url.startsWith('/three/') ? url.slice(6) : url.slice(7)));
  if (!file.startsWith(base + path.sep) || !fs.existsSync(file)) { res.writeHead(404).end(); return; }
  res.setHeader('Content-Type', file.endsWith('.js') ? 'text/javascript' : 'application/octet-stream');
  fs.createReadStream(file).pipe(res);
});

(async () => {
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  const browser = await chromium.launch({headless:true});
  try {
    const page = await browser.newPage();
    page.on('pageerror', error => console.error(error));
    await page.goto('http://127.0.0.1:' + server.address().port);
    await page.waitForFunction(() => typeof renderBoat === 'function');
    const metadata = {};
    for (const name of models) {
      const rendered=await page.evaluate(name => renderBoat(name), name);
      const png=Buffer.from(rendered.png,'base64');
      const {data:trimmed,info}=await sharp(png).trim({threshold:4}).png().toBuffer({resolveWithObject:true});
      const {width,height}=info;
      await sharp(trimmed).resize({height:512}).png().toFile(path.join(root,'assets',name+'.png'));
      metadata[name] = {ratio:Number((width/height).toFixed(6)), anchorX:Number(((rendered.hullX+info.trimOffsetLeft)/width).toFixed(6)),width,height};
    }
    fs.writeFileSync(path.join(__dirname, 'boat-renders.json'), JSON.stringify(metadata,null,2)+'\n');
    fs.copyFileSync(path.join(__dirname,'kenney_watercraft-pack/License.txt'),path.join(root,'assets/Kenney-Watercraft-License.txt'));
    const tiles = await Promise.all(models.map(async(name,index) => ({
      input: await sharp(path.join(root,'assets',name+'.png')).resize({width:150,height:220,fit:'inside'}).extend({top:10,bottom:10,left:10,right:10,background:'#21475a'}).png().toBuffer(),
      left:index*190+10, top:20,
    })));
    await sharp({create:{width:960,height:270,channels:4,background:'#21475a'}}).composite(tiles).png().toFile(path.join(__dirname,'watercraft-topviews.png'));
    console.log(JSON.stringify(metadata,null,2));
  } finally { await browser.close(); server.close(); }
})().catch(error => { console.error(error); server.close(); process.exitCode=1; });
