import { profile } from "@/data/profile";
import { ArrowUpRight, Mail } from "lucide-react";

export const metadata = { title: "Contact | Pashupati Baniya" };
export default function Page() {
  return (
    <main>
      <section className="contact-section section-wrap" id="contact">
        <div className="contact-panel">
          <div className="contact-orb" />
          
          <h1>Let&apos;s make<br /><em>an impact together.</em></h1>
          <p>Interested in research collaboration, academic exchange, or discussing ideas in network security and cybersecurity? I would be glad to connect.</p>
          <a className="button button-primary" href={`mailto:${profile.email}`}><Mail size={16} /> Contact me <ArrowUpRight size={16} /></a>
          <div className="profile-links">{[["Google Scholar", profile.scholar], ["ORCID", profile.orcid], ["Scopus", profile.scopus], ["LinkedIn", profile.linkedin]].map(([l, u]) => <a className="button button-quiet" key={l} href={u} target="_blank" rel="noreferrer">{l}</a>)}</div>
          <a className="button button-quiet" href="/Pashupati_Baniya_Academic_CV.pdf" download>Download CV</a>
          <span className="contact-note">For academic and professional correspondence</span>
        </div>
      </section>
    </main>
  );
}
