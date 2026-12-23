import { cv } from "@/data/cv";

export const metadata = { title: "Service | Pashupati Baniya" };
export default function Page() {
  return (
    <main>
      <section className="section-wrap list-block">
        <h1>Academic service</h1>
        <h2>NBA accreditation (SAR, UG Tier-II, CSE department)</h2>
        <p className="body-copy">Contributed to the department&apos;s Self-Assessment Report for:</p>
        <ul>
          <li><strong>Criterion 2 (Teaching-Learning Process):</strong> prepared real-world case studies (sub-criterion 2.5) for Big Data, Computer Networks and Software Engineering.</li>
          <li><strong>Criterion 7 (Facilities and Technical Support):</strong> curriculum labs, specialised labs (SAP, Palo Alto, NVIDIA, AWS), and the Project Lab / AR-VR Centre of Excellence.</li>
        </ul>
      </section>
      <section className="section-wrap list-block"><h2>Technical program committee</h2><ul>{cv.tpc.map((x) => <li key={x}>{x}</li>)}</ul></section>
      <section className="section-wrap list-block"><h2>Journal reviewing</h2><ul>{cv.journals.map((x) => <li key={x}>{x}</li>)}</ul></section>
      <section className="section-wrap list-block"><h2>Conference reviewing</h2><ul>{cv.confs.map((x) => <li key={x}>{x}</li>)}</ul></section>
      <section className="section-wrap list-block"><h2>Membership</h2><p>Member, IEEE (MIEEE).</p></section>
      <section className="section-wrap list-block"><details><summary>Faculty development programmes ({cv.fdp.length})</summary><ul>{cv.fdp.map((x) => <li key={x}>{x}</li>)}</ul></details></section>
    </main>
  );
}
