"use client";

import { useState, useEffect, useMemo, useRef, useCallback } from "react";
import { motion } from "framer-motion";
import { terms } from "@/lib/terms";
import { Category, Term } from "@/lib/types";
import { setHighScore, getHighScores } from "@/lib/progress";
import CategoryFilter from "@/components/CategoryFilter";

interface MatchCard {
  id: string;
  pairId: string;
  content: string;
  type: "term" | "definition";
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function buildCards(pool: Term[]): MatchCard[] {
  const picked = shuffle(pool).slice(0, 6);
  const cards: MatchCard[] = [];
  for (const t of picked) {
    cards.push({ id: `t-${t.id}`, pairId: t.id, content: t.term, type: "term" });
    cards.push({
      id: `d-${t.id}`,
      pairId: t.id,
      content:
        t.definition.length > 80
          ? t.definition.slice(0, 77) + "..."
          : t.definition,
      type: "definition",
    });
  }
  return shuffle(cards);
}

export default function MatchPage() {
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [cards, setCards] = useState<MatchCard[]>([]);
  const [selected, setSelected] = useState<string | null>(null);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [shaking, setShaking] = useState<Set<string>>(new Set());
  const [elapsed, setElapsed] = useState(0);
  const [done, setDone] = useState(false);
  const [isNewHigh, setIsNewHigh] = useState(false);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const pool = useMemo(
    () =>
      selectedCategories.length === 0
        ? terms
        : terms.filter((t) => selectedCategories.includes(t.category)),
    [selectedCategories]
  );

  const startGame = useCallback(() => {
    setCards(buildCards(pool));
    setSelected(null);
    setMatched(new Set());
    setShaking(new Set());
    setElapsed(0);
    setDone(false);
    setIsNewHigh(false);
  }, [pool]);

  useEffect(() => {
    startGame();
  }, [startGame]);

  useEffect(() => {
    if (done || cards.length === 0) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }
    timerRef.current = setInterval(() => setElapsed((e) => e + 1), 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [done, cards.length]);

  function handleClick(cardId: string) {
    if (done) return;
    const card = cards.find((c) => c.id === cardId);
    if (!card || matched.has(card.pairId) || shaking.size > 0) return;

    if (selected === null) {
      setSelected(cardId);
      return;
    }

    if (selected === cardId) {
      setSelected(null);
      return;
    }

    const first = cards.find((c) => c.id === selected)!;

    if (first.pairId === card.pairId && first.type !== card.type) {
      const newMatched = new Set(matched);
      newMatched.add(card.pairId);
      setMatched(newMatched);
      setSelected(null);

      if (newMatched.size === 6) {
        setDone(true);
        const high = setHighScore("match", elapsed);
        setIsNewHigh(high);
      }
    } else {
      const wrongPair = new Set([selected, cardId]);
      setShaking(wrongPair);
      setTimeout(() => {
        setShaking(new Set());
        setSelected(null);
      }, 500);
    }
  }

  function formatTime(s: number) {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m}:${sec.toString().padStart(2, "0")}`;
  }

  const highScore = typeof window !== "undefined" ? getHighScores().match : 0;

  if (done) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="bg-background-editor rounded-xl border border-border p-8 text-center">
          <h2 className="text-2xl font-bold mb-2">All Matched!</h2>
          <div className="text-5xl font-mono font-bold text-success my-6">
            {formatTime(elapsed)}
          </div>
          {isNewHigh && (
            <p className="text-warning font-medium mb-4">New high score!</p>
          )}
          {highScore > 0 && !isNewHigh && (
            <p className="text-foreground-tertiary text-sm mb-4">
              Best: {formatTime(highScore)}
            </p>
          )}
          <button
            onClick={startGame}
            className="px-6 py-2.5 rounded-lg bg-button-bg text-button-text font-medium hover:bg-accent-hover transition-colors"
          >
            Play Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      <div className="mb-6">
        <CategoryFilter
          selectedCategories={selectedCategories}
          onChange={setSelectedCategories}
        />
      </div>

      <div className="flex items-center justify-between mb-6">
        <span className="text-sm text-foreground-tertiary">
          {matched.size} / 6 pairs
        </span>
        <span className="font-mono text-lg text-foreground">
          {formatTime(elapsed)}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
        {cards.map((card) => {
          const isMatched = matched.has(card.pairId);
          const isSelected = selected === card.id;
          const isShaking = shaking.has(card.id);

          return (
            <motion.button
              key={card.id}
              onClick={() => handleClick(card.id)}
              animate={
                isShaking
                  ? { x: [0, -6, 6, -6, 6, 0] }
                  : isMatched
                  ? { opacity: 0, scale: 0.85 }
                  : { opacity: 1, scale: 1, x: 0 }
              }
              transition={
                isShaking
                  ? { duration: 0.35 }
                  : { duration: 0.3 }
              }
              disabled={isMatched}
              className={`p-4 rounded-xl border text-left min-h-[100px] flex items-center transition-colors ${
                isMatched
                  ? "border-success/30 bg-success/5 pointer-events-none"
                  : isSelected
                  ? "border-accent bg-accent/10"
                  : isShaking
                  ? "border-danger bg-danger/10"
                  : "border-border bg-background-editor hover:bg-background-elevated"
              }`}
            >
              <span
                className={`text-sm leading-snug ${
                  card.type === "term"
                    ? "font-mono text-accent"
                    : "text-foreground-secondary"
                }`}
              >
                {card.content}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
