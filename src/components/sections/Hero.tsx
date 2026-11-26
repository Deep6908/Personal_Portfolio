import { profile } from "@/content/portfolio";
import { RequestLens } from "../ui/RequestLens";

export function Hero() {
  return (
    <section id="top" className="milestone-surface hero-section" aria-labelledby="hero-heading">
      <div className="site-shell">
        <div className="hero-grid hero-grid-with-motion">
          <div className="hero-presentation">
            <div className="hero-identity">
              <p className="eyebrow"><span className="registration-mark" aria-hidden="true" />Software engineering</p>
              <h1 id="hero-heading" className="hero-title">Deeptangshu<br /><span>Paul<span className="name-period">.</span></span></h1>
              <p className="hero-education">Computer Science <span aria-hidden="true">/</span> NIT Durgapur</p>
            </div>
            <div className="hero-statement">
              <p className="hero-lead">From APIs to AI applications.</p>
              <p className="hero-intro">I work on digital transformation and data automation at {profile.currentEmployer}. My projects span backend systems, web applications, and applied AI.</p>
              <div className="hero-actions">
                <a className="action-link action-primary" href="#projects">Explore the projects</a>
                <a className="action-link action-secondary" href={profile.resume}>View résumé</a>
              </div>
              <p className="hero-previous">Previously at <span>{profile.previousEmployer}</span></p>
            </div>
          </div>
          <RequestLens />
        </div>
        <div className="hero-index" aria-label="Explore engineering projects">
          <span className="index-label">A few ways <br />I build</span>
          <a href="#vaanibench-heading"><span>Applied AI</span><strong>Evaluate the behavior.</strong></a>
          <a href="#sommaire-heading"><span>Web applications</span><strong>Make information useful.</strong></a>
          <a href="#http-server-heading"><span>Backend systems</span><strong>Work closer to the metal.</strong></a>
        </div>
      </div>
    </section>
  );
}
