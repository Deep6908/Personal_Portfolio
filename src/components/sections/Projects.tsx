import { Image as ImageIcon, MessagesSquare, Shirt } from "lucide-react";
import { otherProjects, sommaire, vaanibench, type Project } from "@/content/portfolio";
import { ProjectActions, ProjectTags } from "../ui/ProjectDetails";
import { FeaturedProjectCard } from "../ui/FeaturedProjectCard";
import { SectionHeading } from "../ui/SectionHeading";

function SupportingVisual({ project }: { project: Project }) {
  if (project.id === "http-server") return (
    <div className="project-miniature protocol-sketch" aria-label="Illustration of an HTTP request, not a server log">
      <span className="miniature-label">Protocol sketch</span>
      <code><span>GET</span> / HTTP/1.1</code>
      <div className="protocol-details"><span>POSIX sockets</span><span>epoll</span></div>
    </div>
  );
  if (project.id === "groovy-bugs") return (
    <div className="project-miniature commerce-sketch" aria-label="Concept illustration of custom apparel checkout">
      <Shirt size={68} strokeWidth={1} aria-hidden="true" />
      <div><span className="miniature-label">Concept illustration</span><strong>Make it yours.</strong><span>Design previews &amp; checkout</span></div>
    </div>
  );
  return (
    <div className="project-miniature conversation-sketch" aria-label="Concept illustration of image-based conversation">
      <div className="conversation-symbols"><ImageIcon size={34} strokeWidth={1} aria-hidden="true" /><span aria-hidden="true" /><MessagesSquare size={38} strokeWidth={1} aria-hidden="true" /></div>
      <div><span className="miniature-label">Concept illustration</span><strong>A picture. A conversation.</strong></div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="milestone-surface projects-section" aria-labelledby="projects-heading" tabIndex={-1}>
      <div className="site-shell">
        <div className="section-intro">
          <SectionHeading id="projects-heading" label="Engineering in practice" title="Selected projects" />
          <p>Applications on the surface.<br />Engineering underneath.</p>
        </div>
        <div className="featured-projects">
          {[vaanibench, sommaire].map(project => <FeaturedProjectCard key={project.id} project={project} />)}
        </div>
        <div className="supporting-heading"><h3>More ways of building</h3><span>Systems / Commerce / Experiments</span></div>
        <div className="supporting-projects">
          {otherProjects.map(project => (
            <article key={project.id} className={`supporting-project supporting-${project.id}`} aria-labelledby={`${project.id}-heading`}>
              <SupportingVisual project={project} />
              <div className="supporting-copy">
                <p className="eyebrow">{project.category}</p>
                <h4 id={`${project.id}-heading`}>{project.name}</h4>
                <p className="project-description">{project.description}</p>
                <ProjectTags technologies={project.technologies} />
                <ProjectActions project={project} />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
