// Builds /, /work/, /work/<slug>/, /about/ and /info/ into out/. Runs after build-oblo.mjs.
// Styles, script and loops live in web/home and are served at /home/.
// The homepage build-oblo.mjs made (with the pricing section) moves to /previous/.
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
const { projects: all, sohopayFilms, cuelizeFilms } = await import("../src/data/projects.ts");
const { caseStudyFor } = await import("../src/data/work.ts");
const { reviews } = await import("../src/data/home.ts");

const out = new URL("../out/", import.meta.url);
const at = (p) => new URL(p, out);
const save = (p, html) => { mkdirSync(at(p), { recursive: true }); writeFileSync(at(p + "index.html"), html); };
const old = readFileSync(at("index.html"), "utf8");
if (!old.includes("/home/style.css")) save("previous/", old.replace("<head>", '<head><meta name="robots" content="noindex">'));
cpSync(new URL("../home/", import.meta.url), at("home/"), { recursive: true });

const MAIL = "timir690@gmail.com", LI = "https://www.linkedin.com/in/timir69/", FV = "https://www.fiverr.com/timir69";
const DR = "https://dribbble.com/timir69", BE = "https://www.behance.net/timirna";
const esc = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");
const svg = (d, c = "") => `<svg class="${c}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="${d}"/></svg>`;
const ne = svg("M6 18 18 6M8 6h10v10", "ne"), back = svg("M20 12H4m6-6-6 6 6 6"), fwd = svg("M4 12h16m-6-6 6 6-6 6");
const mark = `<svg viewBox="0 0 34 34" fill="currentColor" aria-hidden="true"><path d="M2 3h30l-6 8h-7v20l-8-6V11H2z"/><circle cx="28" cy="27" r="4" class="dot"/></svg>`;
const ext = (h, t) => `<a href="${h}" target="_blank" rel="noopener">${t}</a>`;
// Two-voice heading: bold sans, then italic serif.
const duo = (tag, a, b, c = "") => `<${tag} class="duo rise ${c}"><span>${a}</span> <em>${b}</em></${tag}>`;
const label = (t) => `<p class="label">${t}</p>`;

const socials = [["LinkedIn", LI, `<text x="12" y="17.5" text-anchor="middle">in</text>`], ["Behance", BE, `<text x="12" y="17.5" text-anchor="middle">Bē</text>`],
  ["Dribbble", DR, `<g fill="none" stroke="currentColor" stroke-width="1.6"><circle cx="12" cy="12" r="9"/><path d="M8.5 3.700c3.500 4.500 5.500 9.500 6.500 16.600M3.200 10.800c6.500.2 12-1.300 15.400-5M6 18.600c3-5.500 8-7.600 14.800-6"/></g>`]];

const page = ({ title, desc, path, tab, glow = "", body }) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(desc)}">
<link rel="canonical" href="https://timirna.github.io${path}">
<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}"><meta property="og:image" content="https://timirna.github.io/og/og.png"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#000000"><link rel="icon" href="/icon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link rel="preconnect" href="https://cdn.fontshare.com" crossorigin>
<link rel="stylesheet" href="https://api.fontshare.com/v2/css?f[]=satoshi@400,500,700&display=swap">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,500&display=swap">
<link rel="stylesheet" href="/home/style.css?v=3d1">
<script>document.documentElement.classList.add("js")</script>
</head>
<body class="${glow}">
<div class="glow" aria-hidden="true"></div><div class="lines" aria-hidden="true"></div>
<header class="top">
  <a class="logo" href="/" aria-label="Timir Deb Nath, home">${mark}</a>
  <button class="burger" type="button" aria-label="Menu" aria-expanded="false"><i></i><i></i><i></i><i></i></button>
  <nav aria-label="Main">${[["Work", "/work/"], ["3D", "/3d/"], ["About", "/about/"], ["Approach", "/#approach"], ["Contact", "#contact"]].filter(([t]) => glow !== "is-home" || t !== "Approach").map(([t, h]) => `<a href="${h}"${t === tab ? ' aria-current="page"' : ""}>${t}</a>`).join("")}</nav>
  <a class="btn blue" href="/#contact">Hire me${glow === "is-home" ? ne : ""}</a>
