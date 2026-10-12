import "./styles.css";
import type { LayoutProps } from "../_contract";
import { TopBar } from "./ui/TopBar";
import { Shell } from "./ui/Shell";
import { Footer } from "./sections/Footer";

export function Layout({ content, config, commands, children }: LayoutProps) {
  return (
    <Shell commands={commands}>
      <a href="#main" className="sg-skip">
        Skip to content
      </a>
      <TopBar name={content.identity.name} role={content.identity.role} items={content.nav} allowToggle={config.theme.allowToggle} />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        {children}
      </main>
      <Footer content={content} config={config} />
    </Shell>
  );
}
