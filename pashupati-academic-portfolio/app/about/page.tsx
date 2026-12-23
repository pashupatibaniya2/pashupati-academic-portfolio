import { profile } from "@/data/profile";
import { cv } from "@/data/cv";
import { BriefcaseBusiness, GraduationCap } from "lucide-react";

export const metadata = { title: "About | Pashupati Baniya" };
export default function Page() {
  return (
    <main>
      <section className="content-section section-wrap" id="about">
        <div className="section-heading">
          <div><h1>Curiosity with<br /><em>a purpose.</em></h1></div>
          <p className="section-lead">Teaching, research, and a commitment to making digital infrastructure more secure and dependable.</p>
        </div>
        <div className="about-grid">
          <div className="about-main">
            <p className="large-copy">I work at the intersection of computer science education and cybersecurity research, with a particular interest in how intelligent, programmable networks can become more secure, adaptive, and resilient.</p>
            <p className="body-copy">As an Assistant Professor in the Department of Computer Science and Engineering at {profile.institution}, I contribute to undergraduate teaching while developing my research profile in network and cybersecurity domains.</p>
            <p className="body-copy">My academic interests include secure network architectures, software-defined networking, machine-learning-assisted threat detection, and blockchain-based security for IoT.</p>
          </div>
          <aside className="profile-card">
            <img className="card-photo" src="/photo.jpg" alt={profile.name} />
            <span className="card-overline">CURRENT APPOINTMENT</span>
            <h3>{profile.role}</h3>
            <p>{profile.institution}</p>
            <div className="card-rule" />
            <div className="profile-detail"><span>Department</span><strong>Computer Science & Engineering</strong></div>
            <div className="profile-detail"><span>Location</span><strong>{profile.location}</strong></div>
          </aside>
        </div>
      </section>
      <section className="content-section section-wrap" id="experience">
        <div className="section-heading">
          <div><h2>Building knowledge.<br /><em>Sharing it.</em></h2></div>
          <p className="section-lead">An academic journey shaped by teaching, continuous learning, and research exploration.</p>
        </div>
        <div className="timeline">
          {profile.experience.map((item, index) => (
            <article className="timeline-item" key={item.institution}>
              <div className="timeline-marker">{String(index + 1).padStart(2, "0")}</div>
              <div className="timeline-content"><span className="timeline-period">{item.period}</span><h3>{item.role}</h3><p>{item.institution}</p><span className="timeline-detail">{item.detail}</span></div>
              <span className="timeline-type"><BriefcaseBusiness size={15} /> ACADEMIC</span>
            </article>
          ))}
        </div>
      </section>
      <section className="section-wrap list-block"><h2>Industry experience</h2><ul>{profile.industry.map((x) => <li key={x.institution}><strong>{x.role}</strong>, {x.institution}, Butwal, Nepal ({x.period})</li>)}</ul></section>
      <section className="content-section education-section" id="education">
        <div className="section-wrap">
          <div className="section-heading">
            <div><h2>Grounded in<br /><em>learning.</em></h2></div>
            <p className="section-lead">Academic preparation in networking and cybersecurity.</p>
          </div>
          <div className="education-list">
            {profile.education.map((item) => (
              <article className="education-card" key={item.degree}>
                <div className="education-icon"><GraduationCap size={25} /></div>
                <div className="education-info"><span className="card-overline">{item.level.toUpperCase()}</span><h3>{item.degree}</h3><p>{item.institution}</p><span>{item.detail}</span></div>
                <strong className="education-year">{item.year}</strong>
              </article>
            ))}
          </div>
        </div>
      </section>
      <section className="section-wrap list-block"><h2>Certifications</h2><ul>{cv.certs.map((x) => <li key={x}>{x}</li>)}</ul></section>
      <section className="section-wrap list-block"><h2>Training</h2><ul>{cv.training.map((x) => <li key={x}>{x}</li>)}</ul></section>
    </main>
  );
}
