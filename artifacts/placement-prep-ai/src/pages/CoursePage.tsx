import { useState, useRef, useEffect, useCallback } from "react";
import { useRoute, Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { javascriptCourse } from "@/lib/courses/javascript-course";
import { reactCourse } from "@/lib/courses/react-course";
import { dsaCourse } from "@/lib/courses/dsa-course";
import { dbmsCourse } from "@/lib/courses/dbms-course";
import { osCourse } from "@/lib/courses/os-course";
import { cnCourse } from "@/lib/courses/cn-course";
import { sqlCourse } from "@/lib/courses/sql-course";
import type { Course, Topic, QuizQuestion, Difficulty, Exercise } from "@/lib/courses/types";
import { apiMarkTopicComplete, apiSaveQuizScore, apiGetProgress, apiGetQuizScores } from "@/lib/progressApi";
import {
  CheckCircle, Lock, ChevronRight, Clock, AlertCircle, Lightbulb,
  ArrowLeft, Trophy, RefreshCw, Target, Loader2,
} from "lucide-react";

const allCourses: Course[] = [
  javascriptCourse, reactCourse, dsaCourse, dbmsCourse, osCourse, cnCourse, sqlCourse,
];

// ─── ExerciseCard ─────────────────────────────────────────────────────────────

function ExerciseCard({ exercise, index }: { exercise: Exercise; index: number }) {
  const [showHint, setShowHint] = useState(false);
  const [showSolution, setShowSolution] = useState(false);
  return (
    <div className="glass-card rounded-2xl p-6 space-y-3">
      <div className="flex items-center gap-2">
        <span className="h-6 w-6 rounded-full bg-primary text-white text-xs flex items-center justify-center font-bold flex-shrink-0">
          {index + 1}
        </span>
        <h3 className="font-semibold">{exercise.title}</h3>
      </div>
      <p className="text-sm text-muted-foreground">{exercise.description}</p>
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setShowHint(!showHint)}
          className="text-xs px-3 py-1.5 rounded-lg border border-amber-500/30 text-amber-600 dark:text-amber-400 hover:bg-amber-500/10 transition-colors"
        >
          {showHint ? "Hide Hint" : "Show Hint"}
        </button>
        <button
          onClick={() => setShowSolution(!showSolution)}
          className="text-xs px-3 py-1.5 rounded-lg border border-primary/30 text-primary hover:bg-primary/10 transition-colors"
        >
          {showSolution ? "Hide Solution" : "Show Solution"}
        </button>
      </div>
      {showHint && (
        <div className="p-3 rounded-xl bg-amber-500/5 border border-amber-500/20 text-sm text-amber-700 dark:text-amber-300">
          <strong>Hint:</strong> {exercise.hint}
        </div>
      )}
      {showSolution && (
        <pre className="bg-gray-900 text-gray-100 font-mono text-sm rounded-xl p-4 overflow-x-auto border border-gray-700">
          <code>{exercise.solution}</code>
        </pre>
      )}
    </div>
  );
}

// ─── QuizView ─────────────────────────────────────────────────────────────────

const diffBadge: Record<Difficulty, string> = {
  easy: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  medium: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  hard: "bg-rose-500/10 text-rose-500 border-rose-500/20",
};

type QuizViewProps = {
  topic: Topic;
  answers: Record<string, number>;
  setAnswers: (a: Record<string, number>) => void;
  selectedDifficulty: "all" | Difficulty;
  setSelectedDifficulty: (d: "all" | Difficulty) => void;
  filteredQuiz: QuizQuestion[];
  allAnswered: boolean;
  onSubmit: () => void;
};

