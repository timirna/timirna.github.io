const holder = document.querySelector(".perch .skull");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const canvas = holder.querySelector("canvas");

async function start() {
  const T = await import("./three.min.js");
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  const { scene } = await new T.GLTFLoader().loadAsync("/home/skull/head.glb?v=atlasb1");
  const head = scene.getObjectByName("Skull");
  const eyes = [];
  scene.traverse(part => {
    if (/^(Lens|Spark|Ruby)_/.test(part.name)) eyes.push([part, part.position.clone()]);
  });
  const h = 6.6, w = 8.4;
  const camera = new T.OrthographicCamera(-w/2, w/2, h/2-1.55, -h/2-1.55, .05, 40);
  camera.position.z = 11;
  const pmrem = new T.PMREMGenerator(renderer);
  const room = new T.RoomEnvironment();
  scene.environment = pmrem.fromScene(room, .035).texture;
  scene.environmentIntensity = .53;
  room.dispose();
  pmrem.dispose();
  const key = new T.DirectionalLight(0xffffff, 1.3);
  const rim = new T.DirectionalLight(0xdbe3ff, 1.45);
  key.position.set(-4, 5, 5);
  rim.position.set(4, 3, -2);
  const fill = new T.DirectionalLight(0xe4ecff, .58);
  fill.position.set(3, -3, 5);
  scene.add(key, rim, fill);
  head.rotation.order = "YXZ";
  function resize() {
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2, 1800 / Math.max(1, holder.clientHeight)));
    renderer.setSize(holder.clientWidth, holder.clientHeight, false);
    if (reduced.matches) renderer.render(scene, camera);
  }
  resize();
  new ResizeObserver(resize).observe(holder);
  let pointer, last = 0, frameId, visible = false;
  function aim(e) { pointer = { x: e.clientX, y: e.clientY }; if (reduced.matches) sync(); }
  function release() { pointer = null; if (reduced.matches) sync(); }
  window.addEventListener("pointermove", aim, { passive: true });
  window.addEventListener("pointerdown", aim, { passive: true });
  window.addEventListener("pointerout", e => { if (!e.relatedTarget) release(); });
  window.addEventListener("pointerup", e => { if (e.pointerType === "touch") release(); });
  window.addEventListener("pointercancel", release);
  window.addEventListener("blur", release);
  function frame(ms) {
    const t = ms / 1000, dt = Math.min(.05, t - last);
    last = t;
    let x = .18 * Math.sin(.79*t), y = .12 * Math.cos(.84*t);
    if (reduced.matches) x = y = 0;
    if (pointer) {
      const b = holder.getBoundingClientRect();
      x = Math.tanh((pointer.x - b.left - b.width*.5) / (Math.min(innerWidth*.34, b.width*.52)));
      y = Math.tanh((pointer.y - b.top - b.height*(1.75/6.6)) / (innerHeight*.34));
    }
    const turn = reduced.matches ? 1 : 1 - Math.exp(-6*dt);
    const gaze = reduced.matches ? 1 : 1 - Math.exp(-23*dt);
    head.rotation.y += (x*.33 - head.rotation.y) * turn;
    head.rotation.x += (y*(y < 0 ? .385 : .29) - head.rotation.x) * turn;
    head.rotation.z = -head.rotation.y*.08;
    for (const [eye, home] of eyes) {
      eye.position.x += (home.x + x*.028 - eye.position.x) * gaze;
      eye.position.y += (home.y - y*.044 - eye.position.y) * gaze;
    }
    renderer.render(scene, camera);
    holder.classList.add("ready");
    if (!reduced.matches) frameId = requestAnimationFrame(frame);
  }
  function sync() {
    cancelAnimationFrame(frameId);
    if (visible && !document.hidden  && !renderer.getContext().isContextLost()) {
      frameId = requestAnimationFrame(frame);
    } else holder.classList.remove("ready");
  }
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); }).observe(holder);
  reduced.addEventListener("change", sync);
  document.addEventListener("visibilitychange", sync);
  canvas.addEventListener("webglcontextlost", sync);
  canvas.addEventListener("webglcontextrestored", sync);
}

start().catch(() => holder.classList.remove("ready"));
