// Builds the main pages of the site from the Oblo template (web/oblo) and the site data (src/data).
// Runs after `next build` and writes into out/: /, /work/, /work/<slug>/, /about/, /contact/.
// Playground and résumé stay as Next.js pages.
import { cpSync, mkdirSync, writeFileSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(root, "out");
const { projects, sohopayFilms, cuelizeFilms } = await import("../src/data/projects.ts");
const { site } = await import("../src/data/site.ts");
const { reviews, plans, steps, clients, selectedWork } = await import("../src/data/home.ts");
const { cv } = await import("../src/data/cv.ts");
const { caseStudyFor } = await import("../src/data/work.ts");

const FORMSPREE = process.env.NEXT_PUBLIC_FORMSPREE_ID || "";

/* ---------- helpers ---------- */
const esc = (s = "") => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const split = (cls, text, mode = "chars") => `<div class="${cls} scroll-animate" data-splitting="${mode}" data-animate="active">${text}</div>`;
const fade = (cls, html) => `<div class="${cls} scrolla-element-anim-1 scroll-animate" data-animate="active">${html}</div>`;
const tints = { lilac: "#bab3e2", mint: "#a9cbbd", sun: "#e3c48e", sky: "#a3bad6", peach: "#d8aaa0" };
const tintList = Object.values(tints);
const tintOf = (p) => {
  const w = selectedWork.find((s) => s.slug === p.slug);
  const m = w && /--(\w+)/.exec(w.tint);
  return (m && tints[m[1]]) || tintList[projects.indexOf(p) % tintList.length];
};

function kindOf(p) {
  if (p.riveFile || p.categories.includes("Rive")) return "Rive";
  if (p.lottieFiles?.length || p.categories.includes("Lottie")) return "Lottie";
  if (p.slug === "orbis-nft") return "Web";
  return "Film";
}
const kindLabel = { Rive: "Rive character", Lottie: "Lottie", Web: "Web", Film: "Film" };
const lottieList = (p) => (p.lottieFiles || []).map((src) => ({ src, label: src.split("/").pop().replace(/\.json$/, "").replace(/[-_]+/g, " ") }));

/* ---------- shared chrome ---------- */
const menu = [
  ["home", "/"],
  ["work", "/work/"],
  ["playground", "/playground/"],
  ["about", "/about/"],
  ["pricing", "/previous/#pricing"],
  ["contact", "/contact/"],
  ["résumé", "/resume/"],
];

function head({ title, description, path, image = "/og/og.png" }) {
  const url = site.url + path;
  return `<!DOCTYPE html>
<html lang="en">
<head>
	<meta charset="utf-8">
	<meta name="viewport" content="width=device-width, initial-scale=1">
	<title>${esc(title)}</title>
	<meta name="description" content="${esc(description)}">
	<link rel="canonical" href="${url}">
	<meta property="og:type" content="website">
	<meta property="og:title" content="${esc(title)}">
	<meta property="og:description" content="${esc(description)}">
	<meta property="og:url" content="${url}">
	<meta property="og:image" content="${site.url}${image}">
	<meta name="twitter:card" content="summary_large_image">
	<meta name="theme-color" content="#21202e">
	<link rel="icon" href="/icon.svg">
	<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/5.15.4/css/all.min.css">
	<link rel="stylesheet" href="/oblo/css/bootstrap.min.css">
	<link rel="stylesheet" href="/oblo/css/animate.css">
	<link rel="stylesheet" href="/oblo/css/magnific-popup.css">
	<link rel="stylesheet" href="/oblo/css/splitting.css">
	<link rel="stylesheet" href="/oblo/css/swiper.css">
	<link rel="stylesheet" href="/oblo/css/main.css">
	<link rel="stylesheet" href="/oblo/css/custom.css">
</head>
<body>
	<div class="page">
		<div class="preloader"><div class="centrize full-width"><div class="vertical-center"><div class="spinner"></div></div></div></div>
		<header class="header">
			<div class="navbar">
				<div class="logo"><a href="/" class="logo-text" aria-label="Timir, home"><em>t</em>imir<em>.</em></a></div>
				<a href="#" class="menu-btn full" aria-label="Menu"><span></span></a>
			</div>
			<div class="menu-full-overlay">
				<div class="menu-full-container">
					<div class="container">
						<div class="row">
							<div class="col-xs-12 col-sm-12 col-md-12 col-lg-7 offset-1">
								<div class="menu-full">
									<ul>
${menu.map(([l, h]) => `										<li><a href="${h}" class="splitting-text-anim-2" data-splitting="chars">${l}</a></li>`).join("\n")}
									</ul>
								</div>
							</div>
						</div>
					</div>
				</div>
				<div class="menu-social-links">
${site.socials.map((s) => `					<a href="${s.href}" target="_blank" rel="noopener" class="splitting-text-anim-1" data-splitting="chars">${esc(s.label)}</a>`).join("\n")}
				</div>
			</div>
		</header>
		<div class="wrapper">
`;
}

function foot() {
  return `
		</div>
		<div class="footer">
			<div class="container">
				<div class="row">
					<div class="col-xs-12 col-sm-12 col-md-12 col-lg-5">
						${split("copyright-text splitting-text-anim-1", `© ${new Date().getFullYear()} ${esc(site.name)}`)}
					</div>
					<div class="col-xs-12 col-sm-12 col-md-12 col-lg-7">
						<div class="h-titles">
							${split("h-subtitle splitting-text-anim-1", "Say")}
							${split("h-title splitting-text-anim-2", "hello")}
							${fade("h-text", `<p>Got a product, mascot or launch that should move? Send a short brief and I'll reply with a plan and a fixed quote.</p><p><a class="mail" href="mailto:${site.email}">${site.email}</a></p>`)}
						</div>
						<div class="social-links">
${site.socials.map((s) => `							<a href="${s.href}" target="_blank" rel="noopener" class="splitting-text-anim-1 scroll-animate" data-splitting="chars" data-animate="active">${esc(s.label)}</a>`).join("\n")}
						</div>
					</div>
				</div>
			</div>
		</div>
	</div>
	<div class="cursor"></div>
${["jquery.min", "bootstrap.bundle.min", "jquery.validate.min", "swiper.min", "splitting.min", "TweenMax.min", "pixi.min", "cursor", "magnific-popup", "imagesloaded.pkgd", "isotope.pkgd", "jquery.scrolla", "skrollr", "main-slider", "ex-slider", "hero-started", "script", "rive", "lottie.min", "site"].map((s) => `	<script src="/oblo/js/${s}.js"></script>`).join("\n")}
</body>
</html>
`;
}

/* ---------- pieces ---------- */
function workMedia(p) {
  if (p.riveFile)
    return `<span class="live" style="background:${tintOf(p)}" data-rive="${p.riveFile}"${p.riveStateMachine ? ` data-sm="${p.riveStateMachine}"` : ""}${p.riveArtboard ? ` data-artboard="${p.riveArtboard}"` : ""}${p.riveStateMachine === "Cat_SM" ? " data-follow" : ""}></span><span class="live-badge">● Live Rive</span>`;
  if (!p.cover && p.lottieFiles?.length)
    return `<span class="live wide" style="background:#fff" data-lottie='${esc(JSON.stringify(lottieList(p).slice(0, 1)))}'></span><span class="live-badge">● Live Lottie</span>`;
  if (p.previewVideo)
    return `<video src="${p.previewVideo}" poster="${p.cover || ""}" muted loop autoplay playsinline preload="none" aria-label="${esc(p.title)}"></video>`;
  return `<img src="${p.cover}" alt="${esc(p.coverAlt || p.title)}" loading="lazy" style="background:${tintOf(p)}" />`;
}

function worksGrid(list, { filters = true } = {}) {
  const kinds = ["Rive", "Lottie", "Film", "Web"].filter((k) => list.some((p) => kindOf(p) === k));
  return `
			<div class="section section-inner m-works">
				<div class="container">
${
  filters
    ? `					<div class="filter-links">
						<a href="#" class="splitting-text-anim-1 scroll-animate active" data-href=".works-col" data-splitting="chars" data-animate="active">All</a>
${kinds.map((k) => `						<a href="#" class="splitting-text-anim-1 scroll-animate" data-href=".sorting-${k.toLowerCase()}" data-splitting="chars" data-animate="active">${k}</a>`).join("\n")}
					</div>`
    : ""
}
					<div class="works-items row column-2-offset">
${list
  .map(
    (p) => `						<div class="works-col col-xs-12 col-sm-6 col-md-6 col-lg-6 sorting-${kindOf(p).toLowerCase()}">
							<div class="works-item scrolla-element-anim-1 scroll-animate" data-animate="active">
								<a href="/work/${p.slug}/">
									<span class="image"><span class="img">${workMedia(p)}</span></span>
									<span class="desc">
										<span class="category splitting-text-anim-4 scroll-animate" data-splitting="chars" data-animate="active">${kindLabel[kindOf(p)]}${p.client ? ` · ${esc(p.client)}` : ""}</span>
										<span class="name splitting-text-anim-4 scroll-animate" data-splitting="words" data-animate="active">${esc(p.title)}</span>
									</span>
								</a>
							</div>
						</div>`,
  )
  .join("\n")}
					</div>
				</div>
			</div>`;
}

function heading(sub, title, extra = "") {
  return `
			<div class="section section-inner started-heading">
				<div class="container"><div class="row"><div class="col-xs-12 col-sm-12 col-md-12 col-lg-12">
					<div class="h-titles">
						${split("h-subtitle red splitting-text-anim-1", sub)}
						${split("h-title splitting-text-anim-2", title)}
						${extra}
					</div>
				</div></div></div>
			</div>`;
}

function description(label, html) {
  return `
			<div class="section section-inner m-description">
				<div class="container"><div class="row">
					<div class="col-xs-12 col-sm-12 col-md-12 col-lg-5">${split("description-label splitting-text-anim-1", label)}</div>
					<div class="col-xs-12 col-sm-12 col-md-12 col-lg-7">${fade("description-text", html)}</div>
				</div></div>
			</div>`;
}

function mTitles(title, sub) {
  return `<div class="row"><div class="col-xs-12 col-sm-12 col-md-12 col-lg-8 offset-lg-2">
					<div class="m-titles">
						${split("m-title splitting-text-anim-1", title)}
						${sub ? fade("m-subtitle", sub) : ""}
					</div>
				</div></div>`;
}

function heroStarted({ img, title, subtitle, center = true }) {
  return `
			<div class="section hero-started${center ? " center" : ""}" data-dispimgpath="/oblo/images/pointilize.jpg">
				<div class="slide"><img src="${img}" class="started-item__image" alt="" /></div>
				<div class="canvas started-items__image"></div>
				<div class="container">
					<div class="titles">
						${split("title splitting-text-anim-1", title)}
						${split("subtitle splitting-text-anim-2", subtitle)}
					</div>
				</div>
			</div>`;
}

function reviewsBlock(list, title = "Kind words") {
  return `
			<div class="section section-inner m-awwards">
				<div class="container">
				${mTitles(title, `${site.rating}★ from ${site.reviews} client reviews on Fiverr. <a href="${site.fiverr}" target="_blank" rel="noopener" style="color:#fff;text-decoration:underline;text-decoration-color:#eb6165">Read them all</a>`)}
					<div class="row"><div class="col-xs-12"><div class="awwards-items row">
${list
  .map(
    (r) => `						<div class="awwards-col col-xs-12 col-sm-12 col-md-6 col-lg-4">
							<div class="review-item scrolla-element-anim-1 scroll-animate" data-animate="active">
								<div class="stars" aria-label="5 out of 5 stars">★★★★★</div>
								<blockquote>“${esc(r.quote)}”</blockquote>
								<div class="who"><strong>${esc(r.who)}</strong> · ${esc(r.where)}</div>
							</div>
						</div>`,
  )
  .join("\n")}
					</div></div></div>
				</div>
			</div>`;
}

function projectCta() {
  return `
			<div class="section section-inner m-newslatter">
				<div class="slide" style="background-image: url(/oblo/images/heroes/cta.jpg);"></div>
				<div class="container"><div class="row"><div class="col-xs-12 col-sm-12 col-md-12 col-lg-12">
					<div class="h-titles">
						${split("h-subtitle splitting-text-anim-1", "Do you have a")}
						${split("h-title splitting-text-anim-2", "project?")}
						${fade("h-text", `<p>Tell me what you're building and I'll reply with a plan and a fixed quote. Rive mascots, Lottie, UI motion and launch films.</p><a href="/contact/" class="btn">Start a project</a>`)}
					</div>
				</div></div></div>
			</div>`;
}

function write(path, html) {
  const file = join(out, path, "index.html");
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

/* ---------- pages ---------- */
function homePage() {
  const slides = [
    { img: "hero-portrait", cls: "", label: "Rive & motion designer", sub: "Characters and interfaces that", title: "move<br /><em>&amp;</em> <strong>react.</strong>", author: "- Timir Deb Nath", href: "/work/" },
    { img: "hero-cat", cls: "right", label: "featured work", sub: "A Rive cat that watches", title: "poke<br />the <strong>cat.</strong>", href: "/work/silver-tabby-cat/" },
    { img: "hero-aria", cls: "", label: "featured work", sub: "Aria · a teacher rig that", title: "talk<br /><em>&amp;</em> <strong>teach.</strong>", href: "/work/aria-teacher-rig/" },
  ];
  const best = selectedWork.map((w) => projects.find((p) => p.slug === w.slug)).filter(Boolean);
  const [quote, ...rest] = reviews;
  return (
    head({ title: `Timir Deb Nath — ${site.role}`, description: site.description, path: "/" }) +
    `
			<div class="section main-slider" data-dispimgpath="/oblo/images/pointilize.jpg">
				<div class="swiper-container">
					<div class="swiper-wrapper">
${slides
  .map(
    (s) => `						<div class="swiper-slide">
							<div class="slide"><img src="/oblo/images/slides/${s.img}.jpg" class="main-slide-item__image" alt="" /></div>
							<div class="slide-titles">
								<div class="container"><div class="row"><div class="col-xs-12 col-sm-12 col-md-12 col-lg-12">
									<div class="titles ${s.cls}">
										<div class="label splitting-text-anim-1" data-splitting>${s.label}</div>
										<div class="subtitle splitting-text-anim-1" data-splitting>${s.sub}</div>
										<div class="title">
											<div class="title-inner splitting-text-anim-2" data-splitting>${s.title}</div>
											${s.author ? `<span class="author-text splitting-text-anim-1" data-splitting>${s.author}</span>` : ""}
										</div>
									</div>
								</div></div></div>
								<div class="view-btn"><a href="${s.href}" data-splitting class="splitting-text-anim-1">view work</a></div>
							</div>
						</div>`,
  )
  .join("\n")}
					</div>
					<div class="swiper-pagination scrolla-element-anim-1 scroll-animate" data-animate="active"></div>
					<div class="swiper-buttons">
						<div class="swiper-button-prev scene-nav scene-nav--prev scrolla-element-anim-1 scroll-animate" data-animate="active"></div>
						<div class="swiper-button-next scene-nav scene-nav--next scrolla-element-anim-1 scroll-animate" data-animate="active"></div>
					</div>
				</div>
				<div class="canvas main-slider-items__image"></div>
			</div>
` +
    description(
      "Who I am",
      `<p>I'm Timir, a motion designer and Rive specialist in Dhaka, working with app and SaaS teams worldwide since 2014. I make interactive Rive mascots, Lottie animation and launch films.</p>
       <p>I studied computer science, so I care how animation ships as much as how it looks: file size, runtime support and how a developer hooks it up. Most of my work is delivered as small, live .riv and .json files, not flat video.</p>
       <div class="stats"><div><strong>${site.rating}★</strong><span>${site.reviews} reviews</span></div><div><strong>50+</strong><span>products animated</span></div><div><strong>8+ yrs</strong><span>in motion design</span></div></div>`,
    ) +
    `
			<div class="section section-inner m-quote m-live">
				<div class="container">
					<div class="quote-box">
						<div class="row">
							<div class="col-xs-12 col-sm-12 col-md-12 col-lg-5">
								<div class="desc">
									${split("subname splitting-text-anim-1", "Not a video. One small .riv file, running live.", "words")}
									${split("name splitting-text-anim-2", "poke <br />the cat.")}
									${split("label splitting-text-anim-3", "- move your cursor")}
								</div>
							</div>
							<div class="col-xs-12 col-sm-12 col-md-12 col-lg-6 ms-auto">
								<div class="live-cat" data-rive-group>
									<div class="stage scrolla-element-anim-1 scroll-animate" data-animate="active">
										<div data-rive="/animations/rive/cat.riv" data-sm="Cat_SM" data-follow style="position:absolute;inset:6% 6% 14%"></div>
										<span class="live-badge">● Live Rive</span>
										<div class="cat-btns"><span>👀 Follows your cursor</span><button type="button" data-fire="Happy" hidden>Make it happy</button><button type="button" data-fire="Blink" hidden>Blink</button></div>
									</div>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
` +
    heading("selected", "works", fade("h-text", `<p><a href="/work/" class="btn">All projects</a></p>`)) +
    worksGrid(best, { filters: false }) +
    `
			<div class="section section-inner m-services" id="pricing">
				<div class="container">
				${mTitles("Services &amp; prices", "Every project gets a fixed quote before we start. No hourly surprises.")}
					<div class="row"><div class="col-xs-12"><div class="services-items row">
${[plans[1], plans[0], plans[2]]
  .map(
    (pl) => `						<div class="services-col col-xs-12 col-sm-12 col-md-6 col-lg-4">
							<div class="services-item${pl.featured ? " featured" : ""} scrolla-element-anim-1 scroll-animate" data-animate="active">
								<div class="icon"><i class="fas ${pl.name.startsWith("Rive") ? "fa-cat" : pl.name.startsWith("Lottie") ? "fa-bezier-curve" : "fa-play"}"></i></div>
								<div class="name">${esc(pl.name)}${pl.featured ? ` <small style="color:#eb6165;font-size:12px;letter-spacing:.12em;text-transform:uppercase;margin-left:8px">signature</small>` : ""}</div>
								<div class="price"><small>from</small>${pl.from}</div>
								<div class="text">${esc(pl.blurb)}<ul>${pl.points.map((x) => `<li>${esc(x)}</li>`).join("")}</ul></div>
								<a href="${pl.cta.href}" target="_blank" rel="noopener" class="btn">${esc(pl.cta.label)}</a>
							</div>
						</div>`,
  )
  .join("\n")}
					</div></div></div>
					<p class="note">Bigger project or a team retainer? <a href="/contact/">Send a brief</a> and I'll reply with a fixed quote.</p>
				</div>
			</div>

			<div class="section section-inner m-quote">
				<div class="container">
					<div class="quote-box">
						<div class="row">
							<div class="col-xs-12 col-sm-12 col-md-12 col-lg-11">
								<div class="desc">
									${split("subname splitting-text-anim-1", `One of ${site.reviews} reviews:`, "words")}
									${split("name splitting-text-anim-2", esc(quote.quote.split(". ")[0]) + ".")}
									${split("label splitting-text-anim-3", `- ${esc(quote.who)}, ${esc(quote.where)}`)}
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
` +
    description(
      "How we'll work",
      steps.map((s) => `<p><strong style="color:#eb6165;font-family:'Yeseva One',serif;font-weight:400;font-size:26px;margin-right:12px">${s.n}</strong><strong style="color:#fff">${s.title}.</strong> ${esc(s.text)}</p>`).join(""),
    ) +
    reviewsBlock(rest.slice(0, 3)) +
    `
			<div class="section section-inner m-partners">
				<div class="container">
					<div class="row"><div class="col-xs-12">
						<div class="h-titles">
							${split("h-subtitle red splitting-text-anim-1", "A trusted")}
							${split("h-title splitting-text-anim-2", "partner")}
						</div>
					</div></div>
					<div class="row"><div class="col-xs-12 col-sm-12 col-md-12 col-lg-7 ms-auto">
						<div class="partners-box">
							${fade("text", "<p>Product teams, startups and agencies in the US, Europe and Asia. Some of the brands I've animated for:</p>")}
							<div class="partners-items row">
${clients
  .slice(0, 8)
  .map((c) => `								<div class="partners-col col-6 col-sm-6 col-md-5 col-lg-5 scrolla-element-anim-1 scroll-animate" data-animate="active"><div class="partners-item"><div class="client-name">${esc(c)}</div></div></div>`)
  .join("\n")}
							</div>
						</div>
					</div></div>
				</div>
			</div>
` +
    projectCta() +
    foot()
  );
}

function worksPage() {
  return (
    head({ title: "Work — Timir Deb Nath", description: "Rive characters, Lottie animation, product films and web work by Timir Deb Nath.", path: "/work/" }) +
    heading("my best", "works", fade("h-text", "<p>Live Rive characters, Lottie, product films and web. Tiles marked live are real files running in your browser.</p>")) +
    worksGrid(projects) +
    projectCta() +
    foot()
  );
}

function stage(p) {
  if (p.riveFile)
    return `<div class="stage-box rive-stage" style="background:${tintOf(p)}"><div data-rive="${p.riveFile}"${p.riveStateMachine ? ` data-sm="${p.riveStateMachine}"` : ""}${p.riveArtboard ? ` data-artboard="${p.riveArtboard}"` : ""}${p.riveStateMachine === "Cat_SM" ? " data-follow" : ""} data-controls style="width:100%;height:100%"></div></div>
					<p class="stage-note">Live file: the controls are read from the .riv itself, the same inputs your app would drive.</p>`;
  if (p.lottieFiles?.length)
    return `<div class="stage-box lottie-stage" data-lottie='${esc(JSON.stringify(lottieList(p)))}' data-controls></div>
					<p class="stage-note">Live Lottie: real .json files playing in your browser.</p>`;
  if (p.heroVideo) return `<div class="stage-box"><video src="${p.heroVideo}" poster="${p.cover || ""}" controls playsinline preload="metadata"></video></div>`;
  if (p.previewVideo) return `<div class="stage-box"><video src="${p.previewVideo}" poster="${p.cover || ""}" controls muted loop autoplay playsinline></video></div>`;
  return `<div class="stage-box"><img src="${p.cover}" alt="${esc(p.coverAlt || p.title)}" style="width:100%;background:${tintOf(p)}" /></div>`;
}

function filmsBlock(films) {
  return `
			<div class="section section-inner m-description">
				<div class="container">
				${mTitles(`The films <small style="font-size:18px;color:#eb6165">${films.length}</small>`)}
				</div>
			</div>
			<div class="section section-inner m-gallery">
				<div class="container">
					<div class="row">
${films
  .map(
    (f) => `						<div class="col-xs-12 col-sm-12 col-md-6 col-lg-4">
							<div class="film-item scrolla-element-anim-1 scroll-animate" data-animate="active">
								<video src="${f.src}" poster="${f.poster}" controls playsinline preload="none"></video>
								<div class="desc"><div class="category">${esc(f.kind)} · ${f.duration}</div><div class="name">${esc(f.title)}</div><p>${esc(f.blurb)}</p></div>
							</div>
						</div>`,
  )
  .join("\n")}
					</div>
				</div>
			</div>`;
}

function imagesBlock(items) {
  return `
			<div class="section section-inner m-gallery">
				<div class="container"><div class="row">
${items
  .map(
    (g) => `					<div class="col-xs-12 col-sm-6 col-md-6 col-lg-6">
						<div class="works-item">
							<div class="image scrolla-element-anim-1 scroll-animate" data-animate="active">
								<div class="img"><a href="${g.src}" class="has-popup-image"><img src="${g.src}" alt="${esc(g.alt)}" loading="lazy" /></a></div>
							</div>
							<div class="desc"><div class="category" style="margin-top:14px;color:#8f8da3;font-size:14px">${esc(g.alt)}</div></div>
						</div>
					</div>`,
  )
  .join("\n")}
				</div></div>
			</div>`;
}

function projectPage(p, i) {
  const cs = caseStudyFor(p.slug);
  const next = projects[(i + 1) % projects.length];
  const films = p.slug === "sohopay-launch-films" ? sohopayFilms : p.slug === "cuelize-app-launch" ? cuelizeFilms : null;
  const tools = (cs?.tools ?? p.tools ?? []).join(", ");
  const facts = [
    ["Client", p.client || "Personal"],
    ["Role", p.role || kindLabel[kindOf(p)]],
    ["Year", String(p.year || "")],
    ["Tools", tools],
  ].filter(([, v]) => v);
  const pics = cs?.stills?.length
    ? cs.stills.map((s) => ({ src: s.src, alt: s.caption }))
    : (p.gallery || []).filter((g) => g.type !== "video").map((g) => ({ src: g.src, alt: g.alt }));
  const heroWords = { "silver-tabby-cat": "tabby", "interactive-lottie-character": "lottie", "sohopay-launch-films": "sohopay", "intraface-globe-hero": "globe" };
  const word = heroWords[p.slug] ?? p.title.split(/[\s—–-]+/)[0].replace(/[^\w.]/g, "");
  return (
    head({ title: `${p.title} — Timir Deb Nath`, description: p.summary, path: `/work/${p.slug}/`, image: p.cover && !p.cover.endsWith(".gif") ? p.cover : "/og/og.png" }) +
    heroStarted({ img: `/oblo/images/heroes/${p.slug}.jpg`, title: esc(word.toLowerCase()) + ".", subtitle: esc(kindLabel[kindOf(p)]) }) +
    `
			<div class="section section-inner m-details">
				<div class="container"><div class="details-box"><div class="row">
${facts.map(([k, v]) => `					<div class="col-xs-12 col-sm-6 col-md-3 col-lg-3"><div class="details-label"><strong>${k}</strong>${esc(v)}</div></div>`).join("\n")}
				</div></div></div>
			</div>` +
    description(esc(p.title), `<p>${esc(p.summary)}</p>${cs?.brief || p.challenge ? `<p>${esc(cs?.brief ?? p.challenge)}</p>` : ""}`) +
    `
			<div class="section section-inner m-stage">
				<div class="container"><div class="row"><div class="col-xs-12">
					${stage(p)}
					${p.externalDemo ? `<p style="margin-top:24px"><a href="${p.externalDemo}" target="_blank" rel="noopener" class="btn">Open live demo</a></p>` : ""}
				</div></div></div>
			</div>` +
    (p.approach?.length ? description("What I did", p.approach.map((a) => `<p>${esc(a)}</p>`).join("")) : "") +
    (p.process?.length
      ? description(
          "Process",
          p.process.map((s, n) => `<p><strong style="color:#eb6165">${String(n + 1).padStart(2, "0")} · ${esc(s.title)}.</strong> ${esc(s.text)}</p>`).join(""),
        )
      : "") +
    (films ? filmsBlock(films) : "") +
    (pics.length ? imagesBlock(pics) : "") +
    description("Want one like this?", `<p>Rive mascots from $300, Lottie from $15 and product films from $195, each with a fixed quote up front.</p><a href="/contact/" class="btn">Start a project</a>`) +
    `
			<div class="section section-inner m-page-navigation">
				<div class="container"><div class="row"><div class="col-xs-12 col-sm-12 col-md-12 col-lg-10 offset-lg-2">
					<div class="h-titles h-navs">
						<a href="/work/${next.slug}/">
							<span class="nav-arrow splitting-text-anim-1 scroll-animate" data-splitting="chars" data-animate="active">Next Project</span>
							<span class="h-title splitting-text-anim-2 scroll-animate" data-splitting="chars" data-animate="active">${esc(next.title.split(/\s[—–-]\s/)[0].toLowerCase())}</span>
						</a>
					</div>
				</div></div></div>
			</div>` +
    foot()
  );
}

function aboutPage() {
  return (
    head({ title: "About — Timir Deb Nath", description: "Timir Deb Nath: motion designer and Rive specialist in Dhaka, animating since 2014.", path: "/about/" }) +
    heroStarted({ img: "/oblo/images/heroes/about.jpg", title: "about", subtitle: "Who am I", center: false }) +
    `
			<div class="section section-inner m-profile">
				<div class="container"><div class="profile-box"><div class="row">
					<div class="col-xs-12 col-sm-12 col-md-8 col-lg-5">
						<div class="image scrolla-element-anim-1 scroll-animate" data-animate="active" style="background-image: url(/portrait.png);"></div>
					</div>
					<div class="col-xs-12 col-sm-12 col-md-4 col-lg-5">
						<div class="desc">
							${split("subname splitting-text-anim-1", "HELLO, I'M")}
							${split("name splitting-text-anim-2", "Timir Deb Nath")}
							${fade("text", `<p>${esc(cv.profile)}</p><p style="margin-top:20px"><a href="/contact/" class="btn">Start a project</a> &nbsp; <a href="/resume/" class="btn">Résumé</a></p>`)}
						</div>
					</div>
				</div></div></div>
			</div>
			<div class="section section-inner m-experience">
				<div class="container">
				${mTitles("Experience", "From flyers in Dhaka to state machines for app teams around the world.")}
				</div>
			</div>
${cv.experience.map((e) => description(`${esc(e.dates)}`, `<p><strong style="color:#fff;font-size:20px">${esc(e.role)}</strong><br /><span style="color:#eb6165">${esc(e.org)}</span></p>${e.points.slice(0, 3).map((x) => `<p>${esc(x)}</p>`).join("")}`)).join("\n")}
` +
    description(
      "Tools &amp; education",
      `<p>${cv.skills.map((s) => `<strong style="color:#fff">${esc(s.area)}:</strong> ${esc(s.items)}`).join("<br />")}</p>${cv.education.map((e) => `<p><strong style="color:#fff">${esc(e.what)}</strong><br />${esc(e.where)} · ${esc(e.dates)}</p>`).join("")}`,
    ) +
    reviewsBlock(reviews.slice(0, 3), "What clients say") +
    projectCta() +
    foot()
  );
}

function contactPage() {
  return (
    head({ title: "Start a project — Timir Deb Nath", description: "Start a motion project with Timir: Rive mascots, Lottie, UI motion and product films.", path: "/contact/" }) +
    `
			<div class="section hero-started contacts-started" data-dispimgpath="/oblo/images/pointilize.jpg">
				<div class="slide"><img src="/oblo/images/heroes/contact.jpg" class="started-item__image" alt="" /></div>
				<div class="canvas started-items__image"></div>
				<div class="container">
					<div class="h-titles">
						${split("h-subtitle splitting-text-anim-1", "let’s")}
						${split("h-title splitting-text-anim-2", "contact")}
						${fade(
                          "c-list",
                          `<ul>
							<li>Dhaka, Bangladesh · working worldwide (UTC+6)</li>
							<li><strong>Email:</strong> <a href="mailto:${site.email}">${site.email}</a></li>
							<li><strong>Rive mascot:</strong> <a href="${site.dribbbleServices}" target="_blank" rel="noopener">Dribbble services</a></li>
							<li><strong>Fiverr:</strong> <a href="${site.fiverr}" target="_blank" rel="noopener">${site.rating}★ from ${site.reviews} reviews</a></li>
						</ul>`,
                        )}
					</div>
				</div>
			</div>
			<div class="section section-inner m-contacts-form">
				<div class="container">
					<div class="h-titles">
						${split("h-subtitle splitting-text-anim-1", "send a")}
						${split("h-title splitting-text-anim-2", "brief")}
						${fade("h-text", "<p>What the product is, where the motion will live, any art or Figma files, and your deadline. I'll reply with a plan and a fixed quote.</p>")}
					</div>
					<div class="row"><div class="col-xs-12 col-sm-12 col-md-12 col-lg-6 offset-lg-3">
						<div class="contacts-form">
							<form id="timir-form" data-formspree="${FORMSPREE}" data-mail="${site.email}" novalidate>
								<div class="group"><div class="label">Full Name</div><div class="value"><input type="text" name="name" autocomplete="name" required /></div></div>
								<div class="group"><div class="label">Email Address</div><div class="value"><input type="email" name="email" autocomplete="email" required /></div></div>
								<div class="group"><div class="label">Message</div><div class="value"><textarea name="message" required></textarea></div></div>
								<div class="submit"><button type="submit" class="btn">Send a Message</button></div>
							</form>
							<p class="form-status" role="status"></p>
						</div>
					</div></div>
				</div>
			</div>
` +
    foot()
  );
}

/* ---------- run ---------- */
if (!existsSync(out)) throw new Error("Run next build first: out/ is missing");
cpSync(join(root, "oblo"), join(out, "oblo"), { recursive: true });
mkdirSync(join(out, "oblo/fonts"), { recursive: true });
cpSync(join(root, "node_modules/@fontsource/yeseva-one/files/yeseva-one-latin-400-normal.woff2"), join(out, "oblo/fonts/yeseva-one.woff2"));
cpSync(join(root, "node_modules/@fontsource-variable/roboto/files/roboto-latin-wght-normal.woff2"), join(out, "oblo/fonts/roboto.woff2"));
cpSync(join(root, "node_modules/@rive-app/canvas/rive.js"), join(out, "oblo/js/rive.js"));
cpSync(join(root, "node_modules/lottie-web/build/player/lottie.min.js"), join(out, "oblo/js/lottie.min.js"));

write("", homePage());
write("work", worksPage());
projects.forEach((p, i) => write(`work/${p.slug}`, projectPage(p, i)));
write("about", aboutPage());
write("contact", contactPage());
console.log(`Oblo pages written: home, work, ${projects.length} projects, about, contact`);
