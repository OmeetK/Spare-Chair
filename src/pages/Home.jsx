import { useState } from "react";
import CheckInStatus from "../components/CheckInStatus";
import OccupancyCard from "../components/OccupancyCard";
import RangeTabs from "../components/RangeTabs";
import TrendChart from "../components/TrendChart";
import InsightCard from "../components/InsightCard";
import LevelBadge from "../components/LevelBadge";
import {
  LIBRARIES, getLibrary, libraryTotals, getTrend, hoursText,
} from "../data/libraryData";

// Screen 3: Home dashboard
export default function Home({ libraryId, checkIn, onNavigate, onOpenLibrary, onCheckOut }) {
  const [range, setRange] = useState("today");
  const library = getLibrary(libraryId);
  const trend = getTrend(library, "all", range);

  return (
    <div className="layout layout--home">
      {/* Left column (top on phones) */}
      <div className="layout__col">
        <CheckInStatus
          checkIn={checkIn}
          onCheckIn={() => onNavigate("checkin")}
          onCheckOut={onCheckOut}
        />

        <section className="stack">
          <h1 className="title-section">Library Occupancy</h1>
          <OccupancyCard
            title={library.name}
            subtitle={`Open today ${hoursText(library)}`}
            {...libraryTotals(library)}
          />
        </section>

        <section className="stack">
          <h2 className="title-section">At a glance</h2>
          <ul className="library-list">
            {LIBRARIES.map((lib) => (
              <li key={lib.id}>
                <button type="button" className="link-row" onClick={() => onOpenLibrary(lib.id)}>
                  <span className="library-row__main">
                    <span className="library-row__name">{lib.shortName}</span>
                    <span className="library-row__meta">{hoursText(lib)}</span>
                  </span>
                  <LevelBadge percent={libraryTotals(lib).percent} />
                </button>
              </li>
            ))}
          </ul>
          <button type="button" className="link-row" onClick={() => onNavigate("settings")}>
            Notification Settings
          </button>
        </section>
      </div>

      {/* Right column (below on phones) */}
      <div className="layout__col">
        <section className="stack">
          <div className="section-head">
            <h2 className="title-section">Occupancy Trends</h2>
            <button type="button" className="text-link" onClick={() => onNavigate("trends")}>
              See all trends
            </button>
          </div>
          <div className="card chart-card">
            <RangeTabs value={range} onChange={setRange} />
            <TrendChart bars={trend.bars} title={`${library.shortName} occupancy trends`} />
          </div>
          <InsightCard headline={trend.headline} detail={trend.detail} />
        </section>
      </div>
    </div>
  );
}
