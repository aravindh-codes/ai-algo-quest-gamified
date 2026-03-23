import { Graph, NodeId } from "../../types";

export function bfs(graph: Graph, start: NodeId) {
  const visited = new Set<NodeId>();
  const queue: NodeId[] = [start];
  const order: NodeId[] = [];

  while (queue.length) {
    const node = queue.shift()!;
    if (visited.has(node)) continue;
    visited.add(node);
    order.push(node);
    const neighbors = graph.edges
      .filter((e) => e.source === node)
      .map((e) => e.target)
      .filter((n) => !visited.has(n));
    queue.push(...neighbors);
  }

  return order;
}
