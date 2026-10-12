import type { Diagram as DiagramData } from "@/content/schema";
import { layoutDiagram } from "@/core/case-studies/diagram";

// Hairline boxes in mono type; the emphasised node and return paths use the accent.
export function Diagram({ diagram, idPrefix }: { diagram: DiagramData; idPrefix: string }) {
  const { nodes, edges } = layoutDiagram(diagram);
  const titleId = `${idPrefix}-title`;
  const descId = `${idPrefix}-desc`;
  const arrow = `${idPrefix}-arrow`;
  const arrowAccent = `${idPrefix}-arrow-accent`;

  return (
    <svg viewBox={`0 0 ${diagram.width} ${diagram.height}`} role="img" aria-labelledby={`${titleId} ${descId}`} className="w-full">
      <title id={titleId}>{diagram.title}</title>
      <desc id={descId}>{diagram.description}</desc>
      <defs>
        <marker id={arrow} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="var(--muted)" />
        </marker>
        <marker id={arrowAccent} markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto">
          <path d="M0,0 L8,4 L0,8 Z" fill="var(--accent)" />
        </marker>
      </defs>
      {nodes.map((n) => (
        <g key={n.id}>
          <rect
            x={n.x}
            y={n.y}
            width={n.w}
            height={n.h}
            rx={8}
            fill="var(--bg)"
            stroke={n.emphasis ? "var(--accent)" : "var(--muted)"}
            strokeWidth={n.emphasis ? 1.5 : 1}
          />
          <text
            x={n.x + n.w / 2}
            y={n.y + n.h / 2 + (n.sub ? -4 : 4)}
            textAnchor="middle"
            fontFamily="var(--font-mono)"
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
              strokeDasharray={ret ? "4 3" : undefined}
              markerEnd={`url(#${ret ? arrowAccent : arrow})`}
            />
            {e.label && (
              <text
                x={e.labelX}
                y={e.labelY + 3}
                textAnchor="middle"
                fontFamily="var(--font-mono)"
                fontSize="10"
                fill={ret ? "var(--accent)" : "var(--muted)"}
              >
                {e.label}
              </text>
            )}
          </g>
        );
      })}
    </svg>
  );
}
