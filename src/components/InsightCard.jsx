import { ClockIcon } from "./Icons";

// Plain-English summary under a chart, e.g. "Busiest in the afternoon"
export default function InsightCard({ headline, detail }) {
  return (
    <div className="insight">
      <span className="insight__icon">
        <ClockIcon />
      </span>
      <div>
        <p className="insight__title">{headline}</p>
        <p className="insight__detail">{detail}</p>
      </div>
    </div>
  );
}
