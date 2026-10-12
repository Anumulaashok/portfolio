import "./styles.css";
import type { LayoutProps } from "../_contract";
import { Navigation } from "./ui/Navigation";
import { RevealObserver } from "./ui/RevealObserver";
import { Shell } from "./ui/Shell";
import { Footer } from "./sections/Footer";

export function Layout({ content, config, commands, children }: LayoutProps) {
  return (
    <Shell commands={commands}>
      <a href="#main" className="skip-link">
        Skip to content
      </a>
      <Navigation name={content.identity.name} items={content.nav} allowToggle={config.theme.allowToggle} />
      <main id="main" tabIndex={-1} className="focus:outline-none">
        {children}
      </main>
      <Footer content={content} config={config} />
      <RevealObserver />
    </Shell>
  );
}
