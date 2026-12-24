import type { Category, Project } from "@/types/project";


/**
 * All portfolio content lives here. Add a project by appending an object;
 * its /work/[slug] page is generated automatically.
 * Only write facts you can confirm — leave a field out rather than guess.
 */
const allProjects: Project[] = [
  {
    slug: "koala-sleep-tracker",
    title: "Koala Sleep Tracker Mascot",
    categories: ["Rive", "Character"],
    summary:
      "From one reference image to a living koala mascot — designed in Illustrator, rigged in Rive with a nine-state unified state machine, and delivered as one production-ready .riv file for iOS.",
    role: "Character design, rigging, interactive animation",
    tools: ["Adobe Illustrator", "Rive"],
    deliverables: ["Single .riv file", "Unified state machine with nine states"],
    cover: "/assets/ext/fv-f24c69f0-rive-app-animation.webp",
    coverAlt: "The koala mascot animating inside the sleep tracker app",
    challenge:
      "The developer came with a single reference image and a vision: the koala shouldn't be decoration — it should be the app experience. That meant a wide emotional range, smooth transitions between moods, and a file light enough to run in real time on mobile. Pre-rendered video was never an option; every state had to be interactive and instant.",
    approach: [
      "In Illustrator I developed the reference into a complete master illustration, drawn as clean flat vector with every limb, ear, eyelid and facial feature built as a separate, rig-ready piece.",
      "Shadows, colour refinement and depth were added inside Rive rather than baked into the artwork, so the shading moves with the character while staying 100% vector and lightweight.",
      "I rigged the koala with bones and constraints and built nine states: Idle, Talking, Sleepy, Tired, Sleeping, Wake Up, Celebration, Crying and Pride. States that originally lived across several artboards were consolidated into one unified state machine on a single artboard, so the koala flows between any mood the app calls for.",
    ],
    process: [
      {
        title: "Sketch & shapes",
        text: "Turned one reference image into a master Illustrator illustration — clean flat vector with every limb, ear, eyelid and facial feature as a separate, rig-ready piece.",
      },
      {
        title: "Rig",
        text: "Rigged the koala with bones and constraints in Rive. Shadows and colour depth were added in Rive so shading moves with the character while staying fully vector.",
        image: "/assets/ext/fv-f24c69f0-sh-03-1.webp",
      },
      {
        title: "State machine",
        text: "Nine states (Idle, Talking, Sleepy, Tired, Sleeping, Wake Up, Celebration, Crying, Pride) consolidated into one unified state machine on a single artboard for the iOS app.",
        image: "/assets/ext/fv-40116cba-celebration-victory.webp",
      },
      {
        title: "Result",
        text: "One production-ready .riv file — a living mascot that is the app experience, not decoration.",
        image: "/assets/ext/fv-f24c69f0-rive-app-animation.webp",
      },
    ],
    gallery: [
      { src: "/assets/ext/fv-f24c69f0-sh-03-1.webp", alt: "Koala rig shown in the Rive editor" },
      { src: "/assets/ext/fv-40116cba-celebration-victory.webp", alt: "Celebration state" },
      { src: "/assets/ext/fv-40116cba-koala-tired.webp", alt: "Tired state" },
      { src: "/assets/ext/fv-40116cba-koala-crying.webp", alt: "Crying state" },
    ],
  },
  {
    slug: "stretching-cat",
    title: "Stretching Cat",
    categories: ["Rive", "Character"],
    summary:
      "A hand-drawn pencil cat with a bone rig: it sits and breathes, blinks and flicks its tail, then rises into a full play-bow stretch and settles back down. Press Stretch or tap the cat.",
    role: "Character rigging, interactive animation",
    tools: ["Rive"],
    deliverables: ["Single .riv file", "State machine with idle loop and Stretch trigger"],
    cover: "",
    coverAlt: "A hand-drawn cat doing a play-bow stretch",
    riveFile: "/animations/rive/stretch-cat.riv",
    riveStateMachine: "V6 State Machine",
    riveArtboard: "Cat",
    externalDemo: "/rive-preview/#stretch-cat",
  },
  {
    slug: "silver-tabby-cat",
    title: "Silver Tabby Gaze Rig",
    year: 2026,
    categories: ["Rive", "Character"],
    summary:
      "A Rive cat mascot for a sign-in screen whose head and eyes follow your cursor or finger, with blink, nose-lick and happy reactions. Move your pointer — it's live.",
    role: "Character rigging, interactive animation",
    tools: ["Rive"],
    deliverables: ["Single .riv file", "View model CatVM: Look_X, Look_Y", "Triggers: Blink, LickNose, Happy"],
    cover: "",
    coverAlt: "A silver tabby cat that looks at your cursor",
    riveFile: "/animations/rive/cat.riv",
    riveStateMachine: "Cat_SM",
    externalDemo: "/rive-preview/#cat",
    challenge:
      "The cat had to sit above a sign-in card and feel attentive — watching the user wherever they move — while running in the same web runtime the app will use.",
    approach: [
      "The gaze is a grid of drawn head poses: five rows on Look_Y, with nine poses across the middle row and three on the others. Two numbers, Look_X and Look_Y from −1 to 1, pick the pose, so the app only has to pass the pointer position.",
      "Idle breathing runs all the time, and the cat blinks on its own while looking straight ahead. Blink, LickNose and Happy are triggers on the view model for moments the app wants to call out.",
      "Shown here as a preview — the art isn't final.",
    ],
    process: [
      {
        title: "Sketch & shapes",
        text: "Built as a sign-in mascot: a silver tabby whose head and eyes need to feel attentive above a login card. Art is still marked as preview — not final.",
      },
      {
        title: "Rig",
        text: "Gaze is a grid of drawn head poses — five rows on Look_Y, with nine poses across the middle row and three on the others — so two numbers from −1 to 1 pick the pose.",
      },
      {
        title: "State machine",
        text: "Cat_SM drives idle breathing and auto-blink when looking ahead. View model CatVM exposes Look_X / Look_Y plus Blink, LickNose and Happy triggers for the app.",
      },
      {
        title: "Result",
        text: "A single .riv file that follows the cursor or finger in the same web runtime the product will ship — try it live on this page or the /rive-preview/#cat demo.",
      },
    ],
  },
  {
    slug: "zeiziq-bird",
    title: "ZEIZIQ Bird",
    year: 2026,
    categories: ["Rive", "Character"],
    summary:
      "A Rive bird that perches, takes off, flaps, glides and lands — one state machine the website drives while its own code sets the flight path.",
    role: "Character animation, state machine",
    tools: ["Rive"],
    deliverables: ["Single .riv file (2800 × 2400 artboard)", "View model BirdVM: attention, takeoff, land, isGliding"],
    cover: "",
    coverAlt: "The ZEIZIQ bird character",
    riveFile: "/animations/rive/bird.riv",
    riveStateMachine: "BirdSM",
    riveArtboard: "ZEIZIQ_Bird",
    externalDemo: "/rive-preview/#bird",
    challenge:
      "The bird needed to live on a website and move around it — so the animation had to stay fixed inside its artboard and leave position, flight path, scale and timing to the site's code.",
    approach: [
      "Three loops — idle (5 s), flap (0.6 s) and glide (3 s) — and three one-shots — attention (1.6 s), takeoff (1 s) and land-settle (1.6 s).",
      "The state machine knows where the bird is: Attention and Take off only work while it's perched; Glide and Land only work while it's flying. The site drives it through the BirdVM view model with three triggers and an isGliding boolean.",
      "Later passes added a new body, a flap-down wing pose, a tilt in flight, visible legs and a larger artboard.",
    ],
    process: [
      {
        title: "Sketch & shapes",
        text: "Designed for a website bird that must stay inside a fixed artboard (2800 × 2400) while the site's own code owns position, flight path, scale and timing.",
      },
      {
        title: "Rig",
        text: "Three loops — idle (5 s), flap (0.6 s) and glide (3 s) — plus one-shots for attention, takeoff and land-settle. Later passes added a new body, flap-down wing, flight tilt and visible legs.",
      },
      {
        title: "State machine",
        text: "BirdSM knows perch vs flight: Attention and Take off only from perched; Glide and Land only while flying. BirdVM exposes attention, takeoff, land triggers and an isGliding boolean.",
      },
      {
        title: "Result",
        text: "One .riv file the website drives for perch → takeoff → flap → glide → land. Live on this page and at /rive-preview/#bird.",
      },
    ],
  },
  {
    slug: "countly-character",
    title: "Countly",
    year: 2026,
    categories: ["Rive", "Character"],
    summary:
      "An in-app Rive mascot with nine animations — idle, reactions, four loading loops and daily-habit moments — plus a pull-to-refresh bat, all driven from one file through data binding.",
    role: "Character animation, rigging, state machines",
    tools: ["Rive"],
    deliverables: [
      "Single .riv file, two state machines",
      "Triggers: wave, frustrate, water, exercise, flex",
      "Booleans: loading, cooking, scanning, fridge, refreshing",
      "Image property: mealPhoto",
    ],
    cover: "",
    coverAlt: "Countly, an animated mascot",
    riveFile: "/animations/rive/countly.riv",
    riveStateMachine: "State Machine 1",
    riveArtboard: "Artboard 1",
    externalDemo: "/rive-preview/#countly",
    challenge:
      "Countly is the face of the app: alive while idle, reacting on cue, standing in for loading screens and celebrating daily habits — without the app juggling separate files.",
    approach: [
      "Idle (4 s) breathes, sways and blinks. Reactions — wave (3 s) and frustrated (2.5 s) — fire from triggers, play once and return to idle; they only start from idle so they never cut each other off.",
      "Four loading loops each sit behind a boolean: a coffin wake-up (6 s, loading), a cauldron stir (4 s, cooking — used for meal recommendations), a food scan (4 s, scanning) and a fridge with a bat (5 s, fridge). A mealPhoto image property puts the user's own photo into the scene. Turn the boolean off and he fades back to idle.",
      "Phase 2 added daily-habit one-shots — watering the plant (4 s), pull-up bar crunches (4.5 s) and a mirror flex (4.5 s) — and a second state machine, Bat Refresh, where Countly drops in as a bat, hovers while the list refreshes, then flies off.",
    ],
    process: [
      {
        title: "Sketch & shapes",
        text: "Countly is the face of the habit app — one character that must feel alive while idle, react on cue, cover loading screens and celebrate daily habits.",
      },
      {
        title: "Rig",
        text: "Idle breathing/sway/blink, reaction one-shots (wave, frustrated), four loading loops (coffin, cauldron, food scan, fridge bat) and Phase 2 habit moments (water, pull-ups, flex).",
      },
      {
        title: "State machine",
        text: "Two state machines in one file: State Machine 1 for the character (triggers + loading booleans + mealPhoto image binding) and Bat Refresh for the pull-to-refresh bat drop-in.",
      },
      {
        title: "Result",
        text: "A single .riv the app drives through data binding — no juggling separate files. Live here and at /rive-preview/#countly.",
      },
    ],
  },
  {
    slug: "fighter-select",
    title: "FighterLab: Choose Your Fighter",
    year: 2026,
    categories: ["Rive", "UI Motion", "Character"],
    summary:
      "The character select for a game I'm building, made fully in Rive. Hover a fighter and it reacts, pick one and its lobby opens, all running live in the browser.",
    role: "Game UI design, character animation, state machine",
    tools: ["Rive"],
    deliverables: [
      "Single .riv file, one state machine",
      "Three fighters: Blaze, Whisk, Venom",
      "Lobby with PLAY and Choose ur player",
      "UI sound effects on the web build",
    ],
    cover: "/assets/fighter-select-cover.jpg",
    coverAlt: "Choose your fighter screen with Blaze, Whisk and Venom",
    previewVideo: "/assets/fighter-select.mp4",
    heroVideo: "/assets/fighter-select.mp4",
    externalDemo: "https://timirna.github.io/fighter-select/",
    approach: [
      "Three fighter cards side by side. Each one reacts on hover: Blaze raises his hammer, Whisk and Venom draw their blades.",
      "Picking a fighter opens its lobby: name, level, a PLAY button and a way back to the select screen.",
      "One state machine runs both screens, and the view model reports hovers and the chosen fighter, so the web build can play a sound on each one.",
    ],
    gallery: [
      { src: "/assets/fighter-select-hover.jpg", alt: "Venom reacting on hover" },
      { src: "/assets/fighter-select-lobby.jpg", alt: "Whisk's lobby with PLAY and Choose ur player" },
      { src: "/assets/fighter-select-editor.jpg", alt: "The file running in the Rive editor with its state machine" },
    ],
  },
  {
    slug: "taskmint-card-packs",
    title: "TaskMint",
    client: "TaskMint",
    year: 2026,
    categories: ["Rive", "UI Motion", "3D"],
    summary:
      "Making a reward feel like a reward: a landing page, a card pack opening and a daily spin for a rewards platform.",
    role: "Landing page, card game UI, animation",
    tools: ["Rive", "Blender"],
    deliverables: ["Landing page", "Card pack opening and album", "Daily spin"],
    cover: "/assets/taskmint-cover.jpg",
    coverAlt: "A sealed TaskMint card pack with collectible cards on both sides",
    previewVideo: "/assets/taskmint-film.mp4",
    heroVideo: "/assets/taskmint-film.mp4",
    approach: [
      "The phone in the hero looked blurry on desktop. A tiny rotation made the browser soften the text, so I removed the tilt and the screen became sharp.",
      "The pack was hard to use on phones. Swiping on it blocked the page scroll, and it flashed when the address bar moved. I fixed both and put the button right under the pack.",
      "The pack was too tall on desktop. Now it measures the free space and always fits in the window.",
      "The first card reveals were too busy. I made them calmer and gave each rarity its own light.",
      "Tested on phone scrolling, small laptop widths and long translations, over several feedback rounds.",
    ],
    gallery: [
      { src: "/assets/taskmint-website.jpg", alt: "The landing page on desktop with the pack opening on a phone" },
      { src: "/assets/taskmint-mobile.jpg", alt: "Mobile screens" },
      { src: "/assets/taskmint-album.jpg", alt: "The card album" },
      { src: "/assets/taskmint-spin.jpg", alt: "The daily spin" },
    ],
  },
  {
    slug: "aria-teacher-rig",
    title: "Aria Teacher Rig",
    categories: ["Rive", "Character"],
    summary: "A Rive teacher character with seven expressions and a speaking toggle, driven by one state machine.",
    cover: "",
    coverAlt: "Aria, an animated teacher character",
    riveFile: "/animations/rive/aria.riv",
    riveStateMachine: "Aria",
    externalDemo: "/rive-preview/#aria",
    process: [
      {
        title: "Sketch & shapes",
        text: "Aria is a teacher character built for expression-led interaction — calm, clear silhouettes that read at small UI sizes.",
      },
      {
        title: "Rig",
        text: "Rigged in Rive for face and body motion that can switch between teaching moods without swapping files.",
      },
      {
        title: "State machine",
        text: "One Aria state machine with seven expressions and a speaking toggle the host app can drive.",
      },
      {
        title: "Result",
        text: "A single .riv for the live teacher demo — try it on this page or at /rive-preview/#aria.",
      },
    ],
  },
  {
    slug: "inovetix-showreel",
    title: "Inovetix Showreel",
    client: "Inovetix",
    year: 2026,
    categories: ["2D Motion", "Video"],
    summary:
      "A 48-second company showreel for Inovetix: from an idea to a launched product, told through the apps, websites and brands the team has built.",
    services: ["Company showreel", "Motion design"],
    cover: "/assets/inovetix-showreel.jpg",
    coverAlt: "The Inovetix logo on a dark red and violet background",
    previewVideo: "/assets/inovetix-showreel.mp4",
    heroVideo: "/assets/inovetix-showreel.mp4",
    approach: [
      "It opens on the logo, then pulls the work in around a simple line: you bring an idea, we make it real.",
      "A fast service wheel runs from AI agents and copilots to mobile apps, branding and DevOps. Each stop brings up a piece of real work.",
      "Phones and laptops turn in 3D before everything folds into one wall of projects and lands back on the Inovetix logo.",
    ],
  },
  {
    slug: "3d-desk-setup",
    title: "Desk Setup",
    year: 2026,
    categories: ["3D"],
    summary:
      "A 3D desk loop made in Blender: a tablet running an AI assistant, with its task list and team cards floating out of the screen into the room.",
    services: ["3D product scene", "Animation loop"],
    tools: ["Blender"],
    cover: "/assets/3d-desk-final.jpg",
    coverAlt: "A tablet with an AI assistant chat on a blue desk mat, with a plant, notebook and coffee",
    previewVideo: "/assets/3d-desk-setup.mp4",
    heroVideo: "/assets/3d-desk-setup.mp4",
    approach: [
      "A product shot without a product photo: the interface is the hero, and the desk around it says who uses it.",
      "The chat, the task list and the team cards lift off the screen so each part of the app reads on its own.",
      "Soft light, a clay-white set and one blue keep it calm enough to sit behind a headline on a landing page.",
    ],
    gallery: [
      { src: "/assets/3d-desk-final.jpg", alt: "Final render" },
      { src: "/assets/3d-desk-clay.jpg", alt: "Clay render" },
    ],
  },
  {
    slug: "3d-low-poly-island",
    title: "Low-Poly Island",
    year: 2026,
    categories: ["3D"],
    summary:
      "A low-poly island built and lit in Blender: a cabin on a hill, a waterfall, bridges and a boat, made as a looping tilt-shift scene.",
    services: ["3D illustration", "Animation loop"],
    tools: ["Blender"],
    cover: "/assets/3d-island-cover.jpg",
    coverAlt: "A low-poly island with a red cabin, waterfall and bridges on bright blue water",
    previewVideo: "/assets/3d-low-poly-island.mp4",
    heroVideo: "/assets/3d-low-poly-island.mp4",
    approach: [
      "Every piece is simple geometry, so the scene stays light and the shapes read at a glance.",
      "Layered terraces lead the eye up from the water and the waterfall to the lit cabin at the top.",
      "A shallow depth of field turns it into a miniature, and the clay and wireframe passes show how it was built.",
    ],
    gallery: [
      { src: "/assets/3d-island-final.jpg", alt: "Final render" },
      { src: "/assets/3d-island-clay.jpg", alt: "Clay render" },
      { src: "/assets/3d-island-wire.jpg", alt: "Wireframe" },
      { src: "/assets/3d-island-breakdown.jpg", alt: "Breakdown: final, clay and wireframe" },
    ],
  },
  {
    slug: "sohopay-launch-films",
    title: "SohoPay",
    client: "SohoPay",
    year: 2026,
    categories: ["2D Motion", "Video"],
    summary:
      "Agents can do the work, but they can't pay for it. Ten films for SohoPay, the payments layer built for AI agents — explainers, launch films, a product film, brand films and a story cut.",
    services: ["Explainer", "Launch film", "Product film", "Brand film"],
    tools: ["After Effects", "Premiere Pro"],
    deliverables: ["10 films", "1920×1080"],
    cover: "/assets/sohopay-launch.jpg",
    coverAlt: "SohoPay launch film frame",
    backdrop: "/assets/sohopay-link-film.jpg",
    previewVideo: "/assets/sohopay-launch.mp4",
    heroVideo: "/assets/sohopay-launch.mp4",
  },
  {
    slug: "cuelize-app-launch",
    title: "Cuelize",
    client: "Cuelize (Inovetix)",
    year: 2026,
    categories: ["2D Motion", "UI Motion", "Video"],
    summary:
      "Your words, in front of you. Five videos for Cuelize, a teleprompter app — a promo film and two App Store launch spots, each in landscape and portrait.",
    services: ["App promo", "Launch reel", "UI motion"],
    tools: ["After Effects", "Remotion"],
    deliverables: ["5 videos", "1920×1080 and 1080×1920"],
    cover: "/assets/cuelize-every-tool-16x9.jpg",
    coverAlt: "Cuelize launch spot: Forgetting your lines? on red",
    backdrop: "/assets/cuelize-promo.jpg",
    previewVideo: "/assets/cuelize-every-tool-16x9.mp4",
    heroVideo: "/assets/cuelize-promo.mp4",
  },
  {
    slug: "aura-saas-explainer",
    title: "Aura — SaaS Explainer",
    client: "Aura",
    categories: ["2D Motion", "Video"],
    summary:
      "Product explainer for Aura (English version) — turning the platform's value into a clear, engaging story from script to screen.",
    services: ["Explainer video", "2D motion"],
    cover: "/assets/aura-explainer.jpg",
    coverAlt: "Aura explainer frame: a web form notification card on a violet grid",
    previewVideo: "/assets/aura-explainer.mp4",
    heroVideo: "/assets/aura-explainer.mp4",
  },
  {
    slug: "gora-blockchain-explainer",
    title: "Gora — Blockchain Oracle Explainer",
    client: "Gora",
    categories: ["2D Motion", "Video"],
    summary:
      "A 2D explainer for Gora, the next-generation blockchain oracle — script-to-screen storytelling that turns a complex Web3 product into a clear narrative.",
    services: ["Explainer video", "2D motion"],
    cover: "/assets/gora-explainer.jpg",
    coverAlt: "Gora logo glowing over a green network scene",
    previewVideo: "/assets/gora-explainer.mp4",
    heroVideo: "/assets/gora-explainer.mp4",
    gallery: [
      { src: "/assets/ext/dr-11339073-original-0ec9f9b979f0fffe31f9756bab030b65.gif", alt: "Gora brand animation" },
    ],
  },
  {
    slug: "intraface-globe-hero",
    title: "Intraface Studio — Globe Hero",
    client: "Intraface Studio",
    year: 2026,
    categories: ["Lottie", "UI Motion"],
    summary:
      "A wireframe globe that turns slowly behind the “Architecture in Motion” hero of Intraface Studio's website — a lightweight Lottie loop, shown here in the live page layout.",
    services: ["Lottie animation", "Website hero motion"],
    cover: "/assets/intraface-globe-hero.jpg",
    coverAlt: "Intraface Studio website hero with a white wireframe globe on black",
    previewVideo: "/assets/intraface-globe-hero.mp4",
    heroVideo: "/assets/intraface-globe-hero.mp4",
  },
  {
    slug: "orbis-nft",
    title: "Orbis.Nft Landing Page",
    year: 2026,
    categories: ["UI Motion", "Video"],
    summary:
      "A cinematic landing page for a concept NFT collection: full-screen video hero, liquid-glass navigation, collection cards with rarity scores and a looping call to action. Designed and built in React and Tailwind.",
    role: "Design, front-end build, video",
    tools: ["React", "Tailwind CSS", "Vite"],
    deliverables: ["Live responsive site", "Six self-hosted, web-compressed videos"],
    cover: "/assets/orbis-nft.jpg",
    coverAlt: "Orbis.Nft hero: an astronaut on an alien planet behind the headline Beyond Earth",
    previewVideo: "/assets/orbis-nft.mp4",
    externalDemo: "/orbis-nft/",
    challenge: "Make a concept NFT drop feel cinematic and premium while still loading fast on a phone.",
    approach: [
      "Every section is built around a looping video, with type and glass panels layered on top so the page feels like a film rather than a template.",
      "The six source videos were 70 MB; re-encoded for the web they are 5.6 MB in total, served from the same site with no external CDN.",
    ],
  },
  {
    slug: "interactive-micro-animations",
    title: "Interactive Micro Animations",
    categories: ["Lottie", "UI Motion"],
    summary:
      "A set of interactive Lottie micro-animations — staged onboarding and product motion delivered as lightweight, web-ready files.",
    services: ["UI motion", "Lottie export"],
    cover: "/assets/stage-3.jpg",
    coverAlt: "Onboarding micro-animation, stage three",
    previewVideo: "/assets/stage-3.mp4",
    heroVideo: "/assets/stage-1.mp4",
    gallery: [2, 3, 4, 5].map((n) => ({
      type: "video" as const,
      src: `/assets/stage-${n}.mp4`,
      poster: `/assets/stage-${n}.jpg`,
      alt: `Onboarding stage ${n}`,
    })),
  },
  {
    slug: "interactive-lottie-character",
    title: "Interactive Lottie Character",
    categories: ["Lottie", "Character"],
    summary:
      "A Lottie character set — idle, walk, hand wave, head movement, tail shake and blush — plus animated app screens. Real production files, playing live.",
    services: ["Character animation", "Lottie export"],
    cover: "",
    coverAlt: "Lottie character waving",
    lottieFiles: [
      "/animations/lottie/hand-wave.json",
      "/animations/lottie/idle.json",
      "/animations/lottie/walk.json",
      "/animations/lottie/head-movement.json",
      "/animations/lottie/shake-tail.json",
      "/animations/lottie/annoyed-blush.json",
      "/animations/lottie/alarm-screen.json",
      "/animations/lottie/home-screen.json",
      "/animations/lottie/analytics-screen.json",
    ],
  },
  {
    slug: "ask-rosie-hero",
    title: "Ask Rosie Hero Animation",
    client: "Ask Rosie",
    categories: ["UI Motion", "2D Motion"],
    summary: "Hero section animation for Ask Rosie Visual — smooth, attention-grabbing motion for the website's opening view.",
    cover: "/assets/ext/dr-21729180-still-1f816328dc30cd7ea2389d173f23e999.png",
    coverAlt: "Ask Rosie website hero",
    previewVideo: "/assets/ext/dr-21729180-large-a4feaaf401ae32b3789d09194bba6050.mp4",
    heroVideo: "/assets/ext/dr-21729180-large-a4feaaf401ae32b3789d09194bba6050.mp4",
  },
  {
    slug: "trace-saas-explainer",
    title: "TRACE — SaaS Explainer",
    client: "TRACE",
    categories: ["2D Motion", "Video"],
    summary: "A SaaS product explainer designed, animated and delivered in HD.",
    cover: "/assets/trace.jpg",
    coverAlt: "Floating dashboard panels with charts",
    previewVideo: "/assets/trace.mp4",
    heroVideo: "/assets/trace.mp4",
  },
  {
    slug: "unicorn-logo-wink",
    title: "Unicorn Logo Wink",
    categories: ["Lottie"],
    summary:
      "A soft wink, a wider smile and a small bashful nod before resetting — a charming logo moment in about 1.5 seconds, delivered as Lottie.",
    cover: "",
    coverAlt: "Unicorn logo winking",
    lottieFiles: ["/animations/lottie/unicorn-wink.json"],
  },
  {
    slug: "logo-lottie-app-web",
    title: "Logo Lottie for App & Web",
    categories: ["Lottie"],
    summary: "Logo animations delivered as Lottie for app and web — crisp motion at any size.",
    cover: "/assets/ext/dr-21761532-original-854c42236bb6d18807cdc64dbc4c9024.jpg",
    coverAlt: "Logo animation still",
    previewVideo: "/assets/ext/dr-21761533-large-5b47d3d97681e04f3ee060d9e1708d35.mp4",
    heroVideo: "/assets/ext/dr-21761533-large-5b47d3d97681e04f3ee060d9e1708d35.mp4",
    gallery: [
      {
        type: "video",
        src: "/assets/ext/dr-21761534-large-3dc93779373a7e5a84282ee0091b2186.mp4",
        alt: "Second logo animation",
      },
    ],
  },
  {
    slug: "logos-to-life-lottie",
    title: "Bringing Logos to Life",
    categories: ["Lottie"],
    summary: "Logo animations built in Lottie — lightweight, crisp motion that brings brand marks to life on web and app.",
    cover: "/assets/ext/dr-21697050-still-a14249c1a6e3f17dc2994888637ce3f0.png",
    coverAlt: "Logo animation collection still",
    previewVideo: "/assets/ext/dr-21697050-original-a7986f4449f322c59e3ba93bc79a3043.mp4",
    heroVideo: "/assets/ext/dr-21697050-original-a7986f4449f322c59e3ba93bc79a3043.mp4",
  },
  {
    slug: "app-splash-screens",
    title: "App Splash Screens",
    categories: ["Lottie", "UI Motion"],
    summary: "Lottie splash screen animations for mobile apps — fast, branded first impressions.",
    cover: "/assets/ext/dr-21729440-still-c9b3be6312d16226f7f0cec9528f1c73.png",
    coverAlt: "App splash screen still",
    previewVideo: "/assets/ext/dr-21729462-large-ea28925a506dd149dfa98a0362bddf6d.mp4",
    heroVideo: "/assets/ext/dr-21729462-large-ea28925a506dd149dfa98a0362bddf6d.mp4",
    gallery: [
      {
        type: "video",
        src: "/assets/ext/dr-21729463-large-642ab8cbad2fe3be17cddbba8a177040.mp4",
        alt: "Second splash screen",
      },
      {
        type: "video",
        src: "/assets/ext/fv-9fc666d4-final-splash-screen-2-3.mp4",
        poster: "/assets/ext/fv-9fc666d4-final-splash-screen-2-3-poster.jpg",
        alt: "Client splash screen",
      },
      {
        type: "video",
        src: "/assets/ext/fv-6fe26400-original-b00c3683fca9990752dd3ae2ac10548f.mp4",
        poster: "/assets/ext/fv-6fe26400-original-b00c3683fca9990752dd3ae2ac10548f-poster.jpg",
        alt: "Geological hazard platform splash screen",
      },
    ],
  },
  {
    slug: "blender-3d-roll-lottie",
    title: "Blender 3D Roll in Lottie",
    categories: ["Lottie"],
    summary: "A Blender-made 3D roll exported to Lottie — real 3D depth with Lottie's lightweight delivery for web and app.",
    tools: ["Blender", "After Effects", "Lottie"],
    cover: "/assets/ext/dr-21761569-original-79dc1930ffb141f55ab181a1847596f5.jpg",
    coverAlt: "3D rolling object still",
    previewVideo: "/assets/ext/dr-21761570-large-df5f955563b3427e3bdf7ffd557bd0a2.mp4",
    heroVideo: "/assets/ext/dr-21761570-large-df5f955563b3427e3bdf7ffd557bd0a2.mp4",
  },
  {
    slug: "ux-interactive-motion",
    title: "UX Interactive Motion",
    categories: ["UI Motion"],
    summary: "Interface responses that guide and delight users.",
    cover: "/assets/ext/dr-21761572-original-5835d00e0c12adda76e35568ec62abb4.webp",
    coverAlt: "Interactive UI motion",
    gallery: [{ src: "/assets/ext/dr-21761571-original-2f89e8afd40fbe4d850d28cf5dbf3c5e.jpg", alt: "UI motion still" }],
  },
  {
    slug: "sports-app-characters",
    title: "Sports App Characters",
    categories: ["Lottie", "Character"],
    summary: "Lottie character animation for a sports and fitness app splash screen — each character designed, then animated.",
    cover: "/assets/ext/fv-29eb9d5e-comp-54.webp",
    coverAlt: "Sports characters animation",
    gallery: [
      { src: "/assets/ext/fv-29eb9d5e-football-3.gif", alt: "Football character" },
      { src: "/assets/ext/fv-29eb9d5e-busket-ball.gif", alt: "Basketball character" },
      { src: "/assets/ext/fv-29eb9d5e-tennis.gif", alt: "Tennis character" },
    ],
  },
  {
    slug: "lottie-character-design",
    title: "Lottie Character Design",
    categories: ["Lottie", "Character"],
    summary:
      "A custom character designed and animated for Lottie — clean vector assets, rigging and multiple smooth animations while keeping the file light.",
    cover: "/assets/ext/fv-c8d4a378-3d-camera-square-animation-hd-6.webp",
    coverAlt: "Character animation preview",
    heroVideo: "/assets/ext/fv-050a03f4-3d-camera-square-animation-hd-6.mp4",
    gallery: [
      {
        type: "video",
        src: "/assets/ext/fv-c8d4a378-character-animation-in-after-effect-preview-1.mp4",
        poster: "/assets/ext/fv-c8d4a378-character-animation-in-after-effect-preview-1-poster.jpg",
        alt: "Character animation in After Effects",
      },
      { src: "/assets/ext/fv-c8d4a378-flyaway-rig.webp", alt: "Character rig" },
    ],
  },
  {
    slug: "spoon-micro-animation",
    title: "Spoon Micro-Animation",
    categories: ["Lottie", "UI Motion"],
    summary: "A Lottie & web micro-animation for a client product, delivered through Fiverr.",
    cover: "/assets/ext/fv-8e1166ae-only-spoon-move-poster.jpg",
    coverAlt: "Spoon animation",
    previewVideo: "/assets/ext/fv-8e1166ae-only-spoon-move.mp4",
    heroVideo: "/assets/ext/fv-8e1166ae-only-spoon-move.mp4",
  },
  {
    slug: "jamin-k-hero",
    title: "Jamin K. Website Hero",
    categories: ["Lottie", "UI Motion"],
    summary: "Lottie animation for a website hero section, designed to capture attention with smooth, lightweight motion.",
    cover: "/assets/ext/fv-1b0b50fd-lil-bit-faster-poster.png",
    coverAlt: "Website hero animation",
    previewVideo: "/assets/ext/fv-1b0b50fd-lil-bit-faster.mp4",
    heroVideo: "/assets/ext/fv-1b0b50fd-lil-bit-faster.mp4",
  },
  {
    slug: "bfour-real-estate-promo",
    title: "Bfour Real Estate Promo",
    client: "Bfour",
    categories: ["Video"],
    summary:
      "Promo film for Bfour's Jolshiri projects — drone footage edited with title animations, pacing and a branded end card.",
    services: ["Video editing", "Title animation"],
    cover: "/assets/bfour-promo.jpg",
    coverAlt: "Aerial view of the Bfour development",
    previewVideo: "/assets/bfour-promo.mp4",
    heroVideo: "/assets/bfour-promo.mp4",
  },
  {
    slug: "istanbul-travel-reel",
    title: "Istanbul Travel Reel",
    categories: ["Video"],
    summary: "A fast-cut vertical travel reel — punchy transitions, beat-synced edits and colour grading for full-screen mobile.",
    cover: "/assets/istanbul-reel.jpg",
    coverAlt: "Istanbul skyline",
    previewVideo: "/assets/istanbul-reel.mp4",
    heroVideo: "/assets/istanbul-reel.mp4",
  },
  {
    slug: "sucuk-food-short",
    title: "Sucuk Food Short",
    categories: ["Video"],
    summary: "A vertical food short for social — appetite-driving close-ups, snappy pacing and clean captions.",
    cover: "/assets/sucuk-short.jpg",
    coverAlt: "Sucuk close-up",
    previewVideo: "/assets/sucuk-short.mp4",
    heroVideo: "/assets/sucuk-short.mp4",
  },

  // ---- Live character demos (also in the Playground) ----
  // ---- Seeded from the brief: media and facts still to confirm ----
  {
    slug: "reportability",
    title: "Reportability",
    categories: ["Lottie", "2D Motion"],
    summary: "SaaS process explainer in Lottie and 2D motion.",
    cover: "", // TODO: add approved artwork and deliverables
    coverAlt: "Reportability explainer",
    status: "in-progress",
  },
  {
    slug: "sports-app-fox-mascot",
    title: "Sports App Fox Mascot",
    categories: ["Character", "Lottie"],
    summary: "Character animation for a sports app fox mascot, delivered as Lottie.",
    cover: "", // TODO: confirm final approved visuals and permission to show
    coverAlt: "Fox mascot",
    status: "in-progress",
  },
  {
    slug: "radar-gift-card",
    title: "Radar Gift Card",
    categories: ["Lottie", "UI Motion"],
    summary: "Interactive logo hover animations in Lottie.",
    cover: "", // TODO: add Lottie files or a recording
    coverAlt: "Radar gift card logo",
    status: "in-progress",
  },
  {
    slug: "kiosk-avatar",
    title: "Kiosk Avatar",
    categories: ["Rive", "Character"],
    summary: "A Rive character with expressions and a lip-sync state machine for a kiosk.",
    cover: "", // TODO: add the .riv file and confirm state machine/input names
    coverAlt: "Kiosk avatar character",
    status: "in-progress",
  },
  {
    slug: "cyclist-animation",
    title: "Cyclist Animation",
    categories: ["Rive", "UI Motion"],
    summary: "Interactive Rive cyclist states for a fitness interface.",
    cover: "", // TODO: add the .riv file
    coverAlt: "Cyclist character",
    status: "in-progress",
  },
  {
    slug: "book-reveal",
    title: "Book Reveal",
    categories: ["Video", "2D Motion"],
    summary: "A 3D-style book reveal animation.",
    cover: "", // TODO: add the render and poster
    coverAlt: "Book reveal",
    status: "in-progress",
  },
];

