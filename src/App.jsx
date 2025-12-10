import { Suspense } from "react";
import { ThemeProvider } from "./contexts/ThemeContext";
import { FilterProvider } from "./contexts/FilterContext";
import { DataProvider } from "./contexts/DataContext";
import Dashboard from "./pages/Dashboard/Dashboard";

export default function App() {
  return (
    <ThemeProvider>
      <DataProvider>
        <FilterProvider>
          <Suspense fallback={<div className="app-loading">Завантаження дашборду...</div>}>
            <Dashboard />
          </Suspense>
        </FilterProvider>
      </DataProvider>
    </ThemeProvider>
  );
}

