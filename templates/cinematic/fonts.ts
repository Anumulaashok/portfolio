import { Inter, Inter_Tight, Instrument_Serif, JetBrains_Mono } from "next/font/google";

const interTight = Inter_Tight({ subsets: ["latin"], variable: "--font-inter-tight", weight: ["500", "600"], display: "swap" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter", weight: ["400", "500", "600"], display: "swap" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains", weight: ["400"], display: "swap", preload: false });
const instrument = Instrument_Serif({
  subsets: ["latin"],
  variable: "--font-instrument",
  weight: "400",
  style: "italic",
  display: "swap",
  preload: false,
});

export const fontClassName = [interTight, inter, jetbrains, instrument].map((f) => f.variable).join(" ");
