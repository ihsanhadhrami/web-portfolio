import { createContext } from 'react';

export type Theme = 'dark' | 'light';

export interface ThemeContextValue {
  theme: Theme;
  setTheme: (theme: Theme) => void;
  toggleTheme: () => void;
}

export const ThemeContext = createContext<ThemeContextValue | null>(null);

/** Also read by public/theme-init.js before React loads; keep them in step. */
export const THEME_STORAGE_KEY = 'portfolio-theme';
