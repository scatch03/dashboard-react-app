import { useId } from "react";
import { formatCurrency } from "../../utils/formatters";

export default function StatsCard({ title, value, diff }) {
  const id = useId();
  const isPositive = diff >= 0;

  const formatted =
    typeof value === "number" && title.includes("дохід")
      ? formatCurrency(value)
      : value;

  return (
    <div className="widget stats-card" aria-labelledby={id}>
      <div className="stats-header" id={id}>
        {title}
      </div>
      <div className="stats-value">{formatted}</div>
      <div className={`stats-diff ${isPositive ? "up" : "down"}`}>
        {isPositive ? "↑" : "↓"} {Math.abs(diff)}%
      </div>
    </div>
  );
}
