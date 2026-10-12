"use client";

import type { ReactNode } from "react";
import type { Command } from "@/core/command-palette/commands";
import { UiProvider, useUi } from "@/core/ui/UiProvider";
import { Palette } from "./Palette";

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
      {paletteOpen && <Palette commands={commands} />}
      <div role="status" aria-live="polite" className="pointer-events-none fixed inset-x-0 bottom-6 z-[60] flex justify-center px-4">
        {toastMessage && <p className="sg-card sg-in px-4 py-2 text-[14px] text-ink">{toastMessage}</p>}
      </div>
    </>
  );
}
