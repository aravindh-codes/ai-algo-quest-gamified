import { AlgorithmWorld, Level } from "../types/index";

// Sorting Levels
export const sortingLevels: Level[] = [
  {
    id: "sorting-1",
    algorithmType: "sorting" as any,
    levelNumber: 1,
    title: "Bubble Sort visualizer",
    description: "Watch how elements bubble up to their correct positions. Smallest/Largest values move like bubbles!",
    difficulty: "Easy",
    intro: {
      title: "Bubble Sort",
      description: "Bubble Sort is one of the simplest sorting algorithms. It works by repeatedly swapping adjacent elements if they are in the wrong order.",
      complexity: "Time: O(n²) | Space: O(1)",
      realWorldUse: "Simple data organization, educational visualization",
      learnPoints: [
        "In-place sorting (O(1) extra space)",
        "Stable sorting algorithm",
        "Multiple passes over the array"
      ]
    },
    data: { array: [50, 20, 40, 10, 30] },
    expectedSolution: ["10", "20", "30", "40", "50"], // Store as strings for consistency
    learningOutcomes: [
      "Understand the mechanics of adjacent swaps",
      "Learn how values gradually reach their final positions",
      "Observe the quadratic time complexity in action"
    ],
    hints: [
      "The largest value will 'bubble' to the end of the array first.",
      "Keep swapping adjacent elements if the left one is bigger than the right."
    ]
  },
  {
    id: "sorting-2",
    algorithmType: "sorting" as any,
    levelNumber: 2,
    title: "Selection Strike",
    description: "Find the minimum element and swap it into place. Precise and calculated!",
    difficulty: "Medium",
    intro: { 
      title: "Selection Sort",
      description: "Selection sort finds the minimum element from the unsorted sublist and moves it to the sorted sublist.",
      complexity: "Time: O(n²) | Space: O(1)",
      realWorldUse: "Small datasets, memory-constrained environments",
      learnPoints: ["Min-finding logic", "In-place swapping", "Consistent performance"]
    },
    data: { array: [15, 8, 22, 4, 12, 18] },
    expectedSolution: ["4", "8", "12", "15", "18", "22"],
    learningOutcomes: ["Master selection logic", "Understand swap efficiency"],
    hints: [
      "Find the absolute smallest number in the unsorted part and swap it to the front.",
      "Unlike bubble sort, selection sort only does one swap per pass."
    ]
  }
];

// BFS Levels
export const bfsLevels: Level[] = [
  {
    id: "bfs-1",
    algorithmType: "bfs",
    levelNumber: 1,
    title: "Find the Shortest Path",
    description: "Navigate from node A to node F using BFS.",
    difficulty: "Easy",
    intro: {
      title: "Breadth-First Search (BFS)",
      description: "BFS explores a graph level by level.",
      complexity: "Time: O(V+E) | Space: O(V)",
      realWorldUse: "GPS navigation, web crawling",
      learnPoints: ["Queue usage", "Layered exploration"]
    },
    data: {
      nodes: [
        { id: "A", x: 100, y: 100 }, { id: "B", x: 200, y: 100 }, { id: "C", x: 100, y: 200 },
        { id: "D", x: 200, y: 200 }, { id: "E", x: 300, y: 150 }, { id: "F", x: 300, y: 250 }
      ],
      edges: [
        { source: "A", target: "B" }, { source: "A", target: "C" }, { source: "B", target: "D" },
        { source: "B", target: "E" }, { source: "C", target: "D" }, { source: "D", target: "F" },
        { source: "E", target: "F" }
      ]
    },
    expectedSolution: ["A", "B", "D", "F"],
    learningOutcomes: ["Shortest path logic"],
    hints: [
      "BFS explores in concentric circles. Check all neighbors at distance 1 first.",
      "The shortest path in this graph is exactly 3 steps."
    ]
  },
  {
    id: "bfs-2",
    algorithmType: "bfs",
    levelNumber: 2,
    title: "The Labyrinth Expansion",
    description: "A larger graph. Find the most efficient way to reach I.",
    difficulty: "Medium",
    intro: {
        title: "Large Scale BFS",
        description: "Scale your skills to larger networks.",
        complexity: "O(V+E)",
        realWorldUse: "Social graphs",
        learnPoints: ["Layered search", "Optimal pathing"]
    },
    data: {
      nodes: [
        { id: "A", x: 50, y: 150 }, { id: "B", x: 150, y: 50 }, { id: "C", x: 150, y: 250 },
        { id: "D", x: 250, y: 50 }, { id: "E", x: 250, y: 150 }, { id: "F", x: 250, y: 250 },
        { id: "G", x: 350, y: 80 }, { id: "H", x: 350, y: 220 }, { id: "I", x: 450, y: 150 }
      ],
      edges: [
        { source: "A", target: "B" }, { source: "A", target: "C" }, { source: "B", target: "D" },
        { source: "B", target: "E" }, { source: "C", target: "E" }, { source: "C", target: "F" },
        { source: "D", target: "G" }, { source: "E", target: "G" }, { source: "E", target: "H" },
        { source: "F", target: "H" }, { source: "G", target: "I" }, { source: "H", target: "I" }
      ]
    },
    expectedSolution: ["A", "B", "D", "G", "I"],
    learningOutcomes: ["Master larger graph traversal"],
    hints: [
      "There are several ways to reach 'I', but only one is the shortest.",
      "Node 'E' is a central hub, but is it the fastest route to 'G'?"
    ]
  }
];

