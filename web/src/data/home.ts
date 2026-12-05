/** Home page content. Facts only from Fiverr (verified 2026-10-31) and the CV. */

export const selectedWork: { slug: string; tint: string; size: "wide" | "tall" | "third" }[] = [
  { slug: "sohopay-launch-films", tint: "var(--mint)", size: "wide" },
  { slug: "silver-tabby-cat", tint: "var(--lilac)", size: "tall" },
  { slug: "koala-sleep-tracker", tint: "var(--sky)", size: "third" },
  { slug: "cuelize-app-launch", tint: "var(--peach)", size: "third" },
  { slug: "countly-character", tint: "var(--sun)", size: "third" },
  { slug: "aura-saas-explainer", tint: "var(--lilac)", size: "wide" },
  { slug: "orbis-nft", tint: "var(--sky)", size: "tall" },
  { slug: "gora-blockchain-explainer", tint: "var(--mint)", size: "third" },
  { slug: "intraface-globe-hero", tint: "var(--peach)", size: "third" },
  { slug: "trace-saas-explainer", tint: "var(--sun)", size: "third" },
];

export const clients = ["SohoPay", "Cuelize", "Aura AI", "Gora Network", "TRACE", "Countly", "Inovetix", "Wicked Reports", "Intraface", "Ask Rosie"];

export const reviews = [
  {
    quote: "Timir is a true master at his craft. I appreciate his proactive communication and receptiveness to my meticulous project requirements. I got exactly what I was looking for.",
    who: "rhamilton77",
    where: "United States",
  },
  {
    quote: "Great to work with, returned way faster than expected, great animations, and we are already working together on a bigger project. Super trustworthy.",
    who: "newdevonthebloc",
    where: "United States",
  },
  {
    quote: "Timir did an incredible job. He’s very proactive and always attentive. He has incredible talent, followed our suggestions, and met all deadlines. Thank you for showcasing Trace in a video.",
    who: "ingridcgarcia",
    where: "Venezuela",
  },
  {
    quote: "Second time working with Timir, and very happy again! He took my feedback on board and refined the animation until the timing felt right. The result looks clean and smooth.",
    who: "hermermike",
    where: "Germany",
  },
  {
    quote: "I had a great experience working with him on Lottie animations. He’s patient, creative, and very easy to work with. He understands what needs to be done, communicates clearly, and gets the job finished on time.",
    who: "chansoe",
    where: "Thailand",
  },
  {
    quote: "Timir did another amazing job with the Lottie animations for my website. The animations came out clean, smooth, and professional. Great communication, fast responses, and very easy to work with.",
    who: "mrengineez",
    where: "Guyana",
  },
];

export const plans = [
  {
    name: "Lottie animation",
    from: "$15",
    blurb: "Loaders, icons, onboarding and hero animations.",
    points: ["Clean, small .json files", "iOS, Android, web, Webflow and Framer", "Illustrated scenes from $250"],
    cta: { label: "Order on Fiverr", href: "https://www.fiverr.com/timir69/do-text-aniamtion-character-aniamtion-2d-explainer-video" },
    tint: "var(--mint)",
  },
  {
    name: "Rive mascot",
    from: "$300",
    featured: true,
    blurb: "A custom character your product can drive in real time.",
    points: ["Character design to match your brand", "Bone rig and one clear state machine", "Inputs for moods, reactions and gaze", "One lightweight .riv file and handoff notes"],
    cta: { label: "Hire me for a mascot", href: "https://dribbble.com/timir69/services" },
    tint: "var(--lilac)",
  },
  {
    name: "Product & explainer video",
    from: "$195",
    blurb: "Launch videos built from your real product screens.",
    points: ["Script help and storyboard", "Music and sound design", "60–90 s launch pack from $850"],
    cta: { label: "Order on Fiverr", href: "https://www.fiverr.com/timir69/create-saas-motion-graphics-ui-animation-and-product-videos-for-ai-startups" },
    tint: "var(--sun)",
  },
];

export const steps = [
  { n: "01", title: "Brief", text: "You send the product, the goal and any art you have. I reply with a fixed quote and timeline." },
  { n: "02", title: "Style frames", text: "Key poses or frames first, so we agree on the look before anything moves." },
  { n: "03", title: "Animate", text: "Rig, animate and wire the state machine. You review a live preview link, not a screen recording." },
  { n: "04", title: "Handoff", text: "Small .riv, .json or MP4 files plus notes on every input, so your developers ship it the same day." },
];
