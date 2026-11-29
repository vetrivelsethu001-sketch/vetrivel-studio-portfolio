import { SiteNav } from "@/components/SiteNav";
import { ScrollProgress } from "@/components/ScrollProgress";
import { Hero } from "@/components/sections/Hero";
import { Identity } from "@/components/sections/Identity";
import { Craft } from "@/components/sections/Craft";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Skills } from "@/components/sections/Skills";
import { Journey } from "@/components/sections/Journey";
import { Contact } from "@/components/sections/Contact";
import { useSmoothScroll } from "@/hooks/useSmoothScroll";

export default function App() {
  useSmoothScroll();

  return (
    <>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-secondary focus:px-4 focus:py-2 focus:text-sm focus:text-foreground"
      >
        Skip to work
      </a>
      <ScrollProgress />
      <SiteNav />
      <main>
        <Hero />
        <Identity />
        <Craft />
        <Projects />
        <Experience />
        <Skills />
        <Journey />
        <Contact />
      </main>
    </>
  );
}
