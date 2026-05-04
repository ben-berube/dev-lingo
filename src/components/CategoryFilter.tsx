"use client";

import { Category, CATEGORIES } from "@/lib/types";

interface CategoryFilterProps {
  selectedCategories: Category[];
  onChange: (categories: Category[]) => void;
}

export default function CategoryFilter({
  selectedCategories,
  onChange,
}: CategoryFilterProps) {
  const allSelected = selectedCategories.length === 0;

  function toggle(cat: Category) {
    if (selectedCategories.includes(cat)) {
      onChange(selectedCategories.filter((c) => c !== cat));
    } else {
      onChange([...selectedCategories, cat]);
    }
  }

  return (
    <div className="flex gap-2 overflow-x-auto pb-2 -mb-2 scrollbar-thin">
      <button
        onClick={() => onChange([])}
        className={`shrink-0 px-3.5 py-1.5 rounded-full text-sm font-medium transition-all ${
          allSelected
            ? "bg-accent text-button-text"
            : "bg-background-elevated text-foreground-secondary hover:text-foreground border border-border-subtle"
        }`}
      >
        All
      </button>
      {CATEGORIES.map((cat) => {
        const selected = selectedCategories.includes(cat.id);
        return (
          <button
            key={cat.id}
            onClick={() => toggle(cat.id)}
            className={`shrink-0 px-3.5 py-1.5 rounded-full text-sm font-medium transition-all border ${
              selected
                ? "border-transparent"
                : "border-border-subtle bg-background-elevated text-foreground-secondary hover:text-foreground"
            }`}
            style={
              selected
                ? { backgroundColor: cat.color, color: "#191c22" }
                : undefined
            }
          >
            {cat.label}
          </button>
        );
      })}
    </div>
  );
}
