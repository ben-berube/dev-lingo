"use client";

import { useState, useEffect, useMemo, useCallback, useRef } from "react";
import { motion } from "framer-motion";
import { terms } from "@/lib/terms";
import { Category, Term } from "@/lib/types";
import { setHighScore, getHighScores, recordSession } from "@/lib/progress";
import CategoryFilter from "@/components/CategoryFilter";

type GameState = "pre" | "playing" | "done";

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

interface Round {
  term: Term;
  choices: [string, string];
  correctIndex: number;
}

function buildRounds(pool: Term[], count: number): Round[] {
  const shuffled = shuffle(pool);
  const rounds: Round[] = [];

  for (let i = 0; i < Math.min(count, shuffled.length); i++) {
    const term = shuffled[i];
    const wrong = pool.filter((t) => t.id !== term.id);
    const wrongDef = wrong.length > 0
      ? shuffle(wrong)[0].definition
      : "No definition available";

    const correctIdx = Math.random() > 0.5 ? 0 : 1;
    const choices: [string, string] =
      correctIdx === 0
        ? [term.definition, wrongDef]
        : [wrongDef, term.definition];

    rounds.push({ term, choices, correctIndex: correctIdx });
  }

  return rounds;
}

const GAME_DURATION = 60;

export default function SpeedPage() {
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [state, setState] = useState<GameState>("pre");
  const [rounds, setRounds] = useState<Round[]>([]);
  const [currentRound, setCurrentRound] = useState(0);
  const [timeLeft, setTimeLeft] = useState(GAME_DURATION);
  const [score, setScore] = useState(0);
  const [flash, setFlash] = useState<"correct" | "wrong" | null>(null);
  const [isNewHigh, setIsNewHigh] = useState(false);
  const [wrong, setWrong] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const pool = useMemo(
    () =>
      selectedCategories.length === 0
        ? terms
        : terms.filter((t) => selectedCategories.includes(t.category)),
    [selectedCategories]
  );

  const highScore =
    typeof window !== "undefined" ? getHighScores().speed : 0;

  const startGame = useCallback(() => {
    setRounds(buildRounds(pool, 200));
    setCurrentRound(0);
    setScore(0);
    setWrong(0);
    setTimeLeft(GAME_DURATION);
    setFlash(null);
    setIsNewHigh(false);
    setState("playing");
  }, [pool]);

  useEffect(() => {
    if (state !== "playing") return;
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          clearInterval(timerRef.current!);
          setState("done");
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [state]);

  useEffect(() => {
    if (state === "done") {
      const newHigh = setHighScore("speed", score);
      setIsNewHigh(newHigh);
      if (score > 0 || wrong > 0) {
        recordSession(score, wrong);
      }
    }
  }, [state, score, wrong]);

  function handleChoice(idx: number) {
    if (state !== "playing" || flash) return;
    const round = rounds[currentRound];
    if (!round) return;

    const isCorrect = idx === round.correctIndex;

    if (isCorrect) {
      setScore((s) => s + 1);
      setFlash("correct");
    } else {
      setWrong((w) => w + 1);
      setFlash("wrong");
    }

    setTimeout(() => {
      setFlash(null);
      if (currentRound + 1 < rounds.length) {
        setCurrentRound((c) => c + 1);
      } else {
        setState("done");
      }
    }, 250);
  }

  const round = rounds[currentRound];

  if (state === "pre") {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
        <div className="mb-6">
          <CategoryFilter
            selectedCategories={selectedCategories}
            onChange={setSelectedCategories}
          />
        </div>

        <div className="bg-background-editor rounded-xl border border-border p-8 sm:p-12 text-center mt-8">
          <svg
            className="mx-auto mb-6 text-warning"
            width="48"
            height="48"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
          </svg>
          <h1 className="text-3xl font-bold mb-2">Speed Round</h1>
          <p className="text-foreground-secondary mb-6">
            60 seconds. Pick the correct definition. Go fast!
          </p>

          {highScore > 0 && (
            <p className="text-foreground-tertiary text-sm mb-6">
              High Score:{" "}
              <span className="text-warning font-mono font-bold">
                {highScore}
              </span>
            </p>
          )}

          <button
            onClick={startGame}
            className="px-8 py-3 rounded-lg bg-button-bg text-button-text text-lg font-semibold hover:bg-accent-hover transition-colors"
          >
            Start
          </button>
        </div>
      </div>
    );
  }

  if (state === "done") {
    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="bg-background-editor rounded-xl border border-border p-8 text-center">
          <h2 className="text-2xl font-bold mb-2">Time&apos;s Up!</h2>
          <div className="text-6xl font-mono font-bold text-accent my-6">
            {score}
          </div>
          {isNewHigh && (
            <p className="text-warning font-medium text-lg mb-4">
              New High Score!
            </p>
          )}
          {!isNewHigh && highScore > 0 && (
            <p className="text-foreground-tertiary text-sm mb-4">
              High Score: {highScore}
            </p>
          )}
          <p className="text-foreground-secondary mb-6">
            {score} correct, {wrong} wrong
          </p>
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
    <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
      <div className="flex items-center justify-between mb-8">
        <div className="text-3xl font-mono font-bold text-accent">{score}</div>
        <div
          className={`text-3xl font-mono font-bold ${
            timeLeft <= 10 ? "text-danger" : "text-foreground"
          }`}
        >
          {timeLeft}s
        </div>
      </div>

      {round && (
        <motion.div
          key={currentRound}
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.15 }}
        >
          <div
            className={`bg-background-editor rounded-xl border p-6 sm:p-8 mb-6 text-center transition-colors ${
              flash === "correct"
                ? "border-success bg-success/5"
                : flash === "wrong"
                ? "border-danger bg-danger/5"
                : "border-border"
            }`}
          >
            <span className="text-xs text-foreground-tertiary uppercase tracking-wider mb-3 block">
              What does this mean?
            </span>
            <span className="font-mono text-2xl sm:text-3xl text-accent">
              {round.term.term}
            </span>
          </div>

          <div className="grid grid-cols-1 gap-3">
            {round.choices.map((choice, idx) => (
              <button
                key={idx}
                onClick={() => handleChoice(idx)}
                className="text-left p-5 rounded-xl border border-border bg-background-editor hover:bg-background-elevated hover:border-accent/40 transition-all text-sm leading-relaxed"
              >
                {choice.length > 120 ? choice.slice(0, 117) + "..." : choice}
              </button>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}
