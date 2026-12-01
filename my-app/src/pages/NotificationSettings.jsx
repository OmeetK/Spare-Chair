import { REMINDER_INTERVALS, LIBRARY_NAME } from "../data/libraryData";

// Screen 7: Notification settings
export default function NotificationSettings({ settings, onChange, onBack, onPreview }) {
  return (
    <div className="settings">
      <div>
        <button type="button" className="btn-back" onClick={onBack}>
          Home
        </button>
      </div>

      <h1 className="title-section">Notification Settings</h1>

      <section className="settings__card">
        <label className="checkbox">
          <input
            type="checkbox"
            className="checkbox__input"
            checked={settings.enabled}
            onChange={(e) => onChange({ ...settings, enabled: e.target.checked })}
          />
          Email Session Reminders
        </label>

        <p className="settings__desc">
          Confirm you're still at {LIBRARY_NAME} when prompted, so the occupancy count stays accurate.
        </p>

        <label className="stack" style={{ gap: "var(--space-1)", justifyItems: "start" }}>
          <span className="settings__label">Reminder intervals:</span>
          <select
            className="select select--compact"
            value={settings.interval}
            disabled={!settings.enabled}
            onChange={(e) => onChange({ ...settings, interval: e.target.value })}
          >
            {REMINDER_INTERVALS.map((option) => (
              <option key={option}>{option}</option>
            ))}
          </select>
        </label>
      </section>

      <button type="button" className="btn settings__preview" onClick={onPreview}>
        Preview Reminder
      </button>
    </div>
  );
}
