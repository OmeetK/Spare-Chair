import LevelBadge from "./LevelBadge";

// "Current Occupancy" card: big percentage, seat count and progress bar.
// Used on Home and Floors (a whole library) and Floor detail (one floor).
export default function OccupancyCard({ title, subtitle, occupied, capacity, percent }) {
  return (
    <section className="card occupancy" aria-label={`${title}: current occupancy`}>
      <div className="occupancy__top">
        <div>
          <p className="occupancy__title">{title}</p>
          {subtitle && <p className="occupancy__subtitle">{subtitle}</p>}
        </div>
        <LevelBadge percent={percent} showPercent={false} />
      </div>

      <p className="occupancy__label">Current Occupancy</p>
      <p className="occupancy__value">{percent}%</p>
      <p className="occupancy__detail">
        {occupied.toLocaleString()} / {capacity.toLocaleString()} seats occupied ·{" "}
        {(capacity - occupied).toLocaleString()} free
      </p>
      <div
        className="progress"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
        aria-label={`${percent}% occupied`}
      >
        <div className="progress__fill" style={{ width: `${percent}%` }} />
      </div>
    </section>
  );
}
