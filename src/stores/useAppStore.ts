import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import type { AppSettings } from '../schemas/appSchemas';

export type AppTheme = AppSettings['theme'];

interface AppState {
  theme: AppTheme;
  setTheme: (theme: AppTheme) => void;
  toggleTheme: () => void;
  initTheme: () => void;
}

const getSystemTheme = (): 'light' | 'dark' =>
  window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';

const applyThemeToDOM = (theme: AppTheme) => {
  const effectiveTheme = theme === 'system' ? getSystemTheme() : theme;
  document.documentElement.classList.toggle('dark', effectiveTheme === 'dark');
};

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      theme: 'system',
      setTheme: (theme: AppTheme) => {
        set({ theme });
        applyThemeToDOM(theme);
      },

      toggleTheme: () => {
        const currentTheme = get().theme;
        let nextTheme: AppTheme;
        
        if (currentTheme === 'light') nextTheme = 'dark';
        else if (currentTheme === 'dark') nextTheme = 'system';
        else nextTheme = 'light';
        
        get().setTheme(nextTheme);
      },
      
      initTheme: () => {
        const theme = get().theme;
        applyThemeToDOM(theme);

        // Listen for system theme changes
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
        const handleChange = () => {
          if (get().theme === 'system') {
            applyThemeToDOM('system');
          }
        };

        mediaQuery.removeEventListener('change', handleChange);
        mediaQuery.addEventListener('change', handleChange);
      },
    }),
    {
      name: 'app-storage',
      storage: createJSONStorage(() => localStorage),
      onRehydrateStorage: () => (state) => {
        if (state) {
          applyThemeToDOM(state.theme);
        }
      },
    }
  )
);
