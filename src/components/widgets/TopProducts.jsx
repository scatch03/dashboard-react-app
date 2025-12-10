import { useState } from "react";
import { formatCurrency } from "../../utils/formatters";

export default function TopProducts({ products }) {
  const [sortBy, setSortBy] = useState("salesCount");

  const sorted = [...products]
    .sort((a, b) => b[sortBy] - a[sortBy])
    .slice(0, 10);

  const maxValue = Math.max(...sorted.map((p) => p[sortBy] || 1), 1);

  return (
    <div className="widget top-products">
      <div className="widget-header">
        <h3>Топ продуктів</h3>
        <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
          <option value="salesCount">За продажами</option>
          <option value="revenue">За доходом</option>
        </select>
      </div>
      <ul className="top-products-list">
        {sorted.map((p) => (
          <li key={p.id}>
            <div className="top-products-line">
              <span className="name">{p.name}</span>
              <span className="numbers">
                {p.salesCount} / {formatCurrency(p.revenue)}
              </span>
            </div>
            <div className="progress">
              <div
                className="progress-fill"
                style={{ width: `${(p[sortBy] / maxValue) * 100}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
