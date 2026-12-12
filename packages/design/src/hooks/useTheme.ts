import { useCallback, useEffect, useState, useSyncExternalStore } from "react";
import { createTheme, DARK_MEDIA_QUERY, DEFAULT_THEME_KEY, systemPrefersDark, type ThemeMode } from "../lib/theme.ts";

export interface UseThemeResult {
  /** The stored choice: system, light or dark. */
  mode: ThemeMode;
  /** What is showing now: the choice, or the OS setting under "system". */
  resolved: "light" | "dark";
  setMode: (mode: ThemeMode) => void;
}

function subscribeToSystem(onChange: () => void): () => void {
  if (typeof window === "undefined" || typeof window.matchMedia !== "function") return () => {};
  const mq = window.matchMedia(DARK_MEDIA_QUERY);
  mq.addEventListener?.("change", onChange);
  return () => mq.removeEventListener?.("change", onChange);
}

/** The theme choice, stored in localStorage and applied to <html>; follows the OS under "system". */
export function useTheme({ storageKey = DEFAULT_THEME_KEY }: { storageKey?: string } = {}): UseThemeResult {
  const [theme] = useState(() => createTheme({ storageKey }));
  const [mode, setModeState] = useState<ThemeMode>(() => (typeof window === "undefined" ? "system" : theme.get()));
  const systemDark = useSyncExternalStore(subscribeToSystem, systemPrefersDark, () => false);

  useEffect(() => {
    theme.apply(mode);
  }, [mode, theme]);

  const setMode = useCallback(
    (next: ThemeMode) => {
      theme.set(next);
      setModeState(next);
    },
    [theme],
  );

  const resolved = mode === "system" ? (systemDark ? "dark" : "light") : mode;
  return { mode, resolved, setMode };
}
