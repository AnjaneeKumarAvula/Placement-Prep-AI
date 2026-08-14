import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { PomodoroTimer } from "@/components/PomodoroTimer";
import { useStreak } from "@/lib/storage";
import { useProgressData } from "@/lib/useProgressData";
import { useAuth } from "@/lib/AuthContext";
import { quotes } from "@/lib/quotes";
import { useEffect, useState } from "react";
import { aptitudeQuestions } from "@/lib/questions/aptitude";
import {
  BrainCircuit, Code2, TerminalSquare, Trophy, Clock, Target,
  ArrowRight, Users, FileText, LineChart, Sparkles, BookOpen,
  Loader2, Mic2, Building2,
} from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const quickLinks = [
  { href: "/courses", label: "Courses", icon: BookOpen, desc: "7 structured learning paths", color: "text-violet-500" },
  { href: "/aptitude", label: "Aptitude", icon: BrainCircuit, desc: "Quant, Logic & Verbal", color: "text-amber-500" },
  { href: "/javascript", label: "JavaScript", icon: Code2, desc: "Core JS for frontend roles", color: "text-yellow-500" },
  { href: "/technical", label: "Technical", icon: TerminalSquare, desc: "DS, DBMS, OS, Networks", color: "text-emerald-500" },
  { href: "/mock-interview", label: "Mock Interview", icon: Mic2, desc: "Simulate real interviews", color: "text-primary" },
  { href: "/company-prep", label: "Company Prep", icon: Building2, desc: "TCS, Infosys & more", color: "text-sky-500" },
  { href: "/hr-interview", label: "HR Interview", icon: Users, desc: "Behavioral & soft skills", color: "text-rose-500" },
  { href: "/resume", label: "Resume Builder", icon: FileText, desc: "Build your resume", color: "text-blue-500" },
];

const container = { hidden: {}, show: { transition: { staggerChildren: 0.07 } } };
const item = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.35 } } };

