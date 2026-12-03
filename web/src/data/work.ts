import type { Project } from "@/types/project";
import { asset } from "@/lib/base";
import { getProject, projects } from "@/data/projects";

/** Filter groups for the work grid. */
export const workGroups = ["Rive", "Lottie", "Explainers", "Logo"] as const;
export type WorkGroup = (typeof workGroups)[number];

export const groupColor: Record<WorkGroup, string> = {
  Rive: "#8b85ff",
  Lottie: "#34d399",
  Explainers: "#f59e0b",
  Logo: "#f472b6",
};

const logoSlugs = new Set(["unicorn-logo-wink", "logo-lottie-app-web", "logos-to-life-lottie", "blender-3d-roll-lottie"]);

export function workGroup(p: Project): WorkGroup {
  if (logoSlugs.has(p.slug)) return "Logo";
  if (p.categories.includes("Rive")) return "Rive";
  if (p.categories.includes("Video") || p.categories.includes("2D Motion")) return "Explainers";
  return "Lottie";
}

/** Published projects, in the same order as the homepage rows. */
export const gridProjects: Project[] = (() => {
  const order = ["Rive", "Explainers", "Lottie", "Logo"] as const;
  return projects
    .filter((p) => p.status !== "in-progress")
    .filter((p) => p.cover || p.riveFile || p.lottieFiles?.length)
    .map((p, i) => ({ p, i }))
    .sort((a, b) => order.indexOf(workGroup(a.p) as (typeof order)[number]) - order.indexOf(workGroup(b.p) as (typeof order)[number]) || a.i - b.i)
    .map((x) => x.p);
})();

export const showreel = {
  loop: () => asset("/reel/showreel-loop.mp4"),
  full: () => asset("/reel/showreel.mp4"),
  poster: () => asset("/reel/showreel-poster.jpg"),
  /** Cut from the films already on this site. */
  credits: "Aura · Gora · TRACE · SohoPay · Cuelize · Rive characters",
};

export type CaseStudy = {
  slug: string;
  short: string;
  kind: string;
  brief: string;
  scope: string;
  tools: string[];
  stills: { src: string; caption: string }[];
};

/**
 * Case studies, in the order used for Previous / Next.
 * Only facts already on the site; "tools" for Aura, Gora and TRACE are TODO: confirm with Timir.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "sohopay-launch-films",
    short: "SohoPay",
    kind: "Launch & brand films",
    scope: "Explainer · Launch film · Product film · Brand film",
    tools: ["After Effects", "Premiere Pro"],
    brief:
      "Agents can do the work, but they can't pay for it. SohoPay is the payments layer built for AI agents, and it needed one clear story told in several voices: a launch film, a product explainer, a presenter cut, brand films and a short typographic story. Eight films in total, all in 1920×1080.",
    stills: [
      { src: "/stills/sohopay-1.jpg", caption: "Launch film — joining with a phone number" },
      { src: "/stills/sohopay-2.jpg", caption: "How SohoPay works — the product walkthrough" },
      { src: "/stills/sohopay-3.jpg", caption: "Brand film — sign-up on green light" },
      { src: "/stills/sohopay-4.jpg", caption: "Agents — USDC purchasing power controls" },
    ],
  },
  {
    slug: "aura-saas-explainer",
    short: "Aura",
    kind: "SaaS explainer",
    scope: "Explainer video · 2D motion",
    tools: ["After Effects"],
    brief:
      "A product explainer for Aura (English version): turning the platform's value into a clear, engaging story from script to screen. Dark UI and glowing panels keep a busy product easy to follow.",
    stills: [
      { src: "/stills/aura-1.jpg", caption: "Scene — product panels arrive" },
      { src: "/stills/aura-2.jpg", caption: "Scene — the workspace board" },
      { src: "/stills/aura-3.jpg", caption: "Scene — the assistant flow" },
      { src: "/stills/aura-4.jpg", caption: "Scene — the analytics dashboard" },
    ],
  },
  {
    slug: "gora-blockchain-explainer",
    short: "Gora",
    kind: "Blockchain oracle explainer",
    scope: "Explainer video · 2D motion",
    tools: ["After Effects"],
    brief:
      "A 2D explainer for Gora, the next-generation blockchain oracle. A complex Web3 product becomes a clear narrative: simple line icons, a restrained green-on-teal palette and one idea per scene, from script to screen.",
    stills: [
      { src: "/stills/gora-1.jpg", caption: "Scene — a signed document" },
      { src: "/stills/gora-2.jpg", caption: "Scene — data moving through the oracle" },
      { src: "/stills/gora-3.jpg", caption: "Scene — the node cluster" },
      { src: "/stills/gora-4.jpg", caption: "Scene — data documents on-chain" },
    ],
  },
  {
    slug: "trace-saas-explainer",
    short: "TRACE",
    kind: "SaaS explainer",
    scope: "Explainer video · 2D motion",
    tools: ["After Effects"],
    brief:
      "A SaaS product explainer for TRACE, designed, animated and delivered in HD. Floating dashboard panels, a stock-out alert and a four-step Detect → Analyze → Recommend → Act sequence carry the story.",
    stills: [
      { src: "/stills/trace-1.jpg", caption: "Opening — the brand burst" },
      { src: "/stills/trace-2.jpg", caption: "Scene — dashboards sliding in" },
      { src: "/stills/trace-3.jpg", caption: "Scene — a stock-out risk alert" },
      { src: "/stills/trace-4.jpg", caption: "Scene — Detect, Analyze, Recommend, Act" },
    ],
  },
];

export const caseStudyFor = (slug: string) => caseStudies.find((c) => c.slug === slug);

export function caseNav(slug: string) {
  const i = caseStudies.findIndex((c) => c.slug === slug);
  if (i < 0) return null;
  const n = caseStudies.length;
  const prev = caseStudies[(i - 1 + n) % n];
  const next = caseStudies[(i + 1) % n];
  return { index: i + 1, total: n, prev: { cs: prev, project: getProject(prev.slug)! }, next: { cs: next, project: getProject(next.slug)! } };
}
