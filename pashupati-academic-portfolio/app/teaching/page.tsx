import { profile } from "@/data/profile";
import { BookOpen } from "lucide-react";

export const metadata = { title: "Teaching | Pashupati Baniya" };
export default function Page() {
  return (
    <main>
      <section className="content-section section-wrap" id="teaching">
        <div className="section-heading">
          <div><h1>Making concepts<br /><em>come alive.</em></h1></div>
          <p className="section-lead">Connecting foundational computer science concepts with practical applications, case studies, and active learning.</p>
        </div>
        <div className="teaching-layout">
          <div className="teaching-note"><BookOpen size={25} /><h3>Teaching philosophy</h3><p>I aim to make technical concepts understandable through structured explanations, problem-solving, practical exercises, and real-world examples.</p></div>
          <div className="course-list">{profile.teaching.map((course, i) => <div className="course-row" key={course}><span>0{i + 1}</span><strong>{course}</strong></div>)}</div>
        </div>
      </section>
      <section className="section-wrap list-block">
        <h2>Cyber Security Workshop (BCS453)</h2>
        <p className="body-copy">I have run this lab, which goes beyond basic tool walkthroughs:</p>
        <ul>
          <li><strong>Network traffic analysis:</strong> Wireshark packet and protocol inspection, ARP poisoning with Ettercap, a live SYN flood with hping3, and a DoS/DDoS simulation with macof.</li>
          <li><strong>Malware traffic analysis:</strong> decrypting and analysing real Dridex banking-trojan traffic, including TLS decryption and VirusTotal-based payload classification.</li>
          <li><strong>Web application security:</strong> SQL injection, XSS, CSRF, file inclusion and brute-force attacks against DVWA, including using Burp Suite to harvest session parameters and Hydra to run the brute-force attack itself.</li>
        </ul>
        <p className="body-copy">All exploitation is done against isolated, intentionally vulnerable targets to teach both the attacks and their defences.</p>
      </section>
    </main>
  );
}
