import { useState } from "react";
import { FLOORS } from "../data/libraryData";

// Screen 2: Check-in form, opened after scanning the QR code
export default function CheckIn({ onConfirm }) {
  const [floorId, setFloorId] = useState(FLOORS[0].id);
  const [email, setEmail] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    onConfirm({ floorId, email: email.trim() });
  }

  return (
    <form className="checkin" onSubmit={handleSubmit}>
      <h1 className="title-screen checkin__heading">Check - in</h1>

      <label className="field--inline">
        <span>What floor are you on?</span>
        <select className="select" value={floorId} onChange={(e) => setFloorId(e.target.value)}>
          {FLOORS.map((floor) => (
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
          placeholder="you@email.com"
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
    </form>
  );
}
