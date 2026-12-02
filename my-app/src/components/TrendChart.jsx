// Bar chart built from plain divs (no chart library needed).
// bars: [{ key, label, full, value, isNow }] where value is a percentage from 0 to 100.
// The busiest bar is dark purple; the current hour/day/week is mid purple.
export default function TrendChart({ bars, title }) {
  const peakValue = Math.max(...bars.map((b) => b.value));
  const hasNow = bars.some((b) => b.isNow);
  const columns = { gridTemplateColumns: `repeat(${bars.length}, minmax(0, 1fr))` };

  return (
    <figure
      className="trend-chart"
      aria-label={`${title}: ${bars.map((b) => `${b.full} ${b.value}%`).join(", ")}`}
    >
      <div className="trend-chart__plot" style={columns}>
        {bars.map((bar) => {
          const classes = ["trend-chart__bar"];
          if (bar.value === peakValue) classes.push("is-peak");
          if (bar.isNow) classes.push("is-now");
          return (
            <div key={bar.key} className="trend-chart__col" title={`${bar.full}: ${bar.value}% full`}>
              <div className={classes.join(" ")} style={{ height: `${bar.value}%` }}>
                <span className="trend-chart__value">{bar.value}</span>
              </div>
            </div>
          );
        })}
      </div>

      <div className="trend-chart__axis" style={columns} aria-hidden="true">
        {bars.map((bar) => (
          <span key={bar.key}>{bar.label}</span>
        ))}
      </div>

      <figcaption className="trend-chart__legend">
        <span><i className="swatch swatch--peak" /> Busiest</span>
        {hasNow && <span><i className="swatch swatch--now" /> Now</span>}
        <span className="trend-chart__unit">% of seats taken</span>
      </figcaption>
    </figure>
  );
}
