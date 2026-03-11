import { useAppStore, type AppTheme } from "../stores/useAppStore";

/**
 * useAppTheme
 *
 * A custom hook that provides a convenient interface for theme management.
 * Abstracts the raw store selectors so components stay decoupled from the
 * internal shape of useAppStore.
 *
 * @returns theme      - Current theme setting ("light" | "dark" | "system")
 * @returns isDark     - True when dark mode is effectively active
 * @returns setTheme   - Setter for a specific theme value
 * @returns toggleTheme - Cycles through light → dark → system
 */
export function useAppTheme() {
  const theme = useAppStore((state) => state.theme);
  const setTheme = useAppStore((state) => state.setTheme);
  const toggleTheme = useAppStore((state) => state.toggleTheme);

  const isDark =
    theme === "dark" ||
    (theme === "system" &&
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);

  return { theme, isDark, setTheme, toggleTheme } satisfies {
    theme: AppTheme;
    isDark: boolean;
    setTheme: (theme: AppTheme) => void;
    toggleTheme: () => void;
  };
}
