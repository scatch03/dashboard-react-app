import { useState, useTransition } from "react";

const periods = ["today", "week", "month", "year"];

function fakeMetrics(period) {
  const base = { revenue: 100000, orders: 200, users: 50 };
  const factor =
    period === "today" ? 0.1 : period === "week" ? 1 : period === "month" ? 4 : 12;
  return {
    revenue: Math.round(base.revenue * factor * (0.8 + Math.random() * 0.4)),
    orders: Math.round(base.orders * factor * (0.8 + Math.random() * 0.4)),
    users: Math.round(base.users * factor * (0.8 + Math.random() * 0.4)),
  };
}

export default function PeriodComparison() {
  const [left, setLeft] = useState("week");
  const [right, setRight] = useState("month");
  const [metricsLeft, setMetricsLeft] = useState(fakeMetrics("week"));
  const [metricsRight, setMetricsRight] = useState(fakeMetrics("month"));
  const [isPending, startTransition] = useTransition();

  const update = (side, value) => {
    startTransition(() => {
      if (side === "left") {
        setLeft(value);
        setMetricsLeft(fakeMetrics(value));
      } else {
        setRight(value);
        setMetricsRight(fakeMetrics(value));
      }
    });
  };

  const diffPercent = (a, b) => (b === 0 ? 0 : Math.round(((a - b) / b) * 100));

  return (
    <div className={`widget period-comparison ${isPending ? "pending" : ""}`}>
      <h3>Порівняння періодів</h3>
      <div className="period-selectors">
        <select value={left} onChange={(e) => update("left", e.target.value)}>
          {periods.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        <select value={right} onChange={(e) => update("right", e.target.value)}>
          {periods.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
      </div>
      <table className="comparison-table">
        <thead>
          <tr>
            <th>Метрика</th>
            <th>{left}</th>
            <th>{right}</th>
            <th>Зміна %</th>
          </tr>
        </thead>
        <tbody>
          {["revenue", "orders", "users"].map((k) => (
            <tr key={k}>
              <td>{k}</td>
              <td>{metricsLeft[k]}</td>
              <td>{metricsRight[k]}</td>
              <td>{diffPercent(metricsRight[k], metricsLeft[k])}%</td>
            </tr>
          ))}
        </tbody>
      </table>
      {isPending && <div className="comparison-loading">Оновлення даних...</div>}
    </div>
  );
}
