import { profile } from "@/data/profile";
import TopicMap from "@/components/TopicMap";
import { BrainCircuit, Code2, Network, ShieldCheck } from "lucide-react";

export const metadata = { title: "Research | Pashupati Baniya" };
export default function Page() {
  return (
    <main>
      <section className="section-wrap list-block"><h2>Research statement</h2><p>My research focuses on securing software-defined and IoT networks. I am interested in how machine learning and blockchain can help detect attacks and protect sensitive data. I welcome research collaborations.</p></section>
      <section className="content-section research-section" id="research">
        <div className="section-wrap">
          <div className="section-heading">
            <div><h1>Questions worth<br /><em>exploring.</em></h1></div>
            <p className="section-lead">Research interests that guide my academic work and future collaborations.</p>
          </div>
          <div className="research-grid">
            {profile.researchAreas.map((area, index) => {
              const icons = [<Network key="network" />, <Code2 key="code" />, <BrainCircuit key="brain" />, <ShieldCheck key="shield" />];
              return (
                <article className="research-card" key={area.number}>
                  <div className="research-card-top"><span>{area.number} / 04</span><div className="research-icon">{icons[index]}</div></div>
                  <h3>{area.title}</h3>
                  <p>{area.description}</p>
                  <div className="tag-list">{area.tags.map(tag => <span key={tag}>{tag}</span>)}</div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
      <section className="section-wrap list-block"><h2>How the topics connect</h2><TopicMap /></section>
      <section className="section-wrap list-block"><h2>M.Tech thesis</h2><p>Improved Load Balancing in Software-Defined Networking (SDN) Using HAProxy Controller, Sharda University. Guided by Prof. (Dr.) Parma Nand and Dr. Bharat Bhushan.</p></section>
    </main>
  );
}
