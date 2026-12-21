const holder = document.querySelector(".perch .skull");
const reduced = matchMedia("(prefers-reduced-motion: reduce)");
const canvas = holder.querySelector("canvas");

const hero = holder.closest(".hero");
const bar = document.querySelector(".top");
const narrow = matchMedia("(max-aspect-ratio:5/4)");
function header() { bar.classList.toggle("past", hero.getBoundingClientRect().bottom < bar.offsetHeight); }
addEventListener("scroll", header, {passive:true});
header();

const rain = hero.querySelector(".rain"), ctx = rain.getContext("2d");
const drops = Array.from({length:850}, () => [Math.random(),Math.random(),Math.random()]);
let raining = false, raf;
function draw(ms) {
  const w = rain.clientWidth, h = rain.clientHeight;
  if (rain.width !== w || rain.height !== h) { rain.width=w; rain.height=h; }
  ctx.clearRect(0,0,w,h);
  ctx.strokeStyle = "#d8e6ff";
  for (let i=0; i<Math.min(w*(narrow.matches ? .56 : .32),drops.length); i++) {
    const [u,v,d] = drops[i], length = 9+37*d*d;
    const y = (v*(h+70)+ms*(.37+d*.68))%(h+70);
    const x = (u*(w+Math.ceil(h*.24)+80)+w+Math.ceil(h*.24)+80-y*.24)%(w+Math.ceil(h*.24)+80);
    ctx.globalAlpha = (.11+.29*d*d) * (narrow.matches
      ? .62+.38*Math.min(1,Math.max(0,(y/h-.36)*6))
      : .48+.52*Math.min(1,Math.max(0,(x/w-.32)*6)));
    ctx.lineWidth = .65+.7*d*d;
    ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x+.24*length,y-length); ctx.stroke();
  }
  if (raining && !reduced.matches) raf=requestAnimationFrame(draw);
}
function resetRain() { cancelAnimationFrame(raf); if (raining) draw(0); }
new IntersectionObserver(([e]) => { raining=e.isIntersecting; resetRain(); }).observe(hero);
reduced.addEventListener("change",resetRain);
addEventListener("resize",resetRain);

async function start() {
  const T = await import("./three.min.js");
  const renderer = new T.WebGLRenderer({ canvas, alpha: true, antialias: true });
  const { scene } = await new T.GLTFLoader().loadAsync("/home/skull/head.glb?v=rain1");
  const head = scene.getObjectByName("Skull");
  const eyes = [];
  scene.traverse(part => {
    if (/^(Lens|Spark|Ruby)_/.test(part.name)) eyes.push([part, part.position.clone()]);
  });
  scene.traverse(mesh => {
    if (!mesh.isMesh || !mesh.material.isMeshStandardMaterial) return;
    mesh.material.onBeforeCompile = shader => {
      shader.fragmentShader = shader.fragmentShader.replace("#include <normal_fragment_maps>", `
        #include <normal_fragment_maps>
        vec2 wet = vViewPosition.xy * 14.;
        vec2 seed = floor(wet);
        vec3 rnd = fract(sin(vec3(dot(seed,vec2(41.3,25.7)),dot(seed,vec2(17.1,51.8)),dot(seed,vec2(9.4,28.7))))*3517.);
        vec2 bead = fract(wet)-.5+(rnd.xy-.5)*.62;
        float r = .02+.154*pow(rnd.z,4.);
        float d = length(bead);
        float aa = fwidth(d);
        float strength = (1.-smoothstep(r-aa,r+aa,d))*smoothstep(.5,1.6,r/max(.001,aa));
        normal = normalize(normal+strength*vec3(-bead/r,.25));
      `);
    };
  });

  const camera = new T.OrthographicCamera(-1, 1, 1, -1, .05, 40);
  camera.position.z = 11;
  const pmrem = new T.PMREMGenerator(renderer);
  const room = new T.RoomEnvironment();
  scene.environment = pmrem.fromScene(room, .035).texture;
  scene.environmentIntensity = .34;
  room.dispose();
  pmrem.dispose();
  const key = new T.DirectionalLight(0xd8e8ff, 1.14);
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
    if (reduced.matches) requestAnimationFrame(() => frame(performance.now()));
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
    const aspect = holder.clientWidth/holder.clientHeight;
    const height = (narrow.matches ? 7.25 : Math.max(4.54,8.25/aspect));
    const width = height*aspect;
    const focus = .5+(narrow.matches ? .13 : .177);
    const line = (narrow.matches ? .66 : .265);
    camera.left=-width/2; camera.right=width/2;
    camera.top=height/2; camera.bottom=-height/2;
    camera.position.x=(.5-focus)*width;
    camera.position.y=(line-.5)*height;
    camera.updateProjectionMatrix();
    scene.rotation.y=-.105;
    if (pointer) {
      const b = holder.getBoundingClientRect();
      x = Math.tanh((pointer.x - b.left - b.width*focus) / (Math.min(innerWidth*.34, b.width*.52)));
      y = Math.tanh((pointer.y - b.top - b.height*line) / (innerHeight*.34));
    }
    const turn = reduced.matches ? 1 : 1 - Math.exp(-6*dt);
    const gaze = reduced.matches ? 1 : 1 - Math.exp(-23*dt);
    head.rotation.y += (x*.245 - .085 - head.rotation.y) * turn;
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
