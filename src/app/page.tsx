"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { terms } from "@/lib/terms";
import { CATEGORIES } from "@/lib/types";
import { getStats, getAllProgress } from "@/lib/progress";
import type { StudyStats } from "@/lib/progress";
import ProgressBar from "@/components/ProgressBar";

const studyModes = [
  {
    href: "/flashcards",
    title: "Flashcards",
    description: "Flip through terms and definitions at your own pace",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="6" width="14" height="10" rx="2" />
        <rect x="6" y="4" width="14" height="10" rx="2" />
        <rect x="8" y="8" width="14" height="10" rx="2" />
      </svg>
    ),
  },
  {
    href: "/quiz",
    title: "Quiz",
    description: "Test your knowledge with multiple-choice questions",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
      </svg>
    ),
  },
  {
    href: "/match",
    title: "Match",
    description: "Pair terms with their definitions against the clock",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </svg>
    ),
  },
  {
    href: "/learn",
    title: "Learn",
    description: "Type answers and build mastery through spaced repetition",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M2 3h6a4 4 0 014 4v14a3 3 0 00-3-3H2z" />
        <path d="M22 3h-6a4 4 0 00-4 4v14a3 3 0 013-3h7z" />
      </svg>
    ),
  },
  {
    href: "/speed",
    title: "Speed Round",
    description: "Race the clock — 60 seconds, how many can you get?",
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
      </svg>
    ),
  },
];

export default function Dashboard() {
  const [stats, setStats] = useState<StudyStats | null>(null);
  const [masteredCount, setMasteredCount] = useState(0);

  useEffect(() => {
    setStats(getStats());
    const progress = getAllProgress();
    const mastered = Object.values(progress).filter(
      (p) => p.mastery === "mastered"
    ).length;
    setMasteredCount(mastered);
  }, []);

  const progress = typeof window !== "undefined" ? getAllProgress() : {};

  function getCategoryProgress(categoryId: string) {
    const catTerms = terms.filter((t) => t.category === categoryId);
    const mastered = catTerms.filter(
      (t) => progress[t.id]?.mastery === "mastered"
    ).length;
    return { total: catTerms.length, mastered };
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <section className="text-center mb-16">
        <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-4">
          <span className="text-accent">Dev</span>{" "}
          <span className="text-foreground">Lingo</span>
        </h1>
        <p className="text-foreground-secondary text-lg sm:text-xl max-w-md mx-auto">
          Talk the talk before you walk the walk
        </p>
      </section>

      {stats && (
        <section className="grid grid-cols-3 gap-4 mb-12 max-w-lg mx-auto">
          {[
            {
              label: "Mastered",
              value: masteredCount,
              accent: "text-success",
            },
            {
              label: "Day Streak",
              value: stats.currentStreak,
              accent: "text-warning",
            },
            {
              label: "Sessions",
              value: stats.totalSessions,
              accent: "text-accent",
            },
          ].map((stat) => (
            <div
              key={stat.label}
              className="bg-background-editor rounded-xl border border-border p-4 text-center"
            >
              <div className={`text-2xl font-bold ${stat.accent}`}>
                {stat.value}
              </div>
              <div className="text-xs text-foreground-tertiary mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </section>
      )}

      <section className="mb-16">
        <h2 className="text-xl font-semibold mb-6">Categories</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {CATEGORIES.map((cat) => {
            const { total, mastered } = getCategoryProgress(cat.id);
            const pct = total > 0 ? Math.round((mastered / total) * 100) : 0;

            return (
              <Link
                key={cat.id}
                href={`/glossary?category=${cat.id}`}
                className="group bg-background-editor rounded-xl border border-border p-5 hover:border-border transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div
                    className="w-2.5 h-2.5 rounded-full mt-1"
                    style={{ backgroundColor: cat.color }}
                  />
                  <span className="text-xs text-foreground-tertiary">
                    {mastered}/{total}
                  </span>
                </div>
                <h3 className="font-medium text-foreground text-sm mb-1">
                  {cat.label}
                </h3>
                <p className="text-xs text-foreground-tertiary mb-3 line-clamp-2">
                  {cat.description}
                </p>
                <ProgressBar value={pct} color={cat.color} size="sm" />
              </Link>
            );
          })}
        </div>
      </section>

      <section>
        <h2 className="text-xl font-semibold mb-6">Study Modes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {studyModes.map((mode) => (
            <Link
              key={mode.href}
              href={mode.href}
              className="group bg-background-editor rounded-xl border border-border p-6 hover:border-accent/40 transition-all"
            >
              <div className="text-accent mb-4">{mode.icon}</div>
              <h3 className="font-semibold text-foreground mb-1">
                {mode.title}
              </h3>
              <p className="text-sm text-foreground-tertiary">
                {mode.description}
              </p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
