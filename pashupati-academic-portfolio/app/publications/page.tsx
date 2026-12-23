import { summaryFor } from "@/data/summaries";
import { linkFor } from "@/data/links";
import { profile } from "@/data/profile";
import { publications, selected } from "@/data/publications";
import PubChart from "@/components/PubChart";
import { ArrowUpRight } from "lucide-react";

export const metadata = { title: "Publications | Pashupati Baniya" };
export default function Page() {
  return (
    <main>
      <section className="section-wrap list-block"><h1>Publications</h1><h2>Selected work</h2>
        <ul className="selected">{selected.map((key) => { const item = publications.flatMap((g) => g.items).find((i) => i.toLowerCase().includes(key))!; return <li key={key}>{item} <a className="paper-link" href={linkFor(item)} target="_blank" rel="noreferrer">View paper</a></li>; })}</ul>
      </section>
      <section className="section-wrap list-block"><h2>Publications by year</h2><PubChart /></section>
      <section className="content-section publications-section" id="publications">
        <div className="section-wrap publication-callout">
          <div><h2>Research should<br /><em>move ideas forward.</em></h2><p>Explore my scholarly publications, citation record, and research contributions through my Google Scholar profile.</p></div>
          <a className="button button-primary" href={profile.scholar} target="_blank" rel="noreferrer">Explore publications <ArrowUpRight size={16} /></a>
        </div>
        <div className="section-wrap">
          {publications.map((group) => (
            <details className="pub-group" key={group.title} open>
              <summary>{group.title} ({group.items.length})</summary>
              <ol>{group.items.map((item) => <li key={item}>{item}<span className="summary">{summaryFor(item)}</span>{linkFor(item) && <> <a className="paper-link" href={linkFor(item)} target="_blank" rel="noreferrer">View paper</a></>}</li>)}</ol>
            </details>
          ))}
        </div>
      </section>
    </main>
  );
}
