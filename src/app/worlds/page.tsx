'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useStore, initializeStore } from '../../store/useStore';
import { algorithmWorlds } from '../levelsData';
import { AlgorithmType } from '../../types/index';
import EducationalBanner from '../../components/EducationalBanner';

export default function WorldsPage() {
  const [mounted, setMounted] = useState(false);
  const store = useStore();

  useEffect(() => {
    initializeStore();
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <div className="space-y-12">
      <EducationalBanner />
      
      {/* Header */}
      <div className="mb-12 text-center">
        <h1 className="text-5xl font-bold bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent mb-4">
          Algorithm Worlds
        </h1>
        <p className="text-xl text-slate-400 max-w-2xl mx-auto">
          Choose a world to master different algorithms. Each world contains multiple levels with increasing difficulty.
        </p>
      </div>

      {/* Worlds Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {algorithmWorlds.map((world) => (
          <Link key={world.id} href={`/levels/${world.id}`}>
            <div className={`bg-gradient-to-br ${world.color} rounded-xl p-6 cursor-pointer transform hover:scale-105 transition duration-300 border border-opacity-20 border-white h-full`}>
              <div className="text-6xl mb-4">{world.icon}</div>
              
              <h2 className="text-2xl font-bold text-white mb-2">{world.name}</h2>
              
              <p className="text-white text-opacity-90 mb-4">{world.description}</p>
              
              <div className="flex items-center justify-between">
                <div className="text-sm text-white text-opacity-75">
                  {world.levels.length} Levels
                </div>
                {!world.unlocked && (
                  <div className="text-xs bg-black bg-opacity-30 px-3 py-1 rounded-full text-white">
                    🔒 Locked
                  </div>
                )}
              </div>

              {/* Progress Bar */}
              <div className="mt-4 bg-white bg-opacity-20 rounded-full h-2 overflow-hidden">
                <div
                  className="bg-white h-full transition-all"
                  style={{
                    width: `${(world.levels.filter((l: any) => store.progress.completedLevels[l.id]).length / world.levels.length) * 100}%`
                  }}
                />
              </div>
              
              <div className="text-xs text-white text-opacity-70 mt-2">
                {world.levels.filter((l: any) => store.progress.completedLevels[l.id]).length} / {world.levels.length} complete
              </div>
            </div>
          </Link>
        ))}
      </div>

      {/* Stats Section */}
      <div className="mt-16 max-w-2xl mx-auto">
        <div className="grid grid-cols-3 gap-4 bg-gradient-to-r from-slate-800 to-slate-900 p-6 rounded-xl border border-slate-700">
          <div className="text-center">
            <div className="text-3xl font-bold text-primary mb-1">
              {Object.keys(store.progress.completedLevels).length}
            </div>
            <div className="text-sm text-slate-400">Levels Complete</div>
          </div>
          <div className="text-center border-l border-r border-slate-700">
            <div className="text-3xl font-bold text-accent mb-1">
              {Object.values(store.progress.scores).reduce((a: number, b: number) => a + b, 0)}
            </div>
            <div className="text-sm text-slate-400">Total Score</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-emerald-400 mb-1">
              {store.progress.unlockedWorlds.length}
            </div>
            <div className="text-sm text-slate-400">Worlds Unlocked</div>
          </div>
        </div>
      </div>
    </div>
  );
}
