"use client";

import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/cn";
import { useThemeContext } from "@/components/providers/ThemeProvider";

export function ThemeToggle() {
  const { theme, toggleTheme } = useThemeContext();
  const isDark = theme === "dark";

  return (
    <button
      type="button"
      data-testid="theme-toggle"
      onClick={toggleTheme}
      className={cn(
        "fixed top-6 right-6 z-50 flex h-10 w-10 items-center justify-center rounded-full",
        "bg-white/90 shadow-md ring-1 ring-slate-200/80 backdrop-blur-sm transition-all",
        "hover:scale-105 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500",
        "dark:bg-slate-800/90 dark:ring-slate-700",
      )}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
    >
      {isDark ? (
        <Sun className="h-4 w-4 text-amber-400" />
      ) : (
        <Moon className="h-4 w-4 text-slate-600" />
      )}
    </button>
  );
}
