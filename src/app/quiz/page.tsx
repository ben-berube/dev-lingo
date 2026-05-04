"use client";

import { useState, useEffect, useMemo, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { terms } from "@/lib/terms";
import { Category, Term } from "@/lib/types";
import { updateTermProgress, recordSession } from "@/lib/progress";
import CategoryFilter from "@/components/CategoryFilter";
import ProgressBar from "@/components/ProgressBar";

type QuestionType = "def-to-term" | "term-to-def";

interface Question {
  term: Term;
  type: QuestionType;
  choices: Term[];
  correctIndex: number;
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function generateQuestions(pool: Term[], count: number): Question[] {
  const selected = shuffle(pool).slice(0, count);

  return selected.map((term) => {
    const type: QuestionType =
      Math.random() > 0.5 ? "def-to-term" : "term-to-def";

    const sameCategory = pool.filter(
      (t) => t.category === term.category && t.id !== term.id
    );
    const others = pool.filter((t) => t.id !== term.id);
    const wrongPool =
      sameCategory.length >= 3
        ? sameCategory
        : [...sameCategory, ...others.filter((t) => t.category !== term.category)];

    const wrong = shuffle(wrongPool).slice(0, 3);
    const choices = shuffle([...wrong, term]);
    const correctIndex = choices.findIndex((c) => c.id === term.id);

    return { term, type, choices, correctIndex };
  });
}

const QUESTIONS_PER_ROUND = 20;

export default function QuizPage() {
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [correct, setCorrect] = useState(0);
  const [incorrect, setIncorrect] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [wrongAnswers, setWrongAnswers] = useState<
    { term: string; yourAnswer: string; correct: string }[]
  >([]);

  const pool = useMemo(
    () =>
      selectedCategories.length === 0
        ? terms
        : terms.filter((t) => selectedCategories.includes(t.category)),
    [selectedCategories]
  );

  const startQuiz = useCallback(() => {
    const qs = generateQuestions(pool, QUESTIONS_PER_ROUND);
    setQuestions(qs);
    setCurrentQ(0);
    setSelected(null);
    setCorrect(0);
    setIncorrect(0);
    setShowResult(false);
    setWrongAnswers([]);
  }, [pool]);

  useEffect(() => {
    startQuiz();
  }, [startQuiz]);

  const q = questions[currentQ];

  function handleSelect(idx: number) {
    if (selected !== null) return;
    setSelected(idx);

    const isCorrect = idx === q.correctIndex;
    updateTermProgress(q.term.id, isCorrect);

    if (isCorrect) {
      setCorrect((c) => c + 1);
    } else {
      setIncorrect((c) => c + 1);
      setWrongAnswers((prev) => [
        ...prev,
        {
          term: q.term.term,
          yourAnswer:
            q.type === "def-to-term"
              ? q.choices[idx].term
              : q.choices[idx].definition,
          correct:
            q.type === "def-to-term"
              ? q.term.term
              : q.term.definition,
        },
      ]);
    }
  }

  function handleNext() {
    if (currentQ + 1 >= questions.length) {
      recordSession(correct + (selected === q?.correctIndex ? 0 : 0), incorrect);
      setShowResult(true);
    } else {
      setCurrentQ((c) => c + 1);
      setSelected(null);
    }
  }

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (showResult) return;
      if (!q) return;

      if (selected !== null && (e.key === "Enter" || e.key === " ")) {
        e.preventDefault();
        handleNext();
        return;
      }

      const num = parseInt(e.key);
      if (num >= 1 && num <= 4 && selected === null) {
        handleSelect(num - 1);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  });

  if (showResult) {
    const total = correct + incorrect;
    const pct = total > 0 ? Math.round((correct / total) * 100) : 0;

    return (
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="bg-background-editor rounded-xl border border-border p-8 text-center">
          <h2 className="text-2xl font-bold mb-2">Quiz Complete</h2>
          <div className="text-5xl font-bold my-6">
            <span className={pct >= 70 ? "text-success" : pct >= 40 ? "text-warning" : "text-danger"}>
              {pct}%
            </span>
          </div>
          <p className="text-foreground-secondary mb-6">
            {correct} correct out of {total} questions
          </p>

          {wrongAnswers.length > 0 && (
            <div className="text-left mt-6 mb-8">
              <h3 className="text-sm font-medium text-foreground-tertiary mb-3">
                Review missed questions:
              </h3>
              <div className="space-y-2">
                {wrongAnswers.map((w, i) => (
                  <div
                    key={i}
                    className="bg-background rounded-lg p-3 border border-border-subtle"
                  >
                    <span className="font-mono text-sm text-danger">
                      {w.term}
                    </span>
                    <p className="text-xs text-foreground-tertiary mt-1">
                      Correct: {w.correct}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          <button
            onClick={startQuiz}
            className="px-6 py-2.5 rounded-lg bg-button-bg text-button-text font-medium hover:bg-accent-hover transition-colors"
          >
            Play Again
          </button>
        </div>
      </div>
    );
  }

  if (!q) return null;

  const totalQ = questions.length;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
      <div className="mb-6">
        <CategoryFilter
          selectedCategories={selectedCategories}
          onChange={(cats) => {
            setSelectedCategories(cats);
          }}
        />
      </div>

      <div className="flex items-center justify-between mb-3">
        <span className="text-sm text-foreground-tertiary">
          Question {currentQ + 1} of {totalQ}
        </span>
        <span className="text-sm font-medium">
          <span className="text-success">{correct}</span>
          <span className="text-foreground-tertiary"> / </span>
          <span className="text-foreground-secondary">{correct + incorrect}</span>
        </span>
      </div>
      <ProgressBar
        value={((currentQ + (selected !== null ? 1 : 0)) / totalQ) * 100}
        size="sm"
      />

      <AnimatePresence mode="wait">
        <motion.div
          key={currentQ}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.2 }}
          className="mt-8"
        >
          <div className="bg-background-editor rounded-xl border border-border p-6 sm:p-8 mb-6">
            <span className="text-xs text-foreground-tertiary uppercase tracking-wider">
              {q.type === "def-to-term"
                ? "Which term matches this definition?"
                : "What does this term mean?"}
            </span>
            <p className="text-xl sm:text-2xl mt-3 leading-relaxed">
              {q.type === "def-to-term" ? (
                q.term.definition
              ) : (
                <span className="font-mono text-accent">{q.term.term}</span>
              )}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {q.choices.map((choice, idx) => {
              let bg = "bg-background-editor hover:bg-background-elevated border-border";
              if (selected !== null) {
                if (idx === q.correctIndex)
                  bg = "bg-success/15 border-success/40";
                else if (idx === selected)
                  bg = "bg-danger/15 border-danger/40";
                else bg = "bg-background-editor border-border opacity-50";
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelect(idx)}
                  disabled={selected !== null}
                  className={`text-left p-4 rounded-xl border transition-all ${bg}`}
                >
                  <span className="text-xs text-foreground-tertiary font-mono mr-2">
                    {idx + 1}
                  </span>
                  <span className="text-sm">
                    {q.type === "def-to-term" ? (
                      <span className="font-mono">{choice.term}</span>
                    ) : (
                      choice.definition
                    )}
                  </span>
                </button>
              );
            })}
          </div>

          {selected !== null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mt-6 flex justify-end"
            >
              <button
                onClick={handleNext}
                className="px-6 py-2.5 rounded-lg bg-button-bg text-button-text font-medium hover:bg-accent-hover transition-colors"
              >
                {currentQ + 1 >= totalQ ? "See Results" : "Next"}
              </button>
            </motion.div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
