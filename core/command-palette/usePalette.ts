"use client";

import { useEffect, useId, useMemo, useRef, useState, type KeyboardEvent } from "react";
import { usePathname, useRouter } from "next/navigation";
import { copyText, toggleTheme } from "../theme";
import { useUi } from "../ui/UiProvider";
import { filterCommands, type Command } from "./commands";

// Headless combobox/listbox palette: filtering, keyboard, focus trap and command execution.
export function usePalette(commands: Command[]) {
  const { closePalette, toast } = useUi();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listId = useId();
  const router = useRouter();
  const pathname = usePathname();

  const results = useMemo(() => filterCommands(commands, query), [commands, query]);

  useEffect(() => {
    inputRef.current?.focus();
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = overflow;
    };
  }, []);

  useEffect(() => setActive(0), [query]);

  useEffect(() => {
    document.getElementById(`${listId}-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [active, listId]);

  const run = async (command: Command) => {
    if (command.kind === "copy") {
      const ok = await copyText(command.value);
      closePalette();
      toast(ok ? command.toast : `Copy failed — ${command.value}`);
      return;
    }
    if (command.kind === "theme") {
      const next = toggleTheme();
      toast(`${next === "dark" ? "Dark" : "Light"} theme on`);
      return;
    }
    closePalette();
    if (command.kind === "external") {
      if (command.href.startsWith("http")) window.open(command.href, "_blank", "noopener");
      else window.location.href = command.href;
      return;
    }
    const hash = command.href.split("#")[1];
    if (pathname === "/" && hash) {
      const target = document.getElementById(hash);
      window.history.replaceState(null, "", `#${hash}`);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
      target?.focus({ preventScroll: true });
    } else {
      router.push(command.href);
    }
  };

  const onKeyDown = (e: KeyboardEvent<HTMLElement>) => {
    if (e.key === "Escape" || ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k")) {
      e.preventDefault();
      closePalette();
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((i) => (results.length ? (i + 1) % results.length : 0));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((i) => (results.length ? (i - 1 + results.length) % results.length : 0));
    } else if (e.key === "Home") {
      e.preventDefault();
      setActive(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActive(Math.max(results.length - 1, 0));
    } else if (e.key === "Enter") {
      e.preventDefault();
      const command = results[active];
      if (command) void run(command);
    } else if (e.key === "Tab") {
      // Single focus stop: keep focus trapped on the search input.
      e.preventDefault();
    }
  };

  const optionId = (index: number) => `${listId}-${index}`;

  return {
    results,
    active,
    close: closePalette,
    dialogProps: { role: "dialog" as const, "aria-modal": true, "aria-label": "Command palette", onKeyDown },
    inputProps: {
      ref: inputRef,
      role: "combobox" as const,
      "aria-expanded": true,
      "aria-controls": listId,
      "aria-autocomplete": "list" as const,
      "aria-activedescendant": results.length ? optionId(active) : undefined,
      "aria-label": "Search commands",
      placeholder: "Jump to a section, copy email, open resume…",
      value: query,
      onChange: (e: React.ChangeEvent<HTMLInputElement>) => setQuery(e.target.value),
    },
    listProps: { id: listId, role: "listbox" as const, "aria-label": "Commands" },
    optionProps: (index: number) => ({
      id: optionId(index),
      role: "option" as const,
      "aria-selected": index === active,
      onMouseMove: () => setActive(index),
      onClick: () => void run(results[index]),
    }),
    // Group headings are shown before the first command of each group.
    isGroupStart: (index: number) => index === 0 || results[index - 1].group !== results[index].group,
  };
}
