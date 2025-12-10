import { useTheme } from "../../contexts/ThemeContext";
import Button from "./Button";

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme();
  const next = theme === "light" ? "dark" : "light";

  return (
    <Button variant="ghost" onClick={() => setTheme(next)}>
      Тема: {theme} → {next}
    </Button>
  );
}
