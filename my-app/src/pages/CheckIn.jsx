import { useState } from "react";
import { LIBRARIES, DEFAULT_LIBRARY_ID, getLibrary, APP_TITLE } from "../data/libraryData";

// Screen 2: Check-in form, opened after scanning the QR code
export default function CheckIn({ onConfirm, onBrowse }) {
  const [libraryId, setLibraryId] = useState(DEFAULT_LIBRARY_ID);
  const [floorId, setFloorId] = useState(getLibrary(DEFAULT_LIBRARY_ID).floors[0].id);
  const [email, setEmail] = useState("");
  const library = getLibrary(libraryId);

  function changeLibrary(id) {
    setLibraryId(id);
    setFloorId(getLibrary(id).floors[0].id); // reset to that library's first floor
  }

  function handleSubmit(event) {
    event.preventDefault();
    onConfirm({ libraryId, floorId, email: email.trim(), time: new Date() });
  }

  return (
    <form className="checkin page-narrow" onSubmit={handleSubmit}>
      <h1 className="title-screen checkin__heading">Check - in</h1>

      <label className="field--inline">
        <span>Which library are you in?</span>
        <select className="select" value={libraryId} onChange={(e) => changeLibrary(e.target.value)}>
          {LIBRARIES.map((lib) => (
            <option key={lib.id} value={lib.id}>
              {lib.shortName}
            </option>
          ))}
        </select>
      </label>

      <label className="field--inline">
        <span>What floor are you on?</span>
        <select className="select" value={floorId} onChange={(e) => setFloorId(e.target.value)}>
          {library.floors.map((floor) => (
            <option key={floor.id} value={floor.id}>
              {floor.name}
            </option>
          ))}
        </select>
      </label>

      <label className="field">
        <span className="field__label">Email notifications (optional)</span>
        <input
          className="input"
          type="email"
          placeholder="you@uwo.ca"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <span className="field__hint">We'll only email you to confirm you're still here.</span>
      </label>

      <div className="checkin__confirm">
        <p className="checkin__confirm-label">Confirm check-in</p>
        <button type="submit" className="btn btn--primary">
          Confirm
        </button>
      </div>

      <div className="landing__browse">
        <p className="text-helper text-center">Just checking how busy it is?</p>
        <button type="button" className="btn btn--outline" onClick={onBrowse}>
          Browse without checking in
        </button>
      </div>
    </form>
  );
}