// DFS Levels
export const dfsLevels: Level[] = [
  {
    id: "dfs-1",
    algorithmType: "dfs",
    levelNumber: 1,
    title: "Deep Dive",
    description: "Explore from node A to node G using DFS.",
    difficulty: "Easy",
    intro: {
      title: "Depth-First Search (DFS)",
      description: "DFS goes deep before backtracking.",
      complexity: "Time: O(V+E)",
      realWorldUse: "Maze solving, cycle detection",
      learnPoints: ["Stack usage", "Backtracking"]
    },
    data: {
      nodes: [
        { id: "A", x: 100, y: 100 }, { id: "B", x: 200, y: 80 }, { id: "C", x: 300, y: 100 },
        { id: "D", x: 150, y: 200 }, { id: "E", x: 250, y: 220 }, { id: "F", x: 350, y: 200 },
        { id: "G", x: 250, y: 320 }
      ],
      edges: [
        { source: "A", target: "B" }, { source: "A", target: "D" }, { source: "B", target: "C" },
        { source: "B", target: "E" }, { source: "C", target: "F" }, { source: "D", target: "E" },
        { source: "E", target: "G" }, { source: "F", target: "G" }
      ]
    },
    expectedSolution: ["A", "B", "C", "F", "G"],
    learningOutcomes: ["Master depth-first logic"],
    hints: [
      "DFS follows one path as far as it can go. Try the alphabetically first neighbor.",
      "If you hit a dead end, backtrack to the last node with unvisited neighbors."
    ]
  },
  {
    id: "dfs-2",
    algorithmType: "dfs",
    levelNumber: 2,
    title: "The Spider's Web",
    description: "A dense graph. Find the exit at Node J.",
    difficulty: "Medium",
    intro: {
        title: "Complex DFS",
        description: "Backtrack through a web of nodes.",
        complexity: "O(V+E)",
        realWorldUse: "Topological sorting",
        learnPoints: ["Deep exploration"]
    },
    data: {
      nodes: [
        { id: "A", x: 50, y: 150 }, { id: "B", x: 150, y: 50 }, { id: "C", x: 150, y: 150 }, 
        { id: "D", x: 150, y: 250 }, { id: "E", x: 250, y: 50 }, { id: "F", x: 250, y: 150 },
        { id: "G", x: 250, y: 250 }, { id: "H", x: 350, y: 100 }, { id: "I", x: 350, y: 200 },
        { id: "J", x: 450, y: 150 }
      ],
      edges: [
        { source: "A", target: "B" }, { source: "A", target: "C" }, { source: "A", target: "D" },
        { source: "B", target: "E" }, { source: "C", target: "F" }, { source: "D", target: "G" },
        { source: "E", target: "H" }, { source: "F", target: "H" }, { source: "F", target: "I" },
        { source: "G", target: "I" }, { source: "H", target: "J" }, { source: "I", target: "J" }
      ]
    },
    expectedSolution: ["A", "D", "G", "I", "J"],
    learningOutcomes: ["Handle complex backtracking"],
    hints: [
      "Node 'C' and 'F' seem like an easy path, but they might lead to a longer route.",
      "Focus on reaching the bottom-most nodes early."
    ]
  }
];

