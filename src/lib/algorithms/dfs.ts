import { Graph, NodeId } from "../../types";

export function dfs(graph: Graph, start: NodeId) {
  const visited = new Set<NodeId>();
  const order: NodeId[] = [];

  function visit(node: NodeId) {
    if (visited.has(node)) return;
    visited.add(node);
    order.push(node);
    const neighbors = graph.edges.filter((e) => e.source === node).map((e) => e.target);
    for (const n of neighbors) visit(n);
  }

  visit(start);
  return order;
}
