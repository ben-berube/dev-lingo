"use client";

import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { terms } from "@/lib/terms";
import { Category, Term, CATEGORIES } from "@/lib/types";
import {
  getAllProgress,
  updateTermProgress,
  recordSession,
} from "@/lib/progress";
import CategoryFilter from "@/components/CategoryFilter";
import ProgressBar from "@/components/ProgressBar";

function normalize(s: string): string {
  return s.toLowerCase().replace(/[^a-z0-9]/g, "");
}

function prioritize(pool: Term[]): Term[] {
  const progress = getAllProgress();
  const now = Date.now();

  const buckets: { n: Term[]; r: Term[]; l: Term[]; rest: Term[] } = {
    n: [],
    r: [],
    l: [],
    rest: [],
  };

  for (const t of pool) {
    const p = progress[t.id];
    if (!p) buckets.n.push(t);
    else if (p.nextReview < now) buckets.r.push(t);
    else if (p.mastery === "learning") buckets.l.push(t);
    else buckets.rest.push(t);
  }

  return [...buckets.n, ...buckets.r, ...buckets.l, ...buckets.rest];
}

const MASTERY_COLORS: Record<string, string> = {
  new: "var(--foreground-tertiary)",
  learning: "var(--warning)",
  reviewing: "var(--purple)",
  mastered: "var(--success)",
};

