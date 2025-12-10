import { useFilters } from "../../contexts/FilterContext";

export default function FilterPanel() {
  const { globalFilters } = useFilters();
  // Для демоверсії просто показуємо, що фільтри є
  return (
    <div className="filter-panel">
      <h4>Фільтри (демо)</h4>
      <p>Категорії: {globalFilters.categories.join(", ") || "-"}</p>
      <p>
        Ціна: {globalFilters.priceRange[0]} - {globalFilters.priceRange[1]}
      </p>
    </div>
  );
}