/** Only the best work is published. Everything else stays in allProjects, unlisted and unbuilt. */
const published = [
  "silver-tabby-cat",
  "koala-sleep-tracker",
  "stretching-cat",
  "countly-character",
  "fighter-select",
  "taskmint-card-packs",
  "zeiziq-bird",
  "aria-teacher-rig",
  "inovetix-showreel",
  "3d-desk-setup",
  "3d-low-poly-island",
  "sohopay-launch-films",
  "cuelize-app-launch",
  "aura-saas-explainer",
  "orbis-nft",
  "gora-blockchain-explainer",
  "trace-saas-explainer",
  "intraface-globe-hero",
  "interactive-lottie-character",
];

export const projects: Project[] = published.map((s) => allProjects.find((p) => p.slug === s)).filter((p): p is Project => !!p);

/** The SohoPay films, shown as their own row and on the SohoPay page. */
export type Film = { title: string; kind: string; duration: string; blurb: string; src: string; poster: string };

export const sohopayFilms: Film[] = [
  { title: "Launch Film", kind: "Launch", duration: "0:48", src: "/assets/sohopay-launch.mp4", poster: "/assets/sohopay-launch.jpg",
    blurb: "Opens on the problem — agents can do the work but can't pay for it — then shows how SohoPay clears the blocked payment." },
  { title: "How SohoPay Works", kind: "Explainer", duration: "1:20", src: "/assets/sohopay-howitworks.mp4", poster: "/assets/sohopay-howitworks.jpg",
    blurb: "The full product explainer: a step-by-step walk through the flow, built for the website and sales calls." },
  { title: "Sign Up & Pay", kind: "Explainer", duration: "0:47", src: "/assets/sohopay-signup.mp4", poster: "/assets/sohopay-signup.jpg",
    blurb: "The onboarding story: sign up with just a phone number, a quick ID check, $100 of starter purchasing power — then agents paying for APIs and paying each other instantly." },
  { title: "Your Agent's Credit Line", kind: "Explainer", duration: "0:51", src: "/assets/sohopay-credit-line.mp4", poster: "/assets/sohopay-credit-line.jpg",
    blurb: "A dark, green-lit walkthrough: create an agent with just your phone, add a card, and it gets its own credit line — then behind the scenes every payment goes request, authorize, settle, on-chain." },
  { title: "Presenter Explainer", kind: "Explainer", duration: "1:17", src: "/inovetix-reel/videos/SohoPay_Explainer_Claude_Reference_v11.mp4", poster: "/assets/sohopay-explainer-v11.jpg",
    blurb: "A presenter-led cut of the explainer: a founder on camera, with animated product UI and titles carrying the walkthrough." },
  { title: "Good to Buy", kind: "Launch", duration: "0:30", src: "/inovetix-reel/videos/SohoPay_Film_Link_Reference_v06h.mp4", poster: "/assets/sohopay-link-film.jpg",
    blurb: "A cinematic lifestyle film in the “green means go” spirit — calm rooms, green doors opening, payments that simply go through." },
  { title: "Brand Film — Agent Prompt", kind: "Brand", duration: "0:47", src: "/inovetix-reel/videos/SohoPay_Brand_Film_v8.mp4", poster: "/assets/sohopay-brand-v8.jpg",
    blurb: "A dark, green-lit brand piece built around the agent prompt: one request, and SohoPay handles the payment behind it." },
  { title: "Story", kind: "Story", duration: "0:37", src: "/inovetix-reel/videos/SohoPay_Story_v7.mp4", poster: "/assets/sohopay-story.jpg",
    blurb: "A short typographic intro that builds the pixel mascot and introduces SohoPay — made for social and the top of the site." },
  { title: "Agents", kind: "Product film", duration: "0:22", src: "/assets/sohopay-agents.mp4", poster: "/assets/sohopay-agents.jpg",
    blurb: "Live footage of real businesses with chat-style UI motion layered on top, showing agents placing orders on their own." },
  { title: "Brand Film", kind: "Brand", duration: "0:58", src: "/assets/sohopay-brand.mp4", poster: "/assets/sohopay-brand.jpg",
    blurb: "A slower, typographic piece with ambient green light that sets the tone for the brand." },
];

