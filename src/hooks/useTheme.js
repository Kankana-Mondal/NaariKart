import { useContext } from 'react';
import { ThemeContext } from '../themeContextCore.js';

export default function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used within ThemeProvider');
  return ctx;
}

