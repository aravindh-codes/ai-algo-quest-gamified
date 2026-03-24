'use client';

import Link from "next/link";
import Image from "next/image";

export default function Header() {
  return (
    <header className="w-full py-4 px-6 flex items-center justify-between glass-panel sticky top-0 z-50">
      <div className="flex items-center gap-4">
        <div className="relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500 via-cyan-500 to-purple-500 rounded-xl blur opacity-70 group-hover:opacity-100 transition duration-500 animate-pulse-slow"></div>
          <Image src="/logo.png" alt="AI Algo Quest Logo" width={48} height={48} className="relative rounded-xl border border-white/20 shadow-2xl object-cover" />
        </div>
        <div>
          <h1 className="text-2xl font-black bg-clip-text text-transparent bg-gradient-to-r from-emerald-400 via-cyan-400 to-purple-500 animate-gradient-x tracking-tight drop-shadow-sm">AI Algo Quest</h1>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Learn algorithms through play</p>
        </div>
      </div>
      <nav className="flex gap-6 items-center">
        <Link href="/" className="text-xs font-bold uppercase tracking-widest text-slate-300 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all">Home</Link>
        <Link href="/worlds" className="text-xs font-bold uppercase tracking-widest text-slate-300 hover:text-white hover:drop-shadow-[0_0_8px_rgba(255,255,255,0.5)] transition-all">Worlds</Link>
        <Link href="/ai-explainer" className="px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-xl text-purple-300 hover:text-white hover:bg-purple-500/20 hover:border-purple-400 transition-all text-xs font-black uppercase tracking-widest shadow-[0_0_15px_rgba(168,85,247,0.15)] hover:shadow-[0_0_20px_rgba(168,85,247,0.3)] flex items-center gap-2 relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-purple-600/0 via-purple-400/20 to-purple-600/0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
          <span className="relative z-10 text-purple-400 group-hover:text-purple-300 drop-shadow-[0_0_8px_rgba(168,85,247,0.8)]">❖</span>
          <span className="relative z-10">AI Explainer</span>
        </Link>
      </nav>
    </header>
  );
}