/** The five Cuelize videos, shown on the Cuelize page. */
export const cuelizeFilms: Film[] = [
  { title: "Promo Film", kind: "Promo", duration: "0:36", src: "/assets/cuelize-promo.mp4", poster: "/assets/cuelize-promo.jpg",
    blurb: "The full story: writing the script, the teleprompter settings, recording on camera, and sharing to YouTube, Reels and TikTok." },
  { title: "Every Tool, Live", kind: "Launch · 16:9", duration: "0:25", src: "/assets/cuelize-every-tool-16x9.mp4", poster: "/assets/cuelize-every-tool-16x9.jpg",
    blurb: "“Forgetting your lines? Just read.” Real app screens on 3D phones show each tool working live." },
  { title: "Every Tool, Live — Portrait", kind: "Launch · 9:16", duration: "0:25", src: "/assets/cuelize-every-tool-9x16.mp4", poster: "/assets/cuelize-every-tool-9x16.jpg",
    blurb: "The same red launch spot, recomposed for Reels, Shorts and TikTok." },
  { title: "Write. Read. Record.", kind: "Launch · 16:9", duration: "0:21", src: "/assets/cuelize-write-read-record-16x9.mp4", poster: "/assets/cuelize-write-read-record-16x9.jpg",
    blurb: "A soft lavender spot with floating phones and a creator on camera — the whole app in three words." },
  { title: "Write. Read. Record. — Portrait", kind: "Launch · 9:16", duration: "0:21", src: "/assets/cuelize-write-read-record-9x16.mp4", poster: "/assets/cuelize-write-read-record-9x16.jpg",
    blurb: "The lavender spot in portrait, ending on the App Store badge." },
];

