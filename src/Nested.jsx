import { useEffect, useState } from "react";
import { NODES, RINGS_BY_NODE } from "./data.js";
import { FACULTY } from "./faculty.js";

const RADII = [62, 112, 162, 212, 262, 312]; // A (inner) to G (outer)
const C = 330;

export default function Nested({ id, initialRing = "A", className = "", origin, onBack }) {
  const [sel, setSel] = useState(initialRing);
  const rings = RINGS_BY_NODE[id];
  const cur = rings.find((r) => r.k === sel);
  const faculty = FACULTY.filter((person) => person.node === id && person.ring === cur.k);

  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") onBack(); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onBack]);

  const title = NODES[id].title;
  return (
    <div className={className} style={{ transformOrigin: origin }}>
      <div className="topbar">
        <button className="btn" onClick={onBack}>← Back to main map</button>
      </div>
      <div className="nest">
        <div className="circ">
          <svg viewBox="0 0 660 660" aria-label={`Nested circles of research domains for ${title}`}>
            {/* draw the biggest ring first so smaller rings sit on top */}
            {rings.map((r, i) => ({ r, i })).reverse().map(({ r, i }) => (
              <g key={r.k} className={"ring" + (sel === r.k ? " sel" : "")} tabIndex={0} role="button"
                aria-label={`${r.k}. ${r.name}`}
                onClick={() => setSel(r.k)}
                onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setSel(r.k); } }}>
                <circle cx={C} cy={C} r={RADII[i]} fill={r.c} fillOpacity=".2" />
                {(() => {
                  const innerRadius = i === 0 ? 0 : RADII[i - 1];
                  const labelRadius = (innerRadius + RADII[i]) / 2;
                  const pathId = `ring-label-${r.k}`;
                  return (
                    <>
                      <defs>
                        <path id={pathId}
                          d={`M ${C - labelRadius} ${C} A ${labelRadius} ${labelRadius} 0 0 1 ${C + labelRadius} ${C}`} />
                      </defs>
                      {i === 0 ? (
                        <>
                          <text className="ring-name ring-name-inner" x={C} y={C - 1} textAnchor="middle"
                            fill="#4B3621" fontSize="9" style={{ fontSize: "9px", fill: "#4B3621" }}>
                            <tspan x={C} dy="-5" fontSize="9" style={{ fontSize: "9px" }} textLength="48" lengthAdjust="spacingAndGlyphs">Learning &amp;</tspan>
                            <tspan x={C} dy="13" fontSize="9" style={{ fontSize: "9px" }} textLength="86" lengthAdjust="spacingAndGlyphs">Cognitive Processes</tspan>
                          </text>
                        </>
                      ) : (
                        <text className={"ring-name" + (r.k === "B" || r.k === "C" ? " ring-name-brown" : "")}>
                          <textPath href={`#${pathId}`} startOffset="50%" textAnchor="middle">{r.name}</textPath>
                        </text>
                      )}
                    </>
                  );
                })()}
              </g>
            ))}
          </svg>
        </div>
        <div className="panel">
          <h2>{title}</h2>
          <p className="note">{NODES[id].ringHint}</p>
          <h3>{cur.name}</h3>
          <ul>{cur.items.map((x) => <li key={x}>{x}</li>)}</ul>
          <h3>Faculty</h3>
          {faculty.length ? (
            <ul>{faculty.map((person) => <li key={person.name}>{person.name}</li>)}</ul>
          ) : (
            <p className="note">No faculty listed for this domain.</p>
          )}
          {id === "ug" && cur.k === "B" && (
            <>
              <hr className="panel-divider" />
              <h3>My Research Interest</h3>
              <ul><li>My current interests are in the middle of 'Teaching and Pedagogy' and 'Currciulum and Content', specifically regarding the use of AI in the teaching process, and student experiences in the "middle years" of undergraduate engineering.</li></ul>
            </>
          )}
          <p className="note attribution">The domains on the left influence and interact with one another through a nested, interconnected structure. The nested structure is 
            inspired by a slide in Dr. Joyce Main's Fall 2026 seminar presentation. Domain names and their conceptual definitions are my own. 
          </p>
        </div>
      </div>
    </div>
  );
}
