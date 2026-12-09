/* 馬照跑 — a conceptual racecourse model, not a geographic reconstruction.
   Three.js 0.187.0 is local and imported only when the scene is requested. */
const mounted = new WeakMap();

export async function mountTrack(host, { reduced = false } = {}) {
  if (!host || !host.isConnected) return null;
  if (mounted.has(host)) return mounted.get(host);

  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;pointer-events:none;';
  let context;
  try {
    context = canvas.getContext('webgl2', { alpha: true, antialias: true, powerPreference: 'low-power' });
  } catch { return null; }
  if (!context) return null;

  let THREE;
  try { THREE = await import('./vendor/three.module.min.js'); }
  catch { context.getExtension('WEBGL_lose_context')?.loseContext(); return null; }
  if (!host.isConnected) {
    context.getExtension('WEBGL_lose_context')?.loseContext();
    return null;
  }

  const geometries = new Set();
  const materials = new Set();
  const geometry = value => { geometries.add(value); return value; };
  const material = (color, options = {}) => {
    const value = new THREE.MeshStandardMaterial({ color, roughness: .82, metalness: .05, ...options });
    materials.add(value);
    return value;
  };

  let renderer;
  try {
    renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  } catch {
    context.getExtension('WEBGL_lose_context')?.loseContext();
    return null;
  }
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
  renderer.setClearColor(0x000000, 0);
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.35;

  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-10, 10, 7, -7, .1, 60);
  camera.position.set(8, 12, 14);
  camera.lookAt(0, 0, 0);
  const model = new THREE.Group();
  model.rotation.y = -.20;
  scene.add(model);
  scene.add(new THREE.HemisphereLight(0xf7f1d8, 0x1b2a21, 2.6));
  const key = new THREE.DirectionalLight(0xfff3d6, 3.4);
  key.position.set(-6, 12, 6);
  scene.add(key);
  const rim = new THREE.DirectionalLight(0xffe2a8, 1.1);
  rim.position.set(8, 5, -10);
  scene.add(rim);

  const turf = material('#2b533f');
  const track = material('#577744');
  const base = material('#101318');
  const rail = material('#f2eee5');
  const finishYellow = material('#ffcd18');
  const dark = material('#151c2d');
  const paint = material('#9faa8f', { transparent: true, opacity: .38 });

  function addMesh(geo, mat, parent = model) {
    const mesh = new THREE.Mesh(geo, mat);
    parent.add(mesh);
    return mesh;
  }

  function ellipseShape(rx, rz) {
    const shape = new THREE.Shape();
    shape.absellipse(0, 0, rx, rz, 0, Math.PI * 2, false);
    return shape;
  }

  function disk(rx, rz, depth, mat, y) {
    const geo = geometry(new THREE.ExtrudeGeometry(ellipseShape(rx, rz), {
      depth, bevelEnabled: false, steps: 1, curveSegments: 80
    }));
    const mesh = addMesh(geo, mat);
    mesh.rotation.x = -Math.PI / 2;
    mesh.position.y = y;
    return mesh;
  }

  disk(7.05, 4.45, .22, base, -.29);
  disk(6.85, 4.24, .08, track, -.08);
  disk(5.20, 2.60, .055, turf, .005);

  function ellipseRail(rx, rz, y, thickness, mat) {
    const points = [];
    for (let i = 0; i < 96; i++) {
      const angle = i / 96 * Math.PI * 2;
      points.push(new THREE.Vector3(Math.cos(angle) * rx, y, Math.sin(angle) * rz));
    }
    const curve = new THREE.CatmullRomCurve3(points, true);
    return addMesh(geometry(new THREE.TubeGeometry(curve, 128, thickness, 4, true)), mat);
  }

  // Narrow turf lines keep the illustration legible at mobile sizes.
  [0, 1, 2, 3].forEach(i => ellipseRail(5.55 + i * .32, 2.94 + i * .32, .018, .013, paint));
  ellipseRail(5.28, 2.68, .24, .035, rail);
  ellipseRail(6.84, 4.24, .29, .04, rail);
  const postGeo = geometry(new THREE.CylinderGeometry(.022, .025, .28, 5));
  const posts = new THREE.InstancedMesh(postGeo, rail, 104);
  const postMatrix = new THREE.Matrix4();
  let postIndex = 0;
  for (let i = 0; i < 52; i++) {
    const a = i / 52 * Math.PI * 2;
    for (const [rx, rz] of [[5.28, 2.68], [6.84, 4.24]]) {
      postMatrix.makeTranslation(Math.cos(a) * rx, .11, Math.sin(a) * rz);
      posts.setMatrixAt(postIndex++, postMatrix);
    }
  }
  posts.instanceMatrix.needsUpdate = true;
  model.add(posts);

  // Four spare floodlights and a low grandstand suggest a race meeting.
  const poleGeo = geometry(new THREE.CylinderGeometry(.025, .045, 1.65, 5));
  const lampGeo = geometry(new THREE.BoxGeometry(.52, .11, .18));
  [[-4.5, -3.8], [4.5, -3.8], [-4.5, 3.8], [4.5, 3.8]].forEach(([x, z]) => {
    const pole = addMesh(poleGeo, rail);
    pole.position.set(x, .79, z);
    const lamp = addMesh(lampGeo, rail);
    lamp.position.set(x, 1.64, z);
    lamp.rotation.x = z > 0 ? -.22 : .22;
  });
  const stand = addMesh(geometry(new THREE.BoxGeometry(4.9, .27, .43)), base);
  stand.position.set(0, .09, -4.17);
  const roof = addMesh(geometry(new THREE.BoxGeometry(5.1, .055, .52)), rail);
  roof.position.set(0, .54, -4.14);
  roof.rotation.x = -.12;
  const supportGeo = geometry(new THREE.BoxGeometry(.035, .47, .035));
  [-2.2, -.75, .75, 2.2].forEach(x => {
    const support = addMesh(supportGeo, rail);
    support.position.set(x, .28, -4.30);
  });

  // A vermilion finish arch is the single strong colour accent.
  const finish = new THREE.Group();
  finish.position.set(.5, 0, 3.47);
  const archPost = geometry(new THREE.BoxGeometry(.10, .87, .10));
  [-.75, .75].forEach(z => {
    const p = addMesh(archPost, finishYellow, finish);
    p.position.set(0, .43, z);
  });
  const arch = addMesh(geometry(new THREE.BoxGeometry(.10, .14, 1.63)), finishYellow, finish);
  arch.position.y = .86;
  const finishLine = addMesh(geometry(new THREE.BoxGeometry(.075, .015, 1.56)), rail, finish);
  finishLine.position.y = .028;
  model.add(finish);

  // Small sculptural horse/rider forms. They are illustrative markers, not real runners.
  const bodyGeo = geometry(new THREE.CapsuleGeometry(.066, .19, 2, 5));
  const neckGeo = geometry(new THREE.CapsuleGeometry(.038, .105, 2, 5));
  const headGeo = geometry(new THREE.BoxGeometry(.072, .064, .14));
  const legGeo = geometry(new THREE.CylinderGeometry(.016, .013, .14, 4));
  const silkGeo = geometry(new THREE.BoxGeometry(.09, .075, .10));
  const capGeo = geometry(new THREE.SphereGeometry(.042, 6, 4));
  const runners = [];
  for (let i = 0; i < 5; i++) {
    const runner = new THREE.Group();
    const horseMat = i === 3 ? rail : dark;
    const body = addMesh(bodyGeo, horseMat, runner);
    body.rotation.x = Math.PI / 2;
    body.position.y = .20;
    const neck = addMesh(neckGeo, horseMat, runner);
    neck.rotation.x = -.45;
    neck.position.set(0, .28, .12);
    const head = addMesh(headGeo, horseMat, runner);
    head.position.set(0, .35, .17);
    for (const x of [-.045, .045]) {
      for (const z of [-.095, .09]) {
        const leg = addMesh(legGeo, horseMat, runner);
        leg.position.set(x, .092, z);
        leg.rotation.x = z > 0 ? -.35 : .4;
      }
    }
    const silk = addMesh(silkGeo, i % 2 ? rail : finishYellow, runner);
    silk.rotation.x = .45;
    silk.position.set(0, .31, 0);
    const cap = addMesh(capGeo, finishYellow, runner);
    cap.position.set(0, .375, .055);
    model.add(runner);
    runners.push({ group: runner, angle: 1.75 + i * .11, lane: i * .20 });
  }

  const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
  const pointerPreference = matchMedia('(pointer: fine)');
  let motionOff = reduced || motionPreference.matches;
  let inView = false;
  let disposed = false;
  let lost = false;
  let raf = 0;
  let previousTime = 0;
  let elapsed = 0;
  let pointerX = 0;
  let pointerY = 0;

  function setRunnerPositions() {
    for (const runner of runners) {
      const angle = runner.angle - elapsed * .17;
      const rx = 5.64 + runner.lane;
      const rz = 3.04 + runner.lane;
      runner.group.position.set(Math.cos(angle) * rx, .035, Math.sin(angle) * rz);
      runner.group.rotation.y = Math.atan2(Math.sin(angle) * rx, -Math.cos(angle) * rz);
    }
  }

  function render(time = 0) {
    raf = 0;
    if (disposed || lost || document.hidden || !inView) return;
    const dt = previousTime ? Math.min((time - previousTime) / 1000, .05) : 0;
    previousTime = time;
    if (!motionOff) elapsed += dt;
    model.rotation.y += ((-.20 + pointerX * .10) - model.rotation.y) * .06;
    model.rotation.x += (pointerY * .035 - model.rotation.x) * .06;
    setRunnerPositions();
    renderer.render(scene, camera);
    if (!motionOff) raf = requestAnimationFrame(render);
  }

  function requestRender() {
    if (!raf && !disposed && !lost && inView && !document.hidden) raf = requestAnimationFrame(render);
  }

  function resize() {
    if (disposed || lost) return;
    const width = Math.max(host.clientWidth, 1);
    const height = Math.max(host.clientHeight, 1);
    const aspect = width / height;
    const halfHeight = Math.max(5.6, 8.4 / aspect);
    camera.left = -halfHeight * aspect;
    camera.right = halfHeight * aspect;
    camera.top = halfHeight;
    camera.bottom = -halfHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
    requestRender();
  }

  function pause() {
    cancelAnimationFrame(raf);
    raf = 0;
    previousTime = 0;
  }

  function onVisibility() {
    if (document.hidden) pause();
    else requestRender();
  }

  function onMotionChange() {
    motionOff = reduced || motionPreference.matches;
    pointerX = pointerY = 0;
    pause();
    requestRender();
  }

  function onPointerMove(event) {
    if (motionOff || !pointerPreference.matches) return;
    const bounds = host.getBoundingClientRect();
    pointerX = (event.clientX - bounds.left) / bounds.width - .5;
    pointerY = (event.clientY - bounds.top) / bounds.height - .5;
  }
  function onPointerLeave() { pointerX = pointerY = 0; }
  function onContextLost(event) {
    event.preventDefault();
    lost = true;
    host.classList.remove('is-3d');
    pause();
  }
  function onContextRestored() {
    if (disposed) return;
    lost = false;
    resize();
    renderer.render(scene, camera);
    host.classList.add('is-3d');
    requestRender();
  }

  const visibilityObserver = new IntersectionObserver(entries => {
    inView = entries[0].isIntersecting;
    if (inView) requestRender(); else pause();
  }, { threshold: .01 });
  const resizeObserver = new ResizeObserver(resize);

  function dispose() {
    if (disposed) return;
    disposed = true;
    pause();
    visibilityObserver.disconnect();
    resizeObserver.disconnect();
    document.removeEventListener('visibilitychange', onVisibility);
    motionPreference.removeEventListener('change', onMotionChange);
    host.removeEventListener('pointermove', onPointerMove);
    host.removeEventListener('pointerleave', onPointerLeave);
    canvas.removeEventListener('webglcontextlost', onContextLost);
    canvas.removeEventListener('webglcontextrestored', onContextRestored);
    for (const item of geometries) item.dispose();
    for (const item of materials) item.dispose();
    posts.dispose();
    renderer.dispose();
    renderer.forceContextLoss();
    canvas.remove();
    host.classList.remove('is-3d');
    mounted.delete(host);
  }

  try {
    setRunnerPositions();
    resize();
    renderer.render(scene, camera);
    host.appendChild(canvas);
    host.classList.add('is-3d');
    visibilityObserver.observe(host);
    resizeObserver.observe(host);
    document.addEventListener('visibilitychange', onVisibility);
    motionPreference.addEventListener('change', onMotionChange);
    host.addEventListener('pointermove', onPointerMove, { passive: true });
    host.addEventListener('pointerleave', onPointerLeave, { passive: true });
    canvas.addEventListener('webglcontextlost', onContextLost);
    canvas.addEventListener('webglcontextrestored', onContextRestored);
    mounted.set(host, dispose);
    return dispose;
  } catch {
    dispose();
    return null;
  }
}
