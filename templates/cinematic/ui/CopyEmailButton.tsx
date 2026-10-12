"use client";

import { useCopy } from "@/core/hooks";

export function CopyEmailButton({ email, className = "" }: { email: string; className?: string }) {
  const copy = useCopy();
  return (
    <button
      type="button"
      onClick={() => copy(email, "Email copied to clipboard")}
      className={`rounded-full border border-line px-3 py-1 text-[13px] text-muted transition-colors duration-200 ease-out hover:border-accent hover:text-ink ${className}`}
    >
      Copy<span className="sr-only"> email address</span>
    </button>
  );
}