</header>
<aside class="rail" aria-label="Social">${socials.map(([n, h, i]) => `<a href="${h}" target="_blank" rel="noopener" aria-label="${n}"><svg viewBox="0 0 24 24" fill="currentColor">${i}</svg></a>`).join("")}</aside>
<main>${body}</main>
<footer class="foot" id="contact"><div class="wrap">
  ${label("Contact")}
  <div class="ask">${duo("h2", "Have something", "in mind?", "big")}<a class="arrow" href="mailto:${MAIL}" aria-label="Email Timir">${ne}</a></div>
  <a class="mail" href="mailto:${MAIL}">${MAIL}</a>
  <div class="reach"><button type="button" class="btn" data-copy="${MAIL}">Copy email</button><a class="btn" href="https://mail.google.com/mail/?view=cm&amp;to=${MAIL}" target="_blank" rel="noopener">Write in Gmail</a></div>
  <p class="sign" aria-hidden="true">Timir</p>
  <div class="base"><p>© 2026 Timir Deb Nath. Dhaka, Bangladesh.</p><nav aria-label="Elsewhere">${ext(LI, "LinkedIn")}${ext(BE, "Behance")}${ext(DR, "Dribbble")}${ext(FV, "Fiverr")}<a href="/resume/">CV</a></nav></div>
