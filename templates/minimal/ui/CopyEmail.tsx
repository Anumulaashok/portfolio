"use client";

import { useCopy } from "@/core/hooks";

export function CopyEmail({ email }: { email: string }) {
  const copy = useCopy();
  return (
    <button type="button" className="m-btn m-screen-only" onClick={() => copy(email, "Email copied to clipboard")}>
      Copy<span className="sr-only"> email address</span>
    </button>
  );
}
