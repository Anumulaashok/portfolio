import type { TemplateTokens } from "../_contract";

export const tokens = {
  preferredMode: "light",
  light: {
    bg: "#f6f7f9",
    surface: "#ffffff",
    ink: "#0e1726",
    muted: "#5b6576",
    line: "#e3e7ee",
    accent: "#2f5bff",
    accentInk: "#ffffff",
    accentSoft: "#e8eeff",
    chart: "#e8a33d",
    chartMuted: "#c9d0dc",
    shadow: "rgb(14 23 38 / 0.06)",
  },
  dark: {
    bg: "#0f141c",
    surface: "#161d28",
    ink: "#e8ecf3",
    muted: "#9aa4b5",
    line: "#263042",
    // #2f5bff is ~3.5:1 on the dark bg; lightened cobalt keeps text links AA.
    accent: "#7c9bff",
    accentInk: "#0f141c",
    accentSoft: "#1c2740",
    chart: "#e8a33d",
    chartMuted: "#3a4558",
    shadow: "rgb(0 0 0 / 0.3)",
  },
} satisfies TemplateTokens;
