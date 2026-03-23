'use client';

export default function EducationalBanner() {
  return (
    <div className="bg-gradient-to-r from-blue-900 to-purple-900 border-b-2 border-accent mb-8 rounded-lg p-6 max-w-5xl mx-auto">
      <div className="flex items-start gap-4">
        <div className="text-4xl">🎓</div>
        <div className="flex-1">
          <h2 className="text-2xl font-bold text-white mb-2">
            Welcome to an Interactive Learning Experience
          </h2>
          <p className="text-slate-200 mb-3">
            <strong>AI Algo Quest</strong> is a comprehensive gamified learning platform designed to teach fundamental algorithms 
            through interactive visualizations, hands-on problem solving, and detailed educational explanations. This is not just a game—
            it's a structured learning environment where every challenge teaches you real-world algorithmic concepts.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
            <div className="bg-white bg-opacity-10 p-3 rounded">
              <p className="font-semibold text-white text-sm">📚 Learn</p>
              <p className="text-xs text-slate-200">Comprehensive algorithm explanations</p>
            </div>
            <div className="bg-white bg-opacity-10 p-3 rounded">
              <p className="font-semibold text-white text-sm">🎮 Practice</p>
              <p className="text-xs text-slate-200">Interactive challenges with visual feedback</p>
            </div>
            <div className="bg-white bg-opacity-10 p-3 rounded">
              <p className="font-semibold text-white text-sm">💡 Master</p>
              <p className="text-xs text-slate-200">Progress through structured levels</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