</div></footer>
<div class="chip" aria-hidden="true">${ne}<span>View</span></div>
<dialog id="player" aria-label="Film player"><div class="d-head"><span class="d-title"></span><button class="x" type="button" aria-label="Close">${svg("m5 5 14 14M19 5 5 19")}</button></div><video controls playsinline></video></dialog>
<script src="/oblo/js/rive.js"></script><script src="/home/lenis.js"></script><script src="/home/main.js"></script>
</body></html>`;

// ---------- Projects ----------
const loop = (src, poster) => `<video data-loop muted loop playsinline preload="none" poster="${poster}" src="${src}" aria-hidden="true" tabindex="-1"></video>`;
const rig = (file, sm, ab = "", more = "") => `<div class="rig" data-rive="/animations/rive/${file}.riv" data-sm="${sm}"${ab ? ` data-artboard="${ab}"` : ""} ${more}></div>`;
const img = (src, alt = "") => `<img loading="lazy" src="${src}" alt="${esc(alt)}">`;
const M = (n) => `/home/media/${n}`;
const fire = (n, l) => `<button type="button" data-fire="${n}">${l}</button>`;
const bool = (n, l) => `<button type="button" aria-pressed="false" data-bool="${n}">${l}</button>`;
const num = (n, v, l) => `<button type="button" data-num="${n}:${v}">${l}</button>`;

// [slug, title, tag, filter, card media, card tint, two-voice heading, buttons for live rigs]
const list = [
  ["inovetix-showreel", "Inovetix", "Company showreel", "Films", loop(M("inovetix-showreel.mp4"), M("inovetix-showreel.jpg")), "", ["From an idea", "to a launch."]],
  ["sohopay-launch-films", "SohoPay", "Launch films", "Films", loop(M("sohopay-brand.mp4"), M("sohopay-brand.jpg")), "", ["Ten films for", "agents that pay."]],
  ["countly-character", "Countly", "Rive mascot", "Rive", rig("countly", "State Machine 1", "Artboard 1"), "#e9edf2", ["The face", "of the app."],
    fire("wave", "Wave") + fire("frustrate", "Annoy him") + fire("flex", "Flex") + fire("water", "Water the plant") + bool("cooking", "Cook")],
  ["fighter-select", "FighterLab", "Rive game UI", "Rive", loop("/assets/fighter-select-card.mp4", "/assets/fighter-select-cover.jpg").replace("<video", "<video class=\"fit\""), "#01052a", ["Pick a fighter.", "It reacts."]],
  ["3d-desk-setup", "Desk Setup", "3D loop", "3D", loop(M("3d-desk-setup.mp4"), M("3d-desk-setup.jpg")), "", ["The app,", "on the desk."]],
  ["taskmint-card-packs", "TaskMint", "Rive card game", "Rive", loop(M("taskmint-film.mp4"), M("taskmint-film.jpg")), "", ["Making a reward", "feel like a reward."]],
  ["cuelize-app-launch", "Cuelize", "App launch", "Films", loop(M("cuelize-every-tool-16x9.mp4"), M("cuelize-every-tool-16x9.jpg")), "", ["Your words,", "in front of you."]],
  ["koala-sleep-tracker", "Koala Sleep Tracker", "Rive mascot", "Rive", img("/home/img/koala.webp", "The koala mascot on a wall of cards"), "", ["One koala,", "nine moods."]],
  ["stretching-cat", "Stretching Cat", "Rive character", "Rive", rig("stretch-cat", "V6 State Machine", "Cat", 'data-fit="cover"'), "#f5f2ec", ["One cat,", "one long stretch."],
    fire("stretch", "Stretch")],
  ["zeiziq-bird", "ZEIZIQ Bird", "Rive character", "Rive", rig("bird", "BirdSM", "ZEIZIQ_Bird"), "#dfe7ec", ["One bird,", "free to fly."],
    fire("attention", "Attention") + fire("takeoff", "Take off") + bool("isGliding", "Glide") + fire("land", "Land")],
  ["aura-saas-explainer", "Aura", "SaaS explainer", "Films", loop(M("aura-explainer.mp4"), "/stills/aura-4.jpg"), "", ["A busy product,", "made clear."]],
  ["aria-teacher-rig", "Aria", "Rive character", "Rive", rig("aria", "Aria"), "#e6ebf1", ["One teacher,", "seven expressions."],
    [0, 1, 2, 3, 4, 5, 6].map((n) => num("Expression", n, `Expression ${n + 1}`)).join("") + bool("Speaking", "Speak")],
  ["gora-blockchain-explainer", "Gora", "Web3 explainer", "Films", loop(M("gora-explainer.mp4"), "/stills/gora-3.jpg"), "", ["A blockchain oracle,", "explained."]],
  ["trace-saas-explainer", "TRACE", "SaaS explainer", "Films", loop("/assets/trace.mp4", "/assets/trace.jpg"), "", ["From detect", "to act."]],
  ["3d-low-poly-island", "Low-Poly Island", "3D loop", "3D", loop(M("3d-low-poly-island.mp4"), M("3d-low-poly-island.jpg")), "", ["A small world,", "built by hand."]],
  ["interactive-lottie-character", "Lottie Character", "Lottie set", "Lottie", `<div class="rig" data-lottie="/animations/lottie/hand-wave.json"></div>`, "#eef1f5", ["One character,", "many moves."]],
  ["silver-tabby-cat", "Silver Tabby", "Rive character", "Rive", rig("cat", "Cat_SM", "", "data-follow"), "#161616", ["A cat that", "watches you."],
    fire("Happy", "Happy") + fire("Blink", "Blink") + fire("LickNose", "Lick nose")],
  ["intraface-globe-hero", "Intraface Studio", "Lottie hero", "Lottie", loop("/assets/intraface-globe-hero.mp4", "/assets/intraface-globe-hero.jpg"), "", ["Architecture", "in motion."]],
  ["rickshaw-rush", "Rickshaw Rush", "3D animation", "3D", loop("/three-d/rickshaw-rush.mp4", "/three-d/rickshaw-rush.jpg"), "", ["Dhaka,", "in motion."]],
  ["aphelia-3d-landing", "Aphelia", "3D web hero", "3D", loop("/three-d/aphelia.mp4", "/three-d/aphelia.jpg"), "", ["A planet,", "in motion."]],
  ["inward-3d-landing", "Inward", "WebGL motion", "3D", loop("/three-d/inward.mp4", "/three-d/inward.jpg"), "", ["A vortex,", "given form."]],
  ["forma-winter", "Forma Winter", "3D web hero", "3D", loop("/three-d/forma-winter.mp4", "/three-d/forma-winter.jpg"), "", ["A season,", "in miniature."]],
  ["sajek-valley-miniature", "Sajek Valley", "3D environment", "3D", loop("/three-d/sajek-valley-highlands.mp4", "/three-d/sajek-valley-highlands.jpg"), "", ["A valley,", "in miniature."]],
  ["supercharged-v8", "Supercharged V8", "3D product rendering", "3D", img("/three-d/supercharged-v8.png", "Supercharged V8 exterior modelling review sheet"), "", ["Mechanical forms,", "in light."]],
].map(([slug, t, tag, kind, media, tint, head, keys]) => {
  const p = all.find((x) => x.slug === slug);
  if (!p) throw new Error("Unknown project " + slug);
  return { slug, t, tag, kind, media, tint, head, keys, p, cs: caseStudyFor(slug) };
});
const card = (w, i) => `<a class="card s${i % 6} rise" href="/work/${w.slug}/" data-kind="${w.kind}">
<div class="pic"${w.tint ? ` style="background:${w.tint}"` : ""}>${w.media}<span class="tag">${w.tag}</span></div>
<div class="cap"><h3>${w.t} ${ne}</h3><span>${w.p.year || w.kind}</span></div></a>`;

// ---------- Home ----------
const home = list.slice(0, 9);
const threeOrder = ["rickshaw-rush", "aphelia-3d-landing", "inward-3d-landing", "forma-winter", "sajek-valley-miniature", "supercharged-v8", "3d-desk-setup", "3d-low-poly-island"];
const three = threeOrder.map((slug) => list.find((w) => w.slug === slug));
if (three.some((w) => !w)) throw new Error("Missing 3D portfolio project");
const clients = ["SohoPay", "Cuelize", "Aura", "Gora Network", "TRACE", "Countly", "Wicked Reports", "Intraface Studio"];
const say = (a, b, media, side) => `<div class="say ${side}">${duo("h2", a, b, "big")}<figure class="rise" data-drift>${media}</figure></div>`;
const ways = [
  ["Rive", "characters", "Mascots that look, react and talk. One small file your app drives, with the inputs named and documented for your developers.", rig("countly", "State Machine 1", "Artboard 1"), "#e9edf2"],
  ["Launch", "films", "Explainers, product films and App Store spots, from script and storyboard to the final cut, in landscape and portrait.", loop("/assets/cuelize-write-read-record-16x9.mp4", "/assets/cuelize-write-read-record-16x9.jpg"), ""],
  ["Lottie and", "UI motion", "Hero loops, onboarding and loaders that stay light on iOS, Android and the web.", loop("/assets/intraface-globe-hero.mp4", "/assets/intraface-globe-hero.jpg"), ""],
];
const quotes = reviews.slice(0, 4);
save("./", page({ title: "Timir Deb Nath | Motion Designer & Rive Specialist", path: "/", tab: "", glow: "is-home",
  desc: "Motion designer and Rive specialist in Dhaka. Interactive mascots, Lottie and launch films for app and SaaS teams.", body: `
