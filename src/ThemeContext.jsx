import { useEffect, useMemo, useState } from 'react';
import { ThemeContext } from './themeContextCore.js';

export default function ThemeProvider({ children }) {
  const STORAGE_KEY = 'naarikart_theme';

  const safeParseTheme = (raw) => {
    if (raw !== 'light' && raw !== 'dark') return null;
    return raw;
  };

  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const saved = safeParseTheme(localStorage.getItem(STORAGE_KEY));
    const next = saved ?? 'light';

    queueMicrotask(() => {
      setTheme(next);
      document.documentElement.dataset.theme = next;
    });
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem(STORAGE_KEY, next);
      document.documentElement.dataset.theme = next;
      return next;
    });
  };

  const value = useMemo(() => ({ theme, toggleTheme, setTheme }), [theme]);

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}


