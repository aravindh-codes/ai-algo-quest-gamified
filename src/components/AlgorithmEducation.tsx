'use client';

interface AlgorithmEducationProps {
  title: string;
  description: string;
  howItWorks: string[];
  whenToUse: string;
  complexity: { time: string; space: string };
  realWorldExamples: string[];
  advantages: string[];
  disadvantages: string[];
}

export default function AlgorithmEducation({
  title,
  description,
  howItWorks,
  whenToUse,
  complexity,
  realWorldExamples,
  advantages,
  disadvantages
}: AlgorithmEducationProps) {
  return (
    <div className="space-y-6 max-w-4xl">
      {/* Overview */}
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-6 rounded-lg border border-slate-700">
        <h2 className="text-3xl font-bold text-white mb-3">{title}</h2>
        <p className="text-slate-300 text-lg mb-4">{description}</p>
        <div className="flex gap-4 flex-wrap">
          <div className="bg-slate-700 px-4 py-2 rounded">
            <p className="text-xs text-slate-400">Time Complexity</p>
            <p className="text-white font-mono font-semibold">{complexity.time}</p>
          </div>
          <div className="bg-slate-700 px-4 py-2 rounded">
            <p className="text-xs text-slate-400">Space Complexity</p>
            <p className="text-white font-mono font-semibold">{complexity.space}</p>
          </div>
        </div>
      </div>

      {/* How It Works */}
      <div className="bg-blue-900 bg-opacity-30 border border-blue-700 p-6 rounded-lg">
        <h3 className="text-xl font-bold text-blue-300 mb-4 flex items-center gap-2">
          <span>⚙️</span> How It Works
        </h3>
        <ol className="space-y-3">
          {howItWorks.map((step, idx) => (
            <li key={idx} className="flex items-start gap-3">
              <span className="bg-blue-600 text-white font-bold rounded-full w-8 h-8 flex items-center justify-center flex-shrink-0">
                {idx + 1}
              </span>
              <span className="text-slate-200 pt-1">{step}</span>
            </li>
          ))}
        </ol>
      </div>

      {/* When to Use */}
      <div className="bg-amber-900 bg-opacity-30 border border-amber-700 p-6 rounded-lg">
        <h3 className="text-xl font-bold text-amber-300 mb-3 flex items-center gap-2">
          <span>🎯</span> When to Use
        </h3>
        <p className="text-slate-200">{whenToUse}</p>
      </div>

      {/* Real World Examples */}
      <div className="bg-purple-900 bg-opacity-30 border border-purple-700 p-6 rounded-lg">
        <h3 className="text-xl font-bold text-purple-300 mb-4 flex items-center gap-2">
          <span>🌍</span> Real-World Applications
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {realWorldExamples.map((example, idx) => (
            <div key={idx} className="flex items-start gap-2">
              <span className="text-purple-300 text-lg">→</span>
              <p className="text-slate-200">{example}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Advantages & Disadvantages */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-emerald-900 bg-opacity-30 border border-emerald-700 p-6 rounded-lg">
          <h3 className="text-lg font-bold text-emerald-300 mb-3 flex items-center gap-2">
            <span>✅</span> Advantages
          </h3>
          <ul className="space-y-2">
            {advantages.map((adv, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-slate-200">
                <span className="text-emerald-400">•</span>
                <span>{adv}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-red-900 bg-opacity-30 border border-red-700 p-6 rounded-lg">
          <h3 className="text-lg font-bold text-red-300 mb-3 flex items-center gap-2">
            <span>⚠️</span> Disadvantages
          </h3>
          <ul className="space-y-2">
            {disadvantages.map((dis, idx) => (
              <li key={idx} className="flex items-start gap-2 text-sm text-slate-200">
                <span className="text-red-400">•</span>
                <span>{dis}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
