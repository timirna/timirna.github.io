/* Timir Deb Nath, portfolio. No dependencies except the local Rive runtime. */
const $ = (s, e = document) => e.querySelector(s);
const $$ = (s, e = document) => [...e.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Cursor-lit surfaces. The hero's title bar highlight follows the cursor too.
addEventListener("pointermove", (e) => {
  const card = e.target.closest?.(".inner");
  if (card) {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--x", e.clientX - r.left + "px");
    card.style.setProperty("--y", e.clientY - r.top + "px");
  }
  $(".bar")?.style.setProperty("--bx", 20 + (e.clientX / innerWidth) * 60 + "%");
}, { passive: true });

// Entrances
const rise = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("on"); rise.unobserve(e.target); }
}), { rootMargin: "0px 0px -8% 0px" });
$$(".rise").forEach((el) => rise.observe(el));

// Muted loops only run while on screen
const loops = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting }) => {
  if (isIntersecting && !calm) v.play().catch(() => {}); else v.pause();
}), { rootMargin: "100px" });
$$("video[data-loop]").forEach((v) => loops.observe(v));

// Film player
const dlg = $("#player");
if (dlg) {
  const vid = $("video", dlg), keys = $(".keys", dlg);
  const load = (src) => { vid.src = src; vid.play().catch(() => {}); };
  $$("[data-films]").forEach((card) => card.addEventListener("click", () => {
    const films = JSON.parse(card.dataset.films);
    $(".d-title", dlg).textContent = $("h2", card).textContent;
    $(".d-text", dlg).textContent = card.dataset.text;
    keys.replaceChildren();
    if (films.length > 1) films.forEach(([name, src], i) => {
      const b = document.createElement("button");
      b.type = "button"; b.textContent = name; b.setAttribute("aria-pressed", i === 0);
      b.onclick = () => { $$("button", keys).forEach((k) => k.setAttribute("aria-pressed", k === b)); load(src); };
      keys.append(b);
    });
    dlg.showModal(); load(films[0][1]);
  }));
  // Cards are div[role=button], so give them keyboard activation.
  $$("[data-films]").forEach((c) => c.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); c.click(); }
  }));
  $(".x", dlg).onclick = () => dlg.close();
  dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
  dlg.addEventListener("close", () => { vid.pause(); vid.removeAttribute("src"); vid.load(); });
}

// Live Rive characters
const R = window.rive;
if (R) {
  R.RuntimeLoader.setWasmUrl("/rive/rive.wasm");
  const start = (el) => {
    const sm = el.dataset.sm, canvas = document.createElement("canvas");
    canvas.setAttribute("aria-hidden", "true");
    el.append(canvas);
    const inputs = () => r.stateMachineInputs(sm) || [];
    const find = (n) => inputs().find((i) => i.name === n);
    const vm = () => r.viewModelInstance;
    const set = (n, v) => {
      const i = find(n);
      if (i) { i.value = v; return; }
      const p = typeof v === "number" ? vm()?.number(n) : vm()?.boolean(n);
      if (p) p.value = v;
    };
    const fire = (n) => { const i = find(n); if (i) i.fire(); else vm()?.trigger(n)?.trigger(); };
    const r = new R.Rive({
      src: el.dataset.rive, canvas, stateMachines: sm, artboard: el.dataset.artboard, autoplay: true, autoBind: true,
      layout: new R.Layout({ fit: R.Fit.Contain, alignment: el.dataset.rive.includes("cat") ? R.Alignment.BottomCenter : R.Alignment.Center }),
      onLoad() {
        r.resizeDrawingSurfaceToCanvas();
        addEventListener("resize", () => r.resizeDrawingSurfaceToCanvas());
        new IntersectionObserver(([e]) => (e.isIntersecting ? r.play(sm) : r.pause())).observe(el);
        if (el.hasAttribute("data-follow")) {
          const clamp = (v) => Math.max(-1, Math.min(1, v));
          addEventListener("pointermove", (e) => {
            const b = el.getBoundingClientRect(), reach = b.width * 0.6;
            // The gaze rig has poses on fixed steps, so snap to them.
            const y = Math.round(clamp((e.clientY - b.top - b.height * 0.4) / reach) / 0.5) * 0.5;
            const step = y === 0 ? 0.25 : 1;
            set("Look_Y", y); set("Look_X", Math.round(clamp((e.clientX - b.left - b.width / 2) / reach) / step) * step);
          }, { passive: true });
          el.addEventListener("click", () => fire("Happy"));
        }
        const box = el.closest(".shell");
        $$("[data-fire]", box).forEach((b) => (b.onclick = () => fire(b.dataset.fire)));
        $$("[data-bool]", box).forEach((b) => (b.onclick = () => {
          const on = b.getAttribute("aria-pressed") !== "true";
          b.setAttribute("aria-pressed", on); set(b.dataset.bool, on);
        }));
        $$("[data-num]", box).forEach((b) => (b.onclick = () => {
          $$("[data-num]", box).forEach((k) => k.setAttribute("aria-pressed", k === b));
          const [n, v] = b.dataset.num.split(":"); set(n, +v);
        }));
        el.riveNames = [...inputs().map((i) => i.name), ...(vm()?.properties || []).map((p) => p.name + ":" + p.type)];
      },
    });
  };
  const lazy = new IntersectionObserver((es) => es.forEach((e) => {
    if (e.isIntersecting) { lazy.unobserve(e.target); start(e.target); }
  }), { rootMargin: "400px" });
  // The hero character loads at once, the rest as they come near.
  $$("[data-rive]").forEach((el) => el.hasAttribute("data-follow") ? start(el) : lazy.observe(el));
}
