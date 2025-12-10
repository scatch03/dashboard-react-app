import { useTransition } from "react";
import { useFilters } from "../../contexts/FilterContext";
import FilterPanel from "../common/FilterPanel";

const sections = [
  { id: "overview", label: "📊 Огляд" },
  { id: "sales", label: "💰 Продажі" },
  { id: "users", label: "👥 Користувачі" },
  { id: "analytics", label: "📈 Аналітика" },
];

export default function Sidebar() {
  const { section, setSection } = useFilters();
  const [isPending, startTransition] = useTransition();

  return (
    <aside className={`sidebar ${isPending ? "pending" : ""}`}>
      <nav className="sidebar-nav">
        {sections.map((s) => (
          <button
            key={s.id}
            className={section === s.id ? "active" : ""}
            onClick={() => startTransition(() => setSection(s.id))}
          >
            {s.label}
          </button>
        ))}
      </nav>
      <FilterPanel />
    </aside>
  );
}
