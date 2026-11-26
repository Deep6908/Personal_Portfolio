import { SectionHeading } from "../ui/SectionHeading";

export function About() {
  return (
    <section id="about" className="page-section" aria-labelledby="about-heading" tabIndex={-1}>
      <div className="site-shell">
        <SectionHeading id="about-heading" title="About" label="A little context" />
        <div className="about-layout">
          <p className="about-copy">I’m interested in what happens behind an interface: how requests are handled, data is transformed, and AI behavior is evaluated. My projects give me different ways to explore those questions, from a C++ server to a conversational AI evaluation tool.</p>
          <dl className="compact-facts">
            <div><dt>Education</dt><dd>B.Tech, Computer Science &amp; Engineering<br />NIT Durgapur · 2022–2026</dd></div>
            <div><dt>Engineering interests</dt><dd>Backend systems, data automation,<br />and applied AI</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}
