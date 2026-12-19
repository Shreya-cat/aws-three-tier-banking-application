import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ThemeProvider } from 'styled-components';
import {
  DEFAULT_THEME_PREFS,
  getSystemMode,
  loadThemePrefs,
  resolveThemeTokens,
  saveThemePrefs,
} from '../theme';

const ThemeContext = createContext({
  prefs: DEFAULT_THEME_PREFS,
  tokens: resolveThemeTokens(DEFAULT_THEME_PREFS),
  setPresetId: () => {},
  setMode: () => {},
  setCustomAccent: () => {},
  resetTheme: () => {},
});

export function NexaThemeProvider({ children }) {
  const [prefs, setPrefs] = useState(() => loadThemePrefs());
  const [systemMode, setSystemMode] = useState(() => getSystemMode());

  useEffect(() => {
    saveThemePrefs(prefs);
  }, [prefs]);

  useEffect(() => {
    if (typeof window === 'undefined' || !window.matchMedia) return undefined;
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    const onChange = () => setSystemMode(mq.matches ? 'dark' : 'light');
    if (mq.addEventListener) {
      mq.addEventListener('change', onChange);
      return () => mq.removeEventListener('change', onChange);
    }
    mq.addListener(onChange);
    return () => mq.removeListener(onChange);
  }, []);

  const tokens = useMemo(() => {
    const resolved = resolveThemeTokens(prefs);
    if (prefs.mode === 'system' && resolved.effectiveMode !== systemMode) {
      return resolveThemeTokens({ ...prefs, mode: systemMode });
    }
    return resolved;
  }, [prefs, systemMode]);

  const value = useMemo(
    () => ({
      prefs,
      tokens,
      setPresetId: (presetId) => setPrefs((prev) => ({ ...prev, presetId })),
      setMode: (mode) => setPrefs((prev) => ({ ...prev, mode })),
      setCustomAccent: (customAccent) => setPrefs((prev) => ({ ...prev, customAccent })),
      resetTheme: () => setPrefs(DEFAULT_THEME_PREFS),
    }),
    [prefs, tokens]
  );

  return (
    <ThemeContext.Provider value={value}>
      <ThemeProvider theme={tokens}>{children}</ThemeProvider>
    </ThemeContext.Provider>
  );
}

export function useNexaTheme() {
  return useContext(ThemeContext);
}
