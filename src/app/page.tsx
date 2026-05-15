import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";
import { SpacetimeFabric } from "@/components/ui/SpacetimeFabric";

export default function Home() {
  return (
    <>
      {/* Fixed canvas background — z-0, behind everything */}
      <SpacetimeFabric />
      <main className="relative z-10 flex min-h-screen flex-col w-full overflow-hidden">
        <Hero />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Achievements />
        <Contact />
      </main>
    </>
  );
}
