'use client';

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { algorithmWorlds } from "../../levelsData";
import { useStore, initializeStore } from "../../../store/useStore";
import GraphVisualizer from "../../../components/GraphVisualizer";
import NQueensBoard from "../../../components/NQueensBoard";
import KnapsackGame from "../../../components/KnapsackGame";
import GraphColoringGame from "../../../components/GraphColoringGame";
import SortingGame from "../../../components/SortingGame";
import AIChatbot from "../../../components/AIChatbot";
import FeedbackModal from "../../../components/FeedbackModal";

export default function PlayPage() {
  const [mounted, setMounted] = useState(false);
  const [feedback, setFeedback] = useState({ isOpen: false, isCorrect: false, message: '' });
  const [userSolution, setUserSolution] = useState<string[]>([]);
  const [aiHint, setAiHint] = useState('');
  const [hintLoading, setHintLoading] = useState(false);
  const [isSolving, setIsSolving] = useState(false);
  const [isResolvedByAgent, setIsResolvedByAgent] = useState(false);
  const [showHints, setShowHints] = useState(false);
  
  const params = useParams();
// ... (rest of state and effects)
// This is a partial replacement, I'll do it carefully.
  const router = useRouter();
  const store = useStore();
  const levelId = params.levelId as string;

  let level: any = null;
  let world: any = null;
  for (const w of algorithmWorlds) {
    const l = w.levels.find((lv: any) => lv.id === levelId);
    if (l) {
      level = l;
      world = w;
      break;
    }
  }

  const currentIndex = world?.levels.findIndex((l: any) => l.id === levelId) ?? -1;
  const nextLevel = world?.levels[currentIndex + 1];

  useEffect(() => {
    initializeStore();
    setMounted(true);
    setUserSolution([]);
    setIsResolvedByAgent(false);
  }, [levelId]);

  if (!mounted) return null;
  if (!level) return <div className="p-20 text-center text-slate-400">Mission Data Not Found</div>;

  const verifyPath = (path: string[]) => {
    if (path.length === 0) return { valid: false, message: "Path is empty." };
    if (path[0] !== level.data.nodes[0].id) return { valid: false, message: `Path must start at ${level.data.nodes[0].id}.` };
    
    // Check if path exists in graph
    for (let i = 0; i < path.length - 1; i++) {
      const u = path[i];
      const v = path[i+1];
      const hasEdge = level.data.edges.some((e: any) => 
        (e.source === u && e.target === v) || (e.source === v && e.target === u)
      );
      if (!hasEdge) return { valid: false, message: `No direct connection between ${u} and ${v}.` };
    }

    const expected = level.expectedSolution || [];
    
    // Strict match check
    if (path.length !== expected.length) {
      if (path[path.length - 1] === expected[expected.length - 1]) {
        return { valid: false, message: "Goal reached, but the traversal order is incorrect! Check your algorithm logic. 🔄" };
      }
      return { valid: false, message: "Goal node not reached yet." };
    }

    const isCorrect = path.every((val, index) => val === expected[index]);
    
    if (!isCorrect) {
      return { valid: false, message: "Incorrect traversal sequence. Remember how the algorithm prioritizes nodes! 🧠" };
    }

    return { valid: true, message: "Target acquired! Mission successful. 🎯" };
  };

  const handleCheckSolution = (automatedScore?: number) => {
    // If agent solved it, mark as complete without showing the "Hooray" modal
    if (automatedScore === 100 && (isSolving || isResolvedByAgent)) {
      store.setScore(levelId, 100);
      store.markLevelComplete(levelId);
      return;
    }

    // Manual or component-triggered success
    if (automatedScore === 100) {
      setFeedback({ isOpen: true, isCorrect: true, message: 'Excellent! Solution is perfect! 🚀' });
      store.setScore(levelId, 100);
      store.markLevelComplete(levelId);
      return;
    }

    // General "Execute Submission" click logic
    if (['bfs', 'dfs', 'astar'].includes(level.algorithmType)) {
      const { valid, message } = verifyPath(userSolution);
      setFeedback({ isOpen: true, isCorrect: valid, message: valid ? message : message + " Try again! 🔄" });
      if (valid) {
        store.setScore(levelId, 100);
        store.markLevelComplete(levelId);
      }
    } else if (level.algorithmType === 'nqueens') {
      const isCorrect = userSolution.length === level.data.boardSize && 
                         userSolution.every((v, i) => v === level.expectedSolution[i]);
      setFeedback({ 
        isOpen: true, 
        isCorrect, 
        message: isCorrect ? "Queen Master status achieved! ♛" : "The queens are in conflict or missing from their posts! Try again. 🔄" 
      });
      if (isCorrect) {
        store.setScore(levelId, 100);
        store.markLevelComplete(levelId);
      }
    } else if (level.algorithmType === 'constraint') {
      if (level.id.startsWith('knapsack')) {
        const isCorrect = userSolution.length === level.expectedSolution.length &&
                           userSolution.every(id => level.expectedSolution.includes(id));
        setFeedback({ 
          isOpen: true, 
          isCorrect, 
          message: isCorrect ? "Loot secured! Optimal bag found. 💰" : "Your bag isn't optimized! Look for higher density value. 🔄" 
        });
        if (isCorrect) {
          store.setScore(levelId, 100);
          store.markLevelComplete(levelId);
        }
      } else if (level.id.startsWith('coloring')) {
        // userSolution format: ["A:red", "B:blue", ...]
        const userMapping = Object.fromEntries(userSolution.map(s => s.split(':')));
        const expectedMapping = Object.fromEntries(level.expectedSolution.map((s: string) => s.split(':')));
        
        let isCorrect = true;
        for (const [node, color] of Object.entries(expectedMapping)) {
            if (userMapping[node] !== color) { isCorrect = false; break; }
        }
        
        setFeedback({ 
          isOpen: true, 
          isCorrect, 
          message: isCorrect ? "Perfect palette! Graph is correctly colored. 🎨" : "Colors are conflicting or incorrect! Follow the chromatic rules. 🔄" 
        });
        if (isCorrect) {
          store.setScore(levelId, 100);
          store.markLevelComplete(levelId);
        }
      }
    } else if (level.algorithmType === 'sorting') {
      // For sorting, the visualization component handles success.
      setFeedback({ isOpen: true, isCorrect: false, message: "Use the 'Visualize Sort' button to complete the organization! 📊" });
    }
  };

  const handleAutoSolve = async () => {
    if (isSolving || !level.expectedSolution) return;
    setIsSolving(true);
    setIsResolvedByAgent(false);
    setUserSolution([]);
    
    const solution = level.expectedSolution;
    if (Array.isArray(solution)) {
      for (let i = 0; i < solution.length; i++) {
        await new Promise(r => setTimeout(r, 600));
        setUserSolution(prev => [...prev, solution[i]]);
      }
    } else if (typeof solution === 'object') {
      const entries = Object.entries(solution);
      for (const [nodeId, color] of entries) {
        await new Promise(r => setTimeout(r, 600));
        setUserSolution(prev => [...prev, `${nodeId}:${color}`]);
      }
    }

    await new Promise(r => setTimeout(r, 800));
    store.setScore(levelId, 100);
    store.markLevelComplete(levelId);
    setIsSolving(false);
    setIsResolvedByAgent(true);
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-100 font-sans selection:bg-cyan-500/30 overflow-x-hidden">
      <nav className="border-b border-white/5 bg-slate-900/50 backdrop-blur-xl sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <Link href={`/levels/${world.id}`} className="flex items-center gap-2 text-slate-400 hover:text-white transition-colors group">
            <span className="p-2 bg-slate-800 rounded-lg group-hover:bg-slate-700 transition-colors">←</span>
            <span className="font-bold text-xs uppercase tracking-[0.2em]">{world.name}</span>
          </Link>
          <div className="flex items-center gap-6">
            <div className="h-1 w-32 bg-slate-800 rounded-full overflow-hidden">
              <div 
                className="h-full bg-cyan-500 rounded-full transition-all duration-1000" 
                style={{ width: `${(level.levelNumber / world.levels.length) * 100}%` }}
              ></div>
            </div>
            <div className="text-[10px] font-black uppercase tracking-widest text-slate-500">Mission Layer {level.levelNumber}</div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8 min-h-[calc(100vh-8rem)]">
        <div className="lg:col-span-8 flex flex-col gap-6">
          <div className="flex-1 bg-slate-900/40 rounded-[2.5rem] border border-white/5 relative overflow-y-auto overflow-x-hidden group shadow-2xl min-h-[500px]">
            <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/5 via-transparent to-purple-500/5 opacity-50 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
            <div className="pt-8 px-8 z-10 w-full relative space-y-4">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                <div>
                  <h1 className="text-3xl sm:text-4xl font-black tracking-tighter bg-gradient-to-r from-white via-white to-slate-500 bg-clip-text text-transparent">
                    {level.title}
                  </h1>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="px-2 py-0.5 rounded bg-cyan-500/10 border border-cyan-500/20 text-[10px] font-bold text-cyan-400 uppercase tracking-wider">Mission Active</span>
                    <span className="text-slate-500 text-[10px] font-bold uppercase tracking-widest">{level.intro.complexity}</span>
                  </div>
                </div>
                <button 
                  onClick={() => setShowHints(!showHints)}
                  className={`px-4 py-2 rounded-xl border text-xs font-black uppercase tracking-widest transition-all ${showHints ? 'bg-amber-500/20 border-amber-500/40 text-amber-400' : 'bg-slate-800/40 border-white/5 text-slate-400 hover:text-white hover:bg-slate-800'}`}
                >
                  {showHints ? '🚀 Close Hints' : '💡 Mission Hints'}
                </button>
              </div>

              {showHints && (
                <div className="p-4 bg-amber-500/5 border border-amber-500/20 rounded-2xl animate-in fade-in slide-in-from-top-2 duration-300">
                  <div className="text-[10px] font-black underline decoration-amber-500/30 text-amber-500/60 uppercase tracking-[0.2em] mb-2">Tactical Intelligence</div>
                  <ul className="space-y-2">
                    {level.hints?.map((hint: string, i: number) => (
                      <li key={i} className="text-xs text-amber-200/80 flex gap-2">
                        <span className="text-amber-500">▹</span> {hint}
                      </li>
                    )) || <li className="text-xs text-slate-500 italic text-center py-2">No hints available for this mission.</li>}
                  </ul>
                </div>
              )}

              <div className="p-4 bg-slate-950/40 border border-white/5 rounded-2xl">
                <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-1">Problem Briefing</div>
                <p className="text-sm text-slate-300 leading-relaxed italic">"{level.intro.description}"</p>
              </div>
            </div>
            
            <div className="w-full h-full flex items-center justify-center p-6 sm:p-12 mt-4">
              <div className="w-full relative">
                {level.algorithmType === 'sorting' && (
                  <SortingGame 
                    initialArray={level.data.array} 
                    forcedArray={isResolvedByAgent || isSolving ? userSolution.map(Number) : undefined} 
                    onSolved={(score: number) => handleCheckSolution(score)} 
                    isAgentSolving={isResolvedByAgent || isSolving}
                  />
                )}
                {(level.algorithmType === 'bfs' || level.algorithmType === 'dfs') && (
                  <GraphVisualizer 
                    graph={level.data} 
                    highlight={userSolution} 
                    onNodeClick={(id: string) => setUserSolution([...userSolution, id])} 
                  />
                )}
                {level.algorithmType === 'astar' && (
                  <GraphVisualizer 
                    graph={level.data} 
                    highlight={userSolution} 
                    path={userSolution} 
                    onNodeClick={(id: string) => setUserSolution([...userSolution, id])} 
                  />
                )}
                {level.algorithmType === 'nqueens' && (
                  <NQueensBoard 
                    size={level.data.boardSize} 
                    forcedQueens={isResolvedByAgent || isSolving ? userSolution.map(Number) : undefined} 
                    onSolved={() => handleCheckSolution(100)} 
                    onStateChange={(q) => setUserSolution(q.map(String))}
                  />
                )}
                {level.algorithmType === 'constraint' && level.id.startsWith('knapsack') && (
                  <KnapsackGame 
                    items={level.data.items} 
                    capacity={level.data.capacity} 
                    forcedSelectedIds={isResolvedByAgent || isSolving ? userSolution : undefined} 
                    onSolved={(score: number) => handleCheckSolution(score)} 
                    onStateChange={(ids) => setUserSolution(ids)}
                    isAgentSolving={isResolvedByAgent || isSolving}
                  />
                )}
                {level.algorithmType === 'constraint' && level.id.startsWith('coloring') && (
                  <GraphColoringGame 
                    nodes={level.data.nodes} 
                    edges={level.data.edges} 
                    forcedColors={isResolvedByAgent || isSolving ? Object.fromEntries(userSolution.map(s => s.split(':'))) : undefined} 
                    onSolved={() => handleCheckSolution(100)} 
                    onStateChange={(m) => setUserSolution(Object.entries(m).map(([n, c]) => `${n}:${c}`))}
                    isAgentSolving={isResolvedByAgent || isSolving}
                  />
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 flex flex-col gap-6 overflow-hidden">
          <div className="flex-1 overflow-y-auto pr-2 space-y-6">
            <div className="bg-slate-900/60 rounded-[2rem] p-8 border border-white/5 space-y-8 shadow-xl">
              <div className="space-y-4 text-center">
                <div className="inline-block px-3 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-[10px] font-black uppercase tracking-[0.2em]">Objective Active</div>
                <h2 className="text-2xl font-black tracking-tight">Mission Control</h2>
              </div>
              <div className="space-y-4">
                <button
                  onClick={() => handleCheckSolution()}
                  disabled={isSolving || isResolvedByAgent || (userSolution.length === 0 && !['nqueens', 'constraint', 'sorting'].includes(level.algorithmType))}
                  className="group relative w-full overflow-hidden rounded-[1.25rem] p-[1.5px] shadow-xl transition-all duration-300 hover:scale-[1.02] active:scale-[0.98] disabled:opacity-40"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-600 animate-gradient-x"></div>
                  <div className="relative flex items-center justify-center gap-2 py-4 px-6 bg-slate-900 rounded-[1.15rem] transition-colors group-hover:bg-slate-950">
                    <span className="text-white font-black uppercase tracking-widest text-sm">{isResolvedByAgent ? 'Solved by Agent' : 'Execute Submission'}</span>
                  </div>
                </button>
                {isResolvedByAgent ? (
                  nextLevel ? (
                    <Link 
                      href={`/play/${nextLevel.id}`} 
                      className="w-full py-4 bg-cyan-600 text-white rounded-[1.25rem] hover:bg-cyan-500 transition-all duration-300 font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(6,182,212,0.3)] animate-bounce"
                    >
                      Next Problem 🏁
                    </Link>
                  ) : (
                    <Link 
                      href={`/levels/${world.id}`} 
                      className="w-full py-4 bg-emerald-600 text-white rounded-[1.25rem] hover:bg-emerald-500 transition-all font-black text-xs uppercase tracking-widest flex items-center justify-center gap-2"
                    >
                      Back to World 🗺️
                    </Link>
                  )
                ) : (
                  <button onClick={handleAutoSolve} disabled={isSolving} className="w-full py-4 bg-slate-800/80 text-slate-300 rounded-[1.25rem] hover:bg-slate-700 hover:text-white transition-all font-bold text-xs border border-white/5 uppercase tracking-widest disabled:opacity-30">
                    {isSolving ? 'Agent Infiltrating...' : '🤖 Agent Auto-Solve'}
                  </button>
                )}
              </div>
              <div className="p-6 bg-slate-950/50 rounded-2xl border border-white/5 space-y-4">
                <div className="flex items-center gap-2 text-xs font-black uppercase tracking-widest text-slate-500"><span>Briefing Logic</span><div className="h-px flex-1 bg-white/5" /></div>
                <div className="text-sm text-slate-400 leading-relaxed italic">"{level.intro.description}"</div>
                {level.intro.complexity && (
                  <div className="flex gap-4">
                    <div>
                      <div className="text-[8px] uppercase font-black text-slate-500">Complexity</div>
                      <div className="text-[10px] font-bold text-cyan-400">{level.intro.complexity}</div>
                    </div>
                  </div>
                )}
              </div>
            </div>
            <div className="sticky bottom-0"><AIChatbot /></div>
          </div>
        </div>
      </main>
      <FeedbackModal isOpen={feedback.isOpen} isCorrect={feedback.isCorrect} message={feedback.message} onClose={() => setFeedback({ ...feedback, isOpen: false })} />
    </div>
  );
}
