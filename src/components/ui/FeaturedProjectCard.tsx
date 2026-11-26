import Image from "next/image";
import type { FeaturedProject } from "@/content/portfolio";
import { ProjectActions, ProjectTags } from "./ProjectDetails";

export function FeaturedProjectCard({ project }: { project: FeaturedProject }) {
  return (
    <article className="featured-project" aria-labelledby={`${project.id}-heading`}>
      <figure className="project-screenshot">
        <a className="project-preview" href={project.demo} aria-label={`Open ${project.name} ${project.demoLabel || "application"}`}>
          <Image src={project.image.src} width={1280} height={850} unoptimized alt={project.image.alt} sizes="(max-width: 767px) 100vw, 50vw" />
        </a>
        <figcaption><span className="screenshot-indicator" aria-hidden="true" />{project.image.caption}</figcaption>
      </figure>
      <div className="project-title-row"><h3 id={`${project.id}-heading`}>{project.name}</h3><span className="project-type">{project.category}</span></div>
      <p className="project-purpose">{project.purpose}</p>
      <p className="project-description">{project.description}</p>
      <ul className="project-engineering">{project.details.map(detail => <li key={detail}>{detail}</li>)}</ul>
      <ProjectTags technologies={project.technologies} />
      <ProjectActions project={project} />
    </article>
  );
}
