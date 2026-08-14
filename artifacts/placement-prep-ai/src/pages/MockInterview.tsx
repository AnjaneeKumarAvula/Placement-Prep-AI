import { useState, useEffect, useRef, useCallback } from "react";
import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { hrCategories } from "@/lib/questions/hr";
import { cn } from "@/lib/utils";
import { apiSaveMockSession } from "@/lib/progressApi";
import {
  Play, Timer, ChevronRight, CheckCircle2, Trophy, RotateCcw,
  User, Code2, Shuffle, ArrowLeft, Zap, Star, TrendingUp,
  AlertCircle, Target, Lightbulb,
} from "lucide-react";

// ─── Types ────────────────────────────────────────────────────────────────────
type RoundType = "hr" | "technical" | "mixed";
type Role = "Software Developer" | "Frontend Developer" | "Backend Developer" | "Full Stack Developer" | "Java Developer" | "General Freshers";
type SessionPhase = "setup" | "interview" | "results";

interface MockQuestion {
  id: string;
  question: string;
  type: "hr" | "technical";
  sampleAnswer?: string;
}

interface AnswerRecord {
  question: MockQuestion;
  answer: string;
  timeSpent: number;
  skipped: boolean;
}

// ─── Question Bank ────────────────────────────────────────────────────────────
const TECHNICAL_QUESTIONS: Record<Role, MockQuestion[]> = {
  "Software Developer": [
    { id: "t1", question: "Explain the difference between a stack and a queue with real-world examples.", type: "technical" },
    { id: "t2", question: "What is Big O notation? Explain O(n), O(log n), and O(n²) with examples.", type: "technical" },
    { id: "t3", question: "What are the four pillars of OOP? Explain each with an example.", type: "technical" },
    { id: "t4", question: "Explain SOLID principles. Give an example of the Single Responsibility Principle.", type: "technical" },
    { id: "t5", question: "What is a deadlock in operating systems? How can it be prevented?", type: "technical" },
    { id: "t6", question: "Explain normalization in databases. What is 3NF?", type: "technical" },
    { id: "t7", question: "Write SQL to find employees earning more than the average salary.", type: "technical" },
    { id: "t8", question: "What is the difference between TCP and UDP?", type: "technical" },
    { id: "t9", question: "Explain how binary search works. What is its time complexity?", type: "technical" },
    { id: "t10", question: "What is a REST API? What are the HTTP methods and their purposes?", type: "technical" },
  ],
  "Frontend Developer": [
    { id: "tf1", question: "Explain the difference between let, const, and var in JavaScript.", type: "technical" },
    { id: "tf2", question: "What is the Virtual DOM in React? How does it improve performance?", type: "technical" },
    { id: "tf3", question: "Explain CSS Box Model. What is the difference between margin and padding?", type: "technical" },
    { id: "tf4", question: "What are closures in JavaScript? Give a practical example.", type: "technical" },
    { id: "tf5", question: "Explain Flexbox vs CSS Grid. When would you use each?", type: "technical" },
    { id: "tf6", question: "What is event bubbling and event delegation in JavaScript?", type: "technical" },
    { id: "tf7", question: "What are React hooks? Explain useState and useEffect.", type: "technical" },
    { id: "tf8", question: "What is responsive design? How do media queries work?", type: "technical" },
    { id: "tf9", question: "Explain the concept of promises and async/await in JavaScript.", type: "technical" },
    { id: "tf10", question: "What is CORS? Why does it exist and how do you handle it?", type: "technical" },
  ],
  "Backend Developer": [
    { id: "tb1", question: "Explain the difference between authentication and authorization.", type: "technical" },
    { id: "tb2", question: "What is a RESTful API? What makes an API RESTful?", type: "technical" },
    { id: "tb3", question: "Explain database indexing. How does it speed up queries?", type: "technical" },
    { id: "tb4", question: "What is the difference between SQL and NoSQL? When would you use each?", type: "technical" },
    { id: "tb5", question: "What are ACID properties in database transactions?", type: "technical" },
    { id: "tb6", question: "Explain microservices architecture vs monolithic architecture.", type: "technical" },
    { id: "tb7", question: "What is caching? How would you implement it in a backend system?", type: "technical" },
    { id: "tb8", question: "How do you handle API rate limiting?", type: "technical" },
    { id: "tb9", question: "Explain JWT (JSON Web Token). How does it work?", type: "technical" },
    { id: "tb10", question: "What is the N+1 query problem? How do you fix it?", type: "technical" },
  ],
  "Full Stack Developer": [
    { id: "tfs1", question: "Explain the MVC architecture pattern.", type: "technical" },
    { id: "tfs2", question: "How would you optimize a slow web application?", type: "technical" },
    { id: "tfs3", question: "What is the difference between server-side rendering and client-side rendering?", type: "technical" },
    { id: "tfs4", question: "Explain WebSockets vs HTTP polling. When would you use WebSockets?", type: "technical" },
    { id: "tfs5", question: "What is CI/CD? What tools are commonly used?", type: "technical" },
    { id: "tfs6", question: "Explain how cookies, local storage, and session storage differ.", type: "technical" },
    { id: "tfs7", question: "What is Docker? Why is containerization useful?", type: "technical" },
    { id: "tfs8", question: "How do you design a database schema for a social media application?", type: "technical" },
    { id: "tfs9", question: "What is GraphQL? How is it different from REST?", type: "technical" },
    { id: "tfs10", question: "Explain the concept of state management in frontend applications.", type: "technical" },
  ],
  "Java Developer": [
    { id: "tj1", question: "Explain the difference between == and .equals() in Java.", type: "technical" },
    { id: "tj2", question: "What is the difference between an abstract class and an interface in Java?", type: "technical" },
    { id: "tj3", question: "Explain Java garbage collection. What are the different GC algorithms?", type: "technical" },
    { id: "tj4", question: "What is the difference between ArrayList and LinkedList?", type: "technical" },
    { id: "tj5", question: "Explain multithreading in Java. What is the difference between Thread and Runnable?", type: "technical" },
    { id: "tj6", question: "What is the Java Collections Framework? Name key interfaces.", type: "technical" },
    { id: "tj7", question: "Explain the concept of generics in Java with an example.", type: "technical" },
    { id: "tj8", question: "What are design patterns? Explain Singleton and Factory patterns.", type: "technical" },
    { id: "tj9", question: "What is Spring Boot? What problem does it solve?", type: "technical" },
    { id: "tj10", question: "Explain exception handling in Java. What is the difference between checked and unchecked exceptions?", type: "technical" },
  ],
  "General Freshers": [
    { id: "tg1", question: "What is an algorithm? What makes a good algorithm?", type: "technical" },
    { id: "tg2", question: "Explain arrays vs linked lists. When would you use each?", type: "technical" },
    { id: "tg3", question: "What are the different sorting algorithms? Explain bubble sort.", type: "technical" },
    { id: "tg4", question: "What is object-oriented programming? Why is it useful?", type: "technical" },
    { id: "tg5", question: "What is the internet? Explain how a web page loads.", type: "technical" },
    { id: "tg6", question: "What is a database? What is the difference between SQL and a spreadsheet?", type: "technical" },
    { id: "tg7", question: "Explain what a function is in programming and why functions are useful.", type: "technical" },
    { id: "tg8", question: "What is version control? Why is Git important?", type: "technical" },
    { id: "tg9", question: "What programming language are you most comfortable with? Why?", type: "technical" },
    { id: "tg10", question: "Describe a coding project you worked on. What challenges did you face?", type: "technical" },
  ],
};

