import { useState } from "react";
import LibraryFilters from "../components/LibraryFilters";
import OccupancyCard from "../components/OccupancyCard";
import LevelBadge from "../components/LevelBadge";
import { getLibrary, floorTotals, libraryTotals, hoursText } from "../data/libraryData";

// Screen 4: Floor availability, filtered by library and floor
export default function Floors({ libraryId, floorFilter, onLibraryChange, onFloorChange, onOpenFloor }) {
  const [openId, setOpenId] = useState(null);
  const library = getLibrary(libraryId);
  const floors = floorFilter === "all" ? library.floors : library.floors.filter((f) => f.id === floorFilter);

  return (
    <div className="stack stack--lg">
      <div className="page-head">
        <h1 className="title-screen">Floor availability</h1>
        <p className="text-helper">Choose a library, then tap a floor to see its seating breakdown</p>
      </div>

      <LibraryFilters
        library={library}
        floorId={floorFilter}
        onLibraryChange={(id) => {
          setOpenId(null);
          onLibraryChange(id);
        }}
        onFloorChange={onFloorChange}
      />

      <div className="layout layout--floors">
        <div className="layout__col">
          <OccupancyCard
            title={library.name}
            subtitle={`${library.address} · ${hoursText(library)}`}
            {...libraryTotals(library)}
          />
        </div>

        <ul className="accordion accordion--grid">
          {floors.map((floor) => {
            const { occupied, capacity, percent } = floorTotals(floor);
            // A single filtered floor, or a library with one floor, opens automatically
            const isOpen = floors.length === 1 || openId === floor.id;
            const panelId = `floor-panel-${library.id}-${floor.id}`;

            return (
              <li key={floor.id} className="accordion__item">
                <button
                  type="button"
                  className="accordion__trigger"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => setOpenId(isOpen ? null : floor.id)}
                >
                  <span className="accordion__name">{floor.name}</span>
                  <LevelBadge percent={percent} />
                </button>

                <div id={panelId} className="accordion__panel" hidden={!isOpen}>
                  <div className="stack">
                    <p>
                      <strong>{capacity - occupied} seats free</strong> of {capacity}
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
    </div>
  );
}
