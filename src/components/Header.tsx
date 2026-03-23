'use client';

import Link from "next/link";

export default function Header() {
  return (
    <header className="w-full py-4 px-6 flex items-center justify-between bg-gradient-to-r from-slate-800 to-slate-900">
      <div className="flex items-center gap-3">
        <svg width="36" height="36" viewBox="0 0 24 24" className="text-primary">
          <defs>
            <linearGradient id="g1" x1="0" x2="1">
              <stop offset="0" stopColor="#7C3AED" />
              <stop offset="1" stopColor="#06B6D4" />
            </linearGradient>
          </defs>
          <rect width="24" height="24" rx="6" fill="url(#g1)"></rect>
          <path d="M6 12h12M12 6v12" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <div>
          <h1 className="text-xl font-semibold">AI Algo Quest</h1>
          <p className="text-xs text-slate-400">Learn algorithms through play</p>
        </div>
      </div>
      <nav className="flex gap-6">
        <Link href="/" className="text-slate-200 hover:text-white transition font-medium">Home</Link>
        <Link href="/worlds" className="text-slate-200 hover:text-white transition font-medium">Worlds</Link>
        <Link href="/ai-explainer" className="px-3 py-1 bg-purple-600/20 border border-purple-500/50 rounded-lg text-purple-300 hover:text-white hover:bg-purple-600/30 transition text-sm font-bold flex items-center gap-1">
          <span>🧠</span> AI Explainer
        </Link>
      </nav>
    </header>
  );
}
