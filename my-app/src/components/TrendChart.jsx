// Simple bar chart drawn with divs (no chart library needed).
// bars: [{ label, value }] where value is a percentage from 0 to 100.
export default function TrendChart({ bars, barWidth = 3, showValues = false, title }) {
  return (
    <div className="chart" role="img" aria-label={`${title}: ${bars.map((b) => `${b.label} ${b.value}%`).join(", ")}`}>
      {bars.map((bar) => (
        <div key={bar.label} style={columnStyle}>
          {showValues && <span style={smallText}>{bar.value}</span>}
          <div className="chart__bar" style={{ width: barWidth, height: `${bar.value}%` }} />
          <span style={smallText}>{bar.label}</span>
        </div>
      ))}
    </div>
  );
}

const columnStyle = {
  display: "flex",
  flexDirection: "column",
  justifyContent: "flex-end",
  alignItems: "center",
  gap: "var(--space-1)",
  height: "100%",
};

const smallText = { fontSize: "var(--text-xs)", whiteSpace: "nowrap" };
