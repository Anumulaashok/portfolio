"use client";

import type { ReactNode } from "react";
import type { Command } from "@/core/command-palette/commands";
import { usePalette } from "@/core/command-palette/usePalette";
import { useShortcutLabel, useThemeMode } from "@/core/hooks";
import { UiProvider, useUi } from "@/core/ui/UiProvider";

export function Shell({ commands, children }: { commands: Command[]; children: ReactNode }) {
  return (
    <UiProvider paletteEnabled={commands.length > 0}>
      {children}
      <Overlays commands={commands} />
    </UiProvider>
  );
}

export function Controls({ allowToggle }: { allowToggle: boolean }) {
  const { openPalette, paletteEnabled } = useUi();
  const shortcut = useShortcutLabel();
  const { mode, toggle } = useThemeMode();
  return (
    <div className="m-controls">
      {paletteEnabled && (
        <button type="button" className="m-btn" onClick={(e) => openPalette(e.currentTarget)} aria-keyshortcuts="Meta+K Control+K">
          <span className="sr-only">Command palette </span>
          <kbd aria-hidden="true">{shortcut}</kbd>
        </button>
      )}
      {allowToggle && (
        <button type="button" className="m-btn" onClick={toggle} aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} theme`}>
          {mode === "dark" ? "Light" : "Dark"}
        </button>
      )}
    </div>
  );
}

function Overlays({ commands }: { commands: Command[] }) {
  const { paletteOpen, toastMessage } = useUi();
  return (
    <>
      {paletteOpen && <Palette commands={commands} />}
      <div role="status" aria-live="polite" className="m-toast">
        {toastMessage && <p>{toastMessage}</p>}
      </div>
    </>
  );
}

function Palette({ commands }: { commands: Command[] }) {
  const p = usePalette(commands);
  return (
    <div className="m-palette" onClick={(e) => e.target === e.currentTarget && p.close()}>
      <div {...p.dialogProps} className="m-palette-box">
        <input {...p.inputProps} />
        <ul {...p.listProps}>
          {p.results.length === 0 && <li role="presentation" className="m-group">No matching commands</li>}
          {p.results.map((command, index) => (
            <li key={command.id} role="presentation">
              {p.isGroupStart(index) && (
                <p aria-hidden="true" className="m-group">
                  {command.group}
                </p>
              )}
              <div {...p.optionProps(index)}>
                <span>{command.label}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
