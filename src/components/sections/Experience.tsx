import { experience } from "@/content/portfolio";
import { SectionHeading } from "../ui/SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="page-section" aria-labelledby="experience-heading" tabIndex={-1}>
      <div className="site-shell">
        <SectionHeading id="experience-heading" title="Experience" label="Professional work" subtitle="Current work in data automation, built on a background in backend and data engineering." />
        <ol className="experience-list">
          {experience.map(job => (
            <li key={job.id} id={job.id} className="experience-row" tabIndex={-1}>
              <div className="experience-period"><span className="employment-status">{job.end ? "Previous" : "Current"} / {job.kind}</span><p><time dateTime={job.start}>{job.startLabel}</time><span aria-hidden="true"> — </span><span className="sr-only"> to </span>{job.end ? <time dateTime={job.end}>{job.endLabel}</time> : <span>{job.endLabel}</span>}</p></div>
              <div className="experience-detail"><h3>{job.employer}</h3><p className="experience-role">{job.role}</p><ul>{job.details.map(detail => <li key={detail}>{detail}</li>)}</ul><p className="experience-stack">{job.technologies}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
