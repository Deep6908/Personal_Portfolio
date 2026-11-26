import { capabilities } from "@/content/portfolio";
import { SectionHeading } from "../ui/SectionHeading";

export function Skills() {
  return (
    <section id="capabilities" className="page-section" aria-labelledby="capabilities-heading" tabIndex={-1}>
      <div className="site-shell">
        <SectionHeading id="capabilities-heading" title="Engineering capabilities" label="Skills, with evidence" subtitle="What I work with, connected to where I’ve used it." />
        <ul className="capability-list">
          {capabilities.map(capability => <li key={capability.name}><h3>{capability.name}</h3><p>{capability.description}</p><a className="text-link" href={capability.href}>See {capability.evidence}</a></li>)}
        </ul>
      </div>
    </section>
  );
}
