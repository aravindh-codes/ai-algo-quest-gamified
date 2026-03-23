'use client';

import { useState, useEffect, useRef } from 'react';

type Props = {
  initialArray?: number[];
  forcedArray?: number[];
  onSolved?: (score: number) => void;
  isAgentSolving?: boolean;
};

const ALGO_INFO: Record<string, { name: string; desc: string; complexity: string }> = {
  bubble: { name: 'Bubble Sort', desc: 'Repeatedly swap adjacent elements if out of order.', complexity: 'O(n²)' },
  selection: { name: 'Selection Sort', desc: 'Find the minimum and place it at the start, repeat.', complexity: 'O(n²)' },
  insertion: { name: 'Insertion Sort', desc: 'Build sorted portion one element at a time.', complexity: 'O(n²) avg / O(n) best' },
};

function generateArray(size = 12): number[] {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 90) + 10);
}

export default function SortingGame({ onSolved, initialArray, forcedArray, isAgentSolving }: Props) {
  const [internalArr, setInternalArr] = useState<number[]>(() => initialArray || generateArray(10));
  const arr = forcedArray || internalArr;
  
  const setArr = (a: number[]) => {
    if (!forcedArray) setInternalArr(a);
  };

  const [algo, setAlgo] = useState<'bubble' | 'selection' | 'insertion'>('bubble');
  const [comparing, setComparing] = useState<number[]>([]);
  const [swapping, setSwapping] = useState<number[]>([]);
  const [sorted, setSorted] = useState<number[]>([]);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const [steps, setSteps] = useState(0);
  const [speed, setSpeed] = useState(300);
  const stopRef = useRef(false);

  const reset = () => {
    stopRef.current = true;
    setInternalArr(initialArray || generateArray(10));
    setComparing([]);
    setSwapping([]);
    setSorted([]);
    setRunning(false);
    setDone(false);
    setSteps(0);
    setTimeout(() => { stopRef.current = false; }, 100);
  };

  const sleep = (ms: number) => new Promise(r => setTimeout(r, ms));

  const bubbleSort = async (a: number[]) => {
    let currentArr = [...a];
    let stepCount = 0;
    for (let i = 0; i < currentArr.length; i++) {
      for (let j = 0; j < currentArr.length - i - 1; j++) {
        if (stopRef.current) return;
        setComparing([j, j + 1]);
        await sleep(speed);
        if (currentArr[j] > currentArr[j + 1]) {
          setSwapping([j, j + 1]);
          [currentArr[j], currentArr[j + 1]] = [currentArr[j + 1], currentArr[j]];
          setArr([...currentArr]);
          await sleep(speed);
        }
        stepCount++;
        setSteps(stepCount);
      }
      setSorted(prev => [...prev, currentArr.length - 1 - i]);
    }
    setComparing([]); setSwapping([]);
    setSorted(currentArr.map((_, i) => i));
  };

  const selectionSort = async (a: number[]) => {
    let currentArr = [...a];
    let stepCount = 0;
    for (let i = 0; i < currentArr.length; i++) {
      let minIdx = i;
      for (let j = i + 1; j < currentArr.length; j++) {
        if (stopRef.current) return;
        setComparing([minIdx, j]);
        await sleep(speed);
        if (currentArr[j] < currentArr[minIdx]) minIdx = j;
        stepCount++;
        setSteps(stepCount);
      }
      if (minIdx !== i) {
        setSwapping([i, minIdx]);
        [currentArr[i], currentArr[minIdx]] = [currentArr[minIdx], currentArr[i]];
        setArr([...currentArr]);
        await sleep(speed);
      }
      setSorted(prev => [...prev, i]);
    }
    setComparing([]); setSwapping([]);
  };

  const insertionSort = async (a: number[]) => {
    let currentArr = [...a];
    let stepCount = 0;
    setSorted([0]);
    for (let i = 1; i < currentArr.length; i++) {
      let j = i;
      while (j > 0) {
        if (stopRef.current) return;
        setComparing([j - 1, j]);
        await sleep(speed);
        if (currentArr[j] < currentArr[j - 1]) {
          setSwapping([j, j - 1]);
          [currentArr[j], currentArr[j - 1]] = [currentArr[j - 1], currentArr[j]];
          setArr([...currentArr]);
          j--;
        } else break;
        stepCount++;
        setSteps(stepCount);
      }
      setSorted(prev => [...new Set([...prev, i])]);
    }
    setComparing([]); setSwapping([]);
    setSorted(currentArr.map((_, i) => i));
  };

  const startSort = async () => {
    stopRef.current = false;
    setRunning(true);
    setDone(false);
    setSorted([]);
    setSteps(0);
    const sorters = { bubble: bubbleSort, selection: selectionSort, insertion: insertionSort };
    await sorters[algo](arr);
    if (!stopRef.current) {
      setDone(true);
      setRunning(false);
      setSorted(arr.map((_, i) => i));
      onSolved?.(100);
    }
  };

  const maxVal = Math.max(...arr, 1);

  return (
    <div className="space-y-4">
      {done && !isAgentSolving && (
        <div className="bg-emerald-900/50 border border-emerald-500 rounded-xl p-3 text-center">
          <div className="text-2xl">🎉</div>
          <div className="text-emerald-400 font-bold">{ALGO_INFO[algo].name} Complete!</div>
          <div className="text-emerald-300 text-sm">{steps} comparisons made</div>
        </div>
      )}

      {/* Algorithm Select */}
      <div className="flex gap-2 flex-wrap">
        {(Object.keys(ALGO_INFO) as Array<keyof typeof ALGO_INFO>).map(a => (
          <button
            key={a}
            onClick={() => { if (!running && !forcedArray) { setAlgo(a as any); reset(); }}}
            className={`px-3 py-1.5 rounded-lg text-sm font-semibold transition ${algo === a ? 'text-white' : 'bg-slate-700 text-slate-300 hover:bg-slate-600'}`}
            style={algo === a ? { background: 'linear-gradient(135deg, #7C3AED, #06B6D4)' } : {}}
            disabled={!!forcedArray}
          >
            {ALGO_INFO[a].name}
          </button>
        ))}
      </div>

      {/* Info */}
      <div className="bg-slate-800/50 rounded-lg px-3 py-2 text-sm flex gap-4 items-center border border-slate-700">
        <span className="text-slate-400">{ALGO_INFO[algo].desc}</span>
        <span className="ml-auto text-purple-400 font-mono text-xs whitespace-nowrap">{ALGO_INFO[algo].complexity}</span>
      </div>

      {/* Bars */}
      <div className="rounded-xl border border-slate-700 p-4 flex items-end gap-1 h-48" style={{ background: '#0f172a' }}>
        {arr.map((val, i) => {
          const isComparing = comparing.includes(i);
          const isSwapping = swapping.includes(i);
          const isSorted = sorted.includes(i) && !running;
          const pct = (val / maxVal) * 100;
          let color = '#7C3AED';
          if (isSorted) color = '#10B981';
          else if (isSwapping) color = '#EF4444';
          else if (isComparing) color = '#F59E0B';
          return (
            <div
              key={i}
              className="flex-1 rounded-t flex items-end justify-center transition-all duration-100"
              style={{
                height: `${pct}%`,
                minHeight: 8,
                background: color,
                boxShadow: isComparing || isSwapping ? `0 0 12px ${color}` : undefined,
              }}
            >
              {arr.length <= 14 && <span className="text-white text-xs font-bold pb-1 hidden sm:block">{val}</span>}
            </div>
          );
        })}
      </div>

      {/* Legend */}
      <div className="flex gap-4 text-xs text-slate-400">
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-amber-500 inline-block"></span>Comparing</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-red-500 inline-block"></span>Swapping</span>
        <span className="flex items-center gap-1"><span className="w-3 h-3 rounded bg-emerald-500 inline-block"></span>Sorted</span>
        <span className="ml-auto">Steps: <span className="text-white font-bold">{steps}</span></span>
      </div>

      {/* Speed */}
      <div className="flex items-center gap-3 text-sm text-slate-400">
        <span>Speed:</span>
        <input type="range" min={50} max={700} value={700 - speed + 50} onChange={e => setSpeed(700 - Number(e.target.value) + 50)}
          className="flex-1 accent-purple-500" disabled={running || !!forcedArray} />
        <span>{speed < 200 ? '⚡ Fast' : speed > 500 ? '🐢 Slow' : '⏩ Med'}</span>
      </div>

      <div className="flex gap-2">
        {!running && !forcedArray ? (
          <button onClick={startSort} className="flex-1 py-2 rounded-lg font-semibold text-white transition hover:scale-105"
            style={{ background: 'linear-gradient(135deg, #7C3AED, #06B6D4)' }}>
            ▶ Visualize Sort
          </button>
        ) : !forcedArray ? (
          <button onClick={() => { stopRef.current = true; setRunning(false); }}
            className="flex-1 py-2 rounded-lg font-semibold bg-red-700 text-white hover:bg-red-600 transition">
            ⏹ Stop
          </button>
        ) : (
          <div className="flex-1 py-2 rounded-lg font-semibold bg-slate-800 text-slate-400 text-center border border-white/5">
            Agent Controlling...
          </div>
        )}
        <button onClick={reset} disabled={running || !!forcedArray} className="px-4 py-2 rounded-lg bg-slate-700 text-white hover:bg-slate-600 disabled:opacity-50 transition text-sm">
          ↺ New Array
        </button>
      </div>
    </div>
  );
}
