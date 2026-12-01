import OccupancyCard from "../components/OccupancyCard";
import { getFloor, floorTotals } from "../data/libraryData";

// Screen 5: One floor's occupancy and space breakdown
export default function FloorDetail({ floorId, onBack }) {
  const floor = getFloor(floorId);
  const totals = floorTotals(floor);

  return (
    <div className="stack stack--lg">
      <div className="stack">
        <div>
          <button type="button" className="btn-back" onClick={onBack}>
            Floors
          </button>
        </div>
        <h1 className="title-screen">{floor.name}</h1>
        <OccupancyCard {...totals} />
      </div>

      <section className="stack">
        <h2 className="title-section">Space Breakdown</h2>
        <div className="card">
          <ul className="stack">
            {floor.spaces.map((space) => (
              <li key={space.type} className="field--inline">
                <span>{space.type}</span>
                <strong>
                  {space.occupied}/{space.capacity}
                </strong>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