export const categories: Category[] = ["Rive", "Lottie", "UI Motion", "2D Motion", "Character", "Video"];

export const getProject = (slug: string) => projects.find((p) => p.slug === slug);

/** Homepage rows (Netflix-style). */
export const homeRows: { title: string; note?: string; slugs: string[] }[] = [
  { title: "Live characters", note: "Interactive Rive — they react", slugs: ["silver-tabby-cat", "countly-character", "zeiziq-bird", "aria-teacher-rig", "koala-sleep-tracker"] },
  { title: "Explainers & product films", slugs: ["sohopay-launch-films", "cuelize-app-launch", "aura-saas-explainer", "gora-blockchain-explainer", "trace-saas-explainer", "ask-rosie-hero"] },
  { title: "Lottie & UI motion", slugs: ["intraface-globe-hero", "interactive-lottie-character", "interactive-micro-animations", "app-splash-screens", "jamin-k-hero", "spoon-micro-animation", "ux-interactive-motion", "sports-app-characters", "lottie-character-design"] },
  { title: "Logo animation", slugs: ["unicorn-logo-wink", "logo-lottie-app-web", "logos-to-life-lottie", "blender-3d-roll-lottie"] },
];

export const topPicks = ["sohopay-launch-films", "cuelize-app-launch", "silver-tabby-cat", "countly-character", "koala-sleep-tracker", "aura-saas-explainer", "zeiziq-bird", "gora-blockchain-explainer", "interactive-micro-animations", "aria-teacher-rig"];

export const projectsBySlugs = (slugs: string[]) => slugs.map((s) => getProject(s)).filter((p): p is Project => !!p);
