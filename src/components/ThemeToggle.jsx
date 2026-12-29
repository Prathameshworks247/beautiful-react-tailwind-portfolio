import { Moon, Sun } from "lucide-react";
import { useState } from "react";

export const ThemeToggle = () => {
  const [isDark, setIsDark] = useState(() =>
    document.documentElement.classList.contains("dark")
  );

  const toggle = () => {
    document.documentElement.classList.toggle("dark", !isDark);
    localStorage.setItem("mode", isDark ? "light" : "dark");
    setIsDark(!isDark);
  };

  return (
    <button
      onClick={toggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="fixed bottom-5 right-5 z-20 cursor-pointer border-3 border-foreground bg-background p-3 transition-colors hover:bg-foreground hover:text-background"
    >
      {isDark ? <Sun size={20} /> : <Moon size={20} />}
    </button>
  );
};
