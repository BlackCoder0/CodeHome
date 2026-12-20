import * as THREE from "./three.module.js";

const canvas = document.querySelector("#light-scene");
const error = document.querySelector("#scene-error");
const powerButton = document.querySelector("#power");
const angleInput = document.querySelector("#angle");
const brightnessInput = document.querySelector("#brightness");
const angleValue = document.querySelector("#angle-value");
const brightnessValue = document.querySelector("#brightness-value");

try {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: "high-performance" });
  renderer.setPixelRatio(Math.min(devicePixelRatio || 1, 1.2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.2;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(39, 1, 0.1, 60);
  camera.position.set(0, 3.2, 10.2);
  camera.lookAt(0, .05, 0);
  scene.add(new THREE.HemisphereLight(0xffffff, 0x090909, .26));
  const roomFill = new THREE.DirectionalLight(0xffffff, .22);
  roomFill.position.set(-4, 6, 7);
  scene.add(roomFill);

  const matte = (color, roughness = .8, metalness = 0) => new THREE.MeshStandardMaterial({ color, roughness, metalness });
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(16, 9), matte(0x111111));
  wall.position.set(0, 2.2, -3.4);
  scene.add(wall);
  const wallGrid = new THREE.GridHelper(15, 30, 0x555555, 0x242424);
  wallGrid.position.set(0, 2.1, -3.35);
  scene.add(wallGrid);

  const desk = new THREE.Mesh(new THREE.BoxGeometry(9.2, .22, 5.2), matte(0xe8e8e8, .92));
  desk.position.set(0, -1.28, -.2);
  desk.receiveShadow = true;
  scene.add(desk);
  const deskEdge = new THREE.Mesh(new THREE.BoxGeometry(9.35, .12, 5.3), matte(0x080808));
  deskEdge.position.set(0, -1.47, -.2);
  deskEdge.castShadow = true;
  scene.add(deskEdge);
  for (const x of [-3.8, 3.8]) {
    const leg = new THREE.Mesh(new THREE.BoxGeometry(.22, 2.3, .22), matte(0xffffff, .66, .15));
    leg.position.set(x, -2.62, -.2);
    leg.castShadow = true;
    scene.add(leg);
  }

  const page = new THREE.Mesh(new THREE.BoxGeometry(3.5, .035, 2.15), matte(0xffffff, 1));
  page.position.set(-.12, -1.135, .1);
  page.receiveShadow = true;
  scene.add(page);
  const pageLines = new THREE.Group();
  for (let i = 0; i < 9; i++) {
    const line = new THREE.Mesh(new THREE.BoxGeometry(2.8 - (i % 3) * .17, .008, .014), matte(0x222222));
    line.position.set(-.13, -1.111, -.57 + i * .17);
    pageLines.add(line);
  }
  scene.add(pageLines);
  const book = new THREE.Mesh(new THREE.BoxGeometry(1.25, .25, .95), matte(0x080808, .68));
  book.position.set(2.05, -1.015, .25);
  book.rotation.y = -.16;
  book.castShadow = true;
  book.receiveShadow = true;
  scene.add(book);
  const bookPages = new THREE.Mesh(new THREE.BoxGeometry(1.19, .13, .91), matte(0xffffff, 1));
  bookPages.position.set(2.05, -1.17, .25);
  bookPages.rotation.y = -.16;
  bookPages.castShadow = true;
  scene.add(bookPages);

  const anchor = new THREE.Vector3(0, 4.1, -.05);
  const ropeLength = 2.18;
  const lampRoot = new THREE.Group();
  scene.add(lampRoot);
  const cable = new THREE.Mesh(new THREE.CylinderGeometry(.022, .022, 1, 10), matte(0xffffff, .55, .2));
  scene.add(cable);
  const shadeGroup = new THREE.Group();
  lampRoot.add(shadeGroup);
  const profile = [new THREE.Vector2(.06, .13), new THREE.Vector2(.18, .08), new THREE.Vector2(.43, -.04), new THREE.Vector2(.8, -.22), new THREE.Vector2(1.04, -.37), new THREE.Vector2(1.08, -.43)];
  const shade = new THREE.Mesh(new THREE.LatheGeometry(profile, 48), matte(0x101010, .29, .63));
  shade.castShadow = true;
  shadeGroup.add(shade);
  const rim = new THREE.Mesh(new THREE.TorusGeometry(1.07, .035, 10, 48), matte(0xffffff, .28, .65));
  rim.rotation.x = Math.PI / 2;
  rim.position.y = -.41;
  rim.castShadow = true;
  shadeGroup.add(rim);
  const under = new THREE.Mesh(new THREE.CircleGeometry(1.02, 48), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 1.3, side: THREE.DoubleSide }));
  under.rotation.x = Math.PI / 2;
  under.position.y = -.39;
  shadeGroup.add(under);
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(.15, 20, 12), new THREE.MeshStandardMaterial({ color: 0xffffff, emissive: 0xffffff, emissiveIntensity: 3.4, roughness: .2 }));
  bulb.position.y = -.38;
  shadeGroup.add(bulb);

  const cone = new THREE.Mesh(new THREE.ConeGeometry(2.15, 4.1, 48, 1, true), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: .18, depthWrite: false, depthTest: false, side: THREE.DoubleSide }));
  cone.renderOrder = 50;
  scene.add(cone);
  const spot = new THREE.SpotLight(0xffffff, 260, 13, THREE.MathUtils.degToRad(38), .55, 1.5);
  spot.castShadow = true;
  spot.shadow.mapSize.set(1024, 1024);
  spot.shadow.bias = -.00012;
  spot.shadow.normalBias = .035;
  spot.shadow.camera.near = .3;
  spot.shadow.camera.far = 18;
  scene.add(spot, spot.target);
  const glow = new THREE.PointLight(0xffffff, 54, 4.2, 2);
  scene.add(glow);

  let enabled = true;
  let angle = 0;
  let velocity = 0;
  let pulling = false;
  let pointer = -1;
  let targetAngle = 0;
  let lastTime = performance.now();
  let animationFrame = 0;
  const up = new THREE.Vector3(0, 1, 0);

  function updateLamp() {
    const x = Math.sin(angle) * ropeLength;
    const y = anchor.y - Math.cos(angle) * ropeLength;
    const lampPosition = new THREE.Vector3(x, y, -.05);
    lampRoot.position.copy(lampPosition);
    lampRoot.rotation.z = -angle * .3;
    const delta = lampPosition.clone().sub(anchor);
    cable.position.copy(anchor).add(lampPosition).multiplyScalar(.5);
    cable.scale.set(1, delta.length(), 1);
    cable.quaternion.setFromUnitVectors(up, delta.clone().normalize());
    const source = lampPosition.clone().add(new THREE.Vector3(0, -.42, 0));
    const target = new THREE.Vector3(.2, -1.1, -.15);
    cone.position.copy(source).lerp(target, .5);
    cone.scale.y = source.distanceTo(target) / 4.1;
    cone.rotation.z = -angle * .55;
    spot.position.copy(source);
    spot.target.position.copy(target);
    glow.position.copy(source);
  }
  updateLamp();

  function resize() {
    const width = innerWidth;
    const height = Math.max(innerHeight, document.querySelector(".study-shell").scrollHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    if (width < 700) camera.position.set(0, 3.65, 13.2);
    else camera.position.set(0, 3.1, 10.2);
    camera.lookAt(0, .05, 0);
    camera.updateProjectionMatrix();
  }
  resize();
  new ResizeObserver(resize).observe(document.querySelector(".study-shell"));
  addEventListener("resize", resize);

  function animate(now) {
    animationFrame = 0;
    const dt = Math.min((now - lastTime) / 1000, .035);
    lastTime = now;
    if (!pulling) {
      velocity += (-angle * 13 - velocity * 3.7) * dt;
      angle += velocity * dt;
    } else {
      angle += (targetAngle - angle) * Math.min(1, dt * 12);
    }
    updateLamp();
    renderer.render(scene, camera);
    if (pulling || Math.abs(angle) > .001 || Math.abs(velocity) > .001) animationFrame = requestAnimationFrame(animate);
  }
  function wake() {
    if (!animationFrame) animationFrame = requestAnimationFrame(animate);
  }
  wake();

  canvas.addEventListener("pointerdown", event => {
    if (event.target !== canvas) return;
    pointer = event.pointerId;
    pulling = true;
    targetAngle = THREE.MathUtils.clamp(event.clientX / innerWidth * 1.5 - .75, -.58, .58);
    canvas.setPointerCapture(pointer);
    wake();
  });
  canvas.addEventListener("pointermove", event => {
    if (event.pointerId !== pointer) return;
    targetAngle = THREE.MathUtils.clamp(event.clientX / innerWidth * 1.5 - .75, -.58, .58);
    wake();
  });
  function release(event) {
    if (event.pointerId !== pointer) return;
    pointer = -1;
    pulling = false;
    velocity += (targetAngle - angle) * 2.8;
    wake();
  }
  canvas.addEventListener("pointerup", release);
  canvas.addEventListener("pointercancel", release);
  powerButton.addEventListener("click", () => {
    enabled = !enabled;
    powerButton.setAttribute("aria-pressed", String(enabled));
    powerButton.querySelector("span").textContent = enabled ? "熄灯" : "开灯";
    spot.intensity = enabled ? Number(brightnessInput.value) * 2.6 : 0;
    glow.intensity = enabled ? 54 : 0;
    bulb.material.emissiveIntensity = enabled ? 3.4 : .04;
    under.material.emissiveIntensity = enabled ? 1.3 : .03;
    cone.visible = enabled;
    wake();
  });
  angleInput.addEventListener("input", () => {
    const value = Number(angleInput.value);
    angleValue.value = value + "°";
    spot.angle = THREE.MathUtils.degToRad(value);
    cone.scale.x = value / 38;
    cone.scale.z = value / 38;
    cone.material.opacity = .1 + value * .002;
    wake();
  });
  brightnessInput.addEventListener("input", () => {
    const value = Number(brightnessInput.value);
    brightnessValue.value = (value / 100).toFixed(1);
    if (enabled) {
      spot.intensity = value * 2.6;
      glow.intensity = value * .54;
    }
    wake();
  });
} catch (cause) {
  console.error("Light study could not start", cause);
  error.hidden = false;
}
