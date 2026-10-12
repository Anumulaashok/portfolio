"use client";

import { useEffect } from "react";

// Dev only: ?template=<name> stores the choice in a cookie and reloads so the server renders that template.
export function TemplateQuerySync({ current, valid }: { current: string; valid: readonly string[] }) {
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("template");
    if (!requested || requested === current || !valid.includes(requested)) return;
    document.cookie = `site-template=${requested}; path=/; SameSite=Lax`;
    window.location.reload();
  }, [current, valid]);
  return null;
}
