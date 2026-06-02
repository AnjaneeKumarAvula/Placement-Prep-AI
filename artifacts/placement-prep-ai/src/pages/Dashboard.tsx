import { Layout } from "@/components/layout/Layout";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { PomodoroTimer } from "@/components/PomodoroTimer";
import { useQuizHistory, useStudyTime, useStreak } from "@/lib/storage";
import { quotes } from "@/lib/quotes";
import { useEffect, useState, useMemo } from "react";
import { aptitudeQuestions } from "@/lib/questions/aptitude";
import { BrainCircuit, Code2, TerminalSquare, Trophy, Clock, Target, ArrowRight, Users, FileText, LineChart, Sparkles } from "lucide-react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const quickLinks = [
  { href: "/aptitude", label: "Aptitude", icon: BrainCircuit, desc: "Quant, Logic & Verbal reasoning", color: "text-violet-500" },
  { href: "/javascript", label: "JavaScript", icon: Code2, desc: "Core JS for frontend roles", color: "text-yellow-500" },
  { href: "/technical", label: "Technical", icon: TerminalSquare, desc: "DS, DBMS, OS, Networks", color: "text-emerald-500" },
  { href: "/hr-interview", label: "HR Interview", icon: Users, desc: "Behavioral & soft skills", color: "text-rose-500" },
  { href: "/resume", label: "Resume Builder", icon: FileText, desc: "Build your placement resume", color: "text-blue-500" },
  { href: "/analytics", label: "Analytics", icon: LineChart, desc: "Track your progress", color: "text-orange-500" },
];

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } }
};
const item = {
  hidden: { opacity: 0, y: 16 },
  show:  { opacity: 1, y: 0, transition: { duration: 0.35 } }
};

export default function Dashboard() {
  const [quizHistory] = useQuizHistory();
  const [studyTime] = useStudyTime();
  const streak = useStreak();
  const [quote, setQuote] = useState("");

  useEffect(() => {
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  }, []);

  const stats = useMemo(() => {
    const totalQuizzes = quizHistory.length;
    const avgScore = totalQuizzes > 0 
      ? Math.round(quizHistory.reduce((acc, curr) => acc + (curr.score / curr.total), 0) / totalQuizzes * 100) 
      : 0;
    const hours = Math.floor(studyTime / 3600);
    const minutes = Math.floor((studyTime % 3600) / 60);
    const formattedTime = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;
    return { totalQuizzes, avgScore, formattedTime };
  }, [quizHistory, studyTime]);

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
              Welcome back <span className="gradient-text">— let's prep.</span>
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

        {/* Stat Cards */}
        <motion.div
          className="grid gap-4 md:grid-cols-4"
          variants={container}
          initial="hidden"
          animate="show"
        >
          {[
            { label: "Current Streak", value: `${streak} Days`, icon: Trophy, cardClass: "stat-card-accent", iconClass: "text-accent" },
            { label: "Quizzes Done", value: stats.totalQuizzes.toString(), icon: Target, cardClass: "stat-card-primary", iconClass: "text-primary" },
            { label: "Avg Score", value: `${stats.avgScore}%`, icon: BrainCircuit, cardClass: "stat-card-primary", iconClass: "text-primary" },
            { label: "Study Time", value: stats.formattedTime, icon: Clock, cardClass: "stat-card-primary", iconClass: "text-primary" },
          ].map(({ label, value, icon: Icon, cardClass, iconClass }) => (
            <motion.div
              key={label}
              variants={item}
              className={cn("glass-card rounded-2xl p-6 flex items-center justify-between", cardClass)}
            >
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">{label}</p>
                <h3 className="text-3xl font-bold text-foreground">{value}</h3>
              </div>
              <div className={cn("h-12 w-12 rounded-xl flex items-center justify-center bg-background/40", iconClass)}>
                <Icon className="h-6 w-6" />
              </div>
            </motion.div>
          ))}
        </motion.div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Daily Challenge + Quick Links */}
          <div className="md:col-span-2 space-y-6">
            <motion.div
              className="glass-card rounded-2xl p-6"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.4 }}
            >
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

            <div>
              <h2 className="text-lg font-bold tracking-tight mb-4">Quick Start</h2>
              <motion.div
                className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3"
                variants={container}
                initial="hidden"
                animate="show"
              >
                {quickLinks.map(({ href, label, icon: Icon, desc, color }) => (
                  <motion.div key={href} variants={item}>
                    <Link href={href}>
                      <div className="glass-card rounded-xl p-4 cursor-pointer group">
                        <Icon className={cn("h-7 w-7 mb-3 transition-transform duration-200 group-hover:scale-110", color)} />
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
            <motion.div
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35, duration: 0.4 }}
            >
              <PomodoroTimer />
            </motion.div>

            <motion.div
              className="glass-card rounded-2xl p-5"
              initial={{ opacity: 0, x: 16 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.45, duration: 0.4 }}
            >
              <h3 className="font-semibold text-foreground mb-4">Recent Activity</h3>
              {quizHistory.length > 0 ? (
                <div className="space-y-3">
                  {quizHistory.slice(-5).reverse().map((record, i) => (
                    <div key={i} className="flex justify-between items-center text-sm py-2 border-b border-border/40 last:border-0 last:pb-0">
                      <div>
                        <p className="font-medium text-foreground">{record.category}</p>
                        <p className="text-xs text-muted-foreground">
                          {new Date(record.date).toLocaleDateString()}
                        </p>
                      </div>
                      <div className={cn(
                        "text-sm font-bold px-2 py-0.5 rounded-lg",
                        (record.score / record.total) >= 0.8 
                          ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                          : (record.score / record.total) >= 0.5
                          ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                          : "bg-rose-500/10 text-rose-500"
                      )}>
                        {Math.round((record.score / record.total) * 100)}%
                      </div>
                    </div>
                  ))}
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
