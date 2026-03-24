'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import { useStore, initializeStore } from "../store/useStore";
import { algorithmWorlds } from "./levelsData";
import EducationalBanner from "../components/EducationalBanner";

export default function Home() {
  const [mounted, setMounted] = useState(false);
  const store = useStore();

  useEffect(() => {
    initializeStore();
    setMounted(true);
  }, []);

  if (!mounted) return null;

  const totalLevels = algorithmWorlds.reduce((sum: number, w: any) => sum + w.levels.length, 0);
  const completedLevels = Object.keys(store.progress.completedLevels).length;
  const totalScore = Object.values(store.progress.scores).reduce((a: number, b: number) => a + b, 0);

  return (
    <div className="space-y-12">
      {/* Educational Banner */}
      <EducationalBanner />
      <section className="text-center py-16 relative">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,_rgba(16,185,129,0.15),_transparent_50%)] pointer-events-none"></div>
        <div className="inline-block mb-4 px-4 py-1.5 rounded-full border border-cyan-500/30 bg-cyan-500/10 backdrop-blur-md">
          <span className="text-xs font-black uppercase tracking-[0.3em] text-cyan-400 drop-shadow-[0_0_8px_rgba(6,182,212,0.8)]">Next-Gen Learning Platform</span>
        </div>
        <h1 className="text-6xl sm:text-7xl font-black bg-gradient-to-br from-emerald-300 via-cyan-400 to-purple-500 bg-clip-text text-transparent mb-6 drop-shadow-sm tracking-tighter">
          AI Algo Quest
        </h1>
        <p className="text-xl sm:text-2xl text-slate-400/80 mb-10 max-w-2xl mx-auto font-light leading-relaxed">
          Master computer science logic through immersive, <span className="text-cyan-400 font-semibold">interactive challenges</span> and beautiful visual environments.
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-6">
          <Link
            href="/worlds"
            className="group relative px-8 py-4 rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(6,182,212,0.3)] hover:shadow-[0_0_60px_rgba(6,182,212,0.5)] transition-all duration-500 transform hover:-translate-y-1"
          >
            <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-cyan-500 to-blue-600 animate-gradient-x"></div>
            <div className="absolute inset-[1px] bg-slate-950 rounded-[15px] group-hover:bg-slate-900 transition-colors duration-500"></div>
            <span className="relative text-white font-black uppercase tracking-widest text-sm flex items-center justify-center gap-3">
              Initiate Neural Link <span className="text-xl group-hover:translate-x-1 transition-transform">→</span>
            </span>
          </Link>
          <button className="px-8 py-4 glass-panel text-slate-300 rounded-2xl font-bold uppercase tracking-widest text-sm hover:text-white hover:border-white/20 transition-all duration-300">
            View Archives
          </button>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto relative z-10">
        <div className="glass-panel rounded-[2rem] p-8 group hover:-translate-y-2 transition-transform duration-500 relative overflow-hidden">
          <div className="absolute -inset-10 bg-cyan-500/20 blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative z-10">
            <div className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-b from-cyan-300 to-cyan-700 mb-2 drop-shadow-[0_0_15px_rgba(6,182,212,0.5)]">{completedLevels}</div>
            <div className="text-xs font-bold uppercase tracking-widest text-slate-300">Missions Completed</div>
            <div className="mt-2 text-[10px] uppercase font-black tracking-widest text-slate-500">{totalLevels} total missions</div>
          </div>
        </div>
        <div className="glass-panel rounded-[2rem] p-8 group hover:-translate-y-2 transition-transform duration-500 relative overflow-hidden">
          <div className="absolute -inset-10 bg-purple-500/20 blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative z-10">
            <div className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-b from-purple-300 to-purple-700 mb-2 drop-shadow-[0_0_15px_rgba(168,85,247,0.5)]">{totalScore}</div>
            <div className="text-xs font-bold uppercase tracking-widest text-slate-300">Total Intel Score</div>
            <div className="mt-2 text-[10px] uppercase font-black tracking-widest text-slate-500">Keep climbing!</div>
          </div>
        </div>
        <div className="glass-panel rounded-[2rem] p-8 group hover:-translate-y-2 transition-transform duration-500 relative overflow-hidden">
          <div className="absolute -inset-10 bg-amber-500/20 blur-[50px] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
          <div className="relative z-10">
            <div className="text-5xl font-black bg-clip-text text-transparent bg-gradient-to-b from-amber-300 to-amber-700 mb-2 drop-shadow-[0_0_15px_rgba(245,158,11,0.5)]">{store.progress.unlockedWorlds.length}</div>
            <div className="text-xs font-bold uppercase tracking-widest text-slate-300">Sectors Unlocked</div>
            <div className="mt-2 text-[10px] uppercase font-black tracking-widest text-slate-500">{algorithmWorlds.length} total sectors</div>
          </div>
        </div>
      </section>

      {/* Featured Worlds */}
      <section className="relative z-10 mt-12 pb-24">
        <h2 className="text-center text-[10px] font-black uppercase tracking-[0.5em] text-slate-500 mb-2" id="challenges">
          Available Networks
        </h2>
        <h3 className="text-3xl font-black text-white text-center mb-12 drop-shadow-lg">Select Your Target Sector</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {algorithmWorlds.map((world) => (
            <Link key={world.id} href={`/levels/${world.id}`} className="block group">
              <div className="h-full glass-panel rounded-[2rem] p-8 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_40px_-15px_rgba(6,182,212,0.3)] hover:border-white/20 relative overflow-hidden">
                <div className={`absolute inset-0 bg-gradient-to-br ${world.color} opacity-10 group-hover:opacity-20 transition-opacity duration-500`}></div>
                <div className="relative z-10 flex flex-col h-full">
                  <div className={`text-6xl mb-6 drop-shadow-[0_0_15px_currentColor] bg-gradient-to-br ${world.color} bg-clip-text text-transparent opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500 origin-left`}>
                    {world.icon}
                  </div>
                  <h3 className="text-2xl font-black text-white mb-3 tracking-tight group-hover:text-cyan-300 transition-colors">{world.name}</h3>
                  <p className="text-slate-400 text-sm mb-8 leading-relaxed font-light">{world.description}</p>
                  <div className="mt-auto flex justify-between items-end">
                    <div className="flex flex-col">
                      <span className="text-[10px] uppercase tracking-widest font-black text-slate-500">Missions</span>
                      <span className="text-lg font-bold text-white">{world.levels.length}</span>
                    </div>
                    <div className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-slate-900 transition-all duration-500">
                      <span className="font-bold -translate-x-0.5 group-hover:translate-x-0 transition-transform">→</span>
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>


    </div>
  );
}
