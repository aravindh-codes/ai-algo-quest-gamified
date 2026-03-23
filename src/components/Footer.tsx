'use client';

export default function Footer() {
  return (
    <footer className="border-t border-slate-700 bg-gradient-to-b from-slate-900 to-slate-950 mt-12">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Content Sections */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About */}
          <div>
            <h3 className="text-lg font-bold text-white mb-3">About AI Algo Quest</h3>
            <p className="text-sm text-slate-400">
              A comprehensive gamified learning platform designed to teach fundamental computer science algorithms through interactive visualization, hands-on challenges, and detailed explanations.
            </p>
          </div>

          {/* Learning Topics */}
          <div>
            <h3 className="text-lg font-bold text-white mb-3">Learning Topics</h3>
            <ul className="text-sm text-slate-400 space-y-2">
              <li>✓ Graph Traversal (BFS, DFS)</li>
              <li>✓ Pathfinding (A* Algorithm)</li>
              <li>✓ Constraint Satisfaction (N-Queens)</li>
              <li>✓ Combinatorial Optimization</li>
              <li>✓ Algorithm Complexity Analysis</li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-lg font-bold text-white mb-3">Educational Value</h3>
            <p className="text-sm text-slate-400">
              Each challenge includes complexity analysis, real-world applications, learning outcomes, and step-by-step visualization to ensure deep understanding of algorithmic concepts.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-slate-700 mb-6"></div>

        {/* Credits */}
        <div className="text-center">
          <p className="text-sm text-slate-400 mb-2">
            <span className="font-semibold text-slate-300">Made by:</span> Aravindh - Mithran - Harshavardhan
          </p>
          <p className="text-xs text-slate-500">
            © 2024 AI Algo Quest - Educational Platform for Computer Science Algorithm Learning
          </p>
        </div>

        {/* Additional Info */}
        <div className="mt-6 pt-6 border-t border-slate-700">
          <div className="text-xs text-slate-500 text-center space-y-1">
            <p>🎓 Designed as an educational tool for computer science students and algorithm enthusiasts</p>
            <p>Interactive learning • Visual demonstrations • Progressive difficulty • Comprehensive explanations</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
