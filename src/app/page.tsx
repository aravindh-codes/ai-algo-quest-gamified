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
      <section className="text-center py-12">
        <h1 className="text-6xl font-bold bg-gradient-to-r from-primary via-accent to-primary bg-clip-text text-transparent mb-4">
          AI Algo Quest
        </h1>
        <p className="text-2xl text-slate-400 mb-8">
          Master algorithms through interactive challenges and visual learning
        </p>
        <div className="flex justify-center gap-4">
          <Link
            href="/worlds"
            className="px-8 py-3 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/50 transition transform hover:scale-105"
          >
            Start Learning 🚀
          </Link>
          <button className="px-8 py-3 bg-slate-700 text-white rounded-lg font-semibold hover:bg-slate-600 transition">
            View Guide 📚
          </button>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
        <div className="bg-gradient-to-br from-blue-900 to-blue-950 rounded-xl p-6 border border-blue-700">
          <div className="text-4xl font-bold text-blue-300 mb-2">{completedLevels}</div>
          <div className="text-slate-300">Levels Completed</div>
          <div className="mt-2 text-xs text-slate-400">{totalLevels} total levels</div>
        </div>
        <div className="bg-gradient-to-br from-purple-900 to-purple-950 rounded-xl p-6 border border-purple-700">
          <div className="text-4xl font-bold text-purple-300 mb-2">{totalScore}</div>
          <div className="text-slate-300">Total Score</div>
          <div className="mt-2 text-xs text-slate-400">Keep climbing!</div>
        </div>
        <div className="bg-gradient-to-br from-amber-900 to-amber-950 rounded-xl p-6 border border-amber-700">
          <div className="text-4xl font-bold text-amber-300 mb-2">{store.progress.unlockedWorlds.length}</div>
          <div className="text-slate-300">Worlds Unlocked</div>
          <div className="mt-2 text-xs text-slate-400">{algorithmWorlds.length} total worlds</div>
        </div>
      </section>

      {/* Featured Worlds */}
      <section>
        <h2 className="text-3xl font-bold text-white mb-8 text-center" id="challenges">
          Choose Your Challenge
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {algorithmWorlds.map((world) => (
            <Link key={world.id} href={`/levels/${world.id}`}>
              <div className={`bg-gradient-to-br ${world.color} rounded-xl p-6 cursor-pointer transform hover:scale-105 transition duration-300 border border-opacity-20 border-white h-full shadow-lg hover:shadow-2xl`}>
                <div className="text-5xl mb-4">{world.icon}</div>
                <h3 className="text-2xl font-bold text-white mb-2">{world.name}</h3>
                <p className="text-white text-opacity-90 text-sm mb-4">{world.description}</p>
                <div className="flex justify-between items-center text-sm text-white text-opacity-75">
                  <span>{world.levels.length} Levels</span>
                  <span>→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="text-center py-8">
        <h2 className="text-2xl font-bold text-white mb-4">Ready to Level Up?</h2>
        <Link
          href="/worlds"
          className="inline-block px-8 py-3 bg-gradient-to-r from-primary to-accent text-white rounded-lg font-semibold hover:shadow-lg hover:shadow-primary/50 transition transform hover:scale-105"
        >
          Start Playing 🎮
        </Link>
      </section>
    </div>
  );
}
