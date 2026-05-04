"use client";

import { useState, useEffect, useCallback, useMemo } from "react";
import { motion } from "framer-motion";
import { terms } from "@/lib/terms";
import { CATEGORIES, Category } from "@/lib/types";
import { markTermKnown, markTermLearning } from "@/lib/progress";
import CategoryFilter from "@/components/CategoryFilter";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function FlashcardsPage() {
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [isFlipped, setIsFlipped] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isShuffled, setIsShuffled] = useState(false);

  const filtered = useMemo(() => {
    const base =
      selectedCategories.length === 0
        ? terms
        : terms.filter((t) => selectedCategories.includes(t.category));
    return isShuffled ? shuffle(base) : base;
  }, [selectedCategories, isShuffled]);

  const current = filtered[currentIndex];

  const goTo = useCallback(
    (dir: "prev" | "next") => {
      setIsFlipped(false);
      setCurrentIndex((i) => {
        if (dir === "prev") return i > 0 ? i - 1 : filtered.length - 1;
        return i < filtered.length - 1 ? i + 1 : 0;
      });
    },
    [filtered.length]
  );

  useEffect(() => {
    setCurrentIndex(0);
    setIsFlipped(false);
  }, [filtered.length]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "ArrowLeft") goTo("prev");
      if (e.key === "ArrowRight") goTo("next");
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        setIsFlipped((f) => !f);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [goTo]);

  const categoryMeta = current
    ? CATEGORIES.find((c) => c.id === current.category)
    : null;

  if (filtered.length === 0) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-12">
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

      <div className="flex items-center justify-between mb-6">
        <span className="text-sm text-foreground-tertiary">
          {currentIndex + 1} / {filtered.length}
        </span>
        <button
          onClick={() => setIsShuffled((s) => !s)}
          className={`text-sm px-3 py-1.5 rounded-lg transition-colors ${
            isShuffled
              ? "bg-accent/15 text-accent"
              : "bg-background-elevated text-foreground-secondary hover:text-foreground"
          }`}
        >
          Shuffle {isShuffled ? "On" : "Off"}
        </button>
      </div>

      <div
        className="relative w-full cursor-pointer mb-8"
        style={{ perspective: 1200 }}
        onClick={() => setIsFlipped((f) => !f)}
      >
        <motion.div
          animate={{ rotateY: isFlipped ? 180 : 0 }}
          transition={{ duration: 0.4, type: "spring", stiffness: 260, damping: 28 }}
          style={{ transformStyle: "preserve-3d" }}
          className="relative w-full"
        >
          <div
            className="w-full min-h-[320px] sm:min-h-[360px] p-8 sm:p-12 rounded-xl border border-border bg-background-editor flex flex-col items-center justify-center"
            style={{ backfaceVisibility: "hidden" }}
          >
            <span className="text-xs text-foreground-tertiary uppercase tracking-wider mb-6">
              Term
            </span>
            <span className="font-mono text-3xl sm:text-4xl text-foreground text-center leading-tight">
              {current.term}
            </span>
            <span className="text-xs text-foreground-tertiary mt-8">
              Click or press Space to flip
            </span>
          </div>

          <div
            className="w-full min-h-[320px] sm:min-h-[360px] p-8 sm:p-12 rounded-xl border border-border bg-background-editor flex flex-col items-center justify-center absolute inset-0"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <span className="text-xs text-foreground-tertiary uppercase tracking-wider mb-4">
              Definition
            </span>
            <p className="text-foreground text-center text-lg leading-relaxed max-w-lg mb-4">
              {current.definition}
            </p>
            {current.example && (
              <p className="text-foreground-secondary italic text-center text-sm max-w-lg mb-4">
                &ldquo;{current.example}&rdquo;
              </p>
            )}
            <div className="flex items-center gap-3 mt-2 flex-wrap justify-center">
              {categoryMeta && (
                <span
                  className="px-2.5 py-0.5 rounded-full text-xs font-medium"
                  style={{
                    backgroundColor: categoryMeta.color + "22",
                    color: categoryMeta.color,
                  }}
                >
                  {categoryMeta.label}
                </span>
              )}
            </div>
            {current.relatedTerms.length > 0 && (
              <div className="mt-4 flex gap-2 flex-wrap justify-center">
                <span className="text-xs text-foreground-tertiary">
                  Related:
                </span>
                {current.relatedTerms.map((rt) => (
                  <span
                    key={rt}
                    className="text-xs font-mono text-accent"
                  >
                    {rt}
                  </span>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>

      <div className="flex items-center justify-between gap-4">
        <button
          onClick={() => goTo("prev")}
          className="p-3 rounded-lg bg-background-elevated hover:bg-border text-foreground transition-colors"
          aria-label="Previous"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 4L6 10L12 16" />
          </svg>
        </button>

        <div className="flex gap-3">
          <button
            onClick={() => {
              markTermLearning(current.id);
              goTo("next");
            }}
            className="px-5 py-2.5 rounded-lg bg-warning/15 text-warning hover:bg-warning/25 font-medium text-sm transition-colors"
          >
            Still learning
          </button>
          <button
            onClick={() => {
              markTermKnown(current.id);
              goTo("next");
            }}
            className="px-5 py-2.5 rounded-lg bg-success/15 text-success hover:bg-success/25 font-medium text-sm transition-colors"
          >
            Know it
          </button>
        </div>

        <button
          onClick={() => goTo("next")}
          className="p-3 rounded-lg bg-background-elevated hover:bg-border text-foreground transition-colors"
          aria-label="Next"
        >
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M8 4L14 10L8 16" />
          </svg>
        </button>
      </div>
    </div>
  );
}
