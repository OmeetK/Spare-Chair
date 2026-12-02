import OccupancyCard from "../components/OccupancyCard";
import TrendChart from "../components/TrendChart";
import InsightCard from "../components/InsightCard";
import LevelBadge from "../components/LevelBadge";
import { getLibrary, getFloor, floorTotals, getTrend } from "../data/libraryData";

// Screen 5: One floor's occupancy, space breakdown and typical busy times today
export default function FloorDetail({ libraryId, floorId, onBack }) {
  const library = getLibrary(libraryId);
  const floor = getFloor(library, floorId);
  const trend = getTrend(library, floor.id, "today");

  return (
    <div className="stack stack--lg">
      <div className="stack">
        <div>
          <button type="button" className="btn-back" onClick={onBack}>
            Floors
          </button>
        </div>
        <div className="page-head">
          <h1 className="title-screen">{floor.name}</h1>
          <p className="text-helper">{library.name}</p>
        </div>
      </div>

      <div className="layout layout--floor">
        <div className="layout__col">
          <OccupancyCard title={floor.name} subtitle={library.shortName} {...floorTotals(floor)} />

          <section className="stack">
            <h2 className="title-section">Space Breakdown</h2>
            <div className="card">
              <ul className="space-list">
                {floor.spaces.map((space) => {
                  const percent = Math.round((space.occupied / space.capacity) * 100);
                  return (
                    <li key={space.type} className="space-row">
                      <div className="space-row__top">
                        <span>{space.type}</span>
                        <span>
                          <strong>{space.occupied}/{space.capacity}</strong>{" "}
                          <LevelBadge percent={percent} showPercent={false} />
                        </span>
                      </div>
                      <div className="progress">
                        <div className="progress__fill" style={{ width: `${percent}%` }} />
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        </div>

        <section className="layout__col" style={{ gap: "var(--space-4)" }}>
          <h2 className="title-section">Typical day on this floor</h2>
          <div className="card">
            <TrendChart bars={trend.bars} title={`${floor.name} typical day`} />
          </div>
          <InsightCard headline={trend.headline} detail={trend.detail} />
        </section>
      </div>
    </div>
  );
}
