import { Graph } from "../types";
import { bfs } from "./algorithms/bfs";
import { dfs } from "./algorithms/dfs";
import { aStar } from "./algorithms/astar";

export type Level = {
  id: string;
  title: string;
  world: string;
  graph?: Graph;
  type: "demo" | "puzzle" | "timed";
  hint?: string;
  target?: string;
};

export function runAlgorithm(level: Level, algo: "bfs" | "dfs" | "astar", start?: string, goal?: string) {
  if (!level.graph) return { order: [], path: [] };
  if (algo === "bfs") {
    return { order: bfs(level.graph, start ?? level.graph.nodes[0].id), path: [] };
  }
  if (algo === "dfs") {
    return { order: dfs(level.graph, start ?? level.graph.nodes[0].id), path: [] };
  }
  if (algo === "astar") {
    const path = aStar(level.graph, start ?? level.graph.nodes[0].id, goal ?? level.target ?? level.graph.nodes[0].id);
    return { order: [], path };
  }
  return { order: [], path: [] };
}
