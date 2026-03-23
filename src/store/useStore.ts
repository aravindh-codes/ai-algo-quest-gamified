import { create } from "zustand";
import { AlgorithmType } from "../types";

type Progress = {
  unlockedWorlds: AlgorithmType[];
  scores: Record<string, number>;
  completedLevels: Record<string, boolean>;
  currentWorld?: AlgorithmType;
  currentLevel?: string;
};

type UIState = {
  progress: Progress;
  setUnlocked: (worldId: AlgorithmType) => void;
  setScore: (levelId: string, score: number) => void;
  setCurrentWorld: (worldId: AlgorithmType | undefined) => void;
  setCurrentLevel: (levelId: string | undefined) => void;
  markLevelComplete: (levelId: string) => void;
};

const initial: Progress = {
  unlockedWorlds: ["bfs"],
  scores: {},
  completedLevels: {},
  currentWorld: undefined,
  currentLevel: undefined
};

export const useStore = create<UIState>((set: any) => ({
  progress: initial,
  setUnlocked: (worldId: AlgorithmType) =>
    set((s: any) => {
      if (s.progress.unlockedWorlds.includes(worldId)) return s;
      const unlocked = [...s.progress.unlockedWorlds, worldId];
      if (typeof window !== "undefined") {
        localStorage.setItem("aiq_progress", JSON.stringify({ ...s.progress, unlockedWorlds: unlocked }));
      }
      return { progress: { ...s.progress, unlockedWorlds: unlocked } };
    }),
  setScore: (levelId: string, score: number) =>
    set((s: any) => {
      const scores = { ...s.progress.scores, [levelId]: Math.max(score, s.progress.scores[levelId] || 0) };
      if (typeof window !== "undefined") {
        localStorage.setItem("aiq_progress", JSON.stringify({ ...s.progress, scores }));
      }
      return { progress: { ...s.progress, scores } };
    }),
  setCurrentWorld: (worldId: AlgorithmType | undefined) =>
    set((s: any) => {
      if (typeof window !== "undefined") {
        if (worldId) {
          localStorage.setItem("aiq_current_world", worldId);
        } else {
          localStorage.removeItem("aiq_current_world");
        }
      }
      return { progress: { ...s.progress, currentWorld: worldId } };
    }),
  setCurrentLevel: (levelId: string | undefined) =>
    set((s: any) => {
      if (typeof window !== "undefined") {
        if (levelId) {
          localStorage.setItem("aiq_current_level", levelId);
        } else {
          localStorage.removeItem("aiq_current_level");
        }
      }
      return { progress: { ...s.progress, currentLevel: levelId } };
    }),
  markLevelComplete: (levelId: string) =>
    set((s: any) => {
      const completedLevels = { ...s.progress.completedLevels, [levelId]: true };
      if (typeof window !== "undefined") {
        localStorage.setItem("aiq_progress", JSON.stringify({ ...s.progress, completedLevels }));
      }
      return { progress: { ...s.progress, completedLevels } };
    })
}));

// Initialize state from localStorage (client-side only)
export function initializeStore() {
  if (typeof window !== "undefined") {
    const raw = localStorage.getItem("aiq_progress");
    if (raw) {
      try {
        const parsed = JSON.parse(raw);
        useStore.setState({ progress: { ...initial, ...parsed } });
      } catch {
        // ignore parse errors
      }
    }
  }
}

// hydrate from localStorage on load
if (typeof window !== "undefined") {
  const raw = localStorage.getItem("aiq_progress");
  if (raw) {
    try {
      const parsed = JSON.parse(raw);
      useStore.setState({ progress: { ...initial, ...parsed } });
    } catch {}
  }
}
