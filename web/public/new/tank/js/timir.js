/* TIMIR — additions on top of the Tank theme: lazy hero reel, live Rive + Lottie, mailto contact form. */
(function () {
  "use strict";
  var B = window.TIMIR_BASE || "";
  var mobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);

  function load(src) {
    return new Promise(function (res, rej) {
      var s = document.createElement("script");
      s.src = src; s.async = true; s.onload = res; s.onerror = rej;
      document.head.appendChild(s);
    });
  }
  var riveP, lottieP;
  function getRive() {
    if (!riveP) riveP = load(B + "/tank/vendor/rive/rive.js").then(function () {
      window.rive.RuntimeLoader.setWasmUrl(B + "/tank/vendor/rive/rive.wasm");
      return window.rive;
    });
    return riveP;
  }
  function getLottie() {
    if (!lottieP) lottieP = load(B + "/tank/vendor/lottie/lottie.min.js").then(function () { return window.lottie; });
    return lottieP;
  }

  /* ---------- Hero reel: only start downloading after the page has loaded ---------- */
  function startReel() {
    document.querySelectorAll("video[data-src]").forEach(function (v) {
      v.src = v.getAttribute("data-src");
      v.removeAttribute("data-src");
      v.load();
      var p = v.play(); if (p && p.catch) p.catch(function () {});
    });
  }
  if (document.readyState === "complete") setTimeout(startReel, 300);
  else window.addEventListener("load", function () { setTimeout(startReel, 300); });

  /* ---------- Rive ---------- */
  function labelFor(name) { return name.replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim(); }

  function buildRiveControls(stage, r, sm) {
    if (!stage.hasAttribute("data-controls") || !sm) return;
    var inputs = [];
    try { inputs = r.stateMachineInputs(sm) || []; } catch (e) { return; }
    var T = window.rive.StateMachineInputType;
    var box = document.createElement("div");
    box.className = "live-controls";
    inputs.forEach(function (inp) {
      if (/^look|^mouse|^x$|^y$/i.test(inp.name)) return; // driven by the pointer
      if (inp.type === T.Trigger) {
        var b = document.createElement("button");
        b.type = "button"; b.textContent = labelFor(inp.name);
        b.addEventListener("click", function () { inp.fire(); });
        box.appendChild(b);
      } else if (inp.type === T.Boolean) {
        var t = document.createElement("button");
        t.type = "button"; t.textContent = labelFor(inp.name);
        if (inp.value) t.classList.add("on");
        t.addEventListener("click", function () { inp.value = !inp.value; t.classList.toggle("on", inp.value); });
        box.appendChild(t);
      } else if (inp.type === T.Number) {
        var l = document.createElement("label");
        l.innerHTML = "<span>" + labelFor(inp.name) + "</span>";
        var s = document.createElement("input");
        s.type = "range"; s.min = 0; s.max = 100; s.step = 1; s.value = inp.value || 0;
        s.addEventListener("input", function () { inp.value = Number(s.value); });
        l.appendChild(s); box.appendChild(l);
      }
    });
    if (box.children.length) stage.parentNode.insertBefore(box, stage.nextSibling);
  }

  function followPointer(stage, r, sm) {
    var spec = stage.getAttribute("data-follow");
    if (!spec || !sm) return;
    var map = {};
    spec.split(",").forEach(function (p) { var kv = p.split(":"); map[kv[0]] = parseFloat(kv[1]) || 0; });
    var inputs = r.stateMachineInputs(sm) || [];
    var ix = inputs.filter(function (i) { return /x$/i.test(i.name) && map[i.name] !== undefined; })[0];
    var iy = inputs.filter(function (i) { return /y$/i.test(i.name) && map[i.name] !== undefined; })[0];
    if (!ix && !iy) return;
    function snap(v, step) { return step ? Math.round(v / step) * step : v; }
    window.addEventListener("pointermove", function (e) {
      var rc = stage.getBoundingClientRect();
      var nx = Math.max(-1, Math.min(1, (e.clientX - (rc.left + rc.width / 2)) / (window.innerWidth / 2)));
      var ny = Math.max(-1, Math.min(1, (e.clientY - (rc.top + rc.height / 2)) / (window.innerHeight / 2)));
      if (ix) ix.value = snap(ix.value !== undefined && Math.abs(ix.value) > 1 ? nx * 100 : nx, map[ix.name]);
      if (iy) iy.value = snap(ny, map[iy.name]);
    }, { passive: true });
  }

  function startRive(stage) {
    if (stage._rive) { stage._rive.play(); return; }
    if (stage._loading) return;
    stage._loading = true;
    getRive().then(function (rive) {
      var canvas = stage.querySelector("canvas");
      var sm = stage.getAttribute("data-sm") || undefined;
      var ab = stage.getAttribute("data-ab") || undefined;
      var r = new rive.Rive({
        src: stage.getAttribute("data-rive"),
        canvas: canvas,
        artboard: ab,
        stateMachines: sm,
        autoplay: true,
        layout: new rive.Layout({ fit: rive.Fit.Contain, alignment: rive.Alignment.Center }),
        onLoad: function () {
          r.resizeDrawingSurfaceToCanvas();
          stage.classList.add("is-loaded");
          buildRiveControls(stage, r, sm);
          followPointer(stage, r, sm);
        },
        onLoadError: function () { stage.classList.add("is-error"); }
      });
      stage._rive = r;
      window.addEventListener("resize", function () { r.resizeDrawingSurfaceToCanvas(); });
    }).catch(function () { stage.classList.add("is-error"); });
  }

  /* ---------- Lottie ---------- */
  function startLottie(stage) {
    if (stage._anim) { stage._anim.play(); return; }
    if (stage._loading) return;
    stage._loading = true;
    getLottie().then(function (lottie) {
      var holder = document.createElement("div");
      holder.className = "lottie-holder";
      stage.appendChild(holder);
      function play(path) {
        if (stage._anim) stage._anim.destroy();
        stage._anim = lottie.loadAnimation({ container: holder, renderer: "svg", loop: true, autoplay: true, path: path,
          rendererSettings: { preserveAspectRatio: "xMidYMid meet" } });
        stage._anim.addEventListener("DOMLoaded", function () { stage.classList.add("is-loaded"); });
      }
      play(stage.getAttribute("data-lottie"));
      var list = stage.getAttribute("data-lottie-list");
      if (list) {
        var box = document.createElement("div");
        box.className = "live-controls";
        list.split(",").forEach(function (path, i) {
          var b = document.createElement("button");
          b.type = "button";
          b.textContent = labelFor(path.split("/").pop().replace(/\.json$/, ""));
          if (i === 0) b.classList.add("on");
          b.addEventListener("click", function () {
            box.querySelectorAll("button").forEach(function (x) { x.classList.remove("on"); });
            b.classList.add("on"); play(path);
          });
          box.appendChild(b);
        });
        stage.parentNode.insertBefore(box, stage.nextSibling);
      }
    }).catch(function () { stage.classList.add("is-error"); });
  }

  function stop(stage) {
    if (stage._rive) stage._rive.pause();
    if (stage._anim) stage._anim.pause();
  }
  function start(stage) {
    if (stage.hasAttribute("data-rive")) startRive(stage); else startLottie(stage);
  }

  var stages = document.querySelectorAll(".live-stage");
  if (stages.length) {
    if ("IntersectionObserver" in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) start(e.target); else stop(e.target); });
      }, { rootMargin: "150px 0px" });
      stages.forEach(function (s) { io.observe(s); });
    } else stages.forEach(start);
  }

  /* ---------- Contact form: mailto (optional Formspree) ---------- */
  var form = document.getElementById("timir-contact-form");
  if (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var status = form.querySelector(".cf-status");
      if (!form.checkValidity()) { status.textContent = "Please fill in every field."; form.reportValidity && form.reportValidity(); return; }
      var d = new FormData(form);
      var fs = form.getAttribute("data-formspree");
      if (fs) {
        fetch("https://formspree.io/f/" + fs, { method: "POST", body: d, headers: { Accept: "application/json" } })
          .then(function (r) { status.textContent = r.ok ? "Thanks — your message has been sent." : "Couldn't send. Please email me directly."; if (r.ok) form.reset(); })
          .catch(function () { status.textContent = "Couldn't send. Please email me directly."; });
        return;
      }
      var subject = "Project enquiry — " + d.get("type") + " (" + d.get("name") + ")";
      var body = d.get("message") + "\n\n— " + d.get("name") + " <" + d.get("email") + ">";
      window.location.href = "mailto:" + form.getAttribute("data-email") + "?subject=" + encodeURIComponent(subject) + "&body=" + encodeURIComponent(body);
      status.textContent = "Opening your email app…";
    });
  }

  if (mobile) document.documentElement.classList.add("timir-touch");

  /* ---------- Grid hover video: same behaviour as Tank, without unhandled play() rejections ---------- */
  if (window.jQuery) jQuery(function ($) {
    $(".pgi-image-wrap").off("mouseenter mouseleave").on("mouseenter", function () {
      $(this).find("video").each(function () { var p = this.play(); if (p && p.catch) p.catch(function () {}); });
    }).on("mouseleave", function () {
      $(this).find("video").each(function () { this.pause(); });
    });
  });
})();
