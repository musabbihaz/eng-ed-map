import { NODES, EDGES, EXIT_LABELS } from "./data.js";

// Point on box a's edge, heading toward box b
function edgePoint(a, b, gap) {
  const dx = b.x - a.x, dy = b.y - a.y, d = Math.hypot(dx, dy) || 1;
  const ux = dx / d, uy = dy / d;
  const t = Math.min(a.w / 2 / Math.abs(ux || 1e-6), a.h / 2 / Math.abs(uy || 1e-6)) + gap;
  return [a.x + ux * t, a.y + uy * t];
}

export default function Diagram({ onPick, className = "", origin }) {
  const activate = (e, id) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); onPick(id); }
  };
  return (
    <div className={className} style={{ transformOrigin: origin }}>
      <svg viewBox="0 0 1000 680" aria-label="Diagram of where engineering education happens">
        <defs>
          <marker id="ar" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 1 L9 5 L0 9z" fill="var(--edge)" />
          </marker>
          <path id="industry-loop-label" d="M575 80 C560 20 660 20 645 80" />
        </defs>

        {EDGES.map(([f, t, both], i) => {
          const [x1, y1] = edgePoint(NODES[f], NODES[t], 5);
          const [x2, y2] = edgePoint(NODES[t], NODES[f], 7);
          if (f === "k12" && t === "exit") {
            return (
              <path key={i} d="M99 368 L200 470 L445 495" fill="none" stroke="var(--edge)" strokeWidth="1.8"
                markerEnd="url(#ar)" markerStart={both ? "url(#ar)" : undefined} />
            );
          }
          return (
            <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="var(--edge)" strokeWidth="1.8"
              markerEnd="url(#ar)" markerStart={both ? "url(#ar)" : undefined} />
          );
        })}

        {/* Industry "changing jobs" loop */}
        <path d="M575 90 C560 40 660 40 645 90" fill="none" stroke="var(--edge)" strokeWidth="1.8" markerEnd="url(#ar)" />
        <text className="loop-label">
          <textPath href="#industry-loop-label" startOffset="50%" textAnchor="middle">changing jobs</textPath>
        </text>

        {/* EXIT branches */}
        <line x1="470" y1="535" x2="395" y2="590" stroke="var(--edge)" strokeWidth="1.5" />
        <line x1="500" y1="535" x2="500" y2="590" stroke="var(--edge)" strokeWidth="1.5" />
        <line x1="530" y1="535" x2="615" y2="590" stroke="var(--edge)" strokeWidth="1.5" />
        {EXIT_LABELS.map((p, i) => (
          <text key={i} className="plain" x={p.x} y={p.y}>
            {p.t.map((s, j) => <tspan key={j} x={p.x} dy={j ? 22 : 0}>{s}</tspan>)}
          </text>
        ))}

        {Object.entries(NODES).map(([id, n]) => (
          <g key={id} className="node" tabIndex={0} role="button" aria-label={`Open ${n.title}`}
            onClick={() => onPick(id)} onKeyDown={(e) => activate(e, id)}>
            <rect x={n.x - n.w / 2} y={n.y - n.h / 2} width={n.w} height={n.h} rx="12" />
            <text x={n.x} y={n.y - (n.label.length - 1) * 13 + 8}>
              {n.label.map((s, j) => <tspan key={j} x={n.x} dy={j ? 27 : 0}>{s}</tspan>)}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
