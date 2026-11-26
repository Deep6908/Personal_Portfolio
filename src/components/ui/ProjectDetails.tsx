import type { Project } from "@/content/portfolio";

export function ProjectTags({ technologies }: { technologies: readonly string[] }) {
  return <ul className="project-tags" aria-label="Technologies">{technologies.map(technology => <li key={technology}>{technology}</li>)}</ul>;
}

export function ProjectActions({ project }: { project: Project }) {
  return (
    <div className="project-actions">
      {project.source && <a href={project.source} aria-label={`${project.name} source code`}>Source code</a>}
      {project.demo && <a href={project.demo} aria-label={`${project.name} ${project.demoLabel || "live application"}`}>{project.demoLabel || "Live application"}</a>}
    </div>
  );
}