// A* Levels
export const astarLevels: Level[] = [
  {
    id: "astar-1",
    algorithmType: "astar",
    levelNumber: 1,
    title: "Optimal Pathfinding",
    description: "Find the route using A* heuristic search.",
    difficulty: "Easy",
    intro: {
      title: "A* Algorithm",
      description: "Heuristic-guided optimal search.",
      complexity: "Time: O(E log V)",
      realWorldUse: "Video games",
      learnPoints: ["Heuristics", "Optimal pathfinding"]
    },
    data: {
      nodes: [
        { id: "A", x: 50, y: 50, weight: 0 }, { id: "B", x: 150, y: 50, weight: 1 },
        { id: "C", x: 250, y: 50, weight: 2 }, { id: "D", x: 100, y: 150, weight: 1 },
        { id: "E", x: 200, y: 150, weight: 2 }, { id: "F", x: 300, y: 250, weight: 3 }
      ],
      edges: [
        { source: "A", target: "B", weight: 1 }, { source: "A", target: "D", weight: 2 },
        { source: "B", target: "C", weight: 1 }, { source: "B", target: "D", weight: 1 },
        { source: "B", target: "E", weight: 2 }, { source: "C", target: "E", weight: 1 },
        { source: "D", target: "E", weight: 1 }, { source: "E", target: "F", weight: 2 },
        { source: "C", target: "F", weight: 3 }
      ]
    },
    expectedSolution: ["A", "B", "E", "F"],
    learningOutcomes: ["Understand A* logic"],
    hints: [
      "A* uses f = g + h. Look for nodes with the lowest combined cost.",
      "The heuristic (h) guides you right, but don't ignore the actual path cost (g)."
    ]
  },
  {
    id: "astar-2",
    algorithmType: "astar",
    levelNumber: 2,
    title: "Mountain Pass",
    description: "Navigate through weighted mountains to find G.",
    difficulty: "Medium",
    intro: {
        title: "Weighted A*",
        description: "Terrain costs matter.",
        complexity: "O(E log V)",
        realWorldUse: "Logistics",
        learnPoints: ["Weighted optimization"]
    },
    data: {
      nodes: [
        { id: "A", x: 50, y: 150, weight: 0 }, { id: "B", x: 150, y: 50, weight: 2 },
        { id: "C", x: 150, y: 250, weight: 1 }, { id: "D", x: 250, y: 50, weight: 4 },
        { id: "E", x: 250, y: 250, weight: 1 }, { id: "F", x: 350, y: 150, weight: 2 },
        { id: "G", x: 450, y: 150, weight: 3 }
      ],
      edges: [
        { source: "A", target: "B", weight: 3 }, { source: "A", target: "C", weight: 1 },
        { source: "B", target: "D", weight: 2 }, { source: "C", target: "E", weight: 1 },
        { source: "D", target: "F", weight: 1 }, { source: "E", target: "F", weight: 2 },
        { source: "F", target: "G", weight: 2 }
      ]
    },
    expectedSolution: ["A", "C", "E", "F", "G"],
    learningOutcomes: ["Distance-based optimization"],
    hints: [
      "The 'Mountain Pass' via Node 'B' is expensive. Is there a lower-cost valley?",
      "Node 'C' has a very low weight, making it a great strategic choice."
    ]
  }
];

// N-Queens Levels
export const nqueensLevels: Level[] = [
  {
    id: "nqueens-1",
    algorithmType: "nqueens",
    levelNumber: 1,
    title: "Four Queens Challenge",
    description: "Place 4 queens on a 4x4 board.",
    difficulty: "Easy",
    intro: {
      title: "N-Queens",
      description: "Backtracking challenge.",
      complexity: "O(N!)",
      realWorldUse: "Constraint solving",
      learnPoints: ["State search"]
    },
    data: { boardSize: 4 },
    expectedSolution: ["1", "3", "0", "2"], // Store as strings for consistency
    learningOutcomes: ["Understand backtracking"],
    hints: [
      "No two queens can share a row, column, or diagonal.",
      "If row 1 has a queen at column 1, row 2 cannot have one at column 0, 1, or 2."
    ]
  },
  {
    id: "nqueens-2",
    algorithmType: "nqueens",
    levelNumber: 2,
    title: "The Grand Council",
    description: "Place 8 queens on an 8x8 board.",
    difficulty: "Hard",
    intro: { 
      title: "8-Queens",
      description: "Large scale backtracking.",
      complexity: "O(N!)",
      realWorldUse: "Scheduling",
      learnPoints: ["Search space"]
    },
    data: { boardSize: 8 },
    expectedSolution: ["0", "4", "7", "5", "2", "6", "1", "3"],
    learningOutcomes: ["Handle large search spaces"],
    hints: [
      "Start with the first queen in the first available corner.",
      "Backtracking is essential here; if you get stuck at row 5, the mistake was likely at row 2."
    ]
  }
];

