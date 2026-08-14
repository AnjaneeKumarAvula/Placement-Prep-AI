import { useState, useCallback, useEffect, useRef } from "react";
import { Layout } from "@/components/layout/Layout";
import { hrCategories } from "@/lib/questions/hr";
import type { HRCategory } from "@/lib/questions/hr";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { apiGetHrAnswers, apiSaveHrAnswer } from "@/lib/progressApi";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle2,
  Save,
  Lightbulb,
  Code2,
  Monitor,
  Server,
  Layers,
  Coffee,
  GraduationCap,
  Terminal,
  BarChart2,
  Brain,
  Palette,
  TrendingUp,
  Briefcase,
  Headphones,
  Users,
  ClipboardList,
  ArrowLeft,
  Trophy,
  RotateCcw,
  MessageSquare,
  Timer,
  Zap,
  AlertTriangle,
} from "lucide-react";

// ─── Constants ────────────────────────────────────────────────────────────────
const TIMER_SECONDS = 120; // 2 minutes per question

// ─── Icon map ────────────────────────────────────────────────────────────────
const ICON_MAP: Record<string, React.ElementType> = {
  Code2, Monitor, Server, Layers, Coffee, GraduationCap, Terminal,
  BarChart2, Brain, Palette, TrendingUp, Briefcase, Headphones,
  Users, ClipboardList, MessageSquare,
};

// ─── Colour palette per category ─────────────────────────────────────────────
const ACCENT_COLORS = [
  "text-violet-500 bg-violet-500/10",
  "text-sky-500 bg-sky-500/10",
  "text-emerald-500 bg-emerald-500/10",
  "text-amber-500 bg-amber-500/10",
  "text-rose-500 bg-rose-500/10",
];

type View = "categories" | "practice" | "summary";

// ─── Timer display helpers ────────────────────────────────────────────────────
function formatTime(seconds: number) {
  const m = Math.floor(seconds / 60).toString().padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  return `${m}:${s}`;
}

function timerColor(seconds: number) {
  if (seconds <= 10) return "text-rose-500";
  if (seconds <= 30) return "text-amber-500";
  return "text-emerald-500";
}

function timerRingColor(seconds: number) {
  if (seconds <= 10) return "#ef4444";
  if (seconds <= 30) return "#f59e0b";
  return "#22c55e";
}

function SaveErrorNotice({ error }: { error: string | null }) {
  if (!error) return null;
  return (
    <div role="alert" className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-300">
      {error}
    </div>
  );
}

