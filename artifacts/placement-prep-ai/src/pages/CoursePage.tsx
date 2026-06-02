import { useState, useRef } from "react";
import { useRoute, Link } from "wouter";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { javascriptCourse } from "@/lib/courses/javascript-course";
import { dsaCourse } from "@/lib/courses/dsa-course";
import type { Course, Topic, QuizQuestion, Difficulty, Exercise } from "@/lib/courses/types";
import {
  getCourseProgress,
  saveCourseProgress,
  isTopicUnlocked,
  getCompletedCount,
} from "@/lib/courseStorage";
import type { CourseProgress } from "@/lib/courseStorage";
import {
  CheckCircle,
  Lock,
  ChevronRight,
  Clock,
  AlertCircle,
  Lightbulb,
  ArrowLeft,
  Trophy,
  RefreshCw,
  Target,
} from "lucide-react";

const allCourses: Course[] = [javascriptCourse, dsaCourse];

// ─── helpers ──────────────────────────────────────────────────────────────────

function recordTopicAttempt(
  courseId: string,
  topicId: string,
  score: number,
  allTopicIds: string[]
) {
  const now = new Date().toISOString();
  const existing = getCourseProgress(courseId);
  const base: CourseProgress = existing || {
    courseId,
    enrolledAt: now,
    currentTopicId: allTopicIds[0],
    topicProgress: {},
  };
  const prev = base.topicProgress[topicId] || {
    topicId,
    completed: false,
    bestScore: 0,
    attempts: 0,
  };
  saveCourseProgress(courseId, {
    ...base,
    currentTopicId: topicId,
    topicProgress: {
      ...base.topicProgress,
      [topicId]: {
        ...prev,
        completed: score >= 70,
        bestScore: Math.max(prev.bestScore, score),
        attempts: prev.attempts + 1,
        completedAt: score >= 70 ? now : prev.completedAt,
      },
    },
  });
}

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
          data-testid={`btn-hint-${index}`}
        >
          {showHint ? "Hide Hint" : "Show Hint"}
        </button>
        <button
          onClick={() => setShowSolution(!showSolution)}
          className="text-xs px-3 py-1.5 rounded-lg border border-primary/30 text-primary hover:bg-primary/10 transition-colors"
          data-testid={`btn-solution-${index}`}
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

const diffBadge: Record<Difficulty, string> = {
  easy: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  medium: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  hard: "bg-rose-500/10 text-rose-500 border-rose-500/20",
};

function QuizView({
  topic,
  answers,
  setAnswers,
  selectedDifficulty,
  setSelectedDifficulty,
  filteredQuiz,
  allAnswered,
  onSubmit,
}: QuizViewProps) {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between flex-wrap gap-2">
        <h2 className="text-xl font-bold">Quiz — {topic.title}</h2>
        <span className="text-sm text-muted-foreground">
          {filteredQuiz.filter((q) => answers[q.id] !== undefined).length}/
          {filteredQuiz.length} answered
        </span>
      </div>

      {/* Difficulty filter */}
      <div className="flex gap-2 flex-wrap">
        {(["all", "easy", "medium", "hard"] as const).map((d) => (
          <button
            key={d}
            onClick={() => setSelectedDifficulty(d)}
            className={cn(
              "px-3 py-1 rounded-full text-xs font-medium border transition-all capitalize",
              selectedDifficulty === d
                ? "bg-primary text-white border-primary"
                : "border-border text-muted-foreground hover:border-primary/40"
            )}
            data-testid={`filter-${d}`}
          >
            {d === "all" ? "All" : d.charAt(0).toUpperCase() + d.slice(1)} (
            {d === "all"
              ? topic.quiz.length
              : topic.quiz.filter((q) => q.difficulty === d).length}
            )
          </button>
        ))}
      </div>

      {/* Questions */}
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
              <span
                className={cn(
                  "text-[10px] px-2 py-0.5 rounded-full border flex-shrink-0 capitalize font-medium",
                  diffBadge[q.difficulty]
                )}
              >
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
                <button
                  key={oi}
                  onClick={() => setAnswers({ ...answers, [q.id]: oi })}
                  className={cn(
                    "w-full text-left px-4 py-3 rounded-xl border text-sm transition-all",
                    answers[q.id] === oi
                      ? "bg-primary/10 border-primary/40 text-primary font-medium"
                      : "border-border hover:border-primary/30 hover:bg-primary/5 text-foreground"
                  )}
                  data-testid={`option-${q.id}-${oi}`}
                >
                  <span className="font-semibold mr-2">{String.fromCharCode(65 + oi)}.</span>
                  {opt}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>

      <Button
        onClick={onSubmit}
        disabled={!allAnswered}
        className={cn(
          "btn-premium text-white w-full py-3 text-base",
          !allAnswered && "opacity-50 cursor-not-allowed"
        )}
        data-testid="btn-submit-quiz"
      >
        Submit Quiz ({filteredQuiz.filter((q) => answers[q.id] !== undefined).length}/
        {filteredQuiz.length} answered)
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
};

