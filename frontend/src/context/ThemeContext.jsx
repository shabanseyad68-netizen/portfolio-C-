import { createContext, useContext, useEffect, useMemo } from 'react';

// The portfolio is dark-only ("Obsidian & Electric Cyan"). The context is kept so
// existing consumers keep working, but the theme can no longer change.
const ThemeContext = createContext(null);

export function ThemeProvider({ children }) {
  useEffect(() => {
    document.documentElement.classList.add('dark');
    try {
      localStorage.removeItem('portfolio_theme');
    } catch {
      // Ignore storage errors
    }
  }, []);

  const value = useMemo(
    () => ({ theme: 'dark', isDark: true, setTheme: () => {}, toggleTheme: () => {} }),
    []
  );

  return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