<section class="hero">
  <div class="perch"><div class="skull" role="img" aria-label="Chrome robot that follows your pointer"><img src="/home/skull/front.png?v=grid3" alt="" width="1260" height="990" fetchpriority="high"><canvas aria-hidden="true"></canvas></div></div>
  <canvas class="rain" aria-hidden="true"></canvas>
  <div class="hero-text">
    <p class="signature">Timir Debnath</p>
    <h1 aria-label="I make products react.">
      <svg viewBox="0 0 514 321" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="4">
        <path d="M7 4V87 M55 87V27 M55 48C61 18 120 15 120 50V87 M120 50C129 18 185 15 185 50V87 M269 27V87 M291 1V87 M292 65L353 27 M318 49L356 87 M368 56H440C439 15 368 15 368 56S429 92 438 73"/>
        <ellipse cx="233" cy="57" rx="36" ry="31"/>
        <g transform="scale(.89 1)"><path d="M7 133V220 M93 133V194 M93 161Q97 130 130 133 M287 108V194 M311 133V171C311 204 379 204 379 165 M379 133V194 M456 144A36 31 0 1 0 456 183 M486 110V175Q486 198 511 192 M466 134H511"/>
        <ellipse cx="42" cy="164" rx="35" ry="31"/><ellipse cx="169" cy="164" rx="34" ry="31"/><ellipse cx="252" cy="164" rx="35" ry="31"/>
        <path d="M572 143C568 128 519 128 519 146S573 155 573 178S521 199 516 184"/></g>
        <g stroke-width="3.6">
          <path d="M7 317V243H47C84 243 84 280 47 280H7 M43 280L77 317 M171 243H100V317H171 M100 279H161 M190 318L238 242L286 318 M205 294H271 M384 255C357 229 303 242 303 280S357 331 384 305 M399 243H484 M441 243V317"/>
          <circle cx="504" cy="313" r="4.6" fill="currentColor" stroke="none"/>
        </g>
      </svg>
    </h1>
    <p>Motion designer &amp; Rive specialist</p>
    <button class="play-reel" data-title="Timir Deb Nath — Showreel" data-film="/reel/showreel.mp4">▶ &nbsp; Watch showreel</button>
  </div>
  <script type="module" src="/home/skull/track.js?v=gridrain5"></script>
