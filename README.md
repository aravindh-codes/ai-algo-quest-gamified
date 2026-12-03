 AI Algo Quest

AI Algo Quest is a gamified learning platform that teaches fundamental AI algorithms through interactive visualizations, puzzles, and level-based gameplay.

 Features

- Interactive visualizations for BFS, DFS, and A* pathfinding.
- N-Queens puzzle with dynamic conflict detection (4-Queens and 8-Queens).
- Level-based progression, scoring, and unlockable worlds.
- Interactive graph visualization with draggable nodes.
- Automated N-Queens solving using backtracking.
- Persistent progress tracking.
- Programmatically generated SVG assets.
- Deployable on Vercel.

 Tech Stack

- Framework: Next.js 13 (App Router)
- Language: TypeScript
- UI: React 18, Tailwind CSS
- Visualizations: D3.js
- State Management: Zustand
- Testing: Jest, React Testing Library
- Code Quality: ESLint, Prettier
- Deployment: Vercel

 Algorithms Implemented

 Breadth-First Search (BFS)
Explores nodes level by level and finds shortest paths in unweighted graphs.

 Depth-First Search (DFS)
Explores graph branches deeply before backtracking. Useful for traversal, cycle detection, and topological sorting.

 A* Pathfinding
Uses heuristic-based cost estimation to efficiently find paths toward a target.

 N-Queens
A constraint satisfaction problem solved using backtracking, with interactive placement and conflict visualization.

 Installation

```bash
npm install
```

 Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm start` | Start production server |
| `npm test` | Run tests |
| `npm run lint` | Run ESLint |
| `npm run format` | Format code |

 Project Structure

```text
ai-algo-quest/
├── .github/
│   └── workflows/
├── public/
├── src/
│   ├── app/
│   ├── components/
│   ├── lib/
│   │   ├── algorithms/
│   │   │   ├── bfs.ts
│   │   │   ├── dfs.ts
│   │   │   └── astar.ts
│   │   └── gameEngine.ts
│   ├── store/
│   ├── styles/
│   └── types/
├── tests/
├── package.json
├── next.config.js
├── tailwind.config.js
└── README.md
```
 Future Enhancements

- Additional algorithms and interactive learning modules.
- Database integration for persistent leaderboards.
- User authentication and synchronized progress.
- Expanded worlds, levels, and challenges.

AI Algo Quest — Learn algorithms through interactive gameplay.