export default function Dashboard() {
  const { user } = useAuth();
  const streak = useStreak();
  const [quote, setQuote] = useState("");
  const { summary, quizScores, loading, error, reload } = useProgressData();

  useEffect(() => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  }, []);

  const studyTime = summary
    ? (() => {
        const h = Math.floor(summary.studyMinutes / 60);
        const m = summary.studyMinutes % 60;
        return h > 0 ? `${h}h ${m}m` : `${m}m`;
      })()
    : "0m";

  const recentActivity = [...quizScores]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <Layout>
      <div className="flex flex-col gap-8 pb-10">

        {/* Header */}
        <motion.div
          className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4"
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Welcome back, <span className="gradient-text">{user?.name?.split(" ")[0] ?? "there"} 👋</span>
            </h1>
            <p className="text-muted-foreground mt-1">Ready to ace your upcoming interviews?</p>
          </div>
          {quote && (
            <div className="glass-card rounded-xl px-4 py-3 max-w-sm">
              <div className="flex items-start gap-2">
                <Sparkles className="h-4 w-4 text-accent mt-0.5 flex-shrink-0" />
                <p className="text-sm italic text-muted-foreground font-medium leading-relaxed">"{quote}"</p>
              </div>
            </div>
          )}
        </motion.div>

        {error && (
          <div role="alert" className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-300">
            <span>{error}</span>
            <Button variant="outline" size="sm" onClick={() => void reload()} className="border-rose-500/30">
              Try again
            </Button>
          </div>
        )}

        {/* Stat Cards */}
        <motion.div className="grid gap-4 md:grid-cols-4" variants={container} initial="hidden" animate="show">
          {[
            { label: "Current Streak", value: `${streak} Days`, icon: Trophy, cardClass: "stat-card-accent", iconClass: "text-accent" },
            { label: "Quizzes Done", value: loading ? "…" : (summary?.quizzesTaken ?? 0).toString(), icon: Target, cardClass: "stat-card-primary", iconClass: "text-primary" },
            { label: "Avg Score", value: loading ? "…" : `${summary?.avgQuizScore ?? 0}%`, icon: BrainCircuit, cardClass: "stat-card-primary", iconClass: "text-primary" },
            { label: "Study Time", value: loading ? "…" : studyTime, icon: Clock, cardClass: "stat-card-primary", iconClass: "text-primary" },
          ].map(({ label, value, icon: Icon, cardClass, iconClass }) => (
            <motion.div key={label} variants={item}
              className={cn("glass-card rounded-2xl p-6 flex items-center justify-between", cardClass)}>
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">{label}</p>
                <h3 className="text-3xl font-bold text-foreground">{value}</h3>
              </div>
              <div className={cn("h-12 w-12 rounded-xl flex items-center justify-center bg-background/40", iconClass)}>
                {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : <Icon className="h-6 w-6" />}
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          <div className="md:col-span-2 space-y-6">
            {/* Daily Challenge */}
            <motion.div className="glass-card rounded-2xl p-6"
              initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.4 }}>
              <div className="flex items-center gap-2 mb-1">
                <Target className="h-5 w-5 text-primary" />
                <h2 className="font-semibold text-foreground">Daily Challenge</h2>
              </div>
              <p className="text-sm text-muted-foreground mb-4">One question to keep your skills sharp.</p>
              <div className="p-4 rounded-xl bg-primary/5 border border-primary/10 mb-4">
                <p className="font-medium text-foreground mb-1">
                  {aptitudeQuestions[0]?.question || "Loading daily challenge..."}
                </p>
                <p className="text-xs text-muted-foreground mt-1">Category: {aptitudeQuestions[0]?.category}</p>
              </div>
              <Link href="/aptitude">
                <Button className="btn-premium text-white gap-2">
                  Solve Challenge <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </motion.div>

            {/* Quick Start */}
            <div>
              <h2 className="text-lg font-bold tracking-tight mb-4">Quick Start</h2>
              <motion.div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4" variants={container} initial="hidden" animate="show">
                {quickLinks.map(({ href, label, icon: Icon, desc, color }) => (
                  <motion.div key={href} variants={item}>
                    <Link href={href}>
                      <div className="glass-card rounded-xl p-4 cursor-pointer group h-full">
                        <Icon className={cn("h-6 w-6 mb-3 transition-transform duration-200 group-hover:scale-110", color)} />
                        <p className="font-semibold text-sm text-foreground">{label}</p>
                        <p className="text-xs text-muted-foreground mt-0.5">{desc}</p>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </motion.div>
            </div>
          </div>

          {/* Right column */}
          <div className="space-y-6">
            <motion.div initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.35, duration: 0.4 }}>
              <PomodoroTimer />
            </motion.div>

            <motion.div className="glass-card rounded-2xl p-5"
              initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.45, duration: 0.4 }}>
              <h3 className="font-semibold text-foreground mb-4">Recent Activity</h3>
              {loading ? (
                <div className="flex justify-center py-6">
                  <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
                </div>
              ) : recentActivity.length > 0 ? (
                <div className="space-y-3">
                  {recentActivity.map((record) => {
                    const pct = Math.round((record.score / record.total) * 100);
                    return (
                      <div key={record.id} className="flex justify-between items-center text-sm py-2 border-b border-border/40 last:border-0">
                        <div>
                          <p className="font-medium text-foreground capitalize">{record.courseId}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(record.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <div className={cn("text-sm font-bold px-2 py-0.5 rounded-lg",
                          pct >= 80 ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : pct >= 50 ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                            : "bg-rose-500/10 text-rose-500"
                        )}>
                          {pct}%
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-6">
                  <Target className="h-8 w-8 text-muted-foreground/30 mx-auto mb-2" />
                  <p className="text-sm text-muted-foreground">No activity yet. Start a quiz!</p>
                </div>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
}