// ─── Circular countdown component ────────────────────────────────────────────
function CountdownRing({ seconds, total }: { seconds: number; total: number }) {
  const r = 28;
  const circ = 2 * Math.PI * r;
  const progress = seconds / total;
  const dash = circ * progress;
  const color = timerRingColor(seconds);

  return (
    <div className="relative flex items-center justify-center" style={{ width: 72, height: 72 }}>
      <svg width="72" height="72" style={{ transform: "rotate(-90deg)" }}>
        <circle cx="36" cy="36" r={r} fill="none" stroke="currentColor" strokeWidth="4" className="text-muted/40" />
        <circle
          cx="36" cy="36" r={r} fill="none"
          stroke={color} strokeWidth="4"
          strokeDasharray={`${dash} ${circ}`}
          strokeLinecap="round"
          style={{ transition: "stroke-dasharray 1s linear, stroke 0.3s" }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className={cn("text-sm font-bold tabular-nums leading-none", timerColor(seconds))}>
          {formatTime(seconds)}
        </span>
        <span className="text-[9px] text-muted-foreground leading-none mt-0.5">left</span>
      </div>
    </div>
  );
}

export default function HRInterview() {
  const [view, setView] = useState<View>("categories");
  const [selectedCategory, setSelectedCategory] = useState<HRCategory | null>(null);
  const [timedMode, setTimedMode] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showHint, setShowHint] = useState(false);
  const [currentDraft, setCurrentDraft] = useState("");
  const [timeLeft, setTimeLeft] = useState(TIMER_SECONDS);
  const [timesUpMsg, setTimesUpMsg] = useState(false);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [answersLoading, setAnswersLoading] = useState(true);
  const [saveError, setSaveError] = useState<string | null>(null);
  const { toast } = useToast();

  useEffect(() => {
    let active = true;
    apiGetHrAnswers()
      .then((records) => {
        if (!active) return;
        const loadedAnswers: Record<string, string> = {};
        records.forEach((record) => {
          const category = hrCategories.find((candidate) => candidate.id === record.categoryId);
          const question = category?.questions.find((candidate) => candidate.question === record.questionText);
          if (question) loadedAnswers[question.id] = record.answerText;
        });
        setAnswers((previous) => ({ ...loadedAnswers, ...previous }));
      })
      .catch((error: unknown) => {
        if (active) setSaveError(error instanceof Error ? error.message : "Unable to load saved HR answers");
      })
      .finally(() => {
        if (active) setAnswersLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const persistAnswer = useCallback(async (categoryId: string, questionText: string, answerText: string) => {
    if (!answerText.trim()) return false;
    setSaveError(null);
    try {
      await apiSaveHrAnswer(categoryId, questionText, answerText.trim());
      return true;
    } catch (error: unknown) {
      setSaveError(error instanceof Error ? error.message : "Unable to save this answer");
      return false;
    }
  }, []);

  // Refs to avoid stale closures inside the interval
  const currentIndexRef = useRef(currentIndex);
  const currentDraftRef = useRef(currentDraft);
  const selectedCategoryRef = useRef(selectedCategory);
  currentIndexRef.current = currentIndex;
  currentDraftRef.current = currentDraft;
  selectedCategoryRef.current = selectedCategory;

  // ─── Countdown timer ────────────────────────────────────────────────────
  useEffect(() => {
    if (!timedMode || view !== "practice") return;
    setTimeLeft(TIMER_SECONDS);
    setTimesUpMsg(false);

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          // Auto-save and advance
          const cat = selectedCategoryRef.current;
          const idx = currentIndexRef.current;
          const draft = currentDraftRef.current;
          if (cat) {
            const qId = cat.questions[idx]?.id;
            const qText = cat.questions[idx]?.question;
            if (qId && draft) {
              setAnswers((prev) => ({ ...prev, [qId]: draft }));
              if (qText && draft.trim()) {
                void persistAnswer(cat.id, qText, draft);
              }
            }
            setTimesUpMsg(true);
            setTimeout(() => {
              setTimesUpMsg(false);
              if (idx >= cat.questions.length - 1) {
                setView("summary");
              } else {
                setCurrentIndex((i) => {
                  const next = i + 1;
                  setCurrentDraft(answers[cat.questions[next]?.id] ?? "");
                  return next;
                });
                setShowHint(false);
              }
            }, 800);
          }
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [persistAnswer, timedMode, view, currentIndex]);

  // ─── Start interview ─────────────────────────────────────────────────────
  const startInterview = useCallback((cat: HRCategory, timed: boolean) => {
    setSelectedCategory(cat);
    setTimedMode(timed);
    setCurrentIndex(0);
    setCurrentDraft(answers[cat.questions[0]?.id] ?? "");
    setShowHint(false);
    setTimesUpMsg(false);
    setView("practice");
  }, [answers]);

  // ─── Save draft ──────────────────────────────────────────────────────────
  const saveDraft = useCallback((cat: HRCategory, idx: number, draft: string) => {
    const qId = cat.questions[idx]?.id;
    if (!qId) return;
    setAnswers((prev) => ({ ...prev, [qId]: draft }));
  }, [setAnswers]);

  const handleSave = () => {
    if (!selectedCategory) return;
    saveDraft(selectedCategory, currentIndex, currentDraft);
    const question = selectedCategory.questions[currentIndex];
    if (question && currentDraft.trim()) {
      void persistAnswer(selectedCategory.id, question.question, currentDraft).then((saved) => {
        if (saved) toast({ title: "Answer saved", description: "Saved to your profile." });
      });
      return;
    }
    toast({ title: "Answer not saved", description: "Write an answer before saving." });
  };

  // ─── Navigate ────────────────────────────────────────────────────────────
  const navigate = (direction: "prev" | "next") => {
    if (!selectedCategory) return;
    saveDraft(selectedCategory, currentIndex, currentDraft);
    const question = selectedCategory.questions[currentIndex];
    if (question && currentDraft.trim()) {
      void persistAnswer(selectedCategory.id, question.question, currentDraft);
    }
    const nextIdx = direction === "next" ? currentIndex + 1 : currentIndex - 1;
    setCurrentIndex(nextIdx);
    setCurrentDraft(answers[selectedCategory.questions[nextIdx]?.id] ?? "");
    setShowHint(false);
  };

  const handleFinish = () => {
    if (!selectedCategory) return;
    saveDraft(selectedCategory, currentIndex, currentDraft);
    setView("summary");
  };

  const handleBackToCategories = () => {
    setView("categories");
    setSelectedCategory(null);
    setCurrentIndex(0);
    setCurrentDraft("");
    setShowHint(false);
    setTimedMode(false);
  };

  const handleRestart = (timed?: boolean) => {
    if (!selectedCategory) return;
    setCurrentIndex(0);
    setCurrentDraft(answers[selectedCategory.questions[0]?.id] ?? "");
    setShowHint(false);
    setTimedMode(timed ?? timedMode);
    setView("practice");
  };

  // ════════════════════════════════════════════════════════════════════════════
  // CATEGORY SELECTION
  // ════════════════════════════════════════════════════════════════════════════
  if (view === "categories") {
    return (
      <Layout>
        <div className="flex flex-col gap-8 pb-10">
          <div className="animate-fade-up">
            <h1 className="text-3xl font-bold tracking-tight">
              HR Interview <span className="gradient-text">Prep</span>
            </h1>
            <p className="text-muted-foreground mt-1">
              Choose your target role and practise {hrCategories.reduce((s, c) => s + c.questions.length, 0)}+ realistic interview questions with guided answers.
            </p>
            {answersLoading && <p className="text-xs text-muted-foreground mt-2">Loading saved answers…</p>}
          </div>
          <SaveErrorNotice error={saveError} />

          {/* Timed mode callout */}
          <div
            className="glass-card rounded-2xl p-4 flex items-center gap-4 border-amber-500/20 bg-amber-500/5 animate-fade-up"
            style={{ animationDelay: "60ms", animationFillMode: "both" }}
          >
            <div className="h-10 w-10 rounded-xl bg-amber-500/10 flex items-center justify-center flex-shrink-0">
              <Timer className="h-5 w-5 text-amber-500" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold text-sm">Timed Mode available</p>
              <p className="text-xs text-muted-foreground">Simulate a real interview — 2 minutes per question, auto-advances when time runs out.</p>
            </div>
            <span className="text-xs font-semibold text-amber-600 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-full whitespace-nowrap">⏱ 2 min / Q</span>
          </div>

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {hrCategories.map((cat, idx) => {
              const Icon = ICON_MAP[cat.icon] ?? MessageSquare;
              const accent = ACCENT_COLORS[idx % ACCENT_COLORS.length];
              const answeredCount = cat.questions.filter((q) => !!answers[q.id]).length;
              const pct = Math.round((answeredCount / cat.questions.length) * 100);

              return (
                <div
                  key={cat.id}
                  className="glass-card rounded-2xl p-5 flex flex-col group animate-fade-up"
                  style={{ animationDelay: `${(idx % 9) * 55}ms`, animationFillMode: "both" }}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className={cn("h-11 w-11 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform", accent.split(" ")[1])}>
                      <Icon className={cn("h-5 w-5", accent.split(" ")[0])} />
                    </div>
                    <span className="text-xs font-medium text-muted-foreground bg-muted px-2.5 py-1 rounded-full">
                      {cat.questions.length} questions
                    </span>
                  </div>

                  <h3 className="font-semibold text-base mb-1">{cat.title}</h3>
                  <p className="text-xs text-muted-foreground mb-4 flex-1 leading-relaxed">{cat.description}</p>

                  {pct > 0 && (
                    <div className="mb-3">
                      <div className="flex justify-between text-xs text-muted-foreground mb-1">
                        <span>{answeredCount}/{cat.questions.length} answered</span>
                        <span>{pct}%</span>
                      </div>
                      <div className="h-1.5 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full transition-all duration-500" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  )}

                  {/* Two buttons: Practice + Timed */}
                  <div className="flex gap-2 mt-auto">
                    <Button
                      className="btn-premium text-white flex-1 rounded-xl text-sm font-semibold"
                      onClick={() => startInterview(cat, false)}
                    >
                      {pct > 0 ? "Continue" : "Practice"}
                    </Button>
                    <Button
                      variant="outline"
                      className="rounded-xl border-amber-500/40 text-amber-600 hover:bg-amber-500/10 gap-1.5 px-3"
                      title="Timed Mode — 2 min per question"
                      onClick={() => startInterview(cat, true)}
                    >
                      <Timer className="h-4 w-4" />
                      <span className="text-xs font-semibold">Timed</span>
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </Layout>
    );
  }

  // ════════════════════════════════════════════════════════════════════════════
  // PRACTICE VIEW
  // ════════════════════════════════════════════════════════════════════════════
  if (view === "practice" && selectedCategory) {
    const questions = selectedCategory.questions;
    const question = questions[currentIndex];
    const total = questions.length;
    const isFirst = currentIndex === 0;
    const isLast = currentIndex === total - 1;
    const isAnswered = !!answers[question.id];
    const answeredCount = questions.filter((q) => !!answers[q.id]).length;
    const accent = ACCENT_COLORS[hrCategories.findIndex((c) => c.id === selectedCategory.id) % ACCENT_COLORS.length];
    const Icon = ICON_MAP[selectedCategory.icon] ?? MessageSquare;
    const isUrgent = timedMode && timeLeft <= 30;
    const isCritical = timedMode && timeLeft <= 10;

    return (
      <Layout>
        <div className="flex flex-col gap-6 max-w-5xl mx-auto animate-fade-up">

          {/* ── Header ── */}
          <div className="flex items-center justify-between flex-wrap gap-3">
            <Button variant="ghost" onClick={handleBackToCategories} className="-ml-2 text-muted-foreground hover:text-foreground">
              <ArrowLeft className="mr-2 h-4 w-4" /> All Categories
            </Button>
            <div className="flex items-center gap-3">
              {timedMode && (
                <span className={cn(
                  "text-xs font-semibold px-2.5 py-1 rounded-full border flex items-center gap-1.5",
                  isCritical
                    ? "text-rose-600 bg-rose-500/10 border-rose-500/30"
                    : isUrgent
                      ? "text-amber-600 bg-amber-500/10 border-amber-500/30"
                      : "text-emerald-600 bg-emerald-500/10 border-emerald-500/30"
                )}>
                  {isCritical ? <AlertTriangle className="h-3 w-3" /> : <Timer className="h-3 w-3" />}
                  Timed Mode
                </span>
              )}
              <span className="text-sm text-muted-foreground">{answeredCount}/{total} answered</span>
              <span className="text-sm font-bold text-primary bg-primary/10 px-4 py-1.5 rounded-full border border-primary/20">
                Question {currentIndex + 1} of {total}
              </span>
            </div>
          </div>

          {/* ── Times Up flash ── */}
          {timesUpMsg && (
            <div className="glass-card rounded-xl p-3 bg-rose-500/10 border-rose-500/30 flex items-center gap-3 animate-fade-up">
              <AlertTriangle className="h-5 w-5 text-rose-500 flex-shrink-0" />
              <p className="text-sm font-semibold text-rose-600">Time's up! Moving to the next question…</p>
            </div>
          )}
          <SaveErrorNotice error={saveError} />

          {/* ── Category label ── */}
          <div className="flex items-center gap-3">
            <div className={cn("h-9 w-9 rounded-lg flex items-center justify-center flex-shrink-0", accent.split(" ")[1])}>
              <Icon className={cn("h-4 w-4", accent.split(" ")[0])} />
            </div>
            <div>
              <p className="font-semibold text-foreground">{selectedCategory.title}</p>
              <p className="text-xs text-muted-foreground">
                {timedMode ? "⏱ Timed Interview — 2 min per question" : "HR Interview Practice"}
              </p>
            </div>
          </div>

          {/* ── Progress bar ── */}
          <div className="h-2 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary rounded-full transition-all duration-500"
              style={{ width: `${((currentIndex + 1) / total) * 100}%` }}
            />
          </div>

          {/* ── Main grid ── */}
          <div className="grid md:grid-cols-3 gap-6">

            {/* Question + answer */}
            <div className="md:col-span-2 space-y-5">
              <div className={cn(
                "glass-card rounded-2xl overflow-hidden transition-all duration-300",
                isCritical && "ring-2 ring-rose-500/40",
                isUrgent && !isCritical && "ring-2 ring-amber-500/30"
              )}>
                <div className="p-6 border-b border-border/50 bg-muted/10">
                  <div className="flex justify-between items-start gap-4">
                    <h2 className="text-xl font-semibold leading-relaxed flex-1">{question.question}</h2>
                    <div className="flex items-center gap-2 flex-shrink-0">
                      {timedMode && <CountdownRing seconds={timeLeft} total={TIMER_SECONDS} />}
                      {isAnswered && <CheckCircle2 className="h-6 w-6 text-emerald-500" />}
                    </div>
                  </div>
                </div>

                <div className="p-6">
                  <Textarea
                    value={currentDraft}
                    onChange={(e) => setCurrentDraft(e.target.value)}
                    placeholder={timedMode
                      ? "You have 2 minutes. Type your answer — it will be auto-saved when time runs out."
                      : "Draft your answer here. For behavioural questions, try the STAR method: Situation → Task → Action → Result."}
                    className={cn(
                      "min-h-[200px] resize-none text-base p-4 bg-background/50 border-border/50 focus-visible:ring-primary/30 rounded-xl",
                      isCritical && "border-rose-500/40"
                    )}
                  />

                  <div className="flex items-center justify-between mt-5 gap-3">
                    {/* In timed mode, no going back — simulates real interview */}
                    {!timedMode ? (
                      <Button variant="outline" onClick={() => navigate("prev")} disabled={isFirst} className="rounded-xl gap-1">
                        <ChevronLeft className="h-4 w-4" /> Previous
                      </Button>
                    ) : (
                      <div /> // spacer
                    )}

                    <Button variant="secondary" onClick={handleSave} className="gap-2 rounded-xl">
                      <Save className="h-4 w-4" /> Save Draft
                    </Button>

                    {isLast ? (
                      <Button onClick={handleFinish} className="btn-premium text-white rounded-xl gap-1">
                        Finish <Trophy className="h-4 w-4" />
                      </Button>
                    ) : (
                      <Button onClick={() => navigate("next")} className="btn-premium text-white rounded-xl gap-1">
                        {timedMode ? "Skip →" : "Next"}
                        {!timedMode && <ChevronRight className="h-4 w-4" />}
                      </Button>
                    )}
                  </div>
                </div>
              </div>

              {/* Sample answer hint */}
              {showHint && (
                <div className="glass-card rounded-2xl p-6 border-primary/20 bg-primary/5 animate-fade-up">
                  <h3 className="text-base font-semibold flex items-center text-primary mb-3">
                    <Lightbulb className="mr-2 h-5 w-5" /> Sample Answer
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">{question.sampleAnswer}</p>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-4">
              {/* Timed mode stats / hint toggle */}
              <div className="glass-card rounded-2xl p-4 space-y-3">
                {timedMode && (
                  <div className={cn(
                    "rounded-xl p-3 flex items-center gap-3",
                    isCritical ? "bg-rose-500/10" : isUrgent ? "bg-amber-500/10" : "bg-emerald-500/10"
                  )}>
                    <div className={cn(
                      "h-8 w-8 rounded-lg flex items-center justify-center flex-shrink-0",
                      isCritical ? "bg-rose-500/20" : isUrgent ? "bg-amber-500/20" : "bg-emerald-500/20"
                    )}>
                      <Timer className={cn("h-4 w-4", isCritical ? "text-rose-500" : isUrgent ? "text-amber-500" : "text-emerald-500")} />
                    </div>
                    <div>
                      <p className={cn("text-sm font-bold tabular-nums", timerColor(timeLeft))}>
                        {formatTime(timeLeft)}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {isCritical ? "Almost out of time!" : isUrgent ? "Wrap up soon" : "Time remaining"}
                      </p>
                    </div>
                  </div>
                )}
                <Button
                  variant="outline"
                  className="w-full justify-start text-primary border-primary/30 hover:bg-primary/10 rounded-xl h-11"
                  onClick={() => setShowHint(!showHint)}
                >
                  <Lightbulb className="mr-3 h-4 w-4" />
                  {showHint ? "Hide Sample Answer" : "Show Sample Answer"}
                </Button>
              </div>

              {/* Question navigator */}
              <div className="glass-card rounded-2xl overflow-hidden">
                <div className="p-4 border-b border-border/50 bg-muted/10">
                  <h3 className="font-semibold text-sm">Question Navigator</h3>
                  <p className="text-xs text-muted-foreground mt-0.5">Jump to any question</p>
                </div>
                <div className="overflow-y-auto max-h-[380px]">
                  {questions.map((q, idx) => (
                    <button
                      key={q.id}
                      onClick={() => {
                        saveDraft(selectedCategory, currentIndex, currentDraft);
                        setCurrentIndex(idx);
                        setCurrentDraft(answers[q.id] ?? "");
                        setShowHint(false);
                      }}
                      className={cn(
                        "w-full text-left p-3.5 hover:bg-secondary/50 transition-colors flex items-start gap-2.5 text-sm border-l-4",
                        currentIndex === idx ? "bg-primary/5 border-l-primary" : "border-l-transparent"
                      )}
                    >
                      <span className={cn("w-5 flex-shrink-0 font-medium text-xs mt-0.5", currentIndex === idx ? "text-primary" : "text-muted-foreground")}>
                        {idx + 1}.
                      </span>
                      <span className="line-clamp-2 leading-tight flex-1 text-xs">{q.question}</span>
                      {answers[q.id] && <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 flex-shrink-0 mt-0.5" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  // ════════════════════════════════════════════════════════════════════════════
  // SUMMARY VIEW
  // ════════════════════════════════════════════════════════════════════════════
  if (view === "summary" && selectedCategory) {
    const questions = selectedCategory.questions;
    const answeredCount = questions.filter((q) => !!answers[q.id]).length;
    const pct = Math.round((answeredCount / questions.length) * 100);

    return (
      <Layout>
        <div className="flex flex-col gap-8 max-w-4xl mx-auto animate-fade-up pb-10">
          {/* Hero summary card */}
          <div className="glass-card rounded-2xl p-8 text-center">
            <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4">
              <Trophy className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-2xl font-bold mb-1">Interview Complete!</h1>
            <p className="text-muted-foreground mb-2">{selectedCategory.title} — HR Practice Session</p>
            <SaveErrorNotice error={saveError} />
            {timedMode && (
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full mb-4">
                <Zap className="h-3.5 w-3.5" /> Timed Mode Completed
              </span>
            )}

            <div className="flex justify-center gap-8 mb-6 mt-4">
              <div className="text-center">
                <p className="text-3xl font-bold text-primary">{answeredCount}</p>
                <p className="text-xs text-muted-foreground mt-1">Answered</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold">{questions.length - answeredCount}</p>
                <p className="text-xs text-muted-foreground mt-1">Skipped</p>
              </div>
              <div className="text-center">
                <p className="text-3xl font-bold text-emerald-500">{pct}%</p>
                <p className="text-xs text-muted-foreground mt-1">Completion</p>
              </div>
            </div>

            <div className="h-2.5 bg-muted rounded-full overflow-hidden mb-6">
              <div className="h-full bg-primary rounded-full transition-all duration-700" style={{ width: `${pct}%` }} />
            </div>

            <div className="flex gap-3 justify-center flex-wrap">
              <Button variant="outline" onClick={handleBackToCategories} className="rounded-xl gap-2">
                <ArrowLeft className="h-4 w-4" /> All Categories
              </Button>
              <Button variant="secondary" className="rounded-xl gap-2" onClick={() => handleRestart(false)}>
                <RotateCcw className="h-4 w-4" /> Practice Again
              </Button>
              <Button className="btn-premium text-white rounded-xl gap-2" onClick={() => handleRestart(true)}>
                <Timer className="h-4 w-4" /> Timed Retry
              </Button>
            </div>
          </div>

          {/* Answer review */}
          <div>
            <h2 className="text-xl font-bold mb-4">Your Answers</h2>
            <div className="space-y-4">
              {questions.map((q, idx) => {
                const userAnswer = answers[q.id];
                return (
                  <div key={q.id} className="glass-card rounded-2xl overflow-hidden">
                    <div className="p-5 border-b border-border/50 bg-muted/10 flex items-start gap-3">
                      <span className="text-xs font-bold text-primary bg-primary/10 px-2.5 py-1 rounded-full flex-shrink-0 mt-0.5">Q{idx + 1}</span>
                      <p className="font-semibold text-sm leading-relaxed flex-1">{q.question}</p>
                      {userAnswer
                        ? <CheckCircle2 className="h-5 w-5 text-emerald-500 flex-shrink-0" />
                        : <span className="text-xs text-muted-foreground flex-shrink-0 mt-0.5">Skipped</span>
                      }
                    </div>
                    <div className="p-5 space-y-3">
                      {userAnswer ? (
                        <div>
                          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">Your Answer</p>
                          <p className="text-sm leading-relaxed whitespace-pre-wrap">{userAnswer}</p>
                        </div>
                      ) : (
                        <p className="text-sm text-muted-foreground italic">No answer drafted.</p>
                      )}
                      <div className="pt-2 border-t border-border/50">
                        <p className="text-xs font-semibold text-primary uppercase tracking-wide mb-2 flex items-center gap-1">
                          <Lightbulb className="h-3.5 w-3.5" /> Sample Answer
                        </p>
                        <p className="text-sm text-muted-foreground leading-relaxed">{q.sampleAnswer}</p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Layout>
    );
  }

  return null;
}
