"use client";

import { useEffect, useState } from "react";
import { useTheme as useNextTheme } from "next-themes";

type Theme = "light" | "dark";

interface ThemeContextValue {
  theme: Theme;
  toggle: () => void;
}

/**
 * Thin delegate over the root next-themes provider (mounted in app/layout.tsx).
 * Preserves the original GRC API — useTheme() -> { theme, toggle } — so
 * GrcTopBar and other GRC components work unchanged.
 */
export function useTheme(): ThemeContextValue {
  const { resolvedTheme, setTheme } = useNextTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const theme: Theme = mounted && resolvedTheme === "dark" ? "dark" : "light";
  return {
    theme,
    toggle: () => setTheme(theme === "dark" ? "light" : "dark"),
  };
}

/** Pass-through — theming is handled by the root provider now. */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
