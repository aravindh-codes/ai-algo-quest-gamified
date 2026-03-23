import { Graph, NodeId, GraphNode } from "../../types";

function heuristic(a: GraphNode, b: GraphNode) {
  if (a.x == null || a.y == null || b.x == null || b.y == null) return 0;
  const dx = a.x - b.x;
  const dy = a.y - b.y;
  return Math.sqrt(dx * dx + dy * dy);
}

export function aStar(graph: Graph, start: NodeId, goal: NodeId) {
  const nodesById = Object.fromEntries(graph.nodes.map((n) => [n.id, n]));
  const open = new Set<NodeId>([start]);
  const cameFrom: Record<string, string | null> = {};
  const gScore: Record<string, number> = {};
  const fScore: Record<string, number> = {};

  for (const n of graph.nodes) {
    gScore[n.id] = Infinity;
    fScore[n.id] = Infinity;
  }
  gScore[start] = 0;
  fScore[start] = heuristic(nodesById[start], nodesById[goal]);

  while (open.size) {
    let current: NodeId | null = null;
    let best = Infinity;
    for (const n of open) {
      if (fScore[n] < best) {
        best = fScore[n];
        current = n;
      }
    }
    if (!current) break;
    if (current === goal) {
      const path: NodeId[] = [];
      let cur: string | null = current;
      while (cur) {
        path.push(cur);
        cur = cameFrom[cur] ?? null;
      }
      return path.reverse();
    }

    open.delete(current);
    const neighbors = graph.edges.filter((e) => e.source === current);
    for (const edge of neighbors) {
      const tentative = gScore[current] + (edge.weight ?? 1);
      if (tentative < gScore[edge.target]) {
        cameFrom[edge.target] = current;
        gScore[edge.target] = tentative;
        fScore[edge.target] = tentative + heuristic(nodesById[edge.target], nodesById[goal]);
        open.add(edge.target);
      }
    }
  }

  return [];
}
