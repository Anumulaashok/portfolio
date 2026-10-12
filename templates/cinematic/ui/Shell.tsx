"use client";

import type { ReactNode } from "react";
import type { Command } from "@/core/command-palette/commands";
import { UiProvider, useUi } from "@/core/ui/UiProvider";
import { CommandPalette } from "./CommandPalette";

export function Shell({ commands, children }: { commands: Command[]; children: ReactNode }) {
  return (
    <UiProvider paletteEnabled={commands.length > 0}>
      {children}
      <Overlays commands={commands} />
    </UiProvider>
  );
}

function Overlays({ commands }: { commands: Command[] }) {
  const { paletteOpen, toastMessage } = useUi();
  return (
    <>
      {paletteOpen && <CommandPalette commands={commands} />}
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-4">
        {toastMessage && (
          <p className="animate-fade-in rounded-full border border-line bg-surface px-4 py-2 text-sm text-ink shadow-soft">{toastMessage}</p>
        )}
      </div>
    </>
  );
}
