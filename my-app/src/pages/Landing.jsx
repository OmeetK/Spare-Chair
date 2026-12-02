import teamLogo from "../assets/team-logo.png";
import { APP_TITLE } from "../data/libraryData";

// Screen 1: QR code landing page (what students see on the poster/screen at the entrance)
export default function Landing({ onScan, onBrowse }) {
  return (
    <main className="landing">
      <img src={teamLogo} alt="" className="landing__logo" />

      <div className="landing__intro">
        <h1 className="title-display">{APP_TITLE}</h1>
        <p>Scan the QR code at the library entrance to check in and be counted as an occupant.</p>
      </div>

      {/* In the real app the student scans this with their phone camera.
          For the demo, clicking it acts as a scan. */}
      <div className="landing__actions">
        <button
          type="button"
          className="qr-box"
          style={{ border: 0 }}
          onClick={onScan}
          aria-label="QR code. Click to simulate scanning it"
        >
          QR Code
        </button>
        <p className="text-helper text-center">Tap the QR code to simulate a scan</p>
      </div>

      <div className="landing__browse">
        <p className="text-helper text-center">Just checking how busy it is?</p>
        <button type="button" className="btn btn--outline" onClick={onBrowse}>
          Browse without checking in
        </button>
      </div>
    </main>
  );
}
