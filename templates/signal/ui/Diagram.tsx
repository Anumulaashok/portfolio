import type { Diagram as DiagramData } from "@/content/schema";
import { layoutDiagram } from "@/core/case-studies/diagram";

// Filled cards on a soft panel; the emphasised node is cobalt-tinted and return paths are dashed cobalt.
export function Diagram({ diagram, idPrefix }: { diagram: DiagramData; idPrefix: string }) {
  const { nodes, edges } = layoutDiagram(diagram, 4);
  const marker = `${idPrefix}-m`;
  const markerAccent = `${idPrefix}-ma`;

  return (
    <svg viewBox={`0 0 ${diagram.width} ${diagram.height}`} role="img" aria-labelledby={`${idPrefix}-t ${idPrefix}-d`} className="w-full">
      <title id={`${idPrefix}-t`}>{diagram.title}</title>
      <desc id={`${idPrefix}-d`}>{diagram.description}</desc>
      <defs>
        <marker id={marker} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="var(--muted)" />
        </marker>
        <marker id={markerAccent} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="var(--accent)" />
        </marker>
      </defs>
      {edges.map((e) => {
        const ret = e.kind === "return";
        return (
          <g key={e.key}>
            <line
              x1={e.x1}
              y1={e.y1}
              x2={e.x2}
              y2={e.y2}
              stroke={ret ? "var(--accent)" : "var(--muted)"}
              strokeWidth={1.25}
              strokeDasharray={ret ? "5 4" : undefined}
              markerEnd={`url(#${ret ? markerAccent : marker})`}
            />
            {e.label && (
              <text x={e.labelX} y={e.labelY + 3} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill={ret ? "var(--accent)" : "var(--muted)"}>
                {e.label}
              </text>
            )}
          </g>
        );
      })}
      {nodes.map((n) => (
        <g key={n.id}>
          <rect
            x={n.x}
            y={n.y}
            width={n.w}
            height={n.h}
            rx={10}
            fill={n.emphasis ? "var(--accent-soft)" : "var(--surface)"}
            stroke={n.emphasis ? "var(--accent)" : "var(--line)"}
            strokeWidth={1.25}
          />
          <text
            x={n.x + n.w / 2}
            y={n.y + n.h / 2 + (n.sub ? -4 : 4)}
            textAnchor="middle"
            fontFamily="var(--font-display)"
            fontWeight={600}
            fontSize="13"
            fill="var(--ink)"
          >
            {n.label}
          </text>
          {n.sub && (
            <text x={n.x + n.w / 2} y={n.y + n.h / 2 + 14} textAnchor="middle" fontFamily="var(--font-mono)" fontSize="10" fill="var(--muted)">
              {n.sub}
            </text>
          )}
        </g>
      ))}
    </svg>
  );
}
