import { useContext, createContext, useState, useEffect, use, useMemo } from "react";

const ThemeContext = createContext(null);

function loadInitialTheme() {
  return new Promise((resolve) => {
    const saved = window.localStorage.getItem("theme") || "light";
    setTimeout(() => resolve(saved), 200);
  });
}

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState("light");
  
  useEffect(() => {
    (async () => {
        setTheme(await loadInitialTheme());
    }) ()
  }, []);
  useEffect(() => {
      document.documentElement.dataset.theme = theme;
      window.localStorage.setItem("theme", theme);
  }, [theme]);

  const value = useMemo(() => ({ theme, setTheme }), [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) {
    throw new Error("useTheme must be used within ThemeProvider");
  }
  return ctx;
}
