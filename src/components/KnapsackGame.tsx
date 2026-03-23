'use client';

import { useState, useMemo } from 'react';

type Item = { id: string; name: string; value: number; weight: number; emoji: string };

type Props = {
  items?: Item[];
  capacity?: number;
  onSolved?: (score: number) => void;
  onStateChange?: (selectedIds: string[]) => void;
  forcedSelectedIds?: string[]; // External control
  isAgentSolving?: boolean;
};

const DEFAULT_ITEMS: Item[] = [
  { id: 'laptop', name: 'Laptop', value: 1000, weight: 5, emoji: '💻' },
  { id: 'book', name: 'Book', value: 100, weight: 2, emoji: '📚' },
  { id: 'headphones', name: 'Headphones', value: 200, weight: 1, emoji: '🎧' },
  { id: 'camera', name: 'Camera', value: 800, weight: 4, emoji: '📷' },
  { id: 'phone', name: 'Phone', value: 600, weight: 2, emoji: '📱' },
  { id: 'watch', name: 'Watch', value: 400, weight: 1, emoji: '⌚' },
];

function computeOptimal(items: Item[], capacity: number): { value: number; selected: string[] } {
  const n = items.length;
  const dp: number[][] = Array.from({ length: n + 1 }, () => Array(capacity + 1).fill(0));
  for (let i = 1; i <= n; i++) {
    for (let w = 0; w <= capacity; w++) {
      dp[i][w] = dp[i - 1][w];
      if (items[i - 1].weight <= w) {
        dp[i][w] = Math.max(dp[i][w], dp[i - 1][w - items[i - 1].weight] + items[i - 1].value);
      }
    }
  }
  // traceback
  const selected: string[] = [];
  let w = capacity;
  for (let i = n; i > 0; i--) {
    if (dp[i][w] !== dp[i - 1][w]) {
      selected.push(items[i - 1].id);
      w -= items[i - 1].weight;
    }
  }
  return { value: dp[n][capacity], selected };
}

