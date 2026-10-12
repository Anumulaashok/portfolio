"use client";

import Link from "next/link";
import type { NavItem } from "@/core/content";
import { useShortcutLabel, useThemeMode } from "@/core/hooks";
import { useUi } from "@/core/ui/UiProvider";

export function TopBar({ name, role, items, allowToggle }: { name: string; role: string; items: NavItem[]; allowToggle: boolean }) {
  const { openPalette, paletteEnabled } = useUi();
  const shortcut = useShortcutLabel();
  const { mode, toggle } = useThemeMode();

  return (
    <header className="sticky top-0 z-30 border-b border-line bg-bg/90 backdrop-blur">
      <nav aria-label="Main" className="sg-container flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5">
          <span aria-hidden="true" className="grid h-7 w-7 place-items-center rounded-lg bg-accent font-display text-[13px] font-bold text-accent-ink">
            {name
              .split(" ")
              .map((p) => p[0])
              .join("")}
          </span>
          <span className="font-display text-[15px] font-semibold text-ink">{name}</span>
          <span className="hidden text-[13px] text-muted lg:inline">· {role}</span>
        </Link>
        <div className="flex items-center gap-2">
          <ul className="hidden items-center gap-1 text-[14px] md:flex">
            {items.map((item) => (
              <li key={item.label}>
                {item.external ? (
                  <a href={item.href} target="_blank" rel="noopener" className="rounded-md px-2.5 py-1.5 text-ink hover:bg-surface">
                    {item.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <Link href={item.href} className="rounded-md px-2.5 py-1.5 text-ink hover:bg-surface">
                    {item.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          {paletteEnabled && (
            <button
              type="button"
              onClick={(e) => openPalette(e.currentTarget)}
              aria-keyshortcuts="Meta+K Control+K"
              className="flex h-9 items-center gap-2 rounded-lg border border-line bg-surface px-3 text-[13px] text-muted hover:border-accent"
            >
              <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
                <circle cx="7" cy="7" r="4.5" />
                <path d="m10.5 10.5 3 3" strokeLinecap="round" />
              </svg>
              <span className="text-ink">Search</span>
              <span className="sr-only">: open command palette</span>
              <kbd aria-hidden="true" className="rounded border border-line px-1 font-mono text-[11px]">
                {shortcut}
              </kbd>
            </button>
          )}
          {allowToggle && (
            <button
              type="button"
              onClick={toggle}
              aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} theme`}
              className="grid h-9 w-9 place-items-center rounded-lg border border-line bg-surface text-muted hover:text-ink"
            >
              <svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5">
                {mode === "dark" ? (
                  <>
                    <circle cx="10" cy="10" r="3.5" />
                    <path d="M10 2v2M10 16v2M2 10h2M16 10h2M4.3 4.3l1.4 1.4M14.3 14.3l1.4 1.4M4.3 15.7l1.4-1.4M14.3 5.7l1.4-1.4" strokeLinecap="round" />
                  </>
                ) : (
                  <path d="M16 12.5A6.5 6.5 0 0 1 7.5 4a6.5 6.5 0 1 0 8.5 8.5Z" strokeLinejoin="round" />
                )}
              </svg>
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}
