"use client";

import { useEffect, useId, useState } from "react";
import type { Demo } from "@/content/schema";
import { usePrefersReducedMotion } from "@/core/hooks";

const STAGES = ["Question", "Embed", "Retrieve", "Agent", "LLM", "Chart"] as const;
const LAST = STAGES.length - 1;
const STEP_MS = 520;

// Pre-scripted replay: no network calls. Renders complete on the server; animates only after a pick.
export function RagDemo({ demo }: { demo: Demo }) {
  const [selected, setSelected] = useState(0);
  const [stage, setStage] = useState<number>(LAST);
  const reduced = usePrefersReducedMotion();
  const name = useId();
  const q = demo.questions[selected];

  useEffect(() => {
    if (stage >= LAST) return;
    const timer = window.setTimeout(() => setStage((s) => s + 1), STEP_MS);
    return () => window.clearTimeout(timer);
  }, [stage]);

  const pick = (index: number) => {
    setSelected(index);
    setStage(reduced ? LAST : 0);
  };

  const details = [
    q.question,
    `${demo.stages.embed}: question → vector`,
    `${demo.stages.retrieve} · ${q.retrieved.join(" · ")}`,
    `${demo.stages.agent} · ${q.agentStep}`,
    `${demo.stages.llm} · ${q.answer}`,
  ];
  const max = Math.max(...q.chart.bars.map((b) => b.value));

  return (
    <section aria-labelledby={`${name}-title`} className="sg-card overflow-hidden">
      <header className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-5 py-4">
        <h2 id={`${name}-title`} className="font-display text-[16px] font-semibold text-ink">
          {demo.title}
        </h2>
        <span className="rounded-full border border-line px-2.5 py-0.5 font-mono text-[11px] text-muted">pre-scripted replay</span>
      </header>

      <fieldset className="border-b border-line px-5 py-4">
        <legend className="sr-only">Pick a question</legend>
        <div className="flex flex-col gap-2">
          {demo.questions.map((item, index) => (
            <label
              key={item.question}
              className={`flex cursor-pointer items-start gap-3 rounded-[10px] border px-3 py-2 text-[14px] leading-snug transition-colors duration-150 has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-accent ${
                index === selected ? "border-accent bg-accent-soft text-ink" : "border-line text-ink hover:border-muted"
              }`}
            >
              <input
                type="radio"
                name={name}
                checked={index === selected}
                onChange={() => pick(index)}
                className="mt-[3px] accent-[var(--accent)]"
              />
              {item.question}
            </label>
          ))}
        </div>
      </fieldset>

      <ol className="px-5 py-4" aria-label="Pipeline steps">
        {STAGES.map((label, index) => {
          const done = index <= stage;
          return (
            <li key={label} className="relative grid grid-cols-[22px_72px_minmax(0,1fr)] items-start gap-2 py-1.5 text-[13px]">
              <span
                aria-hidden="true"
                className={`mt-[5px] h-2.5 w-2.5 rounded-full border ${done ? "border-accent bg-accent" : "border-line bg-surface"}`}
              />
              <span className="font-mono text-[12px] text-muted">{label}</span>
              {index < LAST ? (
                <span key={`${selected}-${index}-${done}`} className={done ? "sg-in text-ink" : "text-muted"}>
                  {done ? details[index] : "waiting…"}
                </span>
              ) : (
                <span className={done ? "text-ink" : "text-muted"}>{done ? q.chart.label : "waiting…"}</span>
              )}
            </li>
          );
        })}
      </ol>

      <div className="border-t border-line px-5 py-4" aria-live="polite">
        {stage >= LAST && (
          <figure key={selected} className="sg-in">
            <ul className="grid gap-2">
              {q.chart.bars.map((bar) => (
                <li key={bar.label} className="grid grid-cols-[80px_minmax(0,1fr)_32px] items-center gap-3 text-[13px]">
                  <span className="truncate text-ink">{bar.label}</span>
                  <span className="h-3 rounded-full bg-line">
                    <span
                      className={`block h-3 rounded-full ${bar.value === max ? "bg-chart" : "bg-chart-muted"}`}
                      style={{ width: `${(bar.value / max) * 100}%` }}
                    />
                  </span>
                  <span className="text-right font-mono text-[12px] text-ink">{bar.value}</span>
                </li>
              ))}
            </ul>
            <figcaption className="mt-3 text-[12px] leading-snug text-muted">{demo.disclaimer}</figcaption>
          </figure>
        )}
      </div>
    </section>
  );
}
