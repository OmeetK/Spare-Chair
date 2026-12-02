import { occupancyLevel } from "../data/libraryData";

// Coloured pill such as "68% · Busy"
export default function LevelBadge({ percent, showPercent = true }) {
  const level = occupancyLevel(percent);
  return (
    <span className={`badge badge--${level.tone}`}>
      {showPercent ? `${percent}% · ${level.label}` : level.label}
    </span>
  );
}
