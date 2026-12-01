import { useState } from "react";
import { FLOORS, floorTotals } from "../data/libraryData";

// Screen 4: Floor availability. Tap a floor to expand it, then open its full breakdown.
export default function Floors({ onOpenFloor }) {
  const [openId, setOpenId] = useState(null);

  return (
    <div className="stack">
      <div>
        <h1 className="title-screen">Floor availability</h1>
        <p className="text-helper">Tap a floor to see its seating breakdown</p>
      </div>

      <ul className="accordion">
        {FLOORS.map((floor) => {
          const { occupied, capacity, percent } = floorTotals(floor);
          const isOpen = openId === floor.id;
          const panelId = `floor-panel-${floor.id}`;

          return (
            <li key={floor.id} className="accordion__item">
              <button
                type="button"
                className="accordion__trigger"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenId(isOpen ? null : floor.id)}
              >
                {floor.name}
              </button>

              <div id={panelId} className="accordion__panel" hidden={!isOpen}>
                <div className="stack">
                  <p>
                    <strong>{percent}% full</strong> · {capacity - occupied} seats free
                  </p>
                  <div className="progress">
                    <div className="progress__fill" style={{ width: `${percent}%` }} />
                  </div>
                  <button type="button" className="btn btn--block" onClick={() => onOpenFloor(floor.id)}>
                    View seating breakdown
                  </button>
                </div>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
