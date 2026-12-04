import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Collection } from "./components/Collection";
import { CTA } from "./components/CTA";

export default function App() {
  return (
    <main className="bg-[#010828] text-cream">
      <Hero />
      <About />
      <Collection />
      <CTA />
      {/* Texture overlay */}
      <div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-50 opacity-60 mix-blend-lighten"
        style={{ backgroundImage: `url(${import.meta.env.BASE_URL}texture.png)`, backgroundSize: "cover" }}
      />
    </main>
  );
}