</section>
<section class="says wrap" aria-label="How I think">
  ${say("It starts with", "a drawing.", img("/assets/ext/fv-f24c69f0-sh-03-1.webp", "The koala mascot being drawn"), "l")}
  ${say("Then it gets", "a personality.", img("/home/img/koala-win.webp", "The koala mascot looking tired"), "r")}
  ${say("Told in", "one clear story.", img("/assets/sohopay-link-film.jpg", "Frame from a SohoPay film: green doors opening"), "l")}
  ${say("And shipped in", "one small file.", `<div class="live" role="img" aria-label="The ZEIZIQ bird, a live Rive character">${rig("bird", "BirdSM", "ZEIZIQ_Bird")}</div>`, "r")}
</section>
<section class="work wrap" id="work">
  <div class="sec-head"><div>${label(`Selected projects / 01 to 0${home.length}`)}${duo("h2", "Selected", "work", "big")}</div><a class="btn" href="/work/">View all work</a></div>
  <div class="grid">${home.map(card).join("")}</div>
</section>
<section class="work wrap three-home" id="three-d">
  <div class="sec-head"><div>${label("3D motion & CGI")}${duo("h2", "Worlds", "in motion.", "big")}</div><a class="btn" href="/3d/">Explore 3D work ${ne}</a></div>
  <div class="three-grid">${three.slice(0, 2).map(card).join("")}</div>
</section>
<section class="about wrap"><figure class="rise me"><img loading="lazy" src="/portrait-cutout-hero.png" alt="Timir Deb Nath"></figure>
  <div>${label("02 / Behind the work")}${duo("h2", "It started with", "computer science.", "big")}
  <p class="lead rise">I studied code, so I care how motion ships as much as how it looks: file size, runtime support, and how a developer hooks it up. Today I’m at Inovetix, formerly Gora and Wicked Reports.</p>
  <a class="btn" href="/about/">More about me</a></div></section>
<section class="ways wrap" id="approach">${label("03 / Approach")}${duo("h2", "What I do.", "How I work.", "big")}
  <div class="ways-in"><div class="stage">${ways.map(([, , , m, c], i) => `<div class="${i ? "" : "on"}"${c ? ` style="background:${c}"` : ""}>${m}</div>`).join("")}</div>
  <ol>${ways.map(([a, b, t], i) => `<li class="${i ? "" : "on"}"><button type="button" aria-expanded="${!i}"><small>0${i + 1}</small><span class="duo">${a} <em>${b}</em></span></button><div><p>${t}</p></div></li>`).join("")}</ol></div></section>
