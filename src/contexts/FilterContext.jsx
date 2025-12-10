import { createContext, useContext, useState } from "react";

const FilterContext = createContext(null);

export function FilterProvider({ children }) {
  const [period, setPeriod] = useState("week");
  const [section, setSection] = useState("overview");
  const [globalFilters, setGlobalFilters] = useState({
    categories: [],
    priceRange: [0, 100000],
    regions: [],
  });

  const value = {
    period,
    setPeriod,
    section,
    setSection,
    globalFilters,
    setGlobalFilters,
  };

  return <FilterContext.Provider value={value}>{children}</FilterContext.Provider>;
}

export function useFilters() {
  const ctx = useContext(FilterContext);
  if (!ctx) throw new Error("useFilters must be used within FilterProvider");
  return ctx;
}