const ROLES: Role[] = ["Software Developer", "Frontend Developer", "Backend Developer", "Full Stack Developer", "Java Developer", "General Freshers"];
const ROUND_DURATION = 90; // seconds per question

function buildQuestions(role: Role, roundType: RoundType, count: number): MockQuestion[] {
  const hrCat = hrCategories.find(c => c.title === role) || hrCategories[hrCategories.length - 1];
  const hrQs: MockQuestion[] = (hrCat?.questions || []).slice(0, 15).map((q, i) => ({
    id: `hr_${i}`,
    question: q.question,
    type: "hr" as const,
    sampleAnswer: q.sampleAnswer,
  }));

  const techQs: MockQuestion[] = TECHNICAL_QUESTIONS[role] || TECHNICAL_QUESTIONS["General Freshers"];

  let pool: MockQuestion[] = [];
  if (roundType === "hr") pool = hrQs;
  else if (roundType === "technical") pool = techQs;
  else pool = [...hrQs.slice(0, 5), ...techQs.slice(0, 5)];

  // Shuffle
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

// ─── Score calculation ─────────────────────────────────────────────────────────
function calculateScore(records: AnswerRecord[]): { score: number; breakdown: { label: string; value: number; max: number }[] } {
  const total = records.length;
  if (total === 0) return { score: 0, breakdown: [] };

  const answered = records.filter(r => !r.skipped && r.answer.trim().length > 0);
  const avgLength = answered.reduce((s, r) => s + r.answer.trim().split(/\s+/).length, 0) / Math.max(answered.length, 1);
  const avgTime = records.reduce((s, r) => s + r.timeSpent, 0) / total;

  const completionScore = Math.round((answered.length / total) * 40);
  const depthScore = Math.min(30, Math.round((avgLength / 50) * 30));
  const timeScore = avgTime > 10 ? Math.min(20, 20) : Math.round((avgTime / 10) * 20);
  const consistencyScore = answered.length >= total * 0.8 ? 10 : Math.round((answered.length / total) * 10);

  const score = completionScore + depthScore + timeScore + consistencyScore;

  return {
    score,
    breakdown: [
      { label: "Completion", value: completionScore, max: 40 },
      { label: "Depth of Answers", value: depthScore, max: 30 },
      { label: "Engagement", value: timeScore, max: 20 },
      { label: "Consistency", value: consistencyScore, max: 10 },
    ],
  };
}

// ─── Timer Ring ───────────────────────────────────────────────────────────────
function TimerRing({ seconds, total }: { seconds: number; total: number }) {
  const r = 28;
  const circ = 2 * Math.PI * r;
  const pct = seconds / total;
  const dash = pct * circ;
  const color = seconds > 30 ? "#22c55e" : seconds > 10 ? "#f59e0b" : "#ef4444";

  return (
    <div className="relative w-16 h-16">
      <svg width="64" height="64" className="-rotate-90">
        <circle cx="32" cy="32" r={r} fill="none" stroke="currentColor" strokeWidth="5" className="text-muted/20" />
        <circle cx="32" cy="32" r={r} fill="none" stroke={color} strokeWidth="5"
          strokeDasharray={`${dash} ${circ}`} strokeLinecap="round"
          style={{ transition: "stroke-dasharray 1s linear, stroke 0.5s" }} />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-sm font-bold" style={{ color }}>{seconds}</span>
      </div>
    </div>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function MockInterview() {
  const [phase, setPhase] = useState<SessionPhase>("setup");
  const [role, setRole] = useState<Role>("Software Developer");
  const [roundType, setRoundType] = useState<RoundType>("mixed");
  const [questionCount, setQuestionCount] = useState(10);

  const [questions, setQuestions] = useState<MockQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [currentAnswer, setCurrentAnswer] = useState("");
  const [timeLeft, setTimeLeft] = useState(ROUND_DURATION);
  const [records, setRecords] = useState<AnswerRecord[]>([]);
  const startTimeRef = useRef<number>(Date.now());
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const currentQ = questions[currentIdx];
  const dbSavedRef = useRef(false);
  const [dbSaveState, setDbSaveState] = useState<"idle" | "saving" | "saved" | "error">("idle");
  const [dbSaveError, setDbSaveError] = useState<string | null>(null);

  const saveSession = useCallback(async (sessionScore: number) => {
    setDbSaveState("saving");
    setDbSaveError(null);
    try {
      await apiSaveMockSession(role, roundType, sessionScore, 100);
      setDbSaveState("saved");
    } catch (error: unknown) {
      dbSavedRef.current = false;
      setDbSaveState("error");
      setDbSaveError(error instanceof Error ? error.message : "Unable to save this interview session");
    }
  }, [role, roundType]);

  // Save session to DB when interview ends
  useEffect(() => {
    if (phase === "results" && records.length > 0 && !dbSavedRef.current) {
      dbSavedRef.current = true;
      const { score } = calculateScore(records);
      void saveSession(score);
    }
    if (phase === "setup") {
      dbSavedRef.current = false;
      setDbSaveState("idle");
      setDbSaveError(null);
    }
  }, [phase, records, saveSession]);

  const saveAndAdvance = useCallback((skipped = false) => {
    const timeSpent = ROUND_DURATION - timeLeft;
    setRecords(prev => [...prev, {
      question: currentQ,
      answer: currentAnswer,
      timeSpent,
      skipped,
    }]);

    if (currentIdx + 1 >= questions.length) {
      if (timerRef.current) clearInterval(timerRef.current);
      setPhase("results");
    } else {
      setCurrentIdx(i => i + 1);
      setCurrentAnswer("");
      setTimeLeft(ROUND_DURATION);
      startTimeRef.current = Date.now();
    }
  }, [currentQ, currentAnswer, currentIdx, questions.length, timeLeft]);

  // Timer
  useEffect(() => {
    if (phase !== "interview") return;
    timerRef.current = setInterval(() => {
      setTimeLeft(t => {
        if (t <= 1) {
          saveAndAdvance(true);
          return ROUND_DURATION;
        }
        return t - 1;
      });
    }, 1000);
    return () => { if (timerRef.current) clearInterval(timerRef.current); };
  }, [phase, currentIdx, saveAndAdvance]);

  const startInterview = () => {
    const qs = buildQuestions(role, roundType, questionCount);
    setQuestions(qs);
    setCurrentIdx(0);
    setCurrentAnswer("");
    setRecords([]);
    setTimeLeft(ROUND_DURATION);
    setPhase("interview");
  };

  const restart = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setPhase("setup");
    setRecords([]);
    setCurrentIdx(0);
    setCurrentAnswer("");
  };

  const { score, breakdown } = calculateScore(records);
  const scoreColor = score >= 75 ? "#22c55e" : score >= 50 ? "#f59e0b" : "#ef4444";
  const scoreLabel = score >= 75 ? "Excellent" : score >= 50 ? "Good" : "Needs Practice";

  // ── Setup Phase ──
  if (phase === "setup") {
    return (
      <Layout>
        <div className="max-w-2xl mx-auto space-y-6 pb-10">
          <div className="animate-fade-up">
            <h1 className="text-3xl font-bold tracking-tight">
              Mock <span className="gradient-text">Interview</span>
            </h1>
            <p className="text-muted-foreground mt-1">Simulate a real interview — timed, realistic questions, performance report.</p>
          </div>

          {/* Role */}
          <div className="glass-card rounded-2xl p-5 animate-fade-up delay-100">
            <h3 className="font-semibold mb-3 flex items-center gap-2"><User className="h-4 w-4 text-primary" /> Select Your Role</h3>
            <div className="grid grid-cols-2 gap-2">
              {ROLES.map(r => (
                <button key={r} onClick={() => setRole(r)}
                  className={cn("px-3 py-2.5 rounded-xl text-sm font-medium border transition-all",
                    role === r ? "bg-primary text-white border-primary shadow-sm" : "border-border/50 text-muted-foreground hover:border-primary/50 hover:text-foreground bg-background/50")}>
                  {r}
                </button>
              ))}
            </div>
          </div>

          {/* Round type */}
          <div className="glass-card rounded-2xl p-5 animate-fade-up delay-200">
            <h3 className="font-semibold mb-3 flex items-center gap-2"><Shuffle className="h-4 w-4 text-primary" /> Interview Round</h3>
            <div className="grid grid-cols-3 gap-2">
              {[
                { id: "hr" as RoundType, label: "HR Round", icon: User, desc: "Behavioral & soft skills" },
                { id: "technical" as RoundType, label: "Technical Round", icon: Code2, desc: "CS concepts & coding" },
                { id: "mixed" as RoundType, label: "Mixed Round", icon: Shuffle, desc: "Both HR & Technical" },
              ].map(rt => {
                const Icon = rt.icon;
                return (
                  <button key={rt.id} onClick={() => setRoundType(rt.id)}
                    className={cn("p-3 rounded-xl border transition-all text-center",
                      roundType === rt.id ? "bg-primary text-white border-primary" : "border-border/50 bg-background/50 hover:border-primary/50")}>
                    <Icon className={cn("h-5 w-5 mx-auto mb-1", roundType === rt.id ? "text-white" : "text-muted-foreground")} />
                    <p className={cn("text-xs font-semibold", roundType === rt.id ? "text-white" : "text-foreground")}>{rt.label}</p>
                    <p className={cn("text-xs mt-0.5", roundType === rt.id ? "text-white/80" : "text-muted-foreground")}>{rt.desc}</p>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Count */}
          <div className="glass-card rounded-2xl p-5 animate-fade-up delay-300">
            <h3 className="font-semibold mb-3 flex items-center gap-2"><Target className="h-4 w-4 text-primary" /> Number of Questions</h3>
            <div className="flex gap-2">
              {[5, 8, 10, 15].map(n => (
                <button key={n} onClick={() => setQuestionCount(n)}
                  className={cn("flex-1 py-2.5 rounded-xl text-sm font-semibold border transition-all",
                    questionCount === n ? "bg-primary text-white border-primary" : "border-border/50 bg-background/50 hover:border-primary/50 text-muted-foreground")}>
                  {n} Qs
                </button>
              ))}
            </div>
            <p className="text-xs text-muted-foreground mt-2">
              ⏱ {questionCount * ROUND_DURATION / 60} min total ({ROUND_DURATION}s per question)
            </p>
          </div>

          <Button onClick={startInterview} className="w-full btn-premium text-white py-6 text-base gap-2 animate-fade-up delay-400">
            <Play className="h-5 w-5" /> Start Interview
          </Button>
        </div>
      </Layout>
    );
  }

  // ── Interview Phase ──
  if (phase === "interview" && currentQ) {
    const progress = ((currentIdx) / questions.length) * 100;
    const urgency = timeLeft <= 10 ? "text-red-500" : timeLeft <= 30 ? "text-amber-500" : "text-emerald-500";

    return (
      <Layout>
        <div className="max-w-3xl mx-auto space-y-5 pb-10">
          {/* Header */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">{role} — {roundType === "hr" ? "HR" : roundType === "technical" ? "Technical" : "Mixed"} Round</p>
              <p className="text-xs text-muted-foreground">Question {currentIdx + 1} of {questions.length}</p>
            </div>
            <TimerRing seconds={timeLeft} total={ROUND_DURATION} />
          </div>

          {/* Progress bar */}
          <div className="h-1.5 bg-muted/30 rounded-full overflow-hidden">
            <div className="h-full bg-primary rounded-full transition-all duration-300" style={{ width: `${progress}%` }} />
          </div>

          {/* Question card */}
          <div className="glass-card rounded-2xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <span className={cn("text-xs font-semibold px-2.5 py-1 rounded-full",
                currentQ.type === "hr" ? "bg-sky-500/10 text-sky-600 dark:text-sky-400" : "bg-violet-500/10 text-violet-600 dark:text-violet-400")}>
                {currentQ.type === "hr" ? "HR Question" : "Technical Question"}
              </span>
              <span className={cn("text-xs font-semibold ml-auto flex items-center gap-1", urgency)}>
                <Timer className="h-3 w-3" /> {timeLeft}s remaining
              </span>
            </div>

            <h2 className="text-xl font-semibold text-foreground leading-relaxed">{currentQ.question}</h2>

            <Textarea
              value={currentAnswer}
              onChange={e => setCurrentAnswer(e.target.value)}
              placeholder="Type your answer here... Speak out loud as you write — this simulates a real interview."
              className="min-h-[180px] bg-background/50 border-border/50 resize-none text-sm"
              autoFocus
            />

            {currentQ.type === "hr" && currentQ.sampleAnswer && (
              <details className="text-xs text-muted-foreground">
                <summary className="cursor-pointer hover:text-foreground flex items-center gap-1">
                  <Lightbulb className="h-3.5 w-3.5 text-amber-500" /> View sample answer structure
                </summary>
                <p className="mt-2 p-3 bg-amber-500/5 rounded-lg border border-amber-500/10">{currentQ.sampleAnswer}</p>
              </details>
            )}
          </div>

          {/* Actions */}
          <div className="flex gap-3">
            <Button variant="outline" onClick={() => saveAndAdvance(true)} className="flex-1 rounded-xl">
              Skip →
            </Button>
            <Button onClick={() => saveAndAdvance(false)} className="flex-1 btn-premium text-white rounded-xl gap-2">
              {currentIdx + 1 === questions.length ? (
                <><Trophy className="h-4 w-4" /> Finish Interview</>
              ) : (
                <><ChevronRight className="h-4 w-4" /> Next Question</>
              )}
            </Button>
          </div>
        </div>
      </Layout>
    );
  }

  // ── Results Phase ──
  return (
    <Layout>
      <div className="max-w-3xl mx-auto space-y-6 pb-10">
        <div className="animate-fade-up text-center space-y-2">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mx-auto">
            <Trophy className="h-8 w-8 text-primary" />
          </div>
          <h1 className="text-3xl font-bold gradient-text">Interview Complete!</h1>
          <p className="text-muted-foreground">{role} • {roundType === "hr" ? "HR" : roundType === "technical" ? "Technical" : "Mixed"} Round • {records.length} questions</p>
        </div>

        {/* Score */}
        <div className="glass-card rounded-2xl p-6 text-center animate-fade-up delay-100">
          <div className="relative w-[140px] h-[140px] mx-auto mb-3">
            <svg width="140" height="140" className="-rotate-90">
              <circle cx="70" cy="70" r="54" fill="none" stroke="currentColor" strokeWidth="10" className="text-muted/20" />
              <circle cx="70" cy="70" r="54" fill="none" stroke={scoreColor} strokeWidth="10"
                strokeDasharray={`${(score / 100) * 2 * Math.PI * 54} ${2 * Math.PI * 54}`} strokeLinecap="round" />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold" style={{ color: scoreColor }}>{score}</span>
              <span className="text-xs text-muted-foreground">/ 100</span>
            </div>
          </div>
          <p className="font-bold text-lg" style={{ color: scoreColor }}>{scoreLabel}</p>
          <div className="grid grid-cols-2 gap-3 mt-4">
            {breakdown.map(b => (
              <div key={b.label} className="space-y-1">
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>{b.label}</span><span>{b.value}/{b.max}</span>
                </div>
                <div className="h-1.5 bg-muted/30 rounded-full overflow-hidden">
                  <div className="h-full rounded-full bg-primary" style={{ width: `${(b.value / b.max) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="min-h-5 text-center text-sm" aria-live="polite">
          {dbSaveState === "saving" && <span className="text-muted-foreground">Saving your session…</span>}
          {dbSaveState === "saved" && <span className="text-emerald-600 dark:text-emerald-400">Session saved to your progress.</span>}
          {dbSaveState === "error" && (
            <span className="text-rose-600 dark:text-rose-400">
              {dbSaveError ?? "Session could not be saved."}{" "}
              <button
                type="button"
                className="font-semibold underline"
                onClick={() => void saveSession(score)}
              >
                Try again
              </button>
            </span>
          )}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 animate-fade-up delay-200">
          <div className="glass-card rounded-2xl p-4 text-center">
            <p className="text-2xl font-bold text-emerald-500">{records.filter(r => !r.skipped && r.answer.trim()).length}</p>
            <p className="text-xs text-muted-foreground mt-1">Answered</p>
          </div>
          <div className="glass-card rounded-2xl p-4 text-center">
            <p className="text-2xl font-bold text-rose-500">{records.filter(r => r.skipped).length}</p>
            <p className="text-xs text-muted-foreground mt-1">Skipped</p>
          </div>
          <div className="glass-card rounded-2xl p-4 text-center">
            <p className="text-2xl font-bold text-primary">
              {Math.round(records.reduce((s, r) => s + r.timeSpent, 0) / 60)}m
            </p>
            <p className="text-xs text-muted-foreground mt-1">Time Spent</p>
          </div>
        </div>

        {/* Improvement suggestions */}
        <div className="glass-card rounded-2xl p-5 animate-fade-up delay-300">
          <h3 className="font-semibold flex items-center gap-2 mb-3">
            <TrendingUp className="h-4 w-4 text-primary" /> Improvement Suggestions
          </h3>
          <div className="space-y-2">
            {records.filter(r => r.skipped).length > 2 && (
              <div className="flex items-start gap-2 text-sm text-foreground/80">
                <AlertCircle className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
                You skipped {records.filter(r => r.skipped).length} questions. Practice answering every question — even briefly.
              </div>
            )}
            {records.filter(r => !r.skipped && r.answer.trim().split(/\s+/).length < 20).length > 0 && (
              <div className="flex items-start gap-2 text-sm text-foreground/80">
                <AlertCircle className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
                Some answers were very short. Elaborate more — aim for 50-100 words per answer.
              </div>
            )}
            {score >= 75 && (
              <div className="flex items-start gap-2 text-sm text-foreground/80">
                <Star className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
                Great performance! Practice more specific technical questions for {role} to sharpen your skills.
              </div>
            )}
            {score < 50 && (
              <div className="flex items-start gap-2 text-sm text-foreground/80">
                <AlertCircle className="h-4 w-4 text-rose-500 mt-0.5 shrink-0" />
                Focus on the HR Interview section to practice common questions and build answer patterns.
              </div>
            )}
            <div className="flex items-start gap-2 text-sm text-foreground/80">
              <Zap className="h-4 w-4 text-primary mt-0.5 shrink-0" />
              Practice mock interviews daily for 2 weeks before placement season for best results.
            </div>
          </div>
        </div>

        {/* Review answers */}
        <div className="glass-card rounded-2xl p-5 animate-fade-up delay-400">
          <h3 className="font-semibold flex items-center gap-2 mb-3">
            <CheckCircle2 className="h-4 w-4 text-emerald-500" /> Your Answers Review
          </h3>
          <div className="space-y-3 max-h-80 overflow-y-auto pr-1">
            {records.map((r, i) => (
              <div key={i} className="rounded-xl border border-border/50 overflow-hidden">
                <div className="flex items-center justify-between p-3 bg-muted/10">
                  <span className="text-xs font-semibold text-muted-foreground">Q{i + 1} · {r.question.type.toUpperCase()}</span>
                  <span className={cn("text-xs font-semibold", r.skipped ? "text-rose-500" : "text-emerald-500")}>
                    {r.skipped ? "Skipped" : `${r.timeSpent}s`}
                  </span>
                </div>
                <div className="p-3 space-y-2">
                  <p className="text-sm font-medium text-foreground">{r.question.question}</p>
                  {r.answer.trim() ? (
                    <p className="text-xs text-muted-foreground bg-background/50 p-2 rounded-lg">{r.answer}</p>
                  ) : (
                    <p className="text-xs text-muted-foreground italic">No answer provided</p>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 animate-fade-up delay-400">
          <Button variant="outline" onClick={restart} className="flex-1 gap-2 rounded-xl">
            <RotateCcw className="h-4 w-4" /> Try Again
          </Button>
          <Button onClick={startInterview} className="flex-1 btn-premium text-white gap-2 rounded-xl">
            <Shuffle className="h-4 w-4" /> New Session
          </Button>
        </div>
      </div>
    </Layout>
  );
}
