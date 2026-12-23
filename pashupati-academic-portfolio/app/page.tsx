import { profile } from "@/data/profile";
import Network3D from "@/components/Network3D";
import { ArrowDownRight, ArrowUpRight, FileDown } from "lucide-react";

export default function Page() {
  return (
    <main>
      <section className="hero section-wrap" id="top">
        <div className="hero-copy">
          <div className="hero-id">
            <img className="avatar" src="/photo.jpg" alt={profile.name} />
            <p className="hero-kicker"><strong>{profile.name}</strong><br />{profile.role}</p>
          </div>
          <h1>Securing the networks that <span>connect our world.</span></h1>
          <p className="hero-intro">{profile.intro}</p>
          <div className="hero-actions">
            <a className="button button-primary" href="/research">Explore my research <ArrowUpRight size={16} /></a>
            <a className="button button-quiet" href="/about">Discover my profile <ArrowDownRight size={16} /></a>
            <a className="button button-quiet" href="/Pashupati_Baniya_Academic_CV.pdf" download>Download CV <FileDown size={16} /></a>
          </div>
          <div className="hero-meta">
            <span><span className="meta-pip" /> Based in {profile.location}</span>
            <span className="meta-divider" />
            <span>Open to academic collaboration</span>
          </div>
        </div>
        <Network3D />
      </section>
      <section className="metrics section-wrap" aria-label="Research metrics">
        <div className="metrics-intro"><p>Research at a glance</p></div>
        <div className="metric"><strong>{profile.citations}</strong><span>Citations</span></div>
        <div className="metric"><strong>{profile.hIndex}</strong><span>h-index</span></div>
        <div className="metric"><strong>{profile.i10Index}</strong><span>i10-index</span></div>
        <a className="metric-link" href={profile.scholar} target="_blank" rel="noreferrer">View Google Scholar <ArrowUpRight size={16} /></a>
        <p className="metric-note">Google Scholar figures, updated December 2026.</p>
      </section>
    </main>
  );
}
