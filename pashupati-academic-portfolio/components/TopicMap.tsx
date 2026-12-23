const nodes: [string, number, number][] = [["SDN", 80, 70], ["Networking", 90, 230], ["Cybersecurity", 300, 150], ["Blockchain", 470, 60], ["IoT / IoMT", 520, 220], ["AI / ML", 300, 285]];
const edges = [[0, 1], [1, 2], [0, 2], [2, 3], [2, 4], [3, 4], [2, 5], [4, 5]];

export default function TopicMap() {
  return (
    <svg className="topic-map" viewBox="0 0 600 330" role="img" aria-label="Map of connected research topics">
      {edges.map(([a, b]) => <line key={`${a}-${b}`} x1={nodes[a][1]} y1={nodes[a][2]} x2={nodes[b][1]} y2={nodes[b][2]} />)}
      {nodes.map(([t, x, y]) => <g key={t}><rect x={x - 62} y={y - 20} width="124" height="40" rx="20" /><text x={x} y={y + 5}>{t}</text></g>)}
    </svg>
  );
}
