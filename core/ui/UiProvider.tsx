"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";

type UiContextValue = {
  toastMessage: string;
  toast: (message: string) => void;
  paletteEnabled: boolean;
  paletteOpen: boolean;
  openPalette: (trigger?: HTMLElement | null) => void;
  closePalette: () => void;
};

const UiContext = createContext<UiContextValue | null>(null);

export function useUi() {
  const ctx = useContext(UiContext);
  if (!ctx) throw new Error("useUi must be used inside UiProvider");
  return ctx;
}

// Headless state for the toast and ⌘K palette; templates render both from useUi().
export function UiProvider({ paletteEnabled, children }: { paletteEnabled: boolean; children: ReactNode }) {
  const [toastMessage, setToastMessage] = useState("");
  const [paletteOpen, setPaletteOpen] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  const returnFocus = useRef<HTMLElement | null>(null);

  const toast = useCallback((text: string) => {
    window.clearTimeout(timer.current);
    setToastMessage(text);
    timer.current = window.setTimeout(() => setToastMessage(""), 2400);
  }, []);

  const openPalette = useCallback(
    (trigger?: HTMLElement | null) => {
      if (!paletteEnabled) return;
      returnFocus.current = trigger ?? (document.activeElement as HTMLElement | null);
      setPaletteOpen(true);
    },
    [paletteEnabled]
  );

  const closePalette = useCallback(() => {
    setPaletteOpen(false);
    window.requestAnimationFrame(() => returnFocus.current?.focus());
  }, []);

  useEffect(() => {
    if (!paletteEnabled) return;
    // Opening only; the palette closes itself on Esc or a second ⌘K.
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k" && !paletteOpen) {
        e.preventDefault();
        returnFocus.current = document.activeElement as HTMLElement | null;
        setPaletteOpen(true);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [paletteEnabled, paletteOpen]);

  return (
    <UiContext.Provider value={{ toastMessage, toast, paletteEnabled, paletteOpen, openPalette, closePalette }}>
      {children}
    </UiContext.Provider>
  );
}
