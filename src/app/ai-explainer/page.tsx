'use client';

import { useState } from 'react';

const EXAMPLES = [
  {
    label: 'BFS',
    code: `function bfs(graph, start) {
  const queue = [start];
  const visited = new Set([start]);
  const order = [];
  while (queue.length) {
    const node = queue.shift();
    order.push(node);
    for (const neighbor of graph[node] || []) {
      if (!visited.has(neighbor)) {
        visited.add(neighbor);
        queue.push(neighbor);
      }
    }
  }
  return order;
}`
  },
  {
    label: 'Merge Sort',
    code: `function mergeSort(arr) {
  if (arr.length <= 1) return arr;
  const mid = Math.floor(arr.length / 2);
  const left = mergeSort(arr.slice(0, mid));
  const right = mergeSort(arr.slice(mid));
  return merge(left, right);
}
function merge(left, right) {
  const result = [];
  let i = 0, j = 0;
  while (i < left.length && j < right.length) {
    if (left[i] <= right[j]) result.push(left[i++]);
    else result.push(right[j++]);
  }
  return result.concat(left.slice(i)).concat(right.slice(j));
}`
  },
  {
    label: 'Dijkstra',
    code: `function dijkstra(graph, start) {
  const dist = {};
  const visited = new Set();
  for (const node in graph) dist[node] = Infinity;
  dist[start] = 0;
  while (true) {
    let u = null;
    for (const node in dist) {
      if (!visited.has(node) && (u === null || dist[node] < dist[u])) u = node;
    }
    if (u === null || dist[u] === Infinity) break;
    visited.add(u);
    for (const [v, w] of graph[u]) {
      if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;
    }
  }
  return dist;
}`
  }
];

type Analysis = {
  algorithmName?: string;
  explanation?: string;
  timeComplexity?: string;
  spaceComplexity?: string;
  realWorldUse?: string;
  keySteps?: string[];
  improvements?: string[];
};

