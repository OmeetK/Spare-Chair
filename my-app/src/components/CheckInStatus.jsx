import { getLibrary, getFloor } from "../data/libraryData";

// Banner at the top of Home that says whether the student is checked in
export default function CheckInStatus({ checkIn, onCheckIn, onCheckOut }) {
  if (!checkIn) {
    return (
      <section className="status-card status-card--idle">
        <span className="status-dot" aria-hidden="true" />
        <div className="status-card__text">
          <p className="status-card__title">You're not checked in</p>
          <p className="status-card__meta">Scan the QR code at the entrance, or check in here.</p>
        </div>
        <button type="button" className="btn btn--small" onClick={onCheckIn}>
          Check in
        </button>
      </section>
    );
  }

  const library = getLibrary(checkIn.libraryId);
  const floor = getFloor(library, checkIn.floorId);
  const since = checkIn.time.toLocaleTimeString([], { hour: "numeric", minute: "2-digit" });

  return (
    <section className="status-card">
      <span className="status-dot" aria-hidden="true" />
      <div className="status-card__text">
        <p className="status-card__title">You're checked in</p>
        <p className="status-card__meta">
          {library.shortName} · {floor.name} · since {since}
        </p>
      </div>
      <button type="button" className="btn btn--small" onClick={onCheckOut}>
        Check out
      </button>
    </section>
  );
}
