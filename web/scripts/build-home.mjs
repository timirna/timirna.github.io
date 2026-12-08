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
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=DM+Serif+Display:ital@1&family=Inter+Tight:wght@500;600&display=swap">
<link rel="stylesheet" href="/home/style.css">
<script>document.documentElement.classList.add("js")</script>
</head>
<body>
<header class="top">
  <a class="id" href="/">Timir Deb Nath<small>Motion Designer</small></a>
  <nav class="pill" style="--i:${i}" aria-label="Main"><span class="lamp"></span>
    <a href="/"${i ? "" : ' aria-current="page"'}>Work</a><a href="/info/"${i ? ' aria-current="page"' : ""}>Info</a></nav>
  <div class="links">${x(LI, "LinkedIn")}${x(FV, "Fiverr")}</div>
</header>
<main>${body}</main>
<footer class="foot"><div class="wrap">
  <h2 class="rise">Got something that<br>should <em>move?</em></h2>
  <a class="mail rise" href="mailto:timir690@gmail.com">timir690@gmail.com</a>
  <div class="base"><span>© 2026 Timir Deb Nath. Dhaka, Bangladesh.</span>
  <nav aria-label="Social">${x(LI, "LinkedIn")}${x("https://dribbble.com/timir69", "Dribbble")}${x("https://www.behance.net/timirna", "Behance")}${x(FV, "Fiverr")}</nav></div>
</div></footer>
<script src="/oblo/js/rive.js"></script><script src="/home/main.js"></script>
</body></html>`;

const head = (t, who, line, arrow) => `<span class="spot"></span><div class="head"><h2>${t}</h2>${arrow ? right : ""}<p><b>${who}</b> — ${line}</p></div>`;
const film = ({ t, who, line, clip, films, text, half, url }) => `
<article class="shell rise${half ? " half" : ""}"><div class="inner card" role="button" tabindex="0" data-films='${JSON.stringify(films)}' data-text="${text}" aria-label="Watch ${t}">
${head(t, who, line, true)}
<div class="stage"><div class="frame"><div class="chrome">${dots}<span>${url}</span></div><video data-loop muted loop playsinline preload="none" poster="/home/media/${clip}.jpg" src="/home/media/${clip}.mp4"></video></div></div>
</div></article>`;
const rig = ({ t, who, line, attrs, keys, half }) => `
<article class="shell rise${half ? " half" : ""}"><div class="inner card">${head(t, who, line)}
<div class="rig" ${attrs}></div><div class="keys">${keys}</div></div></article>`;
const fire = (n, l) => `<button type="button" data-fire="${n}">${l}</button>`;
const bool = (n, l) => `<button type="button" aria-pressed="false" data-bool="${n}">${l}</button>`;

const work = [
  film({ t: "SohoPay", who: "SohoPay, ’26", line: "Ten films for the payments layer built for AI agents.", clip: "sohopay-brand", url: "sohopay",
    films: [["Brand film", "/assets/sohopay-brand.mp4"], ["Launch film", "/assets/sohopay-launch.mp4"], ["How it works", "/assets/sohopay-howitworks.mp4"]],
    text: "Agents can do the work, but they can’t pay for it. Explainers, launch films, a product film, brand films and a story cut." }),
  rig({ t: "Countly", who: "Rive mascot, ’26", line: "Nine animations in one small file. It’s live, so press a button.",
    attrs: `data-rive="/animations/rive/countly.riv" data-sm="State Machine 1" data-artboard="Artboard 1"`,
    keys: fire("wave", "Wave") + fire("frustrate", "Annoy him") + fire("flex", "Flex") + fire("water", "Water the plant") + bool("cooking", "Cook") }),
  film({ t: "Cuelize", who: "Inovetix, ’26", line: "Launching a teleprompter app.", clip: "cuelize-every-tool-16x9", half: 1, url: "cuelize",
    films: [["Every tool, live", "/assets/cuelize-every-tool-16x9.mp4"], ["Promo film", "/assets/cuelize-promo.mp4"]],
    text: "Your words, in front of you. A promo film and two App Store launch spots, each in landscape and portrait." }),
  `<article class="shell rise half"><div class="inner card">${head("Koala Sleep Tracker", "Rive, iOS", "One koala, nine moods.")}
   <div class="stage"><div class="frame"><div class="chrome">${dots}<span>koala</span></div><img loading="lazy" src="/home/img/koala.webp" width="960" height="540" alt="The koala mascot animating inside the sleep tracker app"></div></div></div></article>`,
  film({ t: "Aura", who: "SaaS explainer", line: "An AI CRM, from storyboard to final UI animation.", clip: "aura-explainer", url: "aura",
    films: [["Film", "/assets/aura-explainer.mp4"]], text: "Product explainer for Aura, turning the platform’s value into a clear story from script to screen." }),
  rig({ t: "Aria", who: "Rive character", line: "A teacher with seven expressions.", half: 1,
    attrs: `data-rive="/animations/rive/aria.riv" data-sm="Aria"`,
    keys: ["Neutral", "Happy", "Thinking", "Curious"].map((l, i) => `<button type="button" aria-pressed="${!i}" data-num="Expression:${i}">${l}</button>`).join("") }),
  film({ t: "Gora", who: "Web3 explainer", line: "Making oracles easy to follow.", clip: "gora-explainer", half: 1, url: "gora.io",
    films: [["Film", "/assets/gora-explainer.mp4"]], text: "A 2D explainer for Gora, a blockchain oracle: a complex Web3 product told as a clear story." }),
  film({ t: "Orbis.Nft", who: "Concept, ’26", line: "A cinematic landing page, designed and built in React.", clip: "orbis-nft", url: "orbis.nft",
    films: [["Walkthrough", "/assets/orbis-nft.mp4"]], text: "Full-screen video hero, glass navigation and collection cards. Design, front-end build and video." }),
].join("");

writeFileSync(at("index.html"), page("Timir Deb Nath — Motion Designer & Rive Specialist",
  "Motion designer and Rive specialist in Dhaka. Interactive mascots, Lottie and launch films for app and SaaS teams.", 0, `