function ResultsView({
  score,
  filteredQuiz,
  answers,
  onRetake,
  onNext,
  hasNext,
}: ResultsViewProps) {
  const passed = score >= 70;
  const correct = filteredQuiz.filter((q) => answers[q.id] === q.correctIndex).length;

  return (
    <div className="space-y-6">
      {/* Score hero */}
      <div
        className={cn(
          "glass-card rounded-2xl p-8 text-center border-l-4",
          passed ? "border-l-emerald-500" : "border-l-rose-500"
        )}
      >
        <div
          className={cn(
            "h-24 w-24 rounded-full border-4 flex items-center justify-center mx-auto mb-4 text-3xl font-bold",
            passed
              ? "border-emerald-500 text-emerald-600 dark:text-emerald-400 bg-emerald-500/10"
              : "border-rose-500 text-rose-600 bg-rose-500/10"
          )}
        >
          {score}%
        </div>
        <h2 className="text-2xl font-bold mb-1">
          {passed ? "Excellent work!" : "Keep practicing!"}
        </h2>
        <p className="text-muted-foreground text-sm mb-2">
          You got {correct} out of {filteredQuiz.length} questions correct.
        </p>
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

      {/* Question breakdown */}
      <div>
        <h3 className="text-lg font-semibold mb-4">Answer Review</h3>
        <div className="space-y-4">
          {filteredQuiz.map((q, qi) => {
            const userAnswer = answers[q.id];
            const isCorrect = userAnswer === q.correctIndex;
            return (
              <div
                key={q.id}
                className={cn(
                  "glass-card rounded-2xl p-5 border-l-4",
                  isCorrect ? "border-l-emerald-500" : "border-l-rose-500"
                )}
              >
                <div className="flex items-start gap-2 mb-3">
                  <span className="text-xs font-bold text-muted-foreground mt-0.5">
                    Q{qi + 1}.
                  </span>
                  <p className="text-sm font-medium">{q.question}</p>
                </div>
                {q.code && (
                  <pre className="bg-gray-900 text-gray-100 font-mono text-xs rounded-xl p-3 overflow-x-auto border border-gray-700 mb-3">
                    <code>{q.code}</code>
                  </pre>
                )}
                <div className="space-y-1.5 mb-3">
                  {q.options.map((opt, oi) => (
                    <div
                      key={oi}
                      className={cn(
                        "px-3 py-2 rounded-lg text-sm border",
                        oi === q.correctIndex
                          ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300 font-medium"
                          : oi === userAnswer && !isCorrect
                          ? "bg-rose-500/10 border-rose-500/30 text-rose-600 line-through"
                          : "border-transparent text-muted-foreground"
                      )}
                    >
                      <span className="font-semibold mr-1">
                        {String.fromCharCode(65 + oi)}.
                      </span>
                      {opt}
                      {oi === q.correctIndex && (
                        <span className="ml-2 text-xs">(correct)</span>
                      )}
                      {oi === userAnswer && !isCorrect && (
                        <span className="ml-2 text-xs">(your answer)</span>
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex items-start gap-2 text-xs text-muted-foreground bg-muted/30 rounded-lg p-3">
                  <Lightbulb
                    style={{ width: 14, height: 14 }}
                    className="mt-0.5 flex-shrink-0 text-amber-500"
                  />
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

export default function CoursePage() {
  const [, params] = useRoute("/courses/:courseId");
  const courseId = params?.courseId || "";
  const course = allCourses.find((c) => c.id === courseId);
  const allTopicIds = course?.topics.map((t) => t.id) || [];

  const [activeTopicId, setActiveTopicId] = useState<string>(() => {
    if (!course) return "";
    const progress = getCourseProgress(courseId);
    if (!progress) return course.topics[0]?.id || "";
    for (const topic of course.topics) {
      const tp = progress.topicProgress[topic.id];
      if (!tp || !tp.completed) {
        if (isTopicUnlocked(courseId, topic.id, allTopicIds)) return topic.id;
      }
    }
    return course.topics[0]?.id || "";
  });

  const [activeView, setActiveView] = useState<ActiveView>("content");
  const [quizAnswers, setQuizAnswers] = useState<Record<string, number>>({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [selectedDifficulty, setSelectedDifficulty] = useState<"all" | Difficulty>("all");
  const [quizScore, setQuizScore] = useState(0);
  const sidebarRef = useRef<HTMLDivElement>(null);

  const activeTopic = course?.topics.find((t) => t.id === activeTopicId);
  const filteredQuiz =
    activeTopic?.quiz.filter((q) =>
      selectedDifficulty === "all" ? true : q.difficulty === selectedDifficulty
    ) || [];
  const allAnswered =
    filteredQuiz.length > 0 &&
    filteredQuiz.every((q) => quizAnswers[q.id] !== undefined);

  function handleSelectTopic(topicId: string) {
    if (!isTopicUnlocked(courseId, topicId, allTopicIds)) return;
    setActiveTopicId(topicId);
    setActiveView("content");
    setQuizAnswers({});
    setQuizSubmitted(false);
    setSelectedDifficulty("all");
    setQuizScore(0);
  }

  function handleSubmitQuiz() {
    let correct = 0;
    filteredQuiz.forEach((q) => {
      if (quizAnswers[q.id] === q.correctIndex) correct++;
    });
    const score = Math.round((correct / filteredQuiz.length) * 100);
    setQuizScore(score);
    setQuizSubmitted(true);
    recordTopicAttempt(courseId, activeTopicId, score, allTopicIds);
    setActiveView("results");
  }

  function handleNextTopic() {
    const idx = allTopicIds.indexOf(activeTopicId);
    const nextId = allTopicIds[idx + 1];
    if (nextId && isTopicUnlocked(courseId, nextId, allTopicIds)) {
      handleSelectTopic(nextId);
    }
  }

  function switchToQuiz() {
    setActiveView("quiz");
    setQuizAnswers({});
    setQuizSubmitted(false);
    setQuizScore(0);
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

  return (
    <Layout>
      {/* Override container padding with negative margin */}
      <div className="flex -mx-4 -my-8 h-[calc(100vh-4rem)]">
        {/* ── LEFT PANEL: topic list ── */}
        <div
          ref={sidebarRef}
          className="w-72 flex-shrink-0 overflow-y-auto glass border-r border-border/40 p-4"
        >
          <Link href="/courses">
            <div className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-5 cursor-pointer transition-colors">
              <ArrowLeft style={{ width: 16, height: 16 }} /> All Courses
            </div>
          </Link>

          <h2 className="font-bold text-sm mb-1 leading-tight">{course.title}</h2>

          {/* Overall progress */}
          {(() => {
            const done = getCompletedCount(courseId);
            const pct = Math.round((done / course.topics.length) * 100);
            return (
              <div className="mb-4">
                <div className="flex justify-between text-xs text-muted-foreground mb-1">
                  <span>
                    {done}/{course.topics.length} completed
                  </span>
                  <span>{pct}%</span>
                </div>
                <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                  <div
                    className="h-full bg-primary rounded-full transition-all duration-500"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            );
          })()}

          <nav className="space-y-1">
            {course.topics.map((topic, idx) => {
              const unlocked = isTopicUnlocked(courseId, topic.id, allTopicIds);
              const progress = getCourseProgress(courseId);
              const tp = progress?.topicProgress[topic.id];
              const completed = tp?.completed || false;
              const isActive = topic.id === activeTopicId;
              return (
                <button
                  key={topic.id}
                  onClick={() => handleSelectTopic(topic.id)}
                  disabled={!unlocked}
                  className={cn(
                    "w-full text-left px-3 py-3 rounded-xl transition-all duration-200 border",
                    isActive
                      ? "bg-primary/10 border-primary/30 text-primary"
                      : completed
                      ? "border-emerald-500/20 bg-emerald-500/5 hover:bg-emerald-500/10 text-foreground"
                      : unlocked
                      ? "border-transparent hover:bg-muted/50 text-foreground"
                      : "border-transparent opacity-40 cursor-not-allowed text-muted-foreground"
                  )}
                  data-testid={`topic-btn-${topic.id}`}
                >
                  <div className="flex items-center gap-2">
                    <div className="flex-shrink-0">
                      {completed ? (
                        <CheckCircle
                          style={{ width: 16, height: 16 }}
                          className="text-emerald-500"
                        />
                      ) : !unlocked ? (
                        <Lock style={{ width: 16, height: 16 }} />
                      ) : (
                        <div
                          className={cn(
                            "h-5 w-5 rounded-full border-2 flex items-center justify-center text-[10px] font-bold",
                            isActive
                              ? "border-primary text-primary"
                              : "border-muted-foreground/40"
                          )}
                        >
                          {idx + 1}
                        </div>
                      )}
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-xs font-medium truncate">{topic.title}</p>
                      <p className="text-[10px] text-muted-foreground">
                        {topic.estimatedMinutes}m
                      </p>
                    </div>
                    {tp?.bestScore ? (
                      <span
                        className={cn(
                          "text-[10px] font-bold px-1.5 py-0.5 rounded-md flex-shrink-0",
                          tp.bestScore >= 70
                            ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : "bg-rose-500/10 text-rose-500"
                        )}
                      >
                        {tp.bestScore}%
                      </span>
                    ) : null}
                  </div>
                </button>
              );
            })}
          </nav>
        </div>

        {/* ── RIGHT PANEL: content ── */}
        <div className="flex-1 overflow-y-auto p-6 min-w-0">
          {activeTopic && (
            <>
              {/* View tabs */}
              <div className="flex items-center gap-1 mb-6 glass-card rounded-xl p-1 w-fit">
                {(["content", "exercises", "quiz"] as const).map((view) => (
                  <button
                    key={view}
                    onClick={() => {
                      if (view === "quiz") {
                        switchToQuiz();
                      } else {
                        setActiveView(view);
                      }
                    }}
                    className={cn(
                      "px-4 py-1.5 rounded-lg text-sm font-medium capitalize transition-all",
                      activeView === view
                        ? "bg-primary text-white shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                    data-testid={`tab-${view}`}
                  >
                    {view}
                  </button>
                ))}
              </div>

              {/* ── CONTENT VIEW ── */}
              {activeView === "content" && (
                <div className="max-w-3xl animate-fade-up space-y-6">
                  <div className="flex items-center gap-3 flex-wrap">
                    <h1 className="text-2xl font-bold">{activeTopic.title}</h1>
                    <span className="text-xs px-2 py-0.5 rounded-full bg-primary/10 text-primary border border-primary/20 flex items-center gap-1">
                      <Clock style={{ width: 10, height: 10 }} />
                      {activeTopic.estimatedMinutes} min
                    </span>
                  </div>

                  <div className="glass-card rounded-2xl p-6">
                    <h2 className="text-lg font-semibold mb-3 gradient-text">Explanation</h2>
                    <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                      {activeTopic.explanation}
                    </p>
                  </div>

                  <div className="glass-card rounded-2xl p-6 border-l-4 border-amber-500">
                    <div className="flex items-center gap-2 mb-3">
                      <Lightbulb style={{ width: 20, height: 20 }} className="text-amber-500" />
                      <h2 className="text-lg font-semibold">Real-World Example</h2>
                    </div>
                    <p className="text-muted-foreground leading-relaxed whitespace-pre-line">
                      {activeTopic.realWorldExample}
                    </p>
                  </div>

                  <div className="glass-card rounded-2xl p-6">
                    <h2 className="text-lg font-semibold mb-4">Key Points</h2>
                    <ul className="space-y-2">
                      {activeTopic.keyPoints.map((point, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <CheckCircle
                            style={{ width: 16, height: 16 }}
                            className="text-primary mt-0.5 flex-shrink-0"
                          />
                          <span className="text-sm text-muted-foreground">{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex gap-3 flex-wrap">
                    <Button
                      onClick={() => setActiveView("exercises")}
                      className="btn-premium text-white gap-2"
                    >
                      Practice Exercises <ChevronRight style={{ width: 16, height: 16 }} />
                    </Button>
                    <Button variant="outline" onClick={switchToQuiz} className="gap-2">
                      Skip to Quiz <Target style={{ width: 16, height: 16 }} />
                    </Button>
                  </div>
                </div>
              )}

              {/* ── EXERCISES VIEW ── */}
              {activeView === "exercises" && (
                <div className="max-w-3xl animate-fade-up space-y-4">
                  <h2 className="text-xl font-bold mb-2">Practice Exercises</h2>
                  {activeTopic.exercises.map((ex, i) => (
                    <ExerciseCard key={i} exercise={ex} index={i} />
                  ))}
                  <Button onClick={switchToQuiz} className="btn-premium text-white gap-2 mt-2">
                    Take the Quiz <ChevronRight style={{ width: 16, height: 16 }} />
                  </Button>
                </div>
              )}

              {/* ── QUIZ VIEW ── */}
              {activeView === "quiz" && !quizSubmitted && (
                <div className="max-w-3xl animate-fade-up">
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
                </div>
              )}

              {/* ── RESULTS VIEW ── */}
              {activeView === "results" && (
                <div className="max-w-3xl animate-fade-up">
                  <ResultsView
                    score={quizScore}
                    filteredQuiz={filteredQuiz}
                    answers={quizAnswers}
                    onRetake={() => {
                      setQuizAnswers({});
                      setQuizSubmitted(false);
                      setQuizScore(0);
                      setActiveView("quiz");
                    }}
                    onNext={handleNextTopic}
                    hasNext={allTopicIds.indexOf(activeTopicId) < allTopicIds.length - 1}
                  />
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </Layout>
  );
}
