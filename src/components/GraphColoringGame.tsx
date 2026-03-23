'use client';

import { useState, useMemo } from 'react';

type GraphNode = { id: string; x: number; y: number; label?: string };
type GraphEdge = { source: string; target: string };

type Props = {
  nodes?: GraphNode[];
  edges?: GraphEdge[];
  onSolved?: (colorsUsed: number) => void;
  onStateChange?: (colors: Record<string, string>) => void;
  forcedColors?: Record<string, string | number>;
  isAgentSolving?: boolean;
};

const COLORS = [
  { name: 'Red', bg: '#EF4444', light: '#FCA5A5' },
  { name: 'Blue', bg: '#3B82F6', light: '#93C5FD' },
  { name: 'Green', bg: '#10B981', light: '#6EE7B7' },
  { name: 'Yellow', bg: '#F59E0B', light: '#FCD34D' },
  { name: 'Purple', bg: '#8B5CF6', light: '#C4B5FD' },
];

const DEFAULT_NODES: GraphNode[] = [
  { id: 'A', x: 200, y: 80 }, { id: 'B', x: 350, y: 80 },
  { id: 'C', x: 275, y: 200 }, { id: 'D', x: 425, y: 200 },
  { id: 'E', x: 125, y: 200 },
];

const DEFAULT_EDGES: GraphEdge[] = [
  { source: 'A', target: 'B' }, { source: 'A', target: 'C' },
  { source: 'A', target: 'E' }, { source: 'B', target: 'C' },
  { source: 'B', target: 'D' }, { source: 'C', target: 'D' },
  { source: 'C', target: 'E' },
];