export default function AIExplainerPage() {
  const [code, setCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState<Analysis | null>(null);
  const [error, setError] = useState('');

  const analyze = async () => {
    if (!code.trim() || loading) return;
    setLoading(true);
    setAnalysis(null);
    setError('');
    try {
      const res = await fetch('/api/ai-explainer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code })
      });
      const data = await res.json();
      if (data.error) setError(data.error);
      else setAnalysis(data.analysis);
    } catch {
      setError('Failed to analyze. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-8 px-4 space-y-8">
      <div className="text-center">
        <div className="text-5xl mb-3">🧠</div>
        <h1 className="text-4xl font-bold text-white mb-2">AI Code Explainer</h1>
        <p className="text-slate-400 text-lg">Paste any algorithm code — Gemini AI will analyze and explain it</p>
        <div className="mt-2 inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs text-purple-300"
          style={{ background: 'rgba(124,58,237,0.2)', border: '1px solid rgba(124,58,237,0.4)' }}>
          <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
          Powered by Google Gemini AI
        </div>
      </div>

      {/* Quick Examples */}
      <div>
        <p className="text-slate-400 text-sm mb-2">Quick examples:</p>
        <div className="flex flex-wrap gap-2">
          {EXAMPLES.map(ex => (
            <button
              key={ex.label}
              onClick={() => setCode(ex.code)}
              className="px-3 py-1.5 rounded-lg text-sm text-white transition hover:scale-105"
              style={{ background: 'rgba(124,58,237,0.3)', border: '1px solid rgba(124,58,237,0.5)' }}
            >
              {ex.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Code Input */}
        <div className="space-y-3">
          <label className="text-slate-300 text-sm font-semibold">Paste your code:</label>
          <textarea
            value={code}
            onChange={e => setCode(e.target.value)}
            className="w-full h-72 p-4 rounded-xl text-sm font-mono text-green-300 resize-none outline-none focus:ring-2 focus:ring-purple-500"
            style={{ background: '#0D1117', border: '1px solid rgba(124,58,237,0.4)', lineHeight: 1.6 }}
            placeholder="// Paste any algorithm here...
function bfs(graph, start) {
  const queue = [start];
  ...
}"
          />
          <button
            onClick={analyze}
            disabled={!code.trim() || loading}
            className="w-full py-3 rounded-xl font-bold text-white text-base transition hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed"
            style={{ background: loading ? '#4B5563' : 'linear-gradient(135deg, #7C3AED, #06B6D4)' }}
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                Analyzing with AI...
              </span>
            ) : '🔍 Analyze with AI'}
          </button>
        </div>

        {/* Result */}
        <div className="space-y-3">
          {error && (
            <div className="bg-red-900/30 border border-red-700 rounded-xl p-4 text-red-400">{error}</div>
          )}

          {!analysis && !error && !loading && (
            <div className="h-72 rounded-xl border border-slate-700 flex flex-col items-center justify-center text-slate-500"
              style={{ background: 'rgba(15,23,42,0.5)' }}>
              <div className="text-4xl mb-3">🤖</div>
              <div className="text-sm">AI analysis will appear here</div>
              <div className="text-xs mt-1">Works with any language</div>
            </div>
          )}

          {loading && (
            <div className="h-72 rounded-xl border border-purple-800/50 flex flex-col items-center justify-center"
              style={{ background: 'rgba(124,58,237,0.05)' }}>
              <div className="text-4xl mb-3 animate-bounce">🧠</div>
              <div className="text-purple-400 text-sm">Gemini is analyzing your code...</div>
              <div className="flex gap-1 mt-3">
                {[0,1,2].map(i => <span key={i} className="w-2 h-2 bg-purple-500 rounded-full animate-bounce" style={{ animationDelay: `${i*150}ms` }}></span>)}
              </div>
            </div>
          )}

          {analysis && (
            <div className="space-y-3 overflow-y-auto" style={{ maxHeight: '480px' }}>
              {/* Algorithm Name */}
              <div className="rounded-xl p-4" style={{ background: 'linear-gradient(135deg, rgba(124,58,237,0.2), rgba(6,182,212,0.15))', border: '1px solid rgba(124,58,237,0.4)' }}>
                <div className="text-xs text-purple-400 font-semibold mb-1">ALGORITHM DETECTED</div>
                <div className="text-white font-bold text-xl">{analysis.algorithmName || 'Algorithm'}</div>
              </div>

              {/* Explanation */}
              {analysis.explanation && (
                <div className="bg-slate-800/60 rounded-xl p-4 border border-slate-700">
                  <div className="text-xs text-cyan-400 font-semibold mb-2">💡 EXPLANATION</div>
                  <p className="text-slate-200 text-sm leading-relaxed">{analysis.explanation}</p>
                </div>
              )}

              {/* Complexities */}
              {(analysis.timeComplexity || analysis.spaceComplexity) && (
                <div className="grid grid-cols-2 gap-3">
                  <div className="bg-amber-900/20 rounded-xl p-3 border border-amber-800/30">
                    <div className="text-xs text-amber-400 font-semibold mb-1">⏱ TIME</div>
                    <div className="text-white font-mono text-sm">{analysis.timeComplexity}</div>
                  </div>
                  <div className="bg-blue-900/20 rounded-xl p-3 border border-blue-800/30">
                    <div className="text-xs text-blue-400 font-semibold mb-1">💾 SPACE</div>
                    <div className="text-white font-mono text-sm">{analysis.spaceComplexity}</div>
                  </div>
                </div>
              )}

              {/* Key Steps */}
              {analysis.keySteps && analysis.keySteps.length > 0 && (
                <div className="bg-slate-800/60 rounded-xl p-4 border border-slate-700">
                  <div className="text-xs text-emerald-400 font-semibold mb-2">📋 KEY STEPS</div>
                  <ol className="space-y-1 list-decimal list-inside">
                    {analysis.keySteps.map((s: string, i: number) => (
                      <li key={i} className="text-slate-300 text-sm">{s}</li>
                    ))}
                  </ol>
                </div>
              )}

              {/* Real World Use */}
              {analysis.realWorldUse && (
                <div className="bg-slate-800/60 rounded-xl p-4 border border-slate-700">
                  <div className="text-xs text-pink-400 font-semibold mb-2">🌍 REAL WORLD USES</div>
                  <p className="text-slate-300 text-sm">{analysis.realWorldUse}</p>
                </div>
              )}

              {/* Improvements */}
              {analysis.improvements && analysis.improvements.length > 0 && (
                <div className="bg-slate-800/60 rounded-xl p-4 border border-slate-700">
                  <div className="text-xs text-yellow-400 font-semibold mb-2">⚡ IMPROVEMENTS</div>
                  <ul className="space-y-1">
                    {analysis.improvements.map((s: string, i: number) => (
                      <li key={i} className="text-slate-300 text-sm flex gap-2"><span className="text-yellow-500">→</span>{s}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