function QuizView({ topic, answers, setAnswers, selectedDifficulty, setSelectedDifficulty, filteredQuiz, allAnswered, onSubmit }: QuizViewProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h2 className="text-xl font-bold">Quiz — {topic.title}</h2>
        <span className="text-sm text-muted-foreground">
          {filteredQuiz.filter((q) => answers[q.id] !== undefined).length}/{filteredQuiz.length} answered
        </span>
      </div>
      <div className="flex gap-2 flex-wrap">
        {(["all", "easy", "medium", "hard"] as const).map((d) => (
          <button key={d} onClick={() => setSelectedDifficulty(d)}
            className={cn("px-3 py-1 rounded-full text-xs font-medium border transition-all capitalize",
              selectedDifficulty === d ? "bg-primary text-white border-primary" : "border-border text-muted-foreground hover:border-primary/40")}>
            {d === "all" ? "All" : d.charAt(0).toUpperCase() + d.slice(1)} (
            {d === "all" ? topic.quiz.length : topic.quiz.filter((q) => q.difficulty === d).length})
          </button>
        ))}
      </div>
      <div className="space-y-6">
        {filteredQuiz.map((q, qi) => (
          <div key={q.id} className="glass-card rounded-2xl p-5 space-y-3">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3 flex-1">
                <span className="h-6 w-6 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center font-bold flex-shrink-0 mt-0.5">
                  {qi + 1}
                </span>
                <p className="text-sm font-medium leading-relaxed">{q.question}</p>
              </div>
              <span className={cn("text-[10px] px-2 py-0.5 rounded-full border flex-shrink-0 capitalize font-medium", diffBadge[q.difficulty])}>
                {q.difficulty}
              </span>
            </div>
            {q.code && (
              <pre className="bg-gray-900 text-gray-100 font-mono text-xs rounded-xl p-4 overflow-x-auto border border-gray-700 ml-9">
                <code>{q.code}</code>
              </pre>
            )}
            <div className="space-y-2 ml-9">
              {q.options.map((opt, oi) => (
                <button key={oi} onClick={() => setAnswers({ ...answers, [q.id]: oi })}
                  className={cn("w-full text-left px-4 py-3 rounded-xl border text-sm transition-all",
                    answers[q.id] === oi ? "bg-primary/10 border-primary/40 text-primary font-medium" : "border-border hover:border-primary/30 hover:bg-primary/5 text-foreground")}>
                  <span className="font-semibold mr-2">{String.fromCharCode(65 + oi)}.</span>{opt}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <Button onClick={onSubmit} disabled={!allAnswered}
        className={cn("btn-premium text-white w-full py-3 text-base", !allAnswered && "opacity-50 cursor-not-allowed")}>
        Submit Quiz ({filteredQuiz.filter((q) => answers[q.id] !== undefined).length}/{filteredQuiz.length} answered)
      </Button>
    </div>
  );
}

// ─── ResultsView ──────────────────────────────────────────────────────────────

type ResultsViewProps = {
  score: number;
  filteredQuiz: QuizQuestion[];
  answers: Record<string, number>;
  onRetake: () => void;
  onNext: () => void;
  hasNext: boolean;
  saveState: "idle" | "saving" | "saved" | "error";
  onRetrySave: () => void;
};

function ResultsView({ score, filteredQuiz, answers, onRetake, onNext, hasNext, saveState, onRetrySave }: ResultsViewProps) {
  const passed = score >= 70;
  const correct = filteredQuiz.filter((q) => answers[q.id] === q.correctIndex).length;

  return (
    <div className="space-y-6">
      <div className={cn("glass-card rounded-2xl p-8 text-center border-l-4", passed ? "border-l-emerald-500" : "border-l-rose-500")}>
        <div className={cn("h-24 w-24 rounded-full border-4 flex items-center justify-center mx-auto mb-4 text-3xl font-bold",
          passed ? "border-emerald-500 text-emerald-600 dark:text-emerald-400 bg-emerald-500/10" : "border-rose-500 text-rose-600 bg-rose-500/10")}>
          {score}%
        </div>
        <h2 className="text-2xl font-bold mb-1">{passed ? "Excellent work!" : "Keep practicing!"}</h2>
        <p className="text-muted-foreground text-sm mb-2">You got {correct} out of {filteredQuiz.length} questions correct.</p>
        {passed ? (
          <div className="flex items-center justify-center gap-2 text-emerald-600 dark:text-emerald-400 text-sm font-medium">
            <Trophy style={{ width: 16, height: 16 }} />
            {hasNext ? "Next topic unlocked!" : "Course complete — great job!"}
          </div>
        ) : (
          <div className="flex items-center justify-center gap-2 text-rose-500 text-sm font-medium">
            <AlertCircle style={{ width: 16, height: 16 }} />
            Score 70% or higher to unlock the next topic.
          </div>
        )}
        <div className="mt-4 min-h-5 text-sm" aria-live="polite">
          {saveState === "saving" && <span className="text-muted-foreground">Saving your score…</span>}
          {saveState === "saved" && <span className="text-emerald-600 dark:text-emerald-400">Score saved to your progress.</span>}
          {saveState === "error" && (
            <span className="text-rose-600 dark:text-rose-400">
              Score could not be saved.{" "}
              <button type="button" className="font-semibold underline" onClick={onRetrySave}>Try again</button>
            </span>
          )}
        </div>
        <div className="flex gap-3 justify-center mt-6">
          <Button variant="outline" onClick={onRetake} className="gap-2">
            <RefreshCw style={{ width: 16, height: 16 }} /> Retake Quiz
          </Button>
          {passed && hasNext && (
            <Button onClick={onNext} className="btn-premium text-white gap-2">
              Next Topic <ChevronRight style={{ width: 16, height: 16 }} />
            </Button>
          )}
        </div>
      </div>

      <div>
        <h3 className="text-lg font-semibold mb-4">Answer Review</h3>
        <div className="space-y-4">
          {filteredQuiz.map((q, qi) => {
            const userAnswer = answers[q.id];
            const isCorrect = userAnswer === q.correctIndex;
            return (
              <div key={q.id} className={cn("glass-card rounded-2xl p-5 border-l-4", isCorrect ? "border-l-emerald-500" : "border-l-rose-500")}>
                <div className="flex items-start gap-2 mb-3">
                  <span className="text-xs font-bold text-muted-foreground mt-0.5">Q{qi + 1}.</span>
                  <p className="text-sm font-medium">{q.question}</p>
                </div>
                {q.code && (
                  <pre className="bg-gray-900 text-gray-100 font-mono text-xs rounded-xl p-3 overflow-x-auto border border-gray-700 mb-3">
                    <code>{q.code}</code>
                  </pre>
                )}
                <div className="space-y-1.5 mb-3">
                  {q.options.map((opt, oi) => (
                    <div key={oi} className={cn("px-3 py-2 rounded-lg text-sm border",
                      oi === q.correctIndex ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300 font-medium"
                        : oi === userAnswer && !isCorrect ? "bg-rose-500/10 border-rose-500/30 text-rose-600 line-through"
                        : "border-transparent text-muted-foreground")}>
                      <span className="font-semibold mr-1">{String.fromCharCode(65 + oi)}.</span>{opt}
                      {oi === q.correctIndex && <span className="ml-2 text-xs">(correct)</span>}
                      {oi === userAnswer && !isCorrect && <span className="ml-2 text-xs">(your answer)</span>}
                    </div>
                  ))}
                </div>
                <div className="flex items-start gap-2 text-xs text-muted-foreground bg-muted/30 rounded-lg p-3">
                  <Lightbulb style={{ width: 14, height: 14 }} className="mt-0.5 flex-shrink-0 text-amber-500" />
                  <span>{q.explanation}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ─── CoursePage (main) ────────────────────────────────────────────────────────

type ActiveView = "content" | "exercises" | "quiz" | "results";
type ScoreSaveState = "idle" | "saving" | "saved" | "error";

export default function CoursePage() {
  const [, params] = useRoute("/courses/:courseId");
  const courseId = params?.courseId || "";
  const course = allCourses.find((c) => c.id === courseId);
  const allTopicIds = course?.topics.map((t) => t.id) || [];

  // ── DB-backed progress state ────────────────────────────────────────────────
  const [completedTopics, setCompletedTopics] = useState<Set<string>>(new Set());
  const [bestScores, setBestScores] = useState<Record<string, number>>({});
  const [progressLoaded, setProgressLoaded] = useState(false);
  const [progressError, setProgressError] = useState<string | null>(null);
  const [progressRetry, setProgressRetry] = useState(0);

  useEffect(() => {
    if (!courseId) return;
    let active = true;
    setProgressLoaded(false);
    setProgressError(null);
    Promise.all([apiGetProgress(), apiGetQuizScores()])
      .then(([topicRecords, scoreRecords]) => {
        if (!active) return;
        const completed = new Set(
          topicRecords.filter((r) => r.courseId === courseId).map((r) => r.topicId)
        );
        const scores: Record<string, number> = {};
        scoreRecords
          .filter((s) => s.courseId === courseId)
          .forEach((s) => {
            const pct = Math.round((s.score / s.total) * 100);
            scores[s.topicId] = Math.max(scores[s.topicId] ?? 0, pct);
          });
        setCompletedTopics(completed);
        setBestScores(scores);
      })
      .catch((error: unknown) => {
        if (active) {
          setProgressError(error instanceof Error ? error.message : "Unable to load course progress");
        }
      })
      .finally(() => {
        if (active) setProgressLoaded(true);
      });
    return () => {
      active = false;
    };
  }, [courseId, progressRetry]);

  // ── Derived helpers ─────────────────────────────────────────────────────────
  const isTopicUnlocked = useCallback((topicId: string): boolean => {
    const idx = allTopicIds.indexOf(topicId);
    if (idx === 0) return true;
    const prev = allTopicIds[idx - 1];
    return completedTopics.has(prev) && (bestScores[prev] ?? 0) >= 70;
  }, [allTopicIds, completedTopics, bestScores]);

  const completedCount = completedTopics.size;

  // ── Active topic (starts at first, then updates once progress loads) ────────
  const [activeTopicId, setActiveTopicId] = useState<string>(course?.topics[0]?.id || "");

  useEffect(() => {
    if (!progressLoaded || !course) return;
    for (const topic of course.topics) {
      if (!completedTopics.has(topic.id)) {
        const idx = allTopicIds.indexOf(topic.id);
        const unlocked = idx === 0 || (completedTopics.has(allTopicIds[idx - 1]) && (bestScores[allTopicIds[idx - 1]] ?? 0) >= 70);
        if (unlocked) {
          setActiveTopicId(topic.id);
          return;
        }
      }
    }
    // If all completed, stay on first
  }, [progressLoaded]);

  const [activeView, setActiveView] = useState<ActiveView>("content");
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [selectedDifficulty, setSelectedDifficulty] = useState<"all" | Difficulty>("all");
  const [quizScore, setQuizScore] = useState(0);
  const [quizSaveState, setQuizSaveState] = useState<ScoreSaveState>("idle");
  const [lastQuizCorrect, setLastQuizCorrect] = useState<number | null>(null);
  const sidebarRef = useRef<HTMLDivElement>(null);

  const saveQuizScore = useCallback(async (correct: number, total: number) => {
    setQuizSaveState("saving");
    try {
      await apiSaveQuizScore(courseId, activeTopicId, correct, total);
      setQuizSaveState("saved");
    } catch {
      setQuizSaveState("error");
    }
  }, [activeTopicId, courseId]);

  const activeTopic = course?.topics.find((t) => t.id === activeTopicId);
  const filteredQuiz = activeTopic?.quiz.filter((q) =>
    selectedDifficulty === "all" ? true : q.difficulty === selectedDifficulty
  ) || [];
  const allAnswered = filteredQuiz.length > 0 && filteredQuiz.every((q) => quizAnswers[q.id] !== undefined);

  function handleSelectTopic(topicId: string) {
    if (!isTopicUnlocked(topicId)) return;
    setActiveTopicId(topicId);
    setActiveView("content");
    setQuizAnswers({});
    setSelectedDifficulty("all");
    setQuizScore(0);
    setQuizSaveState("idle");
    setLastQuizCorrect(null);
  }

  async function handleSubmitQuiz() {
    let correct = 0;
    filteredQuiz.forEach((q) => {
      if (quizAnswers[q.id] === q.correctIndex) correct++;
    });
    const score = Math.round((correct / filteredQuiz.length) * 100);
    setQuizScore(score);
    setLastQuizCorrect(correct);
    setActiveView("results");

    void saveQuizScore(correct, filteredQuiz.length);

    // Update local best score
    setBestScores((prev) => ({
      ...prev,
      [activeTopicId]: Math.max(prev[activeTopicId] ?? 0, score),
    }));

    // Mark topic complete if passed
    if (score >= 70) {
      apiMarkTopicComplete(courseId, activeTopicId).catch((error: unknown) => {
        setProgressError(error instanceof Error ? error.message : "Unable to save topic progress");
      });
      setCompletedTopics((prev) => new Set([...prev, activeTopicId]));
    }
  }

  function handleNextTopic() {
    const idx = allTopicIds.indexOf(activeTopicId);
    const nextId = allTopicIds[idx + 1];
    if (nextId && isTopicUnlocked(nextId)) {
      handleSelectTopic(nextId);
    }
  }

  function switchToQuiz() {
    setActiveView("quiz");
    setQuizAnswers({});
    setQuizScore(0);
    setQuizSaveState("idle");
    setLastQuizCorrect(null);
  }

  if (!course) {
    return (
      <Layout>
        <div className="flex items-center justify-center h-64">
          <p className="text-muted-foreground">Course not found.</p>
        </div>
      </Layout>
    );
  }

  const pct = course.topics.length > 0 ? Math.round((completedCount / course.topics.length) * 100) : 0;

  return (
    <Layout>
      <div className="flex -mx-4 -my-8 h-[calc(100vh-4rem)]">
        {/* ── LEFT PANEL ── */}
        <div ref={sidebarRef} className="w-72 flex-shrink-0 overflow-y-auto glass border-r border-border/40 p-4">
          <Link href="/courses">
            <div className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-5 cursor-pointer transition-colors">
              <ArrowLeft style={{ width: 16, height: 16 }} /> All Courses
            </div>
          </Link>

          <h2 className="font-bold text-sm mb-1 leading-tight">{course.title}</h2>

          {/* Overall progress */}
          <div className="mb-4">
            <div className="flex justify-between text-xs text-muted-foreground mb-1">
              {!progressLoaded ? (
                <span className="flex items-center gap-1"><Loader2 style={{ width: 12, height: 12 }} className="animate-spin" /> Loading…</span>
              ) : (
                <span>{completedCount}/{course.topics.length} completed</span>
              )}
              <span>{pct}%</span>
            </div>
            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
              <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
            </div>
            {progressError && (
              <div role="alert" className="mt-3 rounded-lg border border-rose-500/30 bg-rose-500/10 p-3 text-xs text-rose-700 dark:text-rose-300">
                <p>{progressError}</p>
                <button type="button" className="mt-2 font-semibold underline" onClick={() => setProgressRetry((value) => value + 1)}>
                  Try again
                </button>
              </div>
            )}
          </div>

          <nav className="space-y-1">
            {course.topics.map((topic, idx) => {
              const unlocked = isTopicUnlocked(topic.id);
              const completed = completedTopics.has(topic.id);
              const isActive = topic.id === activeTopicId;
              const best = bestScores[topic.id];
              return (
                <button key={topic.id} onClick={() => handleSelectTopic(topic.id)} disabled={!unlocked}
                  className={cn("w-full text-left px-3 py-3 rounded-xl transition-all duration-200 border",
                    isActive ? "bg-primary/10 border-primary/30 text-primary"
                      : completed ? "border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10 text-foreground"
                      : unlocked ? "border-transparent hover:bg-muted/50 text-foreground"
                      : "border-transparent opacity-40 cursor-not-allowed text-muted-foreground")}>
                  <div className="flex items-center gap-2">
                    <div className="flex-shrink-0">
                      {completed ? (
                        <CheckCircle style={{ width: 16, height: 16 }} className="text-emerald-500" />
                      ) : !unlocked ? (
                        <Lock style={{ width: 16, height: 16 }} />
                      ) : (
                        <div className={cn("h-5 w-5 rounded-full border-2 flex items-center justify-center text-[10px] font-bold",
                          isActive ? "border-primary text-primary" : "border-muted-foreground/40")}>
                          {idx + 1}
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium truncate">{topic.title}</p>
                      <p className="text-[10px] text-muted-foreground">{topic.estimatedMinutes}m</p>
                    </div>
                    {best !== undefined && (
                      <span className={cn("text-[10px] font-bold px-1.5 py-0.5 rounded-md flex-shrink-0",
                        best >= 70 ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : "bg-rose-500/10 text-rose-500")}>
                        {best}%
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        {/* ── RIGHT PANEL ── */}
        <div className="flex-1 overflow-y-auto p-6 min-w-0">
          {activeTopic && (
            <>
              {/* View tabs */}
              <div className="flex items-center gap-1 mb-6 glass-card rounded-xl p-1 w-fit">
                {(["content", "exercises", "quiz"] as const).map((view) => (
                  <button key={view}
                    onClick={() => view === "quiz" ? switchToQuiz() : setActiveView(view)}
                    className={cn("px-4 py-1.5 rounded-lg text-sm font-medium capitalize transition-all",
                      activeView === view ? "bg-primary text-white shadow-sm" : "text-muted-foreground hover:text-foreground")}>
                    {view}
                  </button>
                ))}
              </div>

              {/* Content */}
              {activeView === "content" && (
                <div className="space-y-6">
                  <div>
                    <h1 className="text-2xl font-bold mb-1">{activeTopic.title}</h1>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1.5"><Clock style={{ width: 14, height: 14 }} /> {activeTopic.estimatedMinutes} min</span>
                      <span className="flex items-center gap-1.5"><Target style={{ width: 14, height: 14 }} /> {activeTopic.quiz.length} quiz questions</span>
                    </div>
                  </div>
                  <div className="space-y-5">
                    <p className="text-muted-foreground leading-relaxed">{activeTopic.explanation}</p>
                    {activeTopic.realWorldExample && (
                      <div className="p-4 rounded-xl bg-primary/5 border border-primary/10">
                        <p className="text-xs font-semibold text-primary mb-1 uppercase tracking-wide">Real-world example</p>
                        <p className="text-sm leading-relaxed">{activeTopic.realWorldExample}</p>
                      </div>
                    )}
                    {activeTopic.keyPoints.length > 0 && (
                      <div>
                        <p className="text-sm font-semibold mb-2">Key Points</p>
                        <ul className="space-y-1.5">
                          {activeTopic.keyPoints.map((pt, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                              <span className="h-1.5 w-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                              {pt}
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </div>
                  <div className="pt-4 flex gap-3">
                    <Button onClick={() => setActiveView("exercises")} variant="outline" className="gap-2">
                      Practice Exercises
                    </Button>
                    <Button onClick={switchToQuiz} className="btn-premium text-white gap-2">
                      Take Quiz <ChevronRight style={{ width: 16, height: 16 }} />
                    </Button>
                  </div>
                </div>
              )}

              {activeView === "exercises" && (
                <div className="space-y-4">
                  <h2 className="text-xl font-bold">Exercises — {activeTopic.title}</h2>
                  {activeTopic.exercises.map((ex, i) => (
                    <ExerciseCard key={i} exercise={ex} index={i} />
                  ))}
                  <Button onClick={switchToQuiz} className="btn-premium text-white gap-2 mt-4">
                    Take Quiz <ChevronRight style={{ width: 16, height: 16 }} />
                  </Button>
                </div>
              )}

              {activeView === "quiz" && (
                <QuizView
                  topic={activeTopic}
                  answers={quizAnswers}
                  setAnswers={setQuizAnswers}
                  selectedDifficulty={selectedDifficulty}
                  setSelectedDifficulty={setSelectedDifficulty}
                  filteredQuiz={filteredQuiz}
                  allAnswered={allAnswered}
                  onSubmit={handleSubmitQuiz}
                />
              )}

              {activeView === "results" && (
                <ResultsView
                  score={quizScore}
                  filteredQuiz={filteredQuiz}
                  answers={quizAnswers}
                  onRetake={switchToQuiz}
                  onNext={handleNextTopic}
                  hasNext={allTopicIds.indexOf(activeTopicId) < allTopicIds.length - 1}
                  saveState={quizSaveState}
                  onRetrySave={() => {
                    if (lastQuizCorrect !== null) void saveQuizScore(lastQuizCorrect, filteredQuiz.length);
                  }}
                />
              )}
            </>
          )}
        </div>
      </div>
    </Layout>
  );
}
