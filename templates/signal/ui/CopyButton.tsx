"use client";

import { useCopy } from "@/core/hooks";

export function CopyButton({ value, label }: { value: string; label: string }) {
  const copy = useCopy();
  return (
    <button
      type="button"
      onClick={() => copy(value, `${label} copied to clipboard`)}
      className="rounded-md border border-line px-2 py-0.5 text-[12px] font-medium text-muted hover:border-accent hover:text-ink"
    >
      Copy<span className="sr-only"> {label.toLowerCase()}</span>
    </button>
  );
}
