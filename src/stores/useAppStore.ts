import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";
import { type AppSettings, appSettingsSchema } from "../schemas/appSchemas";

export type AppTheme = AppSettings["theme"];
export type AppLocale = AppSettings["language"];

interface AppState {
  theme: AppTheme;
  locale: AppLocale;
  setTheme: (theme: AppTheme) => void;
  setLocale: (locale: AppLocale) => void;
  toggleTheme: () => void;
  initTheme: () => void;
}

const getSystemTheme = (): "light" | "dark" =>
  window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";

const applyThemeToDOM = (theme: AppTheme) => {
  const effectiveTheme = theme === "system" ? getSystemTheme() : theme;
  document.documentElement.classList.toggle("dark", effectiveTheme === "dark");
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      theme: "system",
      locale: "en",
      setTheme: (theme: AppTheme) => {
        const result = appSettingsSchema.shape.theme.safeParse(theme);
        if (!result.success) {
          console.warn(
            `Invalid theme value: ${theme}. Falling back to 'light'.`,
          );
          theme = "light";
        }
        set({ theme });
        applyThemeToDOM(theme);
      },

      setLocale: (locale: AppLocale) => {
        const result = appSettingsSchema.shape.language.safeParse(locale);
        if (!result.success) {
          console.warn(
            `Invalid locale value: ${locale}. Falling back to 'en'.`,
          );
          locale = "en";
        }
        set({ locale });
      },

      toggleTheme: () => {
        const currentTheme = get().theme;
        let nextTheme: AppTheme;

        if (currentTheme === "light") nextTheme = "dark";
        else if (currentTheme === "dark") nextTheme = "system";
        else nextTheme = "light";

        get().setTheme(nextTheme);
      },

      initTheme: () => {
        const theme = get().theme;
        applyThemeToDOM(theme);

        // Listen for system theme changes
        const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");
        const handleChange = () => {
          if (get().theme === "system") {
            applyThemeToDOM("system");
          }
        };

        mediaQuery.removeEventListener("change", handleChange);
        mediaQuery.addEventListener("change", handleChange);
      },
    }),
    {
      name: "app-storage",
      storage: createJSONStorage(() => localStorage),
      // Validate and apply theme on rehydration
      onRehydrateStorage: () => (state) => {
        if (!state) return;

        const themeOk = appSettingsSchema.shape.theme.safeParse(
          state.theme,
        ).success;
        const localeOk = appSettingsSchema.shape.language.safeParse(
          state.locale,
        ).success;
        if (!themeOk || !localeOk) return;

        applyThemeToDOM(state.theme);
      },
    },
  ),
);