<section class="words wrap">${label("04 / 4.9 stars, 1,031 Fiverr reviews")}<div class="words-in">${duo("h2", "In their", "words.", "big")}
  <div class="slides">${quotes.map((q, i) => `<blockquote class="${i ? "" : "on"}"><p>“${q.quote}”</p><cite>${q.who}, ${q.where}</cite></blockquote>`).join("")}
  <div class="turn"><span><b>01</b> / 0${quotes.length}</span><button type="button" data-turn="-1" aria-label="Previous">${back}</button><button type="button" data-turn="1" aria-label="Next">${fwd}</button></div></div></div></section>` }));

// ---------- Work ----------
save("work/", page({ title: "Work | Timir Deb Nath", path: "/work/", tab: "Work", desc: "Rive characters, launch films, 3D motion, Lottie and UI motion by Timir Deb Nath.", body: `
<section class="intro wrap">${label("My work")}<div class="two-col">${duo("h1", "A selection", "of my work.", "big")}<p class="lead">Live characters, launch films, 3D motion and interface studies. The characters run right in your browser.</p></div></section>
<section class="work wrap"><div class="filters"><div role="group" aria-label="Filter">${["All", "Rive", "Films", "3D", "Lottie"].map((f, i) => `<button type="button" aria-pressed="${!i}" data-filter="${f}">${f}</button>`).join("")}</div><p class="label" aria-live="polite"><b class="count">${list.length}</b> projects shown</p></div>
<div class="grid">${list.map(card).join("")}</div></section>` }));

// ---------- Dedicated 3D gallery ----------
save("3d/", page({ title: "3D Motion & CGI | Timir Deb Nath", path: "/3d/", tab: "3D", desc: "Selected 3D motion, product visualization, environments and WebGL landing-page concepts by Timir Deb Nath.", body: `
<section class="intro wrap">${label("3D portfolio / " + String(three.length).padStart(2, "0") + " selected projects")}<div class="two-col">${duo("h1", "Worlds", "in motion.", "big")}<div><p class="lead">3D animation, CGI environments, hard-surface product studies and animated landing pages. Explore my Blender and WebGL work, from miniature worlds to motion-led web experiences.</p><a class="btn" href="/work/">All work ${ne}</a></div></div></section>
<section class="work wrap"><div class="three-grid">${three.map(card).join("")}</div></section>` }));

// ---------- Case pages ----------
const films = { "sohopay-launch-films": sohopayFilms, "cuelize-app-launch": cuelizeFilms };
const has = (src) => existsSync(at("." + src));
list.forEach((w, i) => {
  const { p, cs } = w, next = list[(i + 1) % list.length], reel = (films[w.slug] || []).filter((f) => has(f.src));
  const stills = cs?.stills || (p.gallery || []).filter((g) => g.type !== "video" && (w.slug.startsWith("koala") || w.slug === "fighter-select" || w.slug === "taskmint-card-packs" || w.kind === "3D")).map((g) => ({ src: g.src, caption: g.alt }));
  const text = p.approach?.length ? [p.challenge, ...p.approach].filter(Boolean) : p.process ? p.process.slice(0, 3).map((s) => s.text) : [cs?.brief || p.summary];
  const main = w.keys ? `<div class="shell show" style="background:${w.tint}">${w.media}<div class="keys">${w.keys}</div></div>`
    : p.lottieFiles ? `<div class="lotties">${p.lottieFiles.map((f) => `<div class="rig" data-lottie="${f}"></div>`).join("")}</div>`
    : p.heroVideo ? `<div class="show"><video controls playsinline preload="none" poster="${cs?.stills?.at(-1).src || p.backdrop || p.cover}" src="${p.heroVideo}"></video></div>`
    : `<div class="show">${w.media}</div>`;
  const tools = cs?.tools || p.tools;
  save(`work/${w.slug}/`, page({ title: `${w.t} | Timir Deb Nath`, path: `/work/${w.slug}/`, tab: w.kind === "3D" ? "3D" : "Work", desc: p.summary, body: `
