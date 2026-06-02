import { useState, useCallback } from "react";
import { Layout } from "@/components/layout/Layout";
import { QuizEngine } from "@/components/quiz/QuizEngine";
import { getRandomQuestions } from "@/lib/questions/aptitude";
import type { AptitudeCategory } from "@/lib/questions/aptitude";
import type { Question } from "@/components/quiz/QuizEngine";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import {
  Calculator,
  BrainCircuit,
  MessageSquare,
  BarChart2,
  Hash,
  ChevronRight,
} from "lucide-react";

type CategoryDef = {
  id: AptitudeCategory;
  title: string;
  description: string;
  icon: React.ElementType;
  totalQuestions: number;
  quizSize: number;
  color: string;
};

const CATEGORIES: CategoryDef[] = [
  {
    id: "Quantitative",
    title: "Quantitative Aptitude",
    description:
      "Percentages, profit/loss, time & work, speed & distance, ratios, interest, and more.",
    icon: Calculator,
    totalQuestions: 70,
    quizSize: 20,
    color: "text-violet-500",
  },
  {
    id: "Logical",
    title: "Logical Reasoning",
    description:
      "Syllogisms, blood relations, coding-decoding, seating arrangements, and direction sense.",
    icon: BrainCircuit,
    totalQuestions: 70,
    quizSize: 20,
    color: "text-amber-500",
  },
  {
    id: "Verbal",
    title: "Verbal Ability",
    description:
      "Synonyms, antonyms, fill-in-the-blanks, sentence correction, and reading comprehension.",
    icon: MessageSquare,
    totalQuestions: 60,
    quizSize: 20,
    color: "text-emerald-500",
  },
  {
    id: "DataInterpretation",
    title: "Data Interpretation",
    description:
      "Tables, bar charts, pie charts, and line graphs with inline data sets.",
    icon: BarChart2,
    totalQuestions: 50,
    quizSize: 15,
    color: "text-sky-500",
  },
  {
    id: "NumberSeries",
    title: "Number Series",
    description:
      "Arithmetic, geometric, Fibonacci-type, difference, and alternating series patterns.",
    icon: Hash,
    totalQuestions: 50,
    quizSize: 15,
    color: "text-rose-500",
  },
];

export default function AptitudePractice() {
  const [activeCategory, setActiveCategory] = useState<AptitudeCategory | null>(null);
  const [quizQuestions, setQuizQuestions] = useState<Question[]>([]);

  const startQuiz = useCallback((cat: CategoryDef) => {
    const questions = getRandomQuestions(cat.id, cat.quizSize);
    setQuizQuestions(questions);
    setActiveCategory(cat.id);
  }, []);

  const handleBack = useCallback(() => {
    setActiveCategory(null);
    setQuizQuestions([]);
  }, []);

  if (activeCategory) {
    const cat = CATEGORIES.find((c) => c.id === activeCategory)!;
    return (
      <Layout>
        <div className="animate-fade-up">
          <Button variant="ghost" onClick={handleBack} className="mb-6 -ml-2">
            ← Back to Categories
          </Button>
          <QuizEngine
            title={`${cat.title} — ${cat.quizSize} Random Questions`}
            category={`Aptitude - ${cat.title}`}
            questions={quizQuestions}
            onComplete={handleBack}
          />
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="flex flex-col gap-8 pb-10">
        <div className="animate-fade-up">
          <h1 className="text-3xl font-bold tracking-tight">
            Aptitude <span className="gradient-text">Practice</span>
          </h1>
          <p className="text-muted-foreground mt-1">
            300+ unique questions across 5 categories. Questions are randomised on every attempt.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 animate-fade-up" style={{ animationDelay: "80ms", animationFillMode: "both" }}>
          {CATEGORIES.map((cat, idx) => {
            const Icon = cat.icon;
            return (
              <div
                key={cat.id}
                className="glass-card rounded-2xl p-6 flex flex-col group animate-fade-up"
                style={{ animationDelay: `${(idx + 1) * 70}ms`, animationFillMode: "both" }}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={cn(
                    "h-12 w-12 rounded-xl bg-muted flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform"
                  )}>
                    <Icon className={cn("h-6 w-6", cat.color)} />
                  </div>
                  <div className="flex flex-col items-end gap-1">
                    <span className="text-xs font-semibold text-muted-foreground bg-muted px-2.5 py-1 rounded-full">
                      {cat.totalQuestions} questions
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {cat.quizSize} per quiz
                    </span>
                  </div>
                </div>

                <h3 className="text-lg font-bold mb-1">{cat.title}</h3>
                <p className="text-sm text-muted-foreground mb-6 flex-1">{cat.description}</p>

                <Button
                  className="btn-premium text-white w-full rounded-xl font-semibold flex items-center justify-center gap-2"
                  onClick={() => startQuiz(cat)}
                >
                  Start Quiz
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            );
          })}
        </div>

        <div
          className="glass-card rounded-2xl p-5 animate-fade-up"
          style={{ animationDelay: "450ms", animationFillMode: "both" }}
        >
          <p className="text-sm text-muted-foreground text-center">
            <span className="font-semibold text-foreground">300+ unique questions</span> across all categories ·{" "}
            <span className="font-semibold text-foreground">Fully randomised</span> — no two quizzes are the same ·{" "}
            <span className="font-semibold text-foreground">Detailed explanations</span> for every answer
          </p>
        </div>
      </div>
    </Layout>
  );
}
