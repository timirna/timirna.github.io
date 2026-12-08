// Builds the homepage (/) and /info/ into out/. Runs after build-oblo.mjs.
// Styles, script and loops live in web/home and are served at /home/.
// The homepage build-oblo.mjs made (with the pricing section) moves to /previous/.
import { cpSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
const out = new URL("../out/", import.meta.url);
const at = (p) => new URL(p, out);
mkdirSync(at("previous/"), { recursive: true });
mkdirSync(at("info/"), { recursive: true });
writeFileSync(at("previous/index.html"), readFileSync(at("index.html"), "utf8").replace("<head>", '<head><meta name="robots" content="noindex">'));
cpSync(new URL("../home/", import.meta.url), at("home/"), { recursive: true });
const ne = `<svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M1 11 11 1M3 1h8v8"/></svg>`;
const right = `<svg class="go" viewBox="0 0 34 24" fill="none" stroke="currentColor" stroke-width="2.4" aria-hidden="true"><path d="M1 12h31M22 2l10 10-10 10"/></svg>`;
const dots = `<i style="--c:#f2665a"></i><i style="--c:#f0b849"></i><i style="--c:#4fbf52"></i>`;
const LI = "https://www.linkedin.com/in/timir69/", FV = "https://www.fiverr.com/timir69";
const x = (href, t) => `<a class="ext" href="${href}" target="_blank" rel="noopener">${t} ${ne}</a>`;

const page = (title, desc, i, body) => `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title.replace("&", "&amp;")}</title><meta name="description" content="${desc}">
<link rel="canonical" href="https://timirna.github.io${i ? "/info/" : "/"}">
<meta property="og:type" content="website"><meta property="og:title" content="${title.replace("&", "&amp;")}"><meta property="og:description" content="${desc}"><meta property="og:image" content="https://timirna.github.io/og/og.png"><meta name="twitter:card" content="summary_large_image">
<meta name="theme-color" content="#101010"><link rel="icon" href="/icon.svg">
<link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Gloock&family=Inter+Tight:wght@400;500&display=swap">
<link rel="stylesheet" href="/home/style.css">
<script>document.documentElement.classList.add("js")</script>
</head>
<body>
<header class="top">
  <a class="id" href="/">Timir Deb Nath<small>Motion Designer</small></a>
  <nav class="pill" style="--i:${i}" aria-label="Main"><span class="lamp"></span>
    <a href="/"${i ? "" : ' aria-current="page"'}>Work</a><a href="/info/"${i ? ' aria-current="page"' : ""}>Info</a></nav>
  <div class="links">${x(LI, "LinkedIn")}${x(FV, "Fiverr")}</div>
  <details class="menu"><summary aria-label="Contact"><svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="5" cy="12" r="2"/><circle cx="12" cy="12" r="2"/><circle cx="19" cy="12" r="2"/></svg></summary>
    <div>${x(LI, "LinkedIn")}${x(FV, "Fiverr")}${x("mailto:timir690@gmail.com", "Email")}</div></details>
</header>
<main>${body}</main>
<footer class="foot"><div class="wrap">
  <div class="cols"><nav aria-label="Pages"><small>MAIN</small><a href="/">Work</a><a href="/info/">Info</a><a href="/work/">All projects</a></nav>
  <nav aria-label="Contact"><small>CONTACT</small>${x("mailto:timir690@gmail.com", "Email")}${x(LI, "LinkedIn")}${x(FV, "Fiverr")}</nav>
  <nav aria-label="Social"><small>SOCIAL</small>${x("https://dribbble.com/timir69", "Dribbble")}${x("https://www.behance.net/timirna", "Behance")}</nav></div>
  <div class="base"><p>© 2026 Timir Deb Nath. All Rights Reserved.<span>Made with love and a lot of keyframes.</span></p><p><span>Dhaka, Bangladesh</span></p></div>
</div></footer>
<script src="/oblo/js/rive.js"></script><script src="/home/lenis.js"></script><script src="/home/main.js"></script>
</body></html>`;

const chrome = `<div class="tabs">${dots}<u></u><b>+</b></div><div class="tools"><svg viewBox="0 0 60 12" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M11 6H1m4-4L1 6l4 4M23 6h10m-4-4 4 4-4 4M55 3a4.5 4.5 0 1 0 1 4M56 1v3h-3"/></svg><u></u><svg class="more" viewBox="0 0 4 14" fill="currentColor" aria-hidden="true"><circle cx="2" cy="2" r="1.4"/><circle cx="2" cy="7" r="1.4"/><circle cx="2" cy="12" r="1.4"/></svg></div>`;
const card = (t, who, line, tint, attrs, inside, arrow) => `
<article class="shell rise"><div class="inner card" style="--tint:${tint}" ${attrs}>
<div class="head"><h2>${t}</h2>${arrow ? right : ""}<p><b>${who}</b> — ${line}</p></div>
<div class="frame">${chrome}${inside}</div><span class="tint"></span></div></article>`;
const film = ({ t, who, line, clip, films, text, tint }) => card(t, who, line, tint,
  `role="button" tabindex="0" data-films='${JSON.stringify(films)}' data-text="${text}" aria-label="Watch ${t}"`,
  `<video data-loop muted loop playsinline preload="none" poster="/home/media/${clip}.jpg" src="/home/media/${clip}.mp4"></video>`, true);
const rig = ({ t, who, line, attrs, keys, tint }) => card(t, who, line, tint, "", `<div class="rig" ${attrs}></div><div class="keys">${keys}</div>`);
const fire = (n, l) => `<button type="button" data-fire="${n}">${l}</button>`;
const bool = (n, l) => `<button type="button" aria-pressed="false" data-bool="${n}">${l}</button>`;

const work = [
  film({ tint: "#12a06e80", t: "SohoPay", who: "SohoPay, ’26", line: "Ten films for the payments layer built for AI agents.", clip: "sohopay-brand",
    films: [["Brand film", "/assets/sohopay-brand.mp4"], ["Launch film", "/assets/sohopay-launch.mp4"], ["How it works", "/assets/sohopay-howitworks.mp4"]],
    text: "Agents can do the work, but they can’t pay for it. Explainers, launch films, a product film, brand films and a story cut." }),
  film({ tint: "#7a4dff80", t: "Cuelize", who: "Inovetix, ’26", line: "Launching a teleprompter app.", clip: "cuelize-every-tool-16x9",
    films: [["Every tool, live", "/assets/cuelize-every-tool-16x9.mp4"], ["Promo film", "/assets/cuelize-promo.mp4"]],
    text: "Your words, in front of you. A promo film and two App Store launch spots, each in landscape and portrait." }),
  rig({ tint: "#ffb02060", t: "Countly", who: "Rive mascot, ’26", line: "Nine animations in one small file. It’s live, so press a button.",
    attrs: `data-rive="/animations/rive/countly.riv" data-sm="State Machine 1" data-artboard="Artboard 1"`,
    keys: fire("wave", "Wave") + fire("frustrate", "Annoy him") + fire("flex", "Flex") + fire("water", "Water the plant") + bool("cooking", "Cook") }),
  film({ tint: "#0890fb70", t: "Aura", who: "SaaS explainer", line: "An AI CRM, from storyboard to final UI animation.", clip: "aura-explainer",
    films: [["Film", "/assets/aura-explainer.mp4"]], text: "Product explainer for Aura, turning the platform’s value into a clear story from script to screen." }),
  film({ tint: "#9e05d680", t: "Orbis.Nft", who: "Concept, ’26", line: "A cinematic landing page, designed and built in React.", clip: "orbis-nft",
    films: [["Walkthrough", "/assets/orbis-nft.mp4"]], text: "Full-screen video hero, glass navigation and collection cards. Design, front-end build and video." }),
].join("");

writeFileSync(at("index.html"), page("Timir Deb Nath — Motion Designer & Rive Specialist",
  "Motion designer and Rive specialist in Dhaka. Interactive mascots, Lottie and launch films for app and SaaS teams.", 0, `
<section class="hero"><div class="win wrap"><i class="glare"></i><div class="outline"><i class="glare in"></i><div class="window">
  <div class="shine"><i></i><i></i></div>
  <div class="bar">${dots}<svg viewBox="0 0 18 18" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 0v18M0 9h18"/></svg></div>
  <div class="hero-body">
    <p class="kicker">Timir Deb Nath — Motion Designer</p>
    <h1>I make products move&nbsp;&amp;&nbsp;<em>react.</em></h1>
    <p class="hero-sub">Motion designer at Inovetix. Based in Dhaka.<span>Formerly at Gora and Wicked Reports.</span></p>
  </div></div></div></div>
  <a class="down" href="#work"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 3v18m-7-7 7 7 7-7"/></svg><span>Selected Work ’26</span></a>
</section>
<section class="work wrap" id="work" aria-label="Selected work">${work}</section>
<dialog id="player" aria-label="Film player"><div class="shell"><div class="inner">
  <div class="d-head"><span class="d-title"></span><button class="x" type="button" aria-label="Close"><svg viewBox="0 0 18 18" stroke="currentColor" stroke-width="2"><path d="m1 1 16 16M17 1 1 17"/></svg></button></div>
  <video controls playsinline></video><div class="d-foot"><p class="d-text"></p><div class="keys"></div></div></div></div></dialog>`));

const win = (inner) => `<div class="photo rise"><i class="glare"></i><div class="outline"><div class="window">${inner}</div></div></div>`;
const pic = (src, alt, c = "") => win(`<img class="${c}" loading="lazy" src="${src}" alt="${alt}">`);
const live = (attrs) => win(`<div class="rig" ${attrs}></div>`);
const say = (b, t) => `<div class="say rise"><b>${b}</b><p>${t}</p></div>`;
const duo = (a, ab, at_, bb, bt, b) => `<section class="duo"><div>${a}${say(ab, at_)}</div><div class="off">${say(bb, bt)}${b}</div></section>`;
const jobs = [["Inovetix", "Video Editor & Motion Graphics Designer", "2026 – Now"], ["FocusOn Global", "Design Executive", "2025 – 2026"],
  ["Gora Network", "Motion Graphics Designer", "2023 – 2024"], ["Wicked Reports", "Video Editor", "2021 – 2023"],
  ["G Technologies", "Creative Executive", "2017 – 2022"], ["Freelance", "Fiverr, Upwork and direct clients", "2014 – Now"]];
const quotes = [["He’s very proactive and always attentive. He has incredible talent, followed our suggestions, and met all deadlines.", "ingridcgarcia, Venezuela"],
  ["Second time working with Timir, and very happy again! He took my feedback on board and refined the animation until the timing felt right.", "hermermike, Germany"]];
writeFileSync(at("info/index.html"), page("Info — Timir Deb Nath", "About Timir Deb Nath, motion designer and Rive specialist in Dhaka.", 1, `
<div class="info wrap">
  <p class="kicker caps">About me</p>
  <h1 class="lead">I’m passionate about making small files with a lot of <em>personality.</em></h1>
  ${duo(pic("/home/img/portrait.jpg", "Timir Deb Nath", "tall"), "My background in computer science.", "I’m Timir, a motion designer and Rive specialist in Dhaka. I studied computer science, so I care how animation ships as much as how it looks: file size, runtime support and how a developer hooks it up.",
    "This is my story, alongside some characters I’ve made.", "This cat is one of them. Move your cursor and it follows.", live(`data-rive="/animations/rive/cat.riv" data-sm="Cat_SM" data-follow`))}
  ${duo(pic("/home/img/koala.webp", "The koala mascot inside the sleep tracker app"), "Characters that react.", "Most of my characters are delivered as small, live files your product can drive, not flat video. The koala has nine moods. Aria has seven expressions.",
    "Working with teams everywhere.", "I’ve worked with app and SaaS teams around the world since 2014, on Fiverr, on Upwork and directly. That’s 1,031 Fiverr reviews so far, at 4.9 stars.", live(`data-rive="/animations/rive/aria.riv" data-sm="Aria"`))}
</div><div class="info more wrap">
  <section class="sec"><h2 class="rise">Where I’ve worked</h2><div class="list rise">${jobs.map(([a, b, c]) => `<div class="row"><b style="font-weight:500">${a}</b><span>${b}</span><span>${c}</span></div>`).join("")}</div></section>
  <section class="sec"><h2 class="rise">4.9 stars from 1,031 reviews on Fiverr</h2><div class="quotes">${quotes.map(([q, c]) => `<div class="shell rise"><blockquote class="inner"><p>“${q}”</p><cite>${c}</cite></blockquote></div>`).join("")}</div></section>
</div>`));