<section class="hero wrap"><div style="position:relative"><div class="shade"></div><div class="shell"><div class="inner"><span class="spot"></span>
  <div class="bar">${dots}<svg viewBox="0 0 18 18" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 0v18M0 9h18"/></svg></div>
  <div class="hero-body">
    <h1><span class="ln">I make products</span><span class="ln">move &amp; <em>react.</em></span></h1>
    <p class="hero-sub">Motion designer at Inovetix. Based in Dhaka.<span>Formerly at Gora Network and Wicked Reports.</span></p>
    <div class="cat" data-rive="/animations/rive/cat.riv" data-sm="Cat_SM" data-follow></div>
  </div></div></div></div>
  <a class="down" href="#work" aria-label="See the work"><svg viewBox="0 0 30 42" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M15 2v37M3 27l12 12 12-12"/></svg></a>
</section>
<section class="work wrap" id="work" aria-label="Selected work">${work}<a class="mail all" href="/work/">See all projects</a></section>
<dialog id="player" aria-label="Film player"><div class="shell"><div class="inner">
  <div class="d-head"><span class="d-title"></span><button class="x" type="button" aria-label="Close"><svg viewBox="0 0 18 18" stroke="currentColor" stroke-width="2"><path d="m1 1 16 16M17 1 1 17"/></svg></button></div>
  <video controls playsinline></video><div class="d-foot"><p class="d-text"></p><div class="keys"></div></div></div></div></dialog>`));

const jobs = [["Inovetix", "Video Editor & Motion Graphics Designer", "2026 – Now"], ["FocusOn Global", "Design Executive", "2025 – 2026"],
  ["Gora Network", "Motion Graphics Designer", "2023 – 2024"], ["Wicked Reports", "Video Editor", "2021 – 2023"],
  ["G Technologies", "Creative Executive", "2017 – 2022"], ["Freelance", "Fiverr, Upwork and direct clients", "2014 – Now"]];
const quotes = [["He’s very proactive and always attentive. He has incredible talent, followed our suggestions, and met all deadlines.", "ingridcgarcia, Venezuela"],
  ["Second time working with Timir, and very happy again! He took my feedback on board and refined the animation until the timing felt right.", "hermermike, Germany"]];
writeFileSync(at("info/index.html"), page("Info — Timir Deb Nath", "About Timir Deb Nath, motion designer and Rive specialist in Dhaka.", 1, `
<div class="info wrap">
  <p class="kicker">About me</p>
  <h1 class="lead"><span class="ln">Small files with</span><span class="ln">a lot of <em>personality.</em></span></h1>
  <section class="duo" aria-label="Story">
    <div class="shell rise"><div class="inner"><img src="/home/img/portrait.jpg" width="864" height="1152" alt="Timir Deb Nath"></div></div>
    <div class="say rise"><p>I’m Timir, a motion designer and Rive specialist in Dhaka. I’ve worked with app and SaaS teams around the world since 2014.</p>
    <p>I studied computer science, so I care how animation ships as much as how it looks: file size, runtime support and how a developer hooks it up.</p>
    <p>Most of my characters are delivered as small, live files your product can drive, not flat video.</p></div>
  </section>
  <section class="sec"><h2 class="rise">Where I’ve worked</h2><div class="list rise">${jobs.map(([a, b, c]) => `<div class="row"><b style="font-weight:500">${a}</b><span>${b}</span><span>${c}</span></div>`).join("")}</div></section>
  <section class="sec"><h2 class="rise">4.9 stars from 1,031 reviews on Fiverr</h2><div class="quotes">${quotes.map(([q, c]) => `<div class="shell rise"><blockquote class="inner"><span class="spot"></span><p>“${q}”</p><cite>${c}</cite></blockquote></div>`).join("")}</div></section>
</div>`));
