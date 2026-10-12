"use client";

import type { Command } from "@/core/command-palette/commands";
import { usePalette } from "@/core/command-palette/usePalette";

export function CommandPalette({ commands }: { commands: Command[] }) {
  const p = usePalette(commands);

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-[12vh]">
      <div className="absolute inset-0 bg-bg/70" aria-hidden="true" onClick={p.close} />
      <div
        {...p.dialogProps}
        className="animate-fade-in relative w-full max-w-[560px] overflow-hidden rounded-block border border-line bg-surface shadow-soft"
      >
        <div className="flex items-center gap-3 border-b border-line px-4">
          <span aria-hidden="true" className="font-mono text-sm text-muted">
            ⌘K
          </span>
          <input {...p.inputProps} className="h-14 w-full bg-transparent text-base text-ink placeholder:text-muted focus:outline-none" />
          <button
            type="button"
            onClick={p.close}
            className="rounded-full border border-line px-2 py-0.5 font-mono text-xs text-muted hover:text-ink"
          >
            Esc
          </button>
        </div>
        <ul {...p.listProps} className="max-h-[52vh] overflow-y-auto p-2">
          {p.results.length === 0 && (
            <li role="presentation" className="px-3 py-6 text-center text-sm text-muted">
              No matching commands
            </li>
          )}
          {p.results.map((command, index) => (
            <li key={command.id} role="presentation">
              {p.isGroupStart(index) && (
                <p aria-hidden="true" className="eyebrow px-3 pb-1 pt-3 text-[11px]">
                  {command.group}
                </p>
              )}
              <div
                {...p.optionProps(index)}
                className={`flex cursor-pointer items-center justify-between gap-4 rounded-[8px] px-3 py-2.5 text-[15px] text-ink ${
                  index === p.active ? "bg-bg" : ""
                }`}
              >
                <span className="flex items-center gap-2">
                  {index === p.active && (
                    <span aria-hidden="true" className="text-accent">
                      →
                    </span>
                  )}
                  {command.label}
                </span>
                {command.hint && <span className="truncate text-sm text-muted">{command.hint}</span>}
              </div>
            </li>
          ))}
        </ul>
        <p className="border-t border-line px-4 py-2 text-xs text-muted">
          <span aria-hidden="true">↑↓</span> to move · Enter to run · Esc to close
        </p>
      </div>
    </div>
  );
}
