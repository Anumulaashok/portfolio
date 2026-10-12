import type { Diagram as DiagramData } from "@/content/schema";
import { layoutDiagram } from "@/core/case-studies/diagram";

// Monochrome line drawing; return paths dashed.
export function Diagram({ diagram, idPrefix }: { diagram: DiagramData; idPrefix: string }) {
  const { nodes, edges } = layoutDiagram(diagram);
  const marker = `${idPrefix}-m`;
  return (
    <svg viewBox={`0 0 ${diagram.width} ${diagram.height}`} role="img" aria-labelledby={`${idPrefix}-t ${idPrefix}-d`}>
      <title id={`${idPrefix}-t`}>{diagram.title}</title>
      <desc id={`${idPrefix}-d`}>{diagram.description}</desc>
      <defs>
        <marker id={marker} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="var(--muted)" />
        </marker>
      </defs>
      {edges.map((e) => (
        <g key={e.key}>
          <line x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke="var(--muted)" strokeDasharray={e.kind === "return" ? "4 3" : undefined} markerEnd={`url(#${marker})`} />
          {e.label && (
            <text x={e.labelX} y={e.labelY + 3} textAnchor="middle" fontSize="10" fill="var(--muted)">
              {e.label}
            </text>
          )}
        </g>
      ))}
      {nodes.map((n) => (
        <g key={n.id}>
          <rect x={n.x} y={n.y} width={n.w} height={n.h} rx={4} fill="var(--surface)" stroke={n.emphasis ? "var(--ink)" : "var(--muted)"} strokeWidth={n.emphasis ? 1.5 : 1} />
          <text x={n.x + n.w / 2} y={n.y + n.h / 2 + (n.sub ? -4 : 4)} textAnchor="middle" fontSize="13" fontWeight={600} fill="var(--ink)">
            {n.label}
          </text>
          {n.sub && (
            <text x={n.x + n.w / 2} y={n.y + n.h / 2 + 14} textAnchor="middle" fontSize="10" fill="var(--muted)">
              {n.sub}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}
