import type { TemplateTokens } from "../_contract";

export const tokens = {
  preferredMode: "system",
  light: {
    bg: "#fbfbfa",
    surface: "#ffffff",
    ink: "#1a1a1a",
    muted: "#595959",
    line: "#e4e4e2",
    accent: "#2b5ccf",
    accentInk: "#ffffff",
  },
  dark: {
    bg: "#141414",
    surface: "#1c1c1c",
    ink: "#ededed",
    muted: "#a3a3a3",
    line: "#2e2e2e",
    accent: "#8fb0ff",
    accentInk: "#141414",
  },
} satisfies TemplateTokens;
