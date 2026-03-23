'use client';

import { ProblemIntro } from '../types/index';

interface IntroModalProps {
  intro: ProblemIntro;
  isOpen: boolean;
  onClose: () => void;
  onStart: () => void;
}

export default function IntroModal({
  intro,
  isOpen,
  onClose,
  onStart
}: IntroModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-4">
      <div className="bg-gradient-to-br from-slate-800 to-slate-900 rounded-xl max-w-2xl max-h-96 overflow-y-auto border border-slate-700">
        <div className="p-8">
          <h2 className="text-4xl font-bold text-white mb-2">{intro.title}</h2>
          
          <p className="text-slate-300 text-lg mb-6">{intro.description}</p>

          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-slate-700 p-4 rounded">
              <p className="text-sm text-slate-400">Complexity</p>
              <p className="text-white font-mono text-sm">{intro.complexity}</p>
            </div>
            <div className="bg-slate-700 p-4 rounded">
              <p className="text-sm text-slate-400">Real-World Use</p>
              <p className="text-white text-sm">{intro.realWorldUse}</p>
            </div>
          </div>

          <div className="mb-6">
            <h3 className="text-lg font-semibold text-white mb-3">What You'll Learn:</h3>
            <ul className="space-y-2">
              {intro.learnPoints.map((point: string, i: number) => (
                <li key={i} className="flex items-start gap-2 text-slate-300">
                  <span className="text-primary mt-1">✓</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex gap-4">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3 bg-slate-700 text-white rounded-lg hover:bg-slate-600 font-semibold transition"
            >
              Back
            </button>
            <button
              onClick={onStart}
              className="flex-1 px-4 py-3 bg-primary text-white rounded-lg hover:bg-primary/90 font-semibold transition"
            >
              Start Challenge 🚀
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
