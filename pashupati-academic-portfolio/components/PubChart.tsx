import { publications } from "@/data/publications";

export default function PubChart() {
  const year = (s: string) => s.match(/\b20[12]\d\b/)?.[0] ?? "Other";
  const years = [...new Set(publications.flatMap((g) => g.items.map(year)))].sort();
  return (
    <div>
      {years.map((y) => {
        const [c, b] = publications.map((g) => g.items.filter((i) => year(i) === y).length);
        return (
          <div className="bar-row" key={y}>
            <span>{y}</span>
            <div><i style={{ width: `${c * 8}%` }} /><i className="alt" style={{ width: `${b * 8}%` }} /></div>
            <span>{c + b}</span>
          </div>
        );
      })}
      <p className="legend"><i /> Conference papers <i className="alt" /> Book chapters</p>
    </div>
  );
}
