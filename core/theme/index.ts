import type { ColorTokens, TemplateTokens, ThemeMode } from "@/templates/_contract";
import type { SiteConfig } from "../config";

export const THEME_EVENT = "themechange";
export const THEME_STORAGE_KEY = "theme";

export function currentTheme(): ThemeMode {
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

export function toggleTheme(): ThemeMode {
  const next: ThemeMode = currentTheme() === "dark" ? "light" : "dark";
  document.documentElement.setAttribute("data-theme", next);
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, next);
  } catch {
    // storage unavailable; theme still applies for this page view
  }
  window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: next }));
  return next;
}

export async function copyText(value: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    return false;
  }
}

export function defaultMode(config: SiteConfig, tokens: TemplateTokens): ThemeMode | "system" {
  return config.theme.defaultMode === "template" ? tokens.preferredMode : config.theme.defaultMode;
}

// SSR fallback before the init script runs; "system" renders light until resolved.
export function initialMode(config: SiteConfig, tokens: TemplateTokens): ThemeMode {
  const mode = defaultMode(config, tokens);
  return mode === "system" ? "light" : mode;
}

// Runs before paint: stored choice (if toggling is allowed) → configured default → system preference.
export function themeInitScript(config: SiteConfig, tokens: TemplateTokens) {
  const mode = JSON.stringify(defaultMode(config, tokens));
  const allowStored = JSON.stringify(config.theme.allowToggle);
  return `(function(){var d=document.documentElement,m=${mode},t=null;try{if(${allowStored})t=localStorage.getItem("${THEME_STORAGE_KEY}")}catch(e){}if(t!=="light"&&t!=="dark")t=m==="system"?(matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light"):m;d.setAttribute("data-theme",t)})();`;
}

const toVarName = (key: string) => `--${key.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`)}`;

function block(tokens: ColorTokens) {
  return Object.entries(tokens)
    .map(([key, value]) => `${toVarName(key)}:${value}`)
    .join(";");
}

// Colour tokens become CSS custom properties; templates' stylesheets only reference var(--*).
export function tokensCss(tokens: TemplateTokens) {
  return `:root{${block(tokens.dark)};color-scheme:dark}:root[data-theme="light"]{${block(tokens.light)};color-scheme:light}`;
}
