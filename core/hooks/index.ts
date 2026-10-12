"use client";

import { useCallback, useEffect, useState } from "react";
import { THEME_EVENT, copyText, currentTheme, toggleTheme } from "../theme";
import { useUi } from "../ui/UiProvider";
import type { ThemeMode } from "@/templates/_contract";

export function useThemeMode() {
  const [mode, setMode] = useState<ThemeMode>("dark");
  useEffect(() => {
    setMode(currentTheme());
    const sync = () => setMode(currentTheme());
    window.addEventListener(THEME_EVENT, sync);
    return () => window.removeEventListener(THEME_EVENT, sync);
  }, []);
  return { mode, toggle: () => setMode(toggleTheme()) };
}

// "⌘K" on Apple platforms, "Ctrl K" elsewhere.
export function useShortcutLabel() {
  const [label, setLabel] = useState("⌘K");
  useEffect(() => {
    if (!/Mac|iPhone|iPad/.test(navigator.platform)) setLabel("Ctrl K");
  }, []);
  return label;
}

export function useCopy() {
  const { toast } = useUi();
  return useCallback(
    async (value: string, success: string) => toast((await copyText(value)) ? success : `Copy failed — ${value}`),
    [toast]
  );
}

export function useMediaQuery(query: string) {
  const [matches, setMatches] = useState(false);
  useEffect(() => {
    const mql = window.matchMedia(query);
    setMatches(mql.matches);
    const onChange = () => setMatches(mql.matches);
    mql.addEventListener("change", onChange);
    return () => mql.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

export function usePrefersReducedMotion() {
  return useMediaQuery("(prefers-reduced-motion: reduce)");
}
