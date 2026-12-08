import { useState } from "react";
import Diagram from "./Diagram.jsx";
import Nested from "./Nested.jsx";
import { NODES } from "./data.js";
import { FACULTY } from "./faculty.js";

export default function App() {
  // phase: idle (map) | out (zooming into a box) | in (nested view) | back (returning to map)
  const [view, setView] = useState({ sel: null, ring: "A", phase: "idle", origin: "50% 50%" });

  const pick = (id, ring = "A") => {
    const n = NODES[id];
    setView({ sel: id, ring, phase: "out", origin: `${n.x / 10}% ${n.y / 6.8}%` });
    setTimeout(() => setView((v) => ({ ...v, phase: "in" })), 430);
  };
  const back = () => setView((v) => ({ sel: null, phase: "back", origin: v.origin }));

  return (
    <>
      <header>
        <h1>Where does engineering education happen?</h1>
        {view.phase !== "in" && (
          <p className="hint">Click a box to zoom into its research domains, or a faculty member to see where they fit. Arrows are not exhaustive, but they represent transitions and that connected settings may impact each other.</p>
        )}
      </header>
      <main>
        {view.phase === "in" ? (
          <Nested id={view.sel} initialRing={view.ring} className="in" origin={view.origin} onBack={back} />
        ) : (
          <div className="home-layout">
            <div className={`faculty-column${view.phase === "out" ? " fade-out" : view.phase === "back" ? " fade-in" : ""}`}>
              <aside className="faculty-panel" aria-label="Engineering education faculty">
                <h2>Select ENE Faculty at Purdue</h2>
                <ul className="faculty-list">
                  {FACULTY.map((person) => (
                    <li key={person.name}>
                      <button className="faculty-link" onClick={() => pick(person.node, person.ring)}>
                        {person.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </aside>
              <aside className="faculty-panel" aria-label="My placement">
                <h2>My Placement</h2>
                <button className="faculty-link" onClick={() => pick("ug", "B")}>
                  Musabbiha Zaheer
                </button>
              </aside>
            </div>
            <Diagram onPick={pick} origin={view.origin}
              className={view.phase === "out" ? "out" : view.phase === "back" ? "back" : ""} />
          </div>
        )}
      </main>
      <aside className="credits" aria-label="Credits">
        <p>Designed by Musabbiha Zaheer for ENE 50101 (Fall 2026).</p>
        <span>Color scheme inspired by the SS27 Elie Saab Collection.</span>
      </aside>
    </>
  );
}
