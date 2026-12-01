import { useState } from "react";
import OccupancyCard from "../components/OccupancyCard";
import RangeTabs from "../components/RangeTabs";
import TrendChart from "../components/TrendChart";
import { HOME_TRENDS, libraryTotals, getFloor } from "../data/libraryData";

// Screen 3: Home dashboard
export default function Home({ checkIn, onNavigate }) {
  const [range, setRange] = useState("today");
  const totals = libraryTotals();
  const trend = HOME_TRENDS[range];

  return (
    <div className="stack stack--lg">
      <section className="stack">
        <h1 className="title-section">Library Occupancy</h1>
        <OccupancyCard {...totals} />
        {checkIn && (
          <p className="text-helper">
            You're checked in on the {getFloor(checkIn.floorId).name}.
          </p>
        )}
      </section>

      <section className="stack">
        <h2 className="title-section">At a glance</h2>
        <button type="button" className="link-row" onClick={() => onNavigate("floors")}>
          Floor Availability
        </button>
        <button type="button" className="link-row" onClick={() => onNavigate("settings")}>
          Notification Settings
        </button>
      </section>

      <section className="stack">
        <h2 className="title-section">Occupancy Trends</h2>
        <RangeTabs value={range} onChange={setRange} />
        <TrendChart bars={trend.bars} title="Occupancy trends" />
        <p className="chart__caption">{trend.caption}</p>
      </section>
    </div>
  );
}
