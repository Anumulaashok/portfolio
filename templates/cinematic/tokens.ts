import type { TemplateTokens } from "../_contract";

export const tokens = {
  preferredMode: "dark",
  dark: {
    bg: "#1c211f",
    surface: "#242a27",
    ink: "#eef0ec",
    muted: "#a3aba5",
    line: "#343b37",
    accent: "#e4b363",
    accentInk: "#1c211f",
    scrim: "rgb(28 33 31 / 0.72)",
    shadow: "rgb(0 0 0 / 0.18)",
    fieldSlate: "#8693a0",
    fieldSage: "#96a89b",
    fieldWarm: "#e4b363",
    fieldCool: "#8fb3d9",
  },
  light: {
    bg: "#f2f3ef",
    surface: "#ffffff",
    ink: "#18201c",
    muted: "#5e6862",
    line: "#daddd6",
    // Brief asked for #9a6a12 (4.24:1 on bg); darkened minimally to pass AA.
    accent: "#8f6310",
    accentInk: "#ffffff",
    scrim: "rgb(242 243 239 / 0.78)",
    shadow: "rgb(24 32 28 / 0.08)",
    fieldSlate: "#7d8a93",
    fieldSage: "#8a9a8f",
    fieldWarm: "#b9862c",
    fieldCool: "#6f93bf",
  },
} satisfies TemplateTokens;
