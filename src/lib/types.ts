export type Category =
  | "sdlc"
  | "git"
  | "devops"
  | "architecture"
  | "ai"
  | "cursor"
  | "culture"
  | "cloud";

export interface Term {
  id: string;
  term: string;
  category: Category;
  definition: string;
  example: string;
  relatedTerms: string[];
}

export interface CategoryMeta {
  id: Category;
  label: string;
  description: string;
  color: string;
}

export const CATEGORIES: CategoryMeta[] = [
  {
    id: "sdlc",
    label: "SDLC & Project Management",
    description: "How software gets planned, built, and shipped",
    color: "#599CE7",
  },
  {
    id: "git",
    label: "Git & Version Control",
    description: "Tracking and collaborating on code changes",
    color: "#F54E00",
  },
  {
    id: "devops",
    label: "DevOps & CI/CD",
    description: "Deploying, monitoring, and operating software",
    color: "#3FA266",
  },
  {
    id: "architecture",
    label: "Architecture & Systems",
    description: "How software systems are designed and structured",
    color: "#9386F2",
  },
  {
    id: "ai",
    label: "AI & Agentic Development",
    description: "LLMs, agents, and AI-powered development tools",
    color: "#F1B467",
  },
  {
    id: "cursor",
    label: "Cursor-Specific",
    description: "Product terminology unique to Cursor IDE",
    color: "#88C0D0",
  },
  {
    id: "culture",
    label: "Dev Culture & Slang",
    description: "The informal language developers use daily",
    color: "#E34671",
  },
  {
    id: "cloud",
    label: "Cloud, Infra & Enterprise",
    description: "Cloud platforms, security, and enterprise concepts",
    color: "#81A1C1",
  },
];

export type MasteryLevel = "new" | "learning" | "reviewing" | "mastered";

export interface TermProgress {
  termId: string;
  mastery: MasteryLevel;
  correctCount: number;
  incorrectCount: number;
  lastSeen: number;
  nextReview: number;
}

export type StudyMode = "flashcards" | "quiz" | "match" | "learn" | "speed";
