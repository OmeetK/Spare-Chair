import { useState } from "react";
import RangeTabs from "../components/RangeTabs";
import TrendChart from "../components/TrendChart";
import { DETAILED_TRENDS } from "../data/libraryData";

// Screen 6: Detailed occupancy trends (opened from the Trends tab)
export default function Trends() {
  const [range, setRange] = useState("today");
  const trend = DETAILED_TRENDS[range];

  return (
    <div className="stack stack--lg">
      <div>
        <h1 className="title-screen">Occupancy Trends</h1>
        <p className="text-helper">Average % of seats taken, based on previous weeks</p>
      </div>

      <section className="stack">
        <RangeTabs value={range} onChange={setRange} />
        <TrendChart
          bars={trend.bars}
          barWidth={range === "today" ? 8 : 16}
          showValues
          title="Detailed occupancy trends"
        />
        <p className="chart__caption">{trend.caption}</p>
      </section>

      <section className="stack">
        <div className="card occupancy">
          <p className="occupancy__label">Busiest</p>
          <p className="occupancy__detail">{trend.peak}</p>
        </div>
        <div className="card occupancy">
          <p className="occupancy__label">Quietest</p>
          <p className="occupancy__detail">{trend.quietest}</p>
        </div>
      </section>
    </div>
  );
}