<article class="case wrap"><a class="backlink" href="${w.kind === "3D" ? "/3d/" : "/work/"}">${back} ${w.kind === "3D" ? "3D work" : "All work"}</a>
<div class="two-col"><div><h1 class="name rise">${w.t}</h1><p class="lead rise">${p.summary}</p></div>
<dl class="facts"><div><dt>Type</dt><dd>${w.tag}</dd></div>${p.client ? `<div><dt>Client</dt><dd>${p.client}</dd></div>` : ""}${p.year ? `<div><dt>Year</dt><dd>${p.year}</dd></div>` : ""}${p.role ? `<div><dt>Role</dt><dd>${p.role}</dd></div>` : ""}${tools ? `<div><dt>Tools</dt><dd>${tools.join(", ")}</dd></div>` : ""}</dl></div>
${main}
${p.caseStudyUrl ? `<p class="live rise"><a class="btn" href="${esc(p.caseStudyUrl)}" target="_blank" rel="noopener">View published case study ${ne}</a></p>` : ""}
${p.externalDemo?.startsWith("http") ? `<p class="live rise"><a class="btn" href="${p.externalDemo}" target="_blank" rel="noopener">Play it live ${ne}</a></p>` : ""}
<div class="ctx">${label(`Context / ${w.t}`)}<div>${duo("h2", ...w.head, "big")}${text.map((t) => `<p class="lead rise">${t}</p>`).join("")}</div></div>
${reel.length ? `<div class="reel">${reel.map((f) => `<button type="button" class="film rise" data-film="${f.src}" data-title="${esc(w.t + ": " + f.title)}"><span class="pic">${img(f.poster)}<span class="tag">${f.duration}</span></span><span class="cap"><b>${f.title}</b><span>${f.kind}</span></span></button>`).join("")}</div>` : ""}
${stills.length ? `<div class="stills">${stills.map((s) => `<figure class="rise">${img(s.src, s.caption)}<figcaption>${s.caption.replace(/^.*— /, "").replace(/^./, (c) => c.toUpperCase())}</figcaption></figure>`).join("")}</div>` : ""}
<a class="next" href="/work/${next.slug}/">${label("Next project")}<span class="duo"><span>${next.t}</span> ${ne}</span></a></article>` }));
});

// ---------- About ----------
const jobs = [["Inovetix", "Video Editor & Motion Graphics Designer", "2026 to now"], ["FocusOn Global", "Design Executive", "2025 to 2026"],
  ["Gora Network", "Motion Graphics Designer", "2023 to 2024"], ["Wicked Reports", "Video Editor", "2021 to 2023"],
  ["G Technologies", "Creative Executive", "2017 to 2022"], ["Freelance", "Fiverr, Upwork and direct clients", "2014 to now"]];
save("about/", page({ title: "About | Timir Deb Nath", path: "/about/", tab: "About", desc: "About Timir Deb Nath, motion designer and Rive specialist in Dhaka.", body: `
<section class="intro wrap">${label("About")}<div class="two-col">${duo("h1", "Hi, I’m", "Timir.", "big")}<div><p class="lead">I’m Timir Deb Nath, a motion designer and Rive specialist in Dhaka. I’ve animated for app and SaaS teams around the world since 2014.</p><a class="btn" href="/resume/">See my CV ${ne}</a></div></div></section>
<section class="wrap"><div class="poster rise"><span class="ghost" aria-hidden="true">Timir</span><img src="/portrait-cutout-hero.png" alt="Timir Deb Nath"></div></section>
<section class="wrap ctx">${label("Background")}<div>${duo("h2", "Small files,", "big personality.", "big")}
<p class="lead rise">I studied computer science, so I care how animation ships as much as how it looks: file size, runtime support and how a developer hooks it up.</p>
<p class="lead rise">Most of my characters are delivered as small, live files your product can drive, not flat video. The koala has nine moods. Aria has seven expressions. The cat follows your cursor.</p></div></section>
<section class="wrap ctx">${label("Experience")}<div>${duo("h2", "Where I’ve", "worked.", "big")}<div class="jobs">${jobs.map(([a, b, c]) => `<div class="rise"><b>${a}</b><span>${b}</span><span>${c}</span></div>`).join("")}</div></div></section>` }));
// Old addresses
const move = (from, to, name) => save(from, `<!doctype html><meta charset="utf-8"><title>${name} | Timir Deb Nath</title><link rel="canonical" href="https://timirna.github.io${to.split("#")[0]}"><meta http-equiv="refresh" content="0;url=${to}"><a href="${to}">${name}</a>`);
move("info/", "/about/", "About");
move("contact/", "/#contact", "Contact");
