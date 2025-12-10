import { useState, useTransition } from "react";
import { useFilters } from "../../contexts/FilterContext";

export default function SalesChart({ salesData }) {
  const { period } = useFilters();
  const [localPeriod, setLocalPeriod] = useState(period);
  const [chartData, setChartData] = useState(salesData.weekly);
  const [isPending, startTransition] = useTransition();

  const handleChange = (p) => {
    console.log(salesData)
    startTransition(() => {
      setLocalPeriod(p);
      if (p === "today") setChartData(salesData.daily);
      else if (p === "week") setChartData(salesData.weekly);
      else if (p === "month") setChartData(salesData.monthly);
      else setChartData(salesData.yearly);
    });
  };

  return (
    <div className={`widget sales-chart ${isPending ? "pending" : ""}`}>
      <div className="widget-header">
        <h3>Графік продажів ({localPeriod})</h3>
        <select value={localPeriod} onChange={(e) => handleChange(e.target.value)}>
          <option value="today">Сьогодні</option>
          <option value="week">Тиждень</option>
          <option value="month">Місяць</option>
          <option value="year">Рік</option>
        </select>
      </div>
      <div className="chart-body">
        <div className="chart-bars">
          {chartData.map((p) => (
            <div key={p.label} className="chart-bar">
              <div className="chart-bar-fill" style={{ height: `${p.value}%` }} />
              <span className="chart-bar-label">{p.label}</span>
            </div>
          ))}
        </div>
      </div>
      {isPending && <div className="chart-loading">Оновлення графіка...</div>}
    </div>
  );
}
