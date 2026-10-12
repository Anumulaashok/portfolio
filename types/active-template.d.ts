// Aliased at build time in next.config.ts to templates/<SITE_TEMPLATE | site.config template>.
declare module "@active-template" {
  const template: import("../templates/_contract").ActiveTemplateModule;
  export default template;
}
