import { useState } from "react";
import LibraryFilters from "../components/LibraryFilters";
import RangeTabs from "../components/RangeTabs";
import TrendChart from "../components/TrendChart";
import InsightCard from "../components/InsightCard";
import { getLibrary, getFloor, getTrend } from "../data/libraryData";

// Screen 6: Detailed occupancy trends, filtered by library and floor
export default function Trends({ libraryId, floorFilter, onLibraryChange, onFloorChange }) {
  const [range, setRange] = useState("today");
  const library = getLibrary(libraryId);
  const trend = getTrend(library, floorFilter, range);
  const placeName =
    floorFilter === "all" ? library.shortName : `${library.shortName} · ${getFloor(library, floorFilter).name}`;

  return (
    <div className="stack stack--lg">
      <div className="page-head">
        <h1 className="title-screen">Occupancy Trends</h1>
        <p className="text-helper">Average % of seats taken, based on the previous 4 weeks</p>
      </div>

      <LibraryFilters
        library={library}
        floorId={floorFilter}
        onLibraryChange={onLibraryChange}
        onFloorChange={onFloorChange}
      />

      <div className="layout layout--trends">
        <section className="card chart-card">
          <div className="section-head">
            <h2 className="title-section">{placeName}</h2>
          </div>
          <RangeTabs value={range} onChange={setRange} />
          <TrendChart bars={trend.bars} title={`${placeName} occupancy trends`} />
        </section>

        <div className="layout__col" style={{ gap: "var(--space-4)" }}>
          <InsightCard headline={trend.headline} detail={trend.detail} />
          <div className="stat-grid">
            <div className="stat">
              <p className="stat__label">Busiest</p>
              <p className="stat__value">{trend.peak.full}</p>
              <p className="stat__note">{trend.peak.value}% full</p>
            </div>
            <div className="stat">
              <p className="stat__label">Quietest</p>
              <p className="stat__value">{trend.quietest.full}</p>
              <p className="stat__note">{trend.quietest.value}% full</p>
            </div>
            <div className="stat">
              <p className="stat__label">Average</p>
              <p className="stat__value">{trend.average}%</p>
              <p className="stat__note">of seats taken</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
