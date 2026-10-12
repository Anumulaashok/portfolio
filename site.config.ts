import { defineSiteConfig } from "./core/config";

export default defineSiteConfig({
  template: "cinematic", // "cinematic" | "signal" | "minimal"; SITE_TEMPLATE env overrides
  theme: { defaultMode: "template", allowToggle: true },
  sections: ["hero", "proof", "work", "experience", "skills", "education", "about", "contact"], // order + on/off
  features: { commandPalette: true, contactForm: true, heroAnimation: true, caseStudyPages: true },
  analytics: { gaId: "G-VNLJB0DHR4" },
  contactFormName: "contact",
});
