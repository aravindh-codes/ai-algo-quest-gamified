'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { useStore, initializeStore } from '../../../store/useStore';
import { algorithmWorlds } from '../../levelsData';
import { AlgorithmType } from '../../../types/index';
import EducationalBanner from '../../../components/EducationalBanner';

export default function LevelsPage() {
  const [mounted, setMounted] = useState(false);
  const params = useParams();
  const router = useRouter();
  const store = useStore();
  const worldId = params.worldId as AlgorithmType;
  
  const world = algorithmWorlds.find((w: any) => w.id === worldId);

  useEffect(() => {
    initializeStore();
    setMounted(true);
  }, []);

  if (!mounted) return null;

  if (!world) {
    return (
      <div className="py-12 text-center">
        <h1 className="text-3xl font-bold text-white mb-4">World Not Found</h1>
        <Link href="/worlds" className="text-primary hover:text-accent">
          ← Back to Worlds
        </Link>
      </div>
    );
  }

  return (
    <div className="space-y-12">
      <EducationalBanner />

      {/* Breadcrumb */}
      <Link href="/worlds" className="text-primary hover:text-accent mb-6 inline-block">
        ← Back to Worlds
      </Link>

      <div className="mb-12">
        <div className="text-6xl mb-3">{world.icon}</div>
        <h1 className="text-5xl font-bold text-white mb-2">{world.name}</h1>
        <p className="text-xl text-slate-400 mb-4">{world.description}</p>
      </div>

      {/* Levels Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
        {world.levels.map((level: any, idx: number) => {
          const isCompleted = store.progress.completedLevels[level.id];
          const score = store.progress.scores[level.id] || 0;
          const isNextLevel = idx === 0 || store.progress.completedLevels[world.levels[idx - 1].id];

          return (
            <Link key={level.id} href={isNextLevel ? `/play/${level.id}` : '#'}>
              <div
                className={`rounded-xl p-6 border-2 transition transform ${
                  isCompleted
                    ? 'bg-gradient-to-br from-emerald-900 to-emerald-950 border-emerald-500 hover:scale-105 cursor-pointer'
                    : isNextLevel
                    ? 'bg-gradient-to-br from-slate-800 to-slate-900 border-slate-600 hover:scale-105 cursor-pointer'
                    : 'bg-gradient-to-br from-slate-900 to-slate-950 border-slate-700 cursor-not-allowed opacity-60'
                }`}
              >
                {/* Lock Icon for Locked Levels */}
                {!isNextLevel && (
                  <div className="text-3xl mb-2">🔒</div>
                )}

                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-2xl font-bold text-white">{level.title}</h3>
                    <p className="text-sm text-slate-400 mt-1">{level.description}</p>
                  </div>
                  <div className="text-lg font-semibold px-3 py-1 rounded-full bg-white bg-opacity-10 text-white whitespace-nowrap">
                    {level.difficulty}
                  </div>
                </div>

                {/* Completion Status */}
                <div className="mt-4 pt-4 border-t border-white border-opacity-10">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      {isCompleted ? (
                        <>
                          <span className="text-xl">✅</span>
                          <span className="text-xs text-slate-300">Completed</span>
                        </>
                      ) : isNextLevel ? (
                        <>
                          <span className="text-xl">🎮</span>
                          <span className="text-xs text-slate-300">Ready to Play</span>
                        </>
                      ) : (
                        <>
                          <span className="text-xl">⏳</span>
                          <span className="text-xs text-slate-400">Complete previous level</span>
                        </>
                      )}
                    </div>
                    {isCompleted && score > 0 && (
                      <div className="text-sm font-semibold text-accent">
                        Score: {score}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </Link>
          );
        })}
      </div>

      {/* World Info */}
      <div className="mt-12 max-w-4xl bg-gradient-to-r from-slate-800 to-slate-900 rounded-xl p-6 border border-slate-700">
        <h2 className="text-2xl font-bold text-white mb-4">About {world.name}</h2>
        <p className="text-slate-300">
          Complete all levels in this world to master {world.name.toLowerCase()}. Each level introduces new concepts and challenges to solidify your understanding of this algorithm.
        </p>
      </div>
    </div>
  );
}
