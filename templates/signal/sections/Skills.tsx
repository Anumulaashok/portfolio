import type { SectionProps } from "../../_contract";
import { Chips } from "../ui/Chips";
import { SectionHeader } from "./SectionHeader";

export function Skills({ content }: SectionProps) {
  return (
    <section id="skills" tabIndex={-1} aria-labelledby="skills-title" className="sg-section border-t border-line focus:outline-none">
      <div className="sg-container">
        <SectionHeader id="skills-title" kicker="stack" title="Skills" />
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {content.skills.map((group) => (
            <div key={group.group} className="sg-card p-5">
              <h3 className="sg-h3 text-ink">{group.group}</h3>
              <Chips items={group.items} className="mt-4" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
