"use client";

import { useState, useMemo } from "react";
import { terms } from "@/lib/terms";
import { Category, CATEGORIES, Term } from "@/lib/types";
import CategoryFilter from "@/components/CategoryFilter";

function highlight(text: string, query: string) {
  if (!query.trim()) return text;
  const regex = new RegExp(`(${query.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi");
  const parts = text.split(regex);
  return parts.map((part, i) =>
    regex.test(part) ? (
      <mark key={i} className="bg-accent/25 text-foreground rounded px-0.5">
        {part}
      </mark>
    ) : (
      part
    )
  );
}

export default function GlossaryPage() {
  const [selectedCategories, setSelectedCategories] = useState<Category[]>([]);
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<Set<string>>(new Set());

  const filtered = useMemo(() => {
    let pool = terms;

    if (selectedCategories.length > 0) {
      pool = pool.filter((t) => selectedCategories.includes(t.category));
    }

    if (search.trim()) {
      const q = search.toLowerCase();
      pool = pool.filter(
        (t) =>
          t.term.toLowerCase().includes(q) ||
          t.definition.toLowerCase().includes(q)
      );
    }

    return pool;
  }, [selectedCategories, search]);

  const grouped = useMemo(() => {
    const groups: Record<string, Term[]> = {};
    for (const t of filtered) {
      if (!groups[t.category]) groups[t.category] = [];
      groups[t.category].push(t);
    }
    for (const key of Object.keys(groups)) {
      groups[key].sort((a, b) => a.term.localeCompare(b.term));
    }
    return groups;
  }, [filtered]);

  function toggleExpand(id: string) {
    setExpanded((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 sm:py-12">
      <div className="mb-4">
        <div className="relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 text-foreground-tertiary"
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <circle cx="11" cy="11" r="8" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search terms and definitions..."
            className="w-full pl-10 pr-4 py-3 rounded-xl border border-border bg-background-editor text-foreground placeholder:text-foreground-tertiary outline-none focus:border-accent transition-colors"
          />
        </div>
      </div>

      <div className="mb-6">
        <CategoryFilter
          selectedCategories={selectedCategories}
          onChange={setSelectedCategories}
        />
      </div>

      <div className="text-sm text-foreground-tertiary mb-6">
        {filtered.length} term{filtered.length !== 1 ? "s" : ""}
      </div>

      <div className="space-y-8">
        {CATEGORIES.filter((cat) => grouped[cat.id]?.length).map((cat) => (
          <section key={cat.id}>
            <div className="flex items-center gap-2 mb-3">
              <div
                className="w-2.5 h-2.5 rounded-full"
                style={{ backgroundColor: cat.color }}
              />
              <h2 className="text-sm font-semibold text-foreground">
                {cat.label}
              </h2>
              <span className="text-xs text-foreground-tertiary">
                ({grouped[cat.id].length})
              </span>
            </div>

            <div className="space-y-1">
              {grouped[cat.id].map((term) => {
                const isOpen = expanded.has(term.id);

                return (
                  <div key={term.id}>
                    <button
                      onClick={() => toggleExpand(term.id)}
                      className="w-full flex items-start gap-4 px-4 py-3 rounded-xl hover:bg-background-editor transition-colors text-left group"
                    >
                      <span className="font-mono text-accent text-sm shrink-0 w-48 sm:w-56 truncate">
                        {highlight(term.term, search)}
                      </span>
                      <span className="text-sm text-foreground-secondary flex-1 line-clamp-1">
                        {highlight(term.definition, search)}
                      </span>
                      <svg
                        className={`shrink-0 text-foreground-tertiary transition-transform mt-0.5 ${
                          isOpen ? "rotate-180" : ""
                        }`}
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d="M4 6L8 10L12 6" />
                      </svg>
                    </button>

                    {isOpen && (
                      <div className="ml-4 px-4 py-3 mb-2 rounded-xl bg-background-editor border border-border-subtle">
                        <p className="text-foreground text-sm leading-relaxed mb-3">
                          {term.definition}
                        </p>
                        {term.example && (
                          <p className="text-foreground-secondary italic text-sm mb-3">
                            &ldquo;{term.example}&rdquo;
                          </p>
                        )}
                        <div className="flex items-center gap-2 flex-wrap">
                          <span
                            className="text-xs px-2 py-0.5 rounded-full"
                            style={{
                              color: cat.color,
                              backgroundColor: cat.color + "22",
                            }}
                          >
                            {cat.label}
                          </span>
                          {term.relatedTerms.length > 0 && (
                            <>
                              <span className="text-xs text-foreground-tertiary">
                                Related:
                              </span>
                              {term.relatedTerms.map((rt) => (
                                <button
                                  key={rt}
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setSearch(rt);
                                  }}
                                  className="text-xs font-mono text-accent hover:underline"
                                >
                                  {rt}
                                </button>
                              ))}
                            </>
                          )}
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center text-foreground-tertiary py-16">
          No terms match your search.
        </div>
      )}
    </div>
  );
}
