import type { Diagram, DiagramEdge, DiagramNode } from "@/content/schema";

export type LaidOutEdge = DiagramEdge & {
  key: string;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  labelX: number;
  labelY: number;
};

const center = (n: DiagramNode) => ({ x: n.x + n.w / 2, y: n.y + n.h / 2 });

// Distance along (dx, dy) from a node's centre to its border, plus a small gap.
function exitDistance(n: DiagramNode, dx: number, dy: number, gap: number) {
  const tx = dx === 0 ? Infinity : n.w / 2 / Math.abs(dx);
  const ty = dy === 0 ? Infinity : n.h / 2 / Math.abs(dy);
  return Math.min(tx, ty) + gap;
}

// Pure geometry: clips centre-to-centre lines to node borders; templates decide how to draw them.
export function layoutDiagram(diagram: Diagram, gap = 3) {
  const byId = new Map(diagram.nodes.map((n) => [n.id, n]));
  const edges: LaidOutEdge[] = diagram.edges.map((edge, i) => {
    const a = byId.get(edge.from)!;
    const b = byId.get(edge.to)!;
    const ca = center(a);
    const cb = center(b);
    const len = Math.hypot(cb.x - ca.x, cb.y - ca.y) || 1;
    const ux = (cb.x - ca.x) / len;
    const uy = (cb.y - ca.y) / len;
    // Perpendicular shift keeps paired edges (request + response) from overlapping.
    const px = -uy * edge.offset;
    const py = ux * edge.offset;
    const da = exitDistance(a, ux, uy, gap);
    const db = exitDistance(b, ux, uy, gap + 2);
    const x1 = ca.x + px + ux * da;
    const y1 = ca.y + py + uy * da;
    const x2 = cb.x + px - ux * db;
    const y2 = cb.y + py - uy * db;
    const side = edge.offset === 0 ? -1 : Math.sign(edge.offset);
    return {
      ...edge,
      key: `${edge.from}-${edge.to}-${i}`,
      x1,
      y1,
      x2,
      y2,
      labelX: (x1 + x2) / 2 + -uy * 10 * side,
      labelY: (y1 + y2) / 2 + ux * 10 * side,
    };
  });
  return { nodes: diagram.nodes, edges };
}
