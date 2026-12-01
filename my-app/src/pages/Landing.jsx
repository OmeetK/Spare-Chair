// Screen 1: QR code landing page (what students see on the poster/screen at the entrance)
export default function Landing({ onScan }) {
  return (
    <main className="landing">
      <div />
      <div className="landing__intro">
        <h1 className="title-display">Weldon Library Occupancy Tracker</h1>
        <p>Scan the QR code at the library entrance to check in and be counted as an occupant.</p>
      </div>

      {/* In the real app the student scans this with their phone camera.
          For the demo, clicking it acts as a scan. */}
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
    </main>
  );
}
