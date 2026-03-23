'use client';

import { useMemo, useState } from "react";

type Props = {
  size?: number;
  onSolved?: (moves: number, timeMs: number) => void;
  onStateChange?: (queens: number[]) => void;
  forcedQueens?: number[]; // External control for auto-solve
};

export default function NQueensBoard({ size = 8, onSolved, onStateChange, forcedQueens }: Props) {
  const [internalQueens, setInternalQueens] = useState<number[]>(Array(size).fill(-1));
  const queens = forcedQueens || internalQueens;
  
  const setQueens = (q: number[]) => {
    if (!forcedQueens) {
      setInternalQueens(q);
      onStateChange?.(q);
    }
  };
  
  const [startTime] = useState<number>(() => Date.now());

  const conflicts = useMemo(() => {
    const c = Array(size).fill(0);
    for (let r = 0; r < size; r++) {
      const qc = queens[r];
      if (qc === -1) continue;
      for (let r2 = 0; r2 < size; r2++) {
        if (r === r2) continue;
        const qc2 = queens[r2];
        if (qc2 === -1) continue;
        if (qc === qc2 || Math.abs(qc - qc2) === Math.abs(r - r2)) {
          c[r] += 1;
        }
      }
    }
    return c;
  }, [queens, size]);

  const place = (row: number, col: number) => {
    const next = [...queens];
    next[row] = next[row] === col ? -1 : col;
    setQueens(next);
    const solved = next.every((v) => v !== -1) && next.every((v, r) => conflicts[r] === 0);
    if (solved) {
      onSolved?.(next.filter((v) => v !== -1).length, Date.now() - startTime);
    }
  };

  const reset = () => {
    setQueens(Array(size).fill(-1));
  };

  return (
    <div className="p-6 bg-slate-900/80 backdrop-blur-md rounded-[2rem] border border-white/10 shadow-2xl">
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 flex justify-center">
          <div className="inline-block p-2 bg-slate-950 rounded-2xl shadow-[0_0_40px_rgba(0,0,0,0.5)] border border-white/5">
            {Array.from({ length: size }).map((_, r) => (
              <div key={r} className="flex">
                {Array.from({ length: size }).map((_, c) => {
                  const isQueen = queens[r] === c;
                  const conflict = conflicts[r] > 0 && isQueen;
                  const dark = (r + c) % 2 === 0;
                  return (
                    <div
                      key={c}
                      onClick={() => !forcedQueens && place(r, c)}
                      className={`w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center transition-all duration-300 ${
                        dark ? "bg-slate-800/50" : "bg-slate-700/50"
                      } ${!forcedQueens ? "cursor-pointer hover:bg-slate-600" : "cursor-default"} 
                      relative group`}
                    >
                      {isQueen ? (
                        <div className={`transform transition-all duration-500 scale-110 ${conflict ? 'animate-bounce' : ''}`}>
                          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]">
                            <path d="M12 2l1.5 4.5L18 8l-3 2.5L16 15l-4-2-4 2 1-4.5L6 8l4.5-1.5L12 2z" fill="#FBBF24" />
                          </svg>
                          {conflict && <div className="absolute inset-0 bg-red-500/20 blur-md rounded-full" />}
                        </div>
                      ) : (
                        <div className="opacity-0 group-hover:opacity-10 bg-white w-2 h-2 rounded-full" />
                      )}
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
        <div className="lg:col-span-2 space-y-6 flex flex-col justify-center">
          <div className="p-4 bg-slate-800/40 rounded-xl border border-white/5 space-y-2">
            <div className="flex justify-between items-center text-sm">
              <span className="text-slate-400 font-medium">Queens Active</span>
              <span className="text-cyan-400 font-bold">{queens.filter((q: number) => q !== -1).length} / {size}</span>
            </div>
            <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-500"
                style={{ width: `${(queens.filter((q: number) => q !== -1).length / size) * 100}%` }}
              />
            </div>
            {conflicts.reduce((a: number, b: number) => a + b, 0) > 0 && (
              <p className="text-[10px] text-red-400 font-bold uppercase tracking-tighter animate-pulse">
                ⚠️ {conflicts.reduce((a: number, b: number) => a + b, 0)} Conflict(s) Detected
              </p>
            )}
          </div>
          
          <div className="flex flex-col gap-3">
            <button 
              onClick={reset} 
              disabled={!!forcedQueens}
              className="px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white rounded-xl transition-all font-bold text-xs uppercase tracking-widest disabled:opacity-20"
            >
              Reset Board
            </button>
            {!forcedQueens && (
              <button
                onClick={() => {
                  const solution = solve(size);
                  if (solution) {
                    setQueens(solution);
                    onSolved?.(size, Date.now() - startTime);
                  }
                }}
                className="px-6 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white rounded-xl transition-all font-black text-xs uppercase tracking-widest shadow-xl shadow-purple-900/20"
              >
                🤖 Master Auto-solve
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// simple backtracking solver
function solve(n: number) {
  const cols = Array(n).fill(-1);
  function valid(r: number, c: number) {
    for (let i = 0; i < r; i++) {
      if (cols[i] === c || Math.abs(cols[i] - c) === Math.abs(i - r)) return false;
    }
    return true;
  }
  function backtrack(r: number): boolean {
    if (r === n) return true;
    for (let c = 0; c < n; c++) {
      if (valid(r, c)) {
        cols[r] = c;
        if (backtrack(r + 1)) return true;
        cols[r] = -1;
      }
    }
    return false;
  }
  return backtrack(0) ? cols : null;
}
