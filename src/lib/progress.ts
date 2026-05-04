"use client";

import { TermProgress, MasteryLevel } from "./types";

const STORAGE_KEY = "dev-lingo-progress";
const STATS_KEY = "dev-lingo-stats";
const HIGH_SCORES_KEY = "dev-lingo-high-scores";

export interface StudyStats {
  totalSessions: number;
  currentStreak: number;
  lastStudyDate: string | null;
  totalCorrect: number;
  totalIncorrect: number;
}

export interface HighScores {
  speed: number;
  match: number;
}

function getStorage<T>(key: string, fallback: T): T {
  if (typeof window === "undefined") return fallback;
  try {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : fallback;
  } catch {
    return fallback;
  }
}

function setStorage<T>(key: string, value: T): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {}
}

export function getAllProgress(): Record<string, TermProgress> {
  return getStorage<Record<string, TermProgress>>(STORAGE_KEY, {});
}

export function getTermProgress(termId: string): TermProgress | null {
  const all = getAllProgress();
  return all[termId] || null;
}

export function updateTermProgress(
  termId: string,
  correct: boolean
): TermProgress {
  const all = getAllProgress();
  const existing = all[termId];
  const now = Date.now();

  const correctCount = (existing?.correctCount || 0) + (correct ? 1 : 0);
  const incorrectCount = (existing?.incorrectCount || 0) + (correct ? 0 : 1);

  const mastery = computeMastery(correctCount, incorrectCount);

  const intervals: Record<MasteryLevel, number> = {
    new: 0,
    learning: 1000 * 60 * 30,
    reviewing: 1000 * 60 * 60 * 4,
    mastered: 1000 * 60 * 60 * 24,
  };

  const progress: TermProgress = {
    termId,
    mastery,
    correctCount,
    incorrectCount,
    lastSeen: now,
    nextReview: now + intervals[mastery],
  };

  all[termId] = progress;
  setStorage(STORAGE_KEY, all);
  return progress;
}

export function markTermKnown(termId: string): void {
  const all = getAllProgress();
  const now = Date.now();
  all[termId] = {
    termId,
    mastery: "mastered",
    correctCount: 5,
    incorrectCount: 0,
    lastSeen: now,
    nextReview: now + 1000 * 60 * 60 * 24 * 7,
  };
  setStorage(STORAGE_KEY, all);
}

export function markTermLearning(termId: string): void {
  const all = getAllProgress();
  const existing = all[termId];
  const now = Date.now();
  all[termId] = {
    termId,
    mastery: "learning",
    correctCount: existing?.correctCount || 0,
    incorrectCount: existing?.incorrectCount || 0,
    lastSeen: now,
    nextReview: now + 1000 * 60 * 30,
  };
  setStorage(STORAGE_KEY, all);
}

function computeMastery(correct: number, incorrect: number): MasteryLevel {
  const total = correct + incorrect;
  if (total === 0) return "new";
  const ratio = correct / total;
  if (correct >= 5 && ratio >= 0.8) return "mastered";
  if (correct >= 3 && ratio >= 0.6) return "reviewing";
  if (total >= 1) return "learning";
  return "new";
}

export function getStats(): StudyStats {
  return getStorage<StudyStats>(STATS_KEY, {
    totalSessions: 0,
    currentStreak: 0,
    lastStudyDate: null,
    totalCorrect: 0,
    totalIncorrect: 0,
  });
}

export function recordSession(correct: number, incorrect: number): void {
  const stats = getStats();
  const today = new Date().toISOString().split("T")[0];
  const yesterday = new Date(Date.now() - 86400000)
    .toISOString()
    .split("T")[0];

  let streak = stats.currentStreak;
  if (stats.lastStudyDate === yesterday) {
    streak += 1;
  } else if (stats.lastStudyDate !== today) {
    streak = 1;
  }

  setStorage(STATS_KEY, {
    totalSessions: stats.totalSessions + 1,
    currentStreak: streak,
    lastStudyDate: today,
    totalCorrect: stats.totalCorrect + correct,
    totalIncorrect: stats.totalIncorrect + incorrect,
  });
}

export function getHighScores(): HighScores {
  return getStorage<HighScores>(HIGH_SCORES_KEY, { speed: 0, match: 0 });
}

export function setHighScore(
  mode: "speed" | "match",
  score: number
): boolean {
  const scores = getHighScores();
  if (score > scores[mode]) {
    scores[mode] = score;
    setStorage(HIGH_SCORES_KEY, scores);
    return true;
  }
  return false;
}

export function getMasteryCountsByCategory(
  termIds: string[]
): Record<string, { total: number; mastered: number; learning: number }> {
  const all = getAllProgress();
  const counts: Record<
    string,
    { total: number; mastered: number; learning: number }
  > = {};

  for (const id of termIds) {
    const progress = all[id];
    const cat = id.split("-")[0];
    if (!counts[cat]) counts[cat] = { total: 0, mastered: 0, learning: 0 };
    counts[cat].total++;
    if (progress?.mastery === "mastered") counts[cat].mastered++;
    else if (
      progress?.mastery === "learning" ||
      progress?.mastery === "reviewing"
    )
      counts[cat].learning++;
  }

  return counts;
}

export function resetProgress(): void {
  if (typeof window === "undefined") return;
  localStorage.removeItem(STORAGE_KEY);
  localStorage.removeItem(STATS_KEY);
  localStorage.removeItem(HIGH_SCORES_KEY);
}
