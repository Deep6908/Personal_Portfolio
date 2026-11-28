import { profile } from "@/content/portfolio";
import { SectionHeading } from "../ui/SectionHeading";

export function Contact() {
  const composeUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(profile.email)}`;

  return (
    <section id="contact" className="page-section contact-section" aria-labelledby="contact-heading" tabIndex={-1}>
      <div className="site-shell">
        <div className="contact-layout">
          <div><SectionHeading id="contact-heading" title="Let’s talk engineering." label="Get in touch" /><p className="contact-availability">{profile.availability}</p><p className="contact-copy">For opportunities in backend development, data engineering, or applied AI, the best way to reach me is by email.</p></div>
          <div className="contact-actions">
            <div className="contact-email-row">
              <p className="contact-email">{profile.email}</p>
              <a className="action-link action-primary" href={composeUrl} target="_blank" rel="noopener noreferrer">Send via Gmail</a>
            </div>
            <div className="contact-links">
              <a className="text-link" href={profile.github}>GitHub</a>
              <a className="text-link" href={profile.linkedin}>LinkedIn</a>
              <a className="text-link" href={profile.resume}>View resume</a>
            </div>
          </div>
        </div>
        <footer className="site-footer"><span>Deeptangshu Paul</span><span>Software engineering / Data / Applied AI</span><span>© {new Date().getFullYear()}</span></footer>
      </div>
    </section>
  );
}
