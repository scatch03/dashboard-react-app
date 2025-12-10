import { useTransition } from "react";
import { useFilters } from "../../contexts/FilterContext";
import { useTheme } from "../../contexts/ThemeContext";
import ThemeToggle from "../ui/ThemeToggle";
import Button from "../ui/Button";

const periods = ["today", "week", "month", "year"];

export default function Header() {
  const { period, setPeriod } = useFilters();
  const { theme } = useTheme();
  const [isPending, startTransition] = useTransition();

  const handlePeriodChange = (p) => {
    startTransition(() => setPeriod(p));
  };

  return (
    <header className="header">
      <div className="header-left">
        <div className="logo">Analytics Dashboard</div>
        <div className="period-select">
          {periods.map((p) => (
            <Button
              key={p}
              variant={p === period ? "primary" : "ghost"}
              onClick={() => handlePeriodChange(p)}
            > {p} </Button>
          ))}
        </div>
        {isPending && <span className="header-loading">Оновлення...</span>}
      </div>
      <div className="header-right">
        <span className="theme-label">Тема: {theme}</span>
        <ThemeToggle />
      </div>
    </header>
  );
}
