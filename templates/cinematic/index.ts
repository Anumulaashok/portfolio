import type { TemplateModule } from "../_contract";
import { fontClassName } from "./fonts";
import { posterSvg } from "./field";
import { tokens } from "./tokens";
import { Layout } from "./Layout";
import { Hero } from "./sections/Hero";
import { Proof } from "./sections/Proof";
import { Work } from "./sections/Work";
import { Experience } from "./sections/Experience";
import { Skills } from "./sections/Skills";
import { Education } from "./sections/Education";
import { About } from "./sections/About";
import { Contact } from "./sections/Contact";
import { Footer } from "./sections/Footer";
import { CaseStudy } from "./sections/CaseStudy";

const svg = "image/svg+xml";

const cinematic = {
  name: "cinematic",
  htmlClassName: fontClassName,
  tokens,
  assets: {
    "field-dark.svg": { contentType: svg, body: () => posterSvg("dark") },
    "field-light.svg": { contentType: svg, body: () => posterSvg("light") },
  },
  Layout,
  Hero,
  Proof,
  Work,
  Experience,
  Skills,
  Education,
  About,
  Contact,
  Footer,
  CaseStudy,
} satisfies TemplateModule;

export default cinematic;
