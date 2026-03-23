'use client';

type Props = {
  id: string;
  title: string;
  desc: string;
  onPlay: () => void;
  locked?: boolean;
};

export default function LevelCard({ id, title, desc, onPlay, locked }: Props) {
  return (
    <div className={`p-4 rounded-lg border ${locked ? "opacity-60" : "hover:shadow-lg"} bg-slate-800 border-slate-700`}>
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">{title}</h3>
          <p className="text-sm text-slate-400">{desc}</p>
        </div>
        <div>
          <button
            onClick={onPlay}
            disabled={locked}
            className="px-3 py-1 rounded bg-primary text-white disabled:opacity-50"
          >
            Play
          </button>
        </div>
      </div>
    </div>
  );
}
