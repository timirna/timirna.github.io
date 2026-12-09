/* Timir Deb Nath, portfolio. No dependencies except the local Rive runtime. */
const $ = (s, e = document) => e.querySelector(s);
const $$ = (s, e = document) => [...e.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// Smooth scrolling (touch keeps native scrolling)
let lenis;
if (window.Lenis) {
  lenis = new Lenis({ lerp: 0.1, anchors: { offset: -120 } });
  const tick = (t) => { lenis.raf(t); requestAnimationFrame(tick); };
  requestAnimationFrame(tick);
}

// Phone menu
const top_ = $(".top"), burger = $(".burger");
const menu = (on) => { top_.classList.toggle("open", on); burger.setAttribute("aria-expanded", on); };
burger.onclick = () => menu(!top_.classList.contains("open"));
$$("nav a", top_).forEach((a) => a.addEventListener("click", () => menu(false)));

// Entrances
const rise = new IntersectionObserver((es) => es.forEach((e) => {
  if (e.isIntersecting) { e.target.classList.add("on"); rise.unobserve(e.target); }
}), { rootMargin: "0px 0px -8% 0px" });
$$(".rise").forEach((el) => rise.observe(el));

// Muted loops only run while on screen
const loops = new IntersectionObserver((es) => es.forEach(({ target: v, isIntersecting }) => {
  if (isIntersecting) v.play().catch(() => {}); else v.pause();
}), { rootMargin: "100px" });
$$("video[data-loop]").forEach((v) => loops.observe(v));

// Film player
const dlg = $("#player"), vid = $("video", dlg);
$$("[data-film]").forEach((b) => b.addEventListener("click", () => {
  $(".d-title", dlg).textContent = b.dataset.title;
  dlg.showModal(); lenis?.stop(); vid.src = b.dataset.film; vid.play().catch(() => {});
}));
$(".x", dlg).onclick = () => dlg.close();
dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
dlg.addEventListener("close", () => { lenis?.start(); vid.pause(); vid.removeAttribute("src"); vid.load(); });

// "View" chip that follows the cursor over project cards
const chip = $(".chip");
addEventListener("pointermove", (e) => {
  chip.style.transform = `translate(${e.clientX + 14}px,${e.clientY + 14}px)`;
  const over = e.target.closest?.(".card .pic, .film .pic");
  chip.classList.toggle("on", !!over);
  if (over) $("span", chip).textContent = over.closest(".film") ? "Play" : "View";
}, { passive: true });

// Work filters. Cards left showing take the grid slots again from the first.
const cards = $$(".grid .card");
$$("[data-filter]").forEach((b) => (b.onclick = () => {
  $$("[data-filter]").forEach((k) => k.setAttribute("aria-pressed", k === b));
  let n = 0;
  cards.forEach((c) => {
    c.hidden = b.dataset.filter !== "All" && c.dataset.kind !== b.dataset.filter;
    if (!c.hidden) c.className = `card s${n++ % 6} rise on`;
  });
  $(".count").textContent = n;
  dispatchEvent(new Event("resize"));
}));

// Approach list
const ways = $$(".ways li"), stage = $$(".stage > div");
ways.forEach((li, i) => {
  const pick = () => ways.forEach((l, j) => {
    l.classList.toggle("on", i === j); stage[j].classList.toggle("on", i === j);
    $("button", l).setAttribute("aria-expanded", i === j);
  });
  $("button", li).onclick = pick;
  $("button", li).addEventListener("pointerenter", (e) => e.pointerType === "mouse" && pick());
});

// Quotes
const quotes = $$(".slides blockquote");
let q = 0;
$$("[data-turn]").forEach((b) => (b.onclick = () => {
  q = (q + +b.dataset.turn + quotes.length) % quotes.length;
  quotes.forEach((el, i) => el.classList.toggle("on", i === q));
  $(".turn b").textContent = "0" + (q + 1);
}));

// Pictures beside the statements drift a little slower than the page
const drift = $$("[data-drift]");
if (drift.length && !calm) {
  const move = () => drift.forEach((el) => {
    const b = el.parentElement.getBoundingClientRect();
    el.style.translate = `0 ${((b.top + b.height / 2 - innerHeight / 2) * 0.12).toFixed(1)}px`;
  });
  addEventListener("scroll", move, { passive: true }); move();
}

// Lottie, loaded only on pages that use it
const lot = $$("[data-lottie]");
if (lot.length) {
  const s = document.createElement("script");
  s.src = "/oblo/js/lottie.min.js";
  s.onload = () => lot.forEach((el) => window.lottie.loadAnimation({ container: el, path: el.dataset.lottie, loop: !calm, autoplay: !calm }));
  document.body.append(s);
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
      layout: el.dataset.fit === "cover" && el.closest(".pic") ? new R.Layout({ fit: R.Fit.Cover, alignment: R.Alignment.Center })
        : new R.Layout({ fit: R.Fit.Contain, alignment: el.dataset.rive.includes("cat") ? R.Alignment.BottomCenter : R.Alignment.Center }),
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
          // The hero cat sits on the button: hovering it makes him happy.
          const go = el.closest(".perch")?.querySelector(".btn");
          go?.addEventListener("pointerenter", () => fire("Happy"));
          // Click: the cat cheers once more, then we glide to the contact section.
          go?.addEventListener("click", (e) => {
            const to = document.getElementById("contact");
            if (!to) return;
            e.preventDefault();
            fire("Happy");
            setTimeout(() => {
              if (lenis) lenis.scrollTo(to, { duration: 1.4 }); else to.scrollIntoView({ behavior: "smooth" });
              history.replaceState(null, "", "#contact");
            }, 450);
          });
        }
        const box = el.closest(".shell") || el;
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
  // The character that follows the cursor loads at once, the rest as they come near.
  $$("[data-rive]").forEach((el) => el.hasAttribute("data-follow") ? start(el) : lazy.observe(el));
}

// Contact: copy the email address (works even with no mail app installed).
document.querySelectorAll("[data-copy]").forEach((b) => b.addEventListener("click", async () => {
  const t = b.textContent;
  let ok = false;
  try { await navigator.clipboard.writeText(b.dataset.copy); ok = true; } catch {}
  if (!ok) { // older browsers / no clipboard permission
    const ta = Object.assign(document.createElement("textarea"), { value: b.dataset.copy });
    ta.style.cssText = "position:fixed;opacity:0"; document.body.append(ta); ta.select();
    ok = document.execCommand("copy"); ta.remove();
  }
  b.textContent = ok ? "Copied!" : b.dataset.copy;
  setTimeout(() => (b.textContent = t), 1800);
}));
