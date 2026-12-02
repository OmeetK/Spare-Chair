// "Current Occupancy" card: big percentage, seat count and progress bar.
// Used on Home (whole library) and Floor detail (one floor).
export default function OccupancyCard({ occupied, capacity, percent, label = "Current Occupancy" }) {
  return (
    <section className="card occupancy" aria-label={label}>
      <p className="occupancy__label">{label}</p>
      <p className="occupancy__value">{percent}%</p>
      <p className="occupancy__detail">
        {occupied.toLocaleString()} / {capacity.toLocaleString()} seats occupied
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
