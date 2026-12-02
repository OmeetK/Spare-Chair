import { CONFIRM_WINDOW_MINUTES, getLibrary } from "../data/libraryData";

// Screen 8: Preview of the "Are you still here?" reminder
export default function NotificationPreview({ libraryId, onBack, onStay, onEnd }) {
  const library = getLibrary(libraryId);

  return (
    <div className="stack stack--lg page-narrow">
      <div>
        <button type="button" className="btn-back" onClick={onBack}>
          Home
        </button>
      </div>

      <section className="prompt card">
        <h1 className="prompt__title">Are you still at {library.shortName} Library?</h1>
        <p className="prompt__body">
          Confirm within {CONFIRM_WINDOW_MINUTES} minutes to keep your check-in active. If you don't
          respond, your session ends.
        </p>
        <div className="prompt__actions">
          <button type="button" className="btn btn--block" onClick={onStay}>
            Yes, I'm still here
          </button>
          <button type="button" className="btn btn--block" onClick={onEnd}>
            No, end session
          </button>
        </div>
      </section>
    </div>
  );
}
