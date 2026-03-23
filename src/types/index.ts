export type NodeId = string;

export interface GraphNode {
  id: NodeId;
  label?: string;
  x?: number;
  y?: number;
  weight?: number;
}

export interface GraphEdge {
  source: NodeId;
  target: NodeId;
  weight?: number;
}

export interface Graph {
  nodes: GraphNode[];
  edges: GraphEdge[];
}

// Problem and Level Types
export type AlgorithmType = 'bfs' | 'dfs' | 'astar' | 'nqueens' | 'constraint' | 'sorting';
export type ConstraintProblemType = 'graph-coloring' | 'knapsack' | 'tsp' | 'scheduling';

export interface ProblemIntro {
  title: string;
  description: string;
  complexity: string;
  realWorldUse: string;
  learnPoints: string[];
}

export interface Level {
  id: string;
  algorithmType: AlgorithmType;
  levelNumber: number;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  intro: ProblemIntro;
  data: any;
  expectedSolution?: string[];
  timeLimit?: number;
  learningOutcomes?: string[];
  tutorial?: string;
  hints?: string[];
}

export interface AlgorithmWorld {
  id: AlgorithmType;
  name: string;
  description: string;
  icon: string;
  color: string;
  levels: Level[];
  unlocked: boolean;
}
