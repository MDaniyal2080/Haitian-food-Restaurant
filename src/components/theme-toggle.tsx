"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const { theme, setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const isDark = (resolvedTheme ?? theme) === "dark";

  return (
    <button
      aria-label="Toggle theme"
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="inline-flex items-center justify-center rounded-full border border-white/15 px-3 py-2 text-sm hover:bg-white/10 transition"
    >
      {mounted && isDark ? (
        <div className="flex items-center gap-2">
          <Sun size={16} /> <span>Light</span>
        </div>
      ) : (
        <div className="flex items-center gap-2">
          <Moon size={16} /> <span>Dark</span>
        </div>
      )}
    </button>
  );
}
