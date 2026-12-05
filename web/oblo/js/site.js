/* Timir: live Rive + Lottie inside the Oblo template, and the contact form. */
(function () {
  "use strict";
  var R = window.rive;
  if (R && R.RuntimeLoader) R.RuntimeLoader.setWasmUrl("/rive/rive.wasm");

  function onVisible(el, cb) {
    if (!("IntersectionObserver" in window)) return cb();
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { io.disconnect(); cb(); } });
    }, { rootMargin: "200px" });
    io.observe(el);
  }

  function inputs(r, sm) { try { return (sm && r.stateMachineInputs(sm)) || []; } catch (e) { return []; } }

  function setVal(r, sm, name, v) {
    var i = inputs(r, sm).find(function (x) { return x.name === name; });
    if (i && i.type !== R.StateMachineInputType.Trigger) { i.value = v; return true; }
    var vm = r.viewModelInstance; if (!vm) return false;
    if (typeof v === "number" && vm.number(name)) { vm.number(name).value = v; return true; }
    if (typeof v === "boolean" && vm.boolean(name)) { vm.boolean(name).value = v; return true; }
    if (typeof v === "string" && vm.enum(name)) { vm.enum(name).value = v; return true; }
    return false;
  }

  function fire(r, sm, name) {
    var i = inputs(r, sm).find(function (x) { return x.name === name; });
    if (i && i.type === R.StateMachineInputType.Trigger) return i.fire();
    var t = r.viewModelInstance && r.viewModelInstance.trigger(name);
    if (t) t.trigger();
  }

  function discover(r, sm) {
    var out = [];
    inputs(r, sm).forEach(function (i) {
      var k = i.type === R.StateMachineInputType.Trigger ? "trigger" : i.type === R.StateMachineInputType.Boolean ? "boolean" : "number";
      out.push({ kind: k, name: i.name, value: i.value });
    });
    var vm = r.viewModelInstance;
    ((vm && vm.properties) || []).forEach(function (p) {
      var t = String(p.type);
      if (t === "trigger") out.push({ kind: "trigger", name: p.name });
      else if (t === "boolean") out.push({ kind: "boolean", name: p.name, value: vm.boolean(p.name).value });
      else if (t === "number") out.push({ kind: "number", name: p.name, value: vm.number(p.name).value });
      else if (t === "enumType") { var e = vm.enum(p.name); if (e) out.push({ kind: "enum", name: p.name, value: e.value, options: e.values }); }
    });
    return out;
  }

  function pretty(n) { return String(n).replace(/[_-]+/g, " ").replace(/([a-z])([A-Z])/g, "$1 $2"); }

  function buildControls(box, r, sm, skip) {
    var list = discover(r, sm).filter(function (c) { return skip.indexOf(c.name) < 0; });
    if (!list.length) return;
    var wrap = document.createElement("div"); wrap.className = "stage-controls";
    list.forEach(function (c) {
      if (c.kind === "trigger") {
        var b = document.createElement("button"); b.type = "button"; b.textContent = pretty(c.name);
        b.onclick = function () { fire(r, sm, c.name); }; wrap.appendChild(b);
      } else if (c.kind === "boolean") {
        var t = document.createElement("button"); t.type = "button"; var on = !!c.value;
        var paint = function () { t.textContent = pretty(c.name) + (on ? ": on" : ": off"); t.classList.toggle("active", on); };
        paint(); t.onclick = function () { on = !on; setVal(r, sm, c.name, on); paint(); }; wrap.appendChild(t);
      } else if (c.kind === "enum") {
        c.options.forEach(function (o) {
          var e = document.createElement("button"); e.type = "button"; e.textContent = pretty(o);
          e.onclick = function () { setVal(r, sm, c.name, o); wrap.querySelectorAll("[data-enum='" + c.name + "']").forEach(function (x) { x.classList.remove("active"); }); e.classList.add("active"); };
          e.setAttribute("data-enum", c.name); if (o === c.value) e.classList.add("active"); wrap.appendChild(e);
        });
      } else if (c.kind === "number") {
        var lab = document.createElement("label"); lab.className = "stage-range";
        lab.innerHTML = "<span>" + pretty(c.name) + "</span>";
        var rg = document.createElement("input"); rg.type = "range"; rg.min = -1; rg.max = c.name.match(/look|x|y/i) ? 1 : 10; rg.step = 0.25; rg.value = c.value || 0;
        if (+rg.max === 10) { rg.min = 0; rg.step = 1; }
        rg.oninput = function () { setVal(r, sm, c.name, +rg.value); };
        lab.appendChild(rg); wrap.appendChild(lab);
      }
    });
    box.parentNode.insertBefore(wrap, box.nextSibling);
  }

  function initRive(el) {
    if (!R) return;
    var canvas = document.createElement("canvas");
    el.appendChild(canvas);
    var sm = el.getAttribute("data-sm") || undefined;
    var opts = {
      src: el.getAttribute("data-rive"), canvas: canvas, autoplay: true, autoBind: true,
      layout: new R.Layout({ fit: R.Fit.Contain, alignment: R.Alignment.Center }),
      onLoad: function () {
        r.resizeDrawingSurfaceToCanvas();
        if (el.hasAttribute("data-follow")) follow(el, r, sm);
        var btns = el.closest("[data-rive-group]");
        if (btns) btns.querySelectorAll("[data-fire]").forEach(function (b) {
          b.hidden = false; b.onclick = function () { fire(r, sm, b.getAttribute("data-fire")); };
        });
        if (el.hasAttribute("data-controls")) buildControls(el.closest(".stage-box") || el, r, sm, ["Look_X", "Look_Y"]);
      },
    };
    if (sm) opts.stateMachines = sm;
    var ab = el.getAttribute("data-artboard"); if (ab) opts.artboard = ab;
    var r = new R.Rive(opts);
    window.addEventListener("resize", function () { r.resizeDrawingSurfaceToCanvas(); });
  }

  function follow(el, r, sm) {
    var frame = 0, last = "";
    var clamp = function (v) { return Math.max(-1, Math.min(1, v)); };
    window.addEventListener("pointermove", function (e) {
      if (frame) return;
      frame = requestAnimationFrame(function () {
        frame = 0;
        var b = el.getBoundingClientRect(), reach = Math.max(b.width, 1) * 0.6;
        var y = Math.round(clamp((e.clientY - (b.top + b.height * 0.4)) / reach) / 0.5) * 0.5;
        var xs = Math.abs(y) < 0.01 ? 0.25 : 1;
        var x = Math.round(clamp((e.clientX - (b.left + b.width / 2)) / reach) / xs) * xs;
        var k = x + "," + y; if (k === last) return; last = k;
        setVal(r, sm, "Look_X", x); setVal(r, sm, "Look_Y", y);
      });
    }, { passive: true });
  }

  function initLottie(el) {
    if (!window.lottie) return;
    var files = JSON.parse(el.getAttribute("data-lottie") || "[]");
    if (!files.length) return;
    var anim;
    function play(i) {
      if (anim) anim.destroy();
      anim = window.lottie.loadAnimation({ container: el, renderer: "svg", loop: true, autoplay: true, path: files[i].src });
    }
    play(0);
    if (files.length > 1 && el.hasAttribute("data-controls")) {
      var wrap = document.createElement("div"); wrap.className = "stage-controls";
      files.forEach(function (f, i) {
        var b = document.createElement("button"); b.type = "button"; b.textContent = f.label || "Animation " + (i + 1);
        if (!i) b.classList.add("active");
        b.onclick = function () { wrap.querySelectorAll("button").forEach(function (x) { x.classList.remove("active"); }); b.classList.add("active"); play(i); };
        wrap.appendChild(b);
      });
      var host = el.closest(".stage-box") || el;
      host.parentNode.insertBefore(wrap, host.nextSibling);
    }
  }

  function initForm() {
    var f = document.getElementById("timir-form"); if (!f) return;
    var status = f.parentNode.querySelector(".form-status");
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var d = new FormData(f), id = f.getAttribute("data-formspree"), to = f.getAttribute("data-mail");
      if (!d.get("name") || !d.get("email") || !d.get("message")) { status.textContent = "Please fill in your name, email and message."; return; }
      if (!id) {
        location.href = "mailto:" + to + "?subject=" + encodeURIComponent("Project enquiry from " + d.get("name")) + "&body=" + encodeURIComponent(d.get("message") + "\n\n" + d.get("name") + " · " + d.get("email"));
        return;
      }
      status.textContent = "Sending…";
      fetch("https://formspree.io/f/" + id, { method: "POST", body: d, headers: { Accept: "application/json" } })
        .then(function (res) { if (!res.ok) throw 0; f.reset(); status.textContent = "Thanks! Your message is sent. I'll reply soon."; })
        .catch(function () { status.innerHTML = 'That didn’t send. Please email <a href="mailto:' + to + '">' + to + "</a>."; });
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-rive]").forEach(function (el) { onVisible(el, function () { initRive(el); }); });
    document.querySelectorAll("[data-lottie]").forEach(function (el) { onVisible(el, function () { initLottie(el); }); });
    initForm();
  });
})();
