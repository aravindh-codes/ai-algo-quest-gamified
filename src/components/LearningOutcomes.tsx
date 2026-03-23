'use client';

interface LearningOutcomesProps {
  outcomes: string[];
  title?: string;
}

export default function LearningOutcomes({ outcomes, title }: LearningOutcomesProps) {
  return (
    <div className="bg-gradient-to-br from-emerald-900 to-emerald-950 rounded-lg p-6 border border-emerald-700">
      <h3 className="text-lg font-bold text-emerald-300 mb-4 flex items-center gap-2">
        <span className="text-xl">🎯</span>
        {title || "Learning Outcomes"}
      </h3>
      <ul className="space-y-2">
        {outcomes.map((outcome, idx) => (
          <li key={idx} className="flex items-start gap-3 text-sm text-slate-200">
            <span className="text-emerald-300 font-bold min-w-6">✓</span>
            <span>{outcome}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
