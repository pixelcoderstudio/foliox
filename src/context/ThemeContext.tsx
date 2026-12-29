import { createContext, useContext, useLayoutEffect, useState, type ReactNode } from 'react';
import type { Theme } from '@/data/profile';
import { readLocal, saveLocal } from '@/utils/storage';
import { useToast } from './ToastContext';

const ThemeContext = createContext<{ theme: Theme; setTheme: (value: Theme) => boolean } | null>(null);
export const useTheme = () => useContext(ThemeContext)!;

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, changeTheme] = useState<Theme>(() =>
    readLocal<Theme>('theme', 'light') === 'dark' ? 'dark' : 'light',
  );
  const notify = useToast();

  useLayoutEffect(() => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.removeProperty('background-color');
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', theme === 'dark' ? '#181818' : '#F7F6F2');
  }, [theme]);

  function setTheme(value: Theme) {
    changeTheme(value);
    const saved = saveLocal('theme', value);
    if (!saved) notify('Local storage unavailable. Theme changed for this visit only.', true);
    return saved;
  }

  return <ThemeContext.Provider value={{ theme, setTheme }}>{children}</ThemeContext.Provider>;
}
