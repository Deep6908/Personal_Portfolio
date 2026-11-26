import { profile } from "@/content/portfolio";
import { SectionHeading } from "../ui/SectionHeading";

export function Achievements() {
  return (
    <section id="recognition" className="page-section" aria-labelledby="recognition-heading" tabIndex={-1}>
      <div className="site-shell">
        <SectionHeading id="recognition-heading" title="Recognition & community" label="Beyond the projects" />
        <div className="recognition-grid">
          <div><p className="eyebrow">Awards</p><h3>Smart India Hackathon</h3><p className="recognition-period">Finalist · 2023</p><p>National hackathon recognition.</p></div>
          <div><p className="eyebrow">Leadership</p><h3>SPIC MACAY, NIT Durgapur</h3><p className="recognition-period">Operations &amp; PR Head · 2024–2026</p><p>Campus events and public relations.</p></div>
          <div><p className="eyebrow">Coding practice</p><h3>Problem solving</h3><p>Practice across LeetCode, GeeksforGeeks, and Codeforces.</p><a className="text-link" href={profile.leetcode}>View LeetCode profile</a></div>
        </div>
      </div>
    </section>
  );
}