export default function GraphColoringGame({ nodes = DEFAULT_NODES, edges = DEFAULT_EDGES, onSolved, onStateChange, forcedColors, isAgentSolving }: Props) {
  const [internalColors, setInternalColors] = useState<Record<string, number>>({});
  
  const colors = useMemo(() => {
    if (!forcedColors) return internalColors;
    const result: Record<string, number> = {};
    Object.entries(forcedColors).forEach(([nodeId, colorVal]) => {
      if (typeof colorVal === 'number') {
        result[nodeId] = colorVal;
      } else {
        const idx = COLORS.findIndex(c => c.name.toLowerCase() === (colorVal as string).toLowerCase());
        if (idx !== -1) result[nodeId] = idx;
      }
    });
    return result;
  }, [forcedColors, internalColors]);

  const setColors = (c: Record<string, number>) => {
    if (!forcedColors) {
      setInternalColors(c);
      const report: Record<string, string> = {};
      Object.entries(c).forEach(([id, idx]) => {
        report[id] = COLORS[idx].name.toLowerCase();
      });
      onStateChange?.(report);
    }
  };

  const [activeColor, setActiveColor] = useState<number>(0);
  const [solved, setSolved] = useState(false);

  const adjacency = useMemo(() => {
    const adj: Record<string, string[]> = {};
    nodes.forEach(n => { adj[n.id] = []; });
    edges.forEach(e => {
      adj[e.source]?.push(e.target);
      adj[e.target]?.push(e.source);
    });
    return adj;
  }, [nodes, edges]);

  const conflicts = useMemo(() => {
    const c = new Set<string>();
    edges.forEach(e => {
      if (colors[e.source] !== undefined && colors[e.target] !== undefined && colors[e.source] === colors[e.target]) {
        c.add(e.source);
        c.add(e.target);
      }
    });
    return c;
  }, [colors, edges]);

  const clickNode = (id: string) => {
    if (forcedColors) return;
    const next = { ...colors, [id]: activeColor };
    setColors(next);
    const allColored = nodes.every(n => next[n.id] !== undefined);
    const noConflict = edges.every(e => next[e.source] !== next[e.target]);
    if (allColored && noConflict) {
      const usedColors = new Set(Object.values(next)).size;
      setSolved(true);
      onSolved?.(usedColors);
    }
  };

  const reset = () => {
    setInternalColors({});
    setSolved(false);
  };

  const autoSolve = () => {
    const result: Record<string, number> = {};
    nodes.forEach(node => {
      const usedByNeighbors = new Set((adjacency[node.id] || []).map(n => result[n]).filter(c => c !== undefined));
      for (let c = 0; c < COLORS.length; c++) {
        if (!usedByNeighbors.has(c)) { result[node.id] = c; break; }
      }
    });
    setColors(result);
    const noConflict = edges.every(e => result[e.source] !== result[e.target]);
    if (noConflict) { setSolved(true); onSolved?.(new Set(Object.values(result)).size); }
  };

  const colorsUsed = new Set(Object.values(colors)).size;
  const nodeMap = useMemo(() => {
    const m: Record<string, GraphNode> = {};
    nodes.forEach(n => { m[n.id] = n; });
    return m;
  }, [nodes]);

  return (
    <div className="space-y-4">
      {solved && !isAgentSolving && (
        <div className="bg-emerald-900/50 border border-emerald-500 rounded-xl p-3 text-center">
          <div className="text-2xl mb-1">🎨</div>
          <div className="text-emerald-400 font-bold">Graph colored! Used {colorsUsed} colors.</div>
          {colorsUsed <= 3 && <div className="text-emerald-300 text-sm">Excellent - near-optimal coloring! 🏆</div>}
        </div>
      )}

      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-slate-400 text-sm">Active color:</span>
        {COLORS.map((c, i) => (
          <button
            key={i}
            onClick={() => setActiveColor(i)}
            disabled={!!forcedColors}
            className={`w-9 h-9 rounded-full border-4 transition-all hover:scale-110 font-bold text-xs text-white disabled:opacity-30`}
            style={{
              background: c.bg,
              borderColor: activeColor === i ? 'white' : 'transparent',
              boxShadow: activeColor === i ? `0 0 12px ${c.bg}` : 'none'
            }}
          />
        ))}
        <span className="ml-auto text-xs text-slate-400">Colors used: <span className="text-white font-bold">{colorsUsed}</span></span>
      </div>

      <div className="rounded-xl border border-slate-700 overflow-hidden" style={{ background: 'linear-gradient(135deg, #0f172a, #1e1b4b)' }}>
        <svg width="100%" viewBox="0 0 550 300" style={{ minHeight: 250 }}>
          {edges.map((e, i) => {
            const s = nodeMap[e.source];
            const t = nodeMap[e.target];
            if (!s || !t) return null;
            const conflict = colors[e.source] !== undefined && colors[e.target] !== undefined && colors[e.source] === colors[e.target];
            return (
              <line key={i} x1={s.x} y1={s.y} x2={t.x} y2={t.y} stroke={conflict ? '#EF4444' : '#374151'} strokeWidth={conflict ? 3 : 2} />
            );
          })}
          {nodes.map(n => {
            const colorIdx = colors[n.id];
            const color = colorIdx !== undefined ? COLORS[colorIdx] : null;
            return (
              <g key={n.id} transform={`translate(${n.x},${n.y})`} style={{ cursor: forcedColors ? 'default' : 'pointer' }} onClick={() => clickNode(n.id)}>
                <circle r={24} fill={color ? color.bg : '#1F2937'} stroke={color ? color.light : COLORS[activeColor].bg} strokeWidth={3} />
                <text textAnchor="middle" dy={5} fill="white" fontSize={14} fontWeight="700">{n.id}</text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="flex gap-2">
        <button onClick={reset} disabled={!!forcedColors} className="px-4 py-2 bg-slate-700 text-white rounded-lg disabled:opacity-30 transition">↺ Reset</button>
        {!forcedColors && <button onClick={autoSolve} className="px-4 py-2 bg-slate-700 text-slate-300 rounded-lg transition">🤖 Auto-solve</button>}
      </div>
    </div>
  );
}
