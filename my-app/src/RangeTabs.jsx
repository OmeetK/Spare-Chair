import { TREND_RANGES } from "../data/libraryData";

// Today / This week / This month switcher above the charts
export default function RangeTabs({ value, onChange }) {
  return (
    <div className="segmented" role="tablist" aria-label="Time range">
      {TREND_RANGES.map((range) => (
        <button
          key={range.id}
          type="button"
          role="tab"
          className="segmented__item"
          aria-selected={value === range.id}
          onClick={() => onChange(range.id)}
        >
          {range.label}
        </button>
      ))}
    </div>
  );
}
