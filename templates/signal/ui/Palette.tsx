"use client";

import type { Command } from "@/core/command-palette/commands";
import { usePalette } from "@/core/command-palette/usePalette";

export function Palette({ commands }: { commands: Command[] }) {
  const p = usePalette(commands);
  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[14vh]">
      <div className="absolute inset-0 bg-ink/30" aria-hidden="true" onClick={p.close} />
      <div {...p.dialogProps} className="sg-card sg-in relative w-full max-w-[600px] overflow-hidden">
        <div className="flex items-center gap-3 border-b border-line px-4">
          <svg viewBox="0 0 16 16" width="16" height="16" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" className="text-muted">
            <circle cx="7" cy="7" r="4.5" />
            <path d="m10.5 10.5 3 3" strokeLinecap="round" />
          </svg>
          <input {...p.inputProps} className="h-14 w-full bg-transparent text-[16px] text-ink placeholder:text-muted focus:outline-none" />
          <button type="button" onClick={p.close} className="rounded border border-line px-1.5 py-0.5 font-mono text-[11px] text-muted hover:text-ink">
            Esc
          </button>
        </div>
        <ul {...p.listProps} className="max-h-[52vh] overflow-y-auto p-2">
          {p.results.length === 0 && (
            <li role="presentation" className="px-3 py-6 text-center text-[14px] text-muted">
              No matching commands
            </li>
          )}
          {p.results.map((command, index) => (
            <li key={command.id} role="presentation">
              {p.isGroupStart(index) && (
                <p aria-hidden="true" className="px-3 pb-1 pt-3 font-mono text-[11px] text-muted">
                  {command.group}
                </p>
              )}
              <div
                {...p.optionProps(index)}
                className={`flex cursor-pointer items-center justify-between gap-4 rounded-lg px-3 py-2.5 text-[15px] ${
                  index === p.active ? "bg-accent text-accent-ink" : "text-ink"
                }`}
              >
                <span>{command.label}</span>
                {command.hint && (
                  <span className={`truncate text-[13px] ${index === p.active ? "text-accent-ink" : "text-muted"}`}>{command.hint}</span>
                )}
              </div>
            </li>
          ))}
        </ul>
        <p className="border-t border-line px-4 py-2 text-[12px] text-muted">↑↓ to move · Enter to run · Esc to close</p>
      </div>
    </div>
  );
}