export default function LearnPage() {
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [queue, setQueue] = useState<Term[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [input, setInput] = useState("");
  const [feedback, setFeedback] = useState<"correct" | "incorrect" | null>(null);
  const [streak, setStreak] = useState(0);
  const [sessionCorrect, setSessionCorrect] = useState(0);
  const [sessionIncorrect, setSessionIncorrect] = useState(0);
  const [sessionTotal, setSessionTotal] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const pool = useMemo(
    () =>
      selectedCategories.length === 0
        ? terms
        : terms.filter((t) => selectedCategories.includes(t.category)),
    [selectedCategories]
  );

  const resetSession = useCallback(() => {
    setQueue(prioritize(pool));
    setCurrentIndex(0);
    setInput("");
    setFeedback(null);
    setStreak(0);
    setSessionCorrect(0);
    setSessionIncorrect(0);
    setSessionTotal(0);
  }, [pool]);

  useEffect(() => {
    resetSession();
  }, [resetSession]);

  useEffect(() => {
    if (feedback === null) inputRef.current?.focus();
  }, [feedback, currentIndex]);

  const current = queue[currentIndex];
  const sessionDone = currentIndex >= queue.length && queue.length > 0;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (feedback !== null || !current) return;

    const isCorrect = normalize(input) === normalize(current.term);

    updateTermProgress(current.id, isCorrect);
    setFeedback(isCorrect ? "correct" : "incorrect");
    setSessionTotal((t) => t + 1);

    if (isCorrect) {
      setSessionCorrect((c) => c + 1);
      setStreak((s) => s + 1);
    } else {
      setSessionIncorrect((c) => c + 1);
      setStreak(0);
    }
  }

  function handleNext() {
    setFeedback(null);
    setInput("");
    setCurrentIndex((i) => i + 1);
  }

  useEffect(() => {
    if (sessionDone && sessionTotal > 0) {
      recordSession(sessionCorrect, sessionIncorrect);
    }
  }, [sessionDone, sessionTotal, sessionCorrect, sessionIncorrect]);

  const catMeta = current
    ? CATEGORIES.find((c) => c.id === current.category)
    : null;
  const progress = current ? getAllProgress()[current.id] : null;
  const masteryLabel = progress?.mastery || "new";

  if (sessionDone) {
    const pct =
      sessionTotal > 0
        ? Math.round((sessionCorrect / sessionTotal) * 100)
        : 0;

    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="bg-background-editor rounded-xl border border-border p-8 text-center">
          <h2 className="text-2xl font-bold mb-2">Session Complete</h2>
          <div className="text-5xl font-bold my-6">
            <span className={pct >= 70 ? "text-success" : pct >= 40 ? "text-warning" : "text-danger"}>
              {pct}%
            </span>
          </div>
          <p className="text-foreground-secondary mb-6">
            {sessionCorrect} / {sessionTotal} correct
          </p>
          <button
            onClick={resetSession}
            className="px-6 py-2.5 rounded-lg bg-button-bg text-button-text font-medium hover:bg-accent-hover transition-colors"
          >
            Study Again
          </button>
        </div>
      </div>
    );
  }

  if (!current) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12">
        <CategoryFilter
          selectedCategories={selectedCategories}
          onChange={setSelectedCategories}
        />
        <div className="text-center text-foreground-tertiary mt-24">
          No terms in selected categories.
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
      <div className="mb-6">
        <CategoryFilter
          selectedCategories={selectedCategories}
          onChange={setSelectedCategories}
        />
      </div>

      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <span className="text-sm text-foreground-tertiary">
            {currentIndex + 1} / {queue.length}
          </span>
          {streak > 1 && (
            <span className="text-sm text-warning font-medium">
              {streak} streak
            </span>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span
            className="text-xs font-medium px-2 py-0.5 rounded-full"
            style={{
              color: MASTERY_COLORS[masteryLabel],
              backgroundColor: MASTERY_COLORS[masteryLabel] + "22",
            }}
          >
            {masteryLabel}
          </span>
        </div>
      </div>

      <ProgressBar
        value={queue.length > 0 ? (currentIndex / queue.length) * 100 : 0}
        size="sm"
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="mt-8"
        >
          <div className="bg-background-editor rounded-xl border border-border p-6 sm:p-8 mb-6">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-xs text-foreground-tertiary uppercase tracking-wider">
                Definition
              </span>
              {catMeta && (
                <span
                  className="text-xs px-2 py-0.5 rounded-full"
                  style={{
                    color: catMeta.color,
                    backgroundColor: catMeta.color + "22",
                  }}
                >
                  {catMeta.label}
                </span>
              )}
            </div>
            <p className="text-lg leading-relaxed text-foreground">
              {current.definition}
            </p>
            {current.example && (
              <p className="text-foreground-secondary italic text-sm mt-3">
                &ldquo;{current.example}&rdquo;
              </p>
            )}
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="relative">
              <input
                ref={inputRef}
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                disabled={feedback !== null}
                placeholder="Type the term..."
                autoComplete="off"
                className={`w-full px-4 py-3 rounded-xl border bg-background-editor font-mono text-lg transition-colors outline-none ${
                  feedback === "correct"
                    ? "border-success bg-success/5 text-success"
                    : feedback === "incorrect"
                    ? "border-danger bg-danger/5 text-danger"
                    : "border-border focus:border-accent"
                }`}
              />
            </div>

            <AnimatePresence>
              {feedback && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  className="overflow-hidden"
                >
                  <div
                    className={`p-4 rounded-xl border ${
                      feedback === "correct"
                        ? "border-success/30 bg-success/5"
                        : "border-danger/30 bg-danger/5"
                    }`}
                  >
                    {feedback === "correct" ? (
                      <p className="text-success font-medium">
                        Correct!
                      </p>
                    ) : (
                      <div>
                        <p className="text-danger font-medium mb-1">
                          Not quite!
                        </p>
                        <p className="text-foreground-secondary text-sm">
                          The answer is{" "}
                          <span className="font-mono text-foreground">
                            {current.term}
                          </span>
                        </p>
                      </div>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="flex justify-end gap-3">
              {feedback === null ? (
                <button
                  type="submit"
                  disabled={input.trim().length === 0}
                  className="px-6 py-2.5 rounded-lg bg-button-bg text-button-text font-medium hover:bg-accent-hover transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
                >
                  Check
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-6 py-2.5 rounded-lg bg-button-bg text-button-text font-medium hover:bg-accent-hover transition-colors"
                >
                  Next
                </button>
              )}
            </div>
          </form>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