// Constraint levels (Knapsack & Coloring)
export const constraintLevels: Level[] = [
  {
    id: "knapsack-1",
    algorithmType: "constraint",
    levelNumber: 1,
    title: "Master the Knapsack",
    description: "Select items to maximize value within 10kg.",
    difficulty: "Medium",
    intro: {
      title: "0/1 Knapsack",
      description: "Capacity optimization.",
      complexity: "O(nW)",
      realWorldUse: "Resource allocation",
      learnPoints: ["Optimization tradeoffs"]
    },
    data: {
      capacity: 10,
      items: [
        { id: 'laptop', name: 'Laptop', value: 1000, weight: 5, emoji: '💻' },
        { id: 'book', name: 'Book', value: 100, weight: 2, emoji: '📚' },
        { id: 'headphones', name: 'Headphones', value: 200, weight: 1, emoji: '🎧' },
        { id: 'camera', name: 'Camera', value: 800, weight: 4, emoji: '📷' },
        { id: 'phone', name: 'Phone', value: 600, weight: 2, emoji: '📱' },
      ]
    },
    expectedSolution: ['laptop', 'headphones', 'camera'],
    learningOutcomes: ["Learn value density"],
    hints: [
      "The laptop has the highest absolute value, but takes half the capacity.",
      "Check the 'Value per KG' for each item. Headphones are very 'dense'!"
    ]
  },
  {
    id: "knapsack-2",
    algorithmType: "constraint",
    levelNumber: 2,
    title: "Art Gallery Heist",
    description: "Collect artifacts (up to 15kg).",
    difficulty: "Hard",
    intro: {
        title: "Heist Optimization",
        description: "Multiple artifacts, limited space.",
        complexity: "O(nW)",
        realWorldUse: "Portfolio optimization",
        learnPoints: ["Discrete choices"]
    },
    data: {
      capacity: 15,
      items: [
        { id: 'statue', name: 'Golden Statue', value: 5000, weight: 10, emoji: '🗿' },
        { id: 'painting', name: 'Masterpiece', value: 3000, weight: 5, emoji: '🖼️' },
        { id: 'vase', name: 'Ancient Vase', value: 2000, weight: 4, emoji: '🏺' },
        { id: 'mask', name: 'Tribal Mask', value: 1500, weight: 3, emoji: '🎭' },
        { id: 'gem', name: 'Giant Ruby', value: 4000, weight: 6, emoji: '💎' },
      ]
    },
    expectedSolution: ['painting', 'vase', 'gem'],
    learningOutcomes: ["Handle combinatorial search"],
    hints: [
      "The Golden Statue is tempting but very heavy (10kg). Is it worth it?",
      "You can fit the Painting, Vase, and Gem together for a total of 9000 value."
    ]
  },
  {
    id: "coloring-1",
    algorithmType: "constraint",
    levelNumber: 3,
    title: "Map Coloring Master",
    description: "Color map nodes so neighbors don't match.",
    difficulty: "Hard",
    intro: {
        title: "Graph Coloring",
        description: "Adjacency constraints.",
        complexity: "O(V^2)",
        realWorldUse: "Scheduling",
        learnPoints: ["Chromatic sets"]
    },
    data: {
      nodes: [
        { id: 'A', x: 200, y: 80 }, { id: 'B', x: 350, y: 80 },
        { id: 'C', x: 275, y: 200 }, { id: 'D', x: 425, y: 200 },
        { id: 'E', x: 125, y: 200 },
      ],
      edges: [
        { source: 'A', target: 'B' }, { source: 'A', target: 'C' },
        { source: 'A', target: 'E' }, { source: 'B', target: 'C' },
        { source: 'B', target: 'D' }, { source: 'C', target: 'D' },
        { source: 'C', target: 'E' },
      ]
    },
    expectedSolution: ["A:red", "B:green", "C:blue", "D:red", "E:green"], // Store as strings for consistency
    learningOutcomes: ["Learn adjacency logic"]
  }
];

// Algorithm Worlds Configuration
export const algorithmWorlds: AlgorithmWorld[] = [
  {
    id: "bfs",
    name: "Breadth Finder",
    description: "Explore level by level to find shortest paths",
    icon: "🌊",
    color: "from-blue-500 to-blue-700",
    levels: bfsLevels,
    unlocked: true
  },
  {
    id: "dfs",
    name: "Deep Diver",
    description: "Go deep to explore all paths and detect cycles",
    icon: "🕳️",
    color: "from-purple-500 to-purple-700",
    levels: dfsLevels,
    unlocked: true
  },
  {
    id: "astar",
    name: "Smart Navigator",
    description: "Find optimal paths efficiently with heuristics",
    icon: "🎯",
    color: "from-amber-500 to-amber-700",
    levels: astarLevels,
    unlocked: true
  },
  {
    id: "nqueens",
    name: "Queen Master",
    description: "Master constraint satisfaction with backtracking",
    icon: "♛",
    color: "from-pink-500 to-pink-700",
    levels: nqueensLevels,
    unlocked: true
  },
  {
    id: "constraint",
    name: "Optimization Expert",
    description: "Solve real-world optimization and map coloring problems",
    icon: "⚙️",
    color: "from-emerald-500 to-emerald-700",
    levels: constraintLevels,
    unlocked: true
  },
  {
    id: "sorting",
    name: "The Organizer",
    description: "Watch how elements bubble, select, and insert into place",
    icon: "📊",
    color: "from-cyan-500 to-cyan-700",
    levels: sortingLevels,
    unlocked: true
  }
];
