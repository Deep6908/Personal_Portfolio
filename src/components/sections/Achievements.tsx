import { profile } from "@/content/portfolio";
import { SectionHeading } from "../ui/SectionHeading";

export function Achievements() {
  return (
    <section id="recognition" className="page-section" aria-labelledby="recognition-heading" tabIndex={-1}>
      <div className="site-shell">
        <SectionHeading id="recognition-heading" title="What I’m into" label="Beyond the projects" />
        <div className="interests-grid">
          <article className="interest-card groovy-card" aria-labelledby="groovy-brand-heading">
            <header className="groovy-print">
              <p>Co-founder · Custom merchandise</p>
              <h3 id="groovy-brand-heading">Groovy <span>Bugz</span></h3>
            </header>
            <div className="groovy-copy">
              <p>I co-founded Groovy Bugz, a custom merch brand. We make stuff inspired by music and bands, vintage and old-school designs, movies, and anime.</p>
              <p>The lineup includes tote bags, posters, metal chains, engraved wooden chains, keychains, pouches, and badges.</p>
              <a className="text-link" href="https://www.instagram.com/groovy.bugz/">Find Groovy Bugz on Instagram</a>
            </div>
          </article>
          <article className="interest-card metal-card" aria-labelledby="metal-heading">
            <div className="metal-print" aria-hidden="true" />
            <h3 id="metal-heading">Metal, turned up.</h3>
            <p>I’m a big metal fan. Heavy riffs and loud drums are my idea of a good time.</p>
          </article>
        </div>
        <div className="interests-notes">
          <p>I also led operations and PR for <strong>SPIC MACAY at NIT Durgapur</strong> from 2024 to 2026.</p>
          <a className="text-link" href={profile.leetcode}>Find me on LeetCode</a>
        </div>
      </div>
    </section>
  );
}
