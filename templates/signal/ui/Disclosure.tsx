"use client";

import { useId, useState } from "react";

export function Disclosure({ items }: { items: readonly string[] }) {
  const [open, setOpen] = useState(false);
  const id = useId();
  if (items.length === 0) return null;
  return (
    <div className="mt-3">
      <button
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1.5 text-[14px] font-medium text-accent hover:underline"
      >
        {open ? "Hide details" : `Show ${items.length} more`}
        <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true" className={`transition-transform duration-150 ${open ? "rotate-180" : ""}`}>
          <path d="M2 4.5 6 8l4-3.5" fill="none" stroke="currentColor" strokeWidth="1.5" />
        </svg>
      </button>
      <ul id={id} hidden={!open} className="mt-3 list-disc space-y-2 pl-5 text-[15px] text-muted marker:text-muted">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}
