import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { Achievements } from "@/components/sections/Achievements";
import { Contact } from "@/components/sections/Contact";
import { Navigation } from "@/components/Navigation";

export default function Home() {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navigation />
      <main id="main-content" tabIndex={-1} className="relative z-10 flex min-h-screen flex-col w-full">
        <Hero />
        <Projects />
        <Experience />
        <About />
        <Skills />
        <Achievements />
        <Contact />
      </main>
    </>
  );
}
