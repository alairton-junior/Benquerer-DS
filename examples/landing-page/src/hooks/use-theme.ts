import { useState } from 'react';

export type Theme = 'light' | 'dark';
const themeKey = 'benquerer-landing-theme';

function initialTheme(): Theme {
  const fromUrl = new URLSearchParams(window.location.search).get('theme');
  if (fromUrl === 'light' || fromUrl === 'dark') return fromUrl;

  try {
    const saved = window.localStorage.getItem(themeKey);
    return saved === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function useTheme() {
  const [theme, setTheme] = useState(initialTheme);

  function toggleTheme() {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);

    try {
      window.localStorage.setItem(themeKey, nextTheme);
    } catch {
      // The theme can still be changed when browser storage is unavailable.
    }

    const url = new URL(window.location.href);
    if (url.searchParams.has('theme')) {
      url.searchParams.set('theme', nextTheme);
      window.history.replaceState(window.history.state, '', url);
    }
  }

  return { theme, toggleTheme };
}
