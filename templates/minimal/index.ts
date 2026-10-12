import type { TemplateModule } from "../_contract";
import { tokens } from "./tokens";
import { Layout } from "./Layout";
import { About, CaseStudy, Contact, Education, Experience, Footer, Hero, Proof, Skills, Work } from "./sections";

const minimal = {
  name: "minimal",
  htmlClassName: "",
  tokens,
  assets: {},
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

export default minimal;