export default function KnapsackGame({ items = DEFAULT_ITEMS, capacity = 10, onSolved, onStateChange, forcedSelectedIds, isAgentSolving }: Props) {
  const [internalSelected, setInternalSelected] = useState<Set<string>>(new Set());
  const selected = useMemo(() => forcedSelectedIds ? new Set(forcedSelectedIds) : internalSelected, [forcedSelectedIds, internalSelected]);
  
  const setSelected = (s: Set<string>) => {
    if (!forcedSelectedIds) {
      setInternalSelected(s);
      onStateChange?.(Array.from(s));
    }
  };
  
  const [showOptimal, setShowOptimal] = useState(false);
  const [solved, setSolved] = useState(false);

  const totalWeight = useMemo(() =>
    items.filter(i => selected.has(i.id)).reduce((s, i) => s + i.weight, 0),
    [items, selected]
  );
  const totalValue = useMemo(() =>
    items.filter(i => selected.has(i.id)).reduce((s, i) => s + i.value, 0),
    [items, selected]
  );

  const optimal = useMemo(() => computeOptimal(items, capacity), [items, capacity]);
  const overCapacity = totalWeight > capacity;
  const efficiency = optimal.value > 0 ? Math.round((totalValue / optimal.value) * 100) : 0;

  const toggle = (item: Item) => {
    if (overCapacity && !selected.has(item.id)) return;
    const next = new Set(selected);
    if (next.has(item.id)) {
      next.delete(item.id);
    } else {
      if (totalWeight + item.weight <= capacity) {
        next.add(item.id);
      }
    }
    setSelected(next);
  };

  const handleCheck = () => {
    if (totalValue === optimal.value && !overCapacity) {
      setSolved(true);
      onSolved?.(100);
    } else {
      setShowOptimal(true);
    }
  };

  const reset = () => {
    setSelected(new Set());
    setShowOptimal(false);
    setSolved(false);
  };

  const weightPct = Math.min(100, (totalWeight / capacity) * 100);

  return (
    <div className="space-y-4">
      {solved && !isAgentSolving && (
        <div className="bg-emerald-900/50 border border-emerald-500 rounded-xl p-4 text-center animate-pulse">
          <div className="text-3xl mb-1">🏆</div>
          <div className="text-emerald-400 font-bold text-lg">Perfect! Optimal solution found!</div>
          <div className="text-emerald-300 text-sm">You maximized value: ${totalValue}</div>
        </div>
      )}

      {/* Bag Capacity */}
      <div className="bg-slate-700/50 rounded-xl p-4 border border-slate-600">
        <div className="flex justify-between items-center mb-2">
          <span className="text-slate-300 text-sm font-semibold">🎒 Bag Capacity</span>
          <span className={`text-sm font-bold ${overCapacity ? 'text-red-400' : 'text-emerald-400'}`}>
            {totalWeight}/{capacity} kg
          </span>
        </div>
        <div className="w-full bg-slate-600 rounded-full h-4 overflow-hidden">
          <div
            className={`h-full rounded-full transition-all duration-500 ${overCapacity ? 'bg-red-500' : weightPct > 80 ? 'bg-yellow-500' : 'bg-emerald-500'}`}
            style={{ width: `${weightPct}%` }}
          />
        </div>
        <div className="flex justify-between mt-2 text-xs text-slate-400">
          <span>Total Value: <span className="text-yellow-400 font-bold">${totalValue}</span></span>
          <span>Optimal: <span className="text-purple-400 font-bold">${optimal.value}</span></span>
          <span>Match: <span className={`font-bold ${efficiency === 100 ? 'text-emerald-400' : 'text-slate-300'}`}>{efficiency}%</span></span>
        </div>
      </div>

      {/* Items Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {items.map(item => {
          const isSelected = selected.has(item.id);
          const isOptimal = optimal.selected.includes(item.id);
          const wouldOverflow = !isSelected && totalWeight + item.weight > capacity;

          return (
            <button
              key={item.id}
              onClick={() => toggle(item)}
              disabled={wouldOverflow}
              className={`relative p-3 rounded-xl border-2 text-left transition-all duration-200 hover:scale-105 active:scale-95 ${
                isSelected
                  ? 'border-purple-400 bg-purple-900/40'
                  : wouldOverflow
                  ? 'border-slate-700 bg-slate-800/30 opacity-40 cursor-not-allowed'
                  : 'border-slate-600 bg-slate-800/50 hover:border-slate-400'
              }`}
            >
              {showOptimal && isOptimal && (
                <div className="absolute -top-1 -right-1 bg-amber-500 rounded-full w-5 h-5 flex items-center justify-center text-xs">★</div>
              )}
              {isSelected && (
                <div className="absolute -top-1 -right-1 bg-purple-500 rounded-full w-5 h-5 flex items-center justify-center text-xs">✓</div>
              )}
              <div className="text-2xl mb-1">{item.emoji}</div>
              <div className="text-white text-xs font-semibold">{item.name}</div>
              <div className="flex gap-2 mt-1">
                <span className="text-yellow-400 text-xs">${item.value}</span>
                <span className="text-slate-400 text-xs">{item.weight}kg</span>
              </div>
            </button>
          );
        })}
      </div>

      {showOptimal && !solved && (
        <div className="bg-amber-900/30 border border-amber-600 rounded-xl p-3 text-sm">
          <div className="text-amber-400 font-semibold mb-1">⭐ Optimal items are starred above</div>
          <div className="text-slate-300 text-xs">
            Best value: ${optimal.value} with items: {optimal.selected.map(id => items.find(i => i.id === id)?.emoji).join(' ')}
          </div>
        </div>
      )}

      <div className="flex gap-2">
        <button
          onClick={handleCheck}
          disabled={selected.size === 0 || overCapacity}
          className="flex-1 py-2 rounded-lg font-semibold text-white disabled:opacity-40 transition hover:scale-105"
          style={{ background: 'linear-gradient(135deg, #7C3AED, #06B6D4)' }}
        >
          ✅ Check Solution
        </button>
        <button onClick={reset} className="px-4 py-2 rounded-lg bg-slate-700 text-white hover:bg-slate-600 transition text-sm">
          Reset
        </button>
        <button
          onClick={() => { setSelected(new Set(optimal.selected)); setShowOptimal(true); }}
          className="px-4 py-2 rounded-lg bg-slate-700 text-slate-300 hover:bg-slate-600 transition text-sm"
        >
          🤖 Solve
        </button>
      </div>
    </div>
  );
}
