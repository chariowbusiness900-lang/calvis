import { useCallback, useEffect, useState } from "react";
import { useUIStore } from "@/stores/useUIStore";
import type { ResolvedTheme } from "@/types/ui";

const DARK_QUERY = "(prefers-color-scheme: dark)";
const THEME_COLOR_DARK = "#050B1A";
const THEME_COLOR_LIGHT = "#EFF6FF";

/**
 * Applique le thème effectif à la racine du document.
 * - "system" suit prefers-color-scheme en temps réel ;
 * - "light" et "dark" sont des choix manuels persistés dans calvis_theme.
 * Le premier peint est déjà géré par le script inline de index.html.
 */
export function useTheme() {
  const theme = useUIStore((state) => state.theme);
  const setTheme = useUIStore((state) => state.setTheme);

  const [systemDark, setSystemDark] = useState<boolean>(() => {
    return typeof window !== "undefined" && window.matchMedia(DARK_QUERY).matches;
  });

  useEffect(() => {
    const media = window.matchMedia(DARK_QUERY);
    const handleChange = (event: MediaQueryListEvent) => {
      setSystemDark(event.matches);
    };
    media.addEventListener("change", handleChange);
    return () => media.removeEventListener("change", handleChange);
  }, []);

  const resolvedTheme: ResolvedTheme = theme === "system" ? (systemDark ? "dark" : "light") : theme;

  useEffect(() => {
    const root = document.documentElement;
    const isDark = resolvedTheme === "dark";
    root.classList.toggle("dark", isDark);
    root.dataset.theme = theme;
    root.style.backgroundColor = isDark ? THEME_COLOR_DARK : THEME_COLOR_LIGHT;
    root.style.colorScheme = isDark ? "dark" : "light";

    const color = isDark ? THEME_COLOR_DARK : THEME_COLOR_LIGHT;
    document
      .querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')
      .forEach((meta) => meta.setAttribute("content", color));
  }, [resolvedTheme, theme]);

  const toggleTheme = useCallback(() => {
    setTheme(resolvedTheme === "dark" ? "light" : "dark");
  }, [resolvedTheme, setTheme]);

  return { theme, resolvedTheme, setTheme, toggleTheme };
}
