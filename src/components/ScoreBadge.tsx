'use client';

export default function ScoreBadge({ score }: { score: number }) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-700 text-sm">
      <svg width="16" height="16" viewBox="0 0 24 24" className="text-yellow-400">
        <path d="M12 2l2.9 6.3L21 9.2l-5 4.3L17 21l-5-3-5 3 1-7.5L3 9.2l6.1-.9L12 2z" fill="currentColor" />
      </svg>
      <span className="font-medium">{score}</span>
    </div>
  );
}
