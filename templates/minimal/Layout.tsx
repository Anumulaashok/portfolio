import "./styles.css";
import Link from "next/link";
import type { LayoutProps } from "../_contract";
import { Controls, Shell } from "./ui/Controls";
import { Footer } from "./sections";

export function Layout({ content, config, commands, children }: LayoutProps) {
  return (
    <Shell commands={commands}>
      <a href="#main" className="m-skip">
        Skip to content
      </a>
      <div className="m-page">
        <nav aria-label="Main" className="m-bar">
          <ul>
            <li>
              <Link href="/">{content.identity.name}</Link>
            </li>
            {content.nav.map((item) => (
              <li key={item.label}>
                {item.external ? (
                  <a href={item.href} target="_blank" rel="noopener">
                    {item.label}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                ) : (
                  <Link href={item.href}>{item.label}</Link>
                )}
              </li>
            ))}
          </ul>
          <Controls allowToggle={config.theme.allowToggle} />
        </nav>
        <main id="main" tabIndex={-1} style={{ outline: "none" }}>
          {children}
        </main>
        <Footer content={content} config={config} />
      </div>
    </Shell>
  );
}
