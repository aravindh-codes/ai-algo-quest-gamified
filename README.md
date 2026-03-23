# AI Algo Quest

**AI Algo Quest** is a gamified learning platform that teaches core AI algorithms through interactive, visual gameplay.

## Features
- Interactive visualizations for BFS, DFS, A*.
- N-Queens puzzle with dynamic conflict visualization (4 and 8 variants).
- Level-based progression and scoring.
- Programmatic SVG assets — no manual image uploads.
- Local progress persistence via `localStorage`.
- Deployable to Vercel.

## Quick Start (Local)

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Dev Server
```bash
npm run dev
```

### 3. Open in Browser
Visit [http://localhost:3000](http://localhost:3000) to see the app running.

## Build & Production

### Build for Production
```bash
npm run build
npm start
```

### Run Tests
```bash
npm test
```

### Format Code
```bash
npm run format
```

### Lint Code
```bash
npm run lint
```

## Project Structure

```
ai-algo-quest/
├─ .github/
│  └─ workflows/ci.yml              # GitHub Actions CI/CD
├─ .vscode/
│  ├─ extensions.json               # Recommended VS Code extensions
│  └─ launch.json                   # Debug configuration
├─ public/
│  └─ robots.txt                    # SEO robots file
├─ src/
│  ├─ app/
│  │  ├─ layout.tsx                 # Root layout
│  │  ├─ page.tsx                   # Home page
│  │  └─ sampleData.ts              # Sample graph data
│  ├─ components/
│  │  ├─ Header.tsx                 # Header navigation
│  │  ├─ LevelCard.tsx              # Level card component
│  │  ├─ ScoreBadge.tsx             # Score display
│  │  ├─ GraphVisualizer.tsx        # D3 graph visualization
│  │  └─ NQueensBoard.tsx           # N-Queens interactive board
│  ├─ lib/
│  │  ├─ algorithms/
│  │  │  ├─ bfs.ts                  # Breadth-First Search
│  │  │  ├─ dfs.ts                  # Depth-First Search
│  │  │  └─ astar.ts                # A* pathfinding algorithm
│  │  └─ gameEngine.ts              # Algorithm runner
│  ├─ store/
│  │  └─ useStore.ts                # Zustand state management
│  ├─ styles/
│  │  └─ globals.css                # Global Tailwind styles
│  └─ types/
│     └─ index.ts                   # TypeScript type definitions
├─ tests/
│  ├─ GraphVisualizer.test.tsx      # Graph component tests
│  └─ NQueensBoard.test.tsx         # N-Queens component tests
├─ .env.example                      # Environment variables template
├─ .eslintrc.json                    # ESLint configuration
├─ .gitignore                        # Git ignore rules
├─ next.config.js                    # Next.js configuration
├─ package.json                      # Dependencies & scripts
├─ postcss.config.js                 # PostCSS configuration
├─ tailwind.config.js                # Tailwind CSS configuration
├─ tsconfig.json                     # TypeScript configuration
└─ README.md                         # This file
```

## Tech Stack

- **Framework**: Next.js 13 (App Router)
- **Language**: TypeScript
- **UI**: React 18 with Tailwind CSS
- **Visualizations**: D3.js for graph rendering
- **State Management**: Zustand
- **Testing**: Jest + React Testing Library
- **Linting**: ESLint + Prettier
- **Deployment**: Vercel

## Algorithms Implemented

### 1. Breadth-First Search (BFS)
- Explores nodes level by level
- Good for shortest path in unweighted graphs
- Implemented in `src/lib/algorithms/bfs.ts`

### 2. Depth-First Search (DFS)
- Explores as far as possible along each branch
- Useful for topological sorting and cycle detection
- Implemented in `src/lib/algorithms/dfs.ts`

### 3. A* Pathfinding
- Heuristic-based shortest path algorithm
- Uses estimated cost to goal for optimization
- Implemented in `src/lib/algorithms/astar.ts`

### 4. N-Queens Solver
- Constraint satisfaction problem
- Uses backtracking to find valid queen placements
- Interactive component with conflict visualization

## Features in Detail

### Graph Visualization
- D3-powered interactive node-link diagrams
- Draggable nodes with force simulation
- Real-time highlight of traversal order
- Path visualization for A* algorithm

### N-Queens Interactive Board
- Click to place/remove queens on chessboard
- Dynamic conflict detection and highlighting
- Manual solving with user interaction
- Auto-solve button with backtracking algorithm

### Progress & Scoring
- localStorage-based progress tracking
- User scores persisted across sessions
- Unlockable worlds system
- Leaderboard-ready architecture

## VS Code Setup

### Recommended Extensions
Install the recommended extensions from `.vscode/extensions.json`:
- Prettier - Code formatter
- ESLint - Linter
- TypeScript + Tailwind CSS support

### Debugging
1. Open Debug view (Ctrl+Shift+D)
2. Select "Next: Dev" configuration
3. Press F5 to start debugging

## Environment Variables

Create a `.env.local` file for local development:
```
NEXT_PUBLIC_APP_NAME=AI Algo Quest
```

No additional API keys required for basic functionality.

## GitHub & Vercel Deployment

### 1. Initialize Git Repository
```bash
git init
git add .
git commit -m "Initial commit: AI Algo Quest"
git branch -M main
git remote add origin https://github.com/<your-username>/ai-algo-quest.git
git push -u origin main
```

### 2. Deploy to Vercel
1. Sign in to [Vercel](https://vercel.com)
2. Click **New Project** → **Import Git Repository**
3. Select your `ai-algo-quest` repository
4. Vercel auto-detects Next.js
5. **Build Command**: `npm run build`
6. **Output Directory**: `.next`
7. Click **Deploy**

### 3. After Deployment
- Your app is live at a Vercel URL
- Push updates to `main` branch for automatic deployments
- Environment variables configured in Vercel dashboard

## Extending the Project

### Add More Worlds & Levels
Edit `src/lib/gameEngine.ts` to define new worlds and level structures.

### Add Database Integration
Replace localStorage with Supabase or PlanetScale for persistent leaderboards.

### Add Authentication
Integrate NextAuth.js for user accounts and progress synchronization.

### Add More Algorithms
1. Create new algorithm file in `src/lib/algorithms/`
2. Import and use in `gameEngine.ts`
3. Create visualization component
4. Add to level definitions

## Troubleshooting

### Port Already in Use
```bash
npm run dev -- -p 3001
```

### Build Errors
```bash
rm -r .next node_modules
npm install
npm run build
```

### D3 Warnings
Ensure `ref.current` is not null before selections. Component handles this automatically.

### localStorage Not Available
Component checks `typeof window !== "undefined"` before accessing localStorage (server-safe).

## Performance Tips

- Use `'use client'` directive for client components
- Components are already optimized with React 18
- D3 simulation stops on unmount
- Zustand state updates are atomic

## License

MIT - Feel free to use this project for learning and development.

## Support & Feedback

For questions or issues:
1. Check the troubleshooting section above
2. Review GitHub Actions CI logs
3. Test locally before pushing to GitHub

---

**Happy Learning! 🎮🧠**
