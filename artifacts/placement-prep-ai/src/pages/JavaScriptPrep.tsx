import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { QuizEngine } from "@/components/quiz/QuizEngine";
import { javascriptQuestions } from "@/lib/questions/javascript";
import { Button } from "@/components/ui/button";
import { Code2, Braces, Layers } from "lucide-react";
import { motion } from "framer-motion";

export default function JavaScriptPrep() {
  const [activeLevel, setActiveLevel] = useState<string | null>(null);

  const startQuiz = (level: string) => {
    setActiveLevel(level);
  };

  const levels = [
    {
      id: "Beginner",
      title: "Beginner Level",
      description: "Variables, scope, data types, DOM basics.",
      icon: Code2,
      color: "text-emerald-500",
      bg: "bg-emerald-500/10",
      questions: javascriptQuestions.filter(q => q.level === "Beginner" || !q.level)
    },
    {
      id: "Intermediate",
      title: "Intermediate Level",
      description: "Promises, async/await, closures, array methods.",
      icon: Braces,
      color: "text-amber-500",
      bg: "bg-amber-500/10",
      questions: javascriptQuestions.filter(q => q.level === "Intermediate")
    },
    {
      id: "Advanced",
      title: "Advanced Level",
      description: "Event loop, design patterns, memory management.",
      icon: Layers,
      color: "text-rose-500",
      bg: "bg-rose-500/10",
      questions: javascriptQuestions.filter(q => q.level === "Advanced")
    }
  ];

  if (activeLevel) {
    const levelInfo = levels.find(l => l.id === activeLevel);
    return (
      <Layout>
        <motion.div className="mb-6" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}>
          <Button variant="ghost" onClick={() => setActiveLevel(null)} className="mb-4">
            ← Back to Levels
          </Button>
        </motion.div>
        {levelInfo && (
          <QuizEngine 
            title={`JavaScript - ${levelInfo.title}`}
            questions={levelInfo.questions.slice(0, 10)}
            courseId="javascript"
            topicId={levelInfo.id}
          />
        )}
      </Layout>
    );
  }

  return (
    <Layout>
      <motion.div className="flex flex-col gap-6 max-w-5xl mx-auto animate-fade-up">
        <div className="glass-card p-8 rounded-2xl mb-6 relative overflow-hidden">
            <div className="absolute right-0 top-0 text-[160px] text-primary/5 font-bold font-mono -translate-y-12 translate-x-12 select-none">JS</div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground relative z-10 gradient-text">JavaScript Prep</h1>
            <p className="text-muted-foreground mt-3 max-w-2xl relative z-10 text-lg">
                Master core JavaScript concepts essential for frontend developer interviews. 
                Progress through levels from basic syntax to advanced engine internals.
            </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {levels.map((level, i) => {
            const Icon = level.icon;
            return (
              <motion.div key={level.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <div className="glass-card rounded-2xl p-6 flex flex-col h-full group">
                  <div className="mb-4">
                    <div className={`h-14 w-14 rounded-xl flex items-center justify-center mb-5 group-hover:scale-110 transition-transform ${level.bg}`}>
                      <Icon className={`h-7 w-7 ${level.color}`} />
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{level.title}</h3>
                    <p className="text-sm text-muted-foreground">{level.description}</p>
                  </div>
                  <div className="mt-auto pt-6 border-t border-border/50">
                    <div className="flex justify-between items-center mb-5">
                        <span className="text-sm font-medium text-muted-foreground bg-muted/50 px-3 py-1 rounded-full">10 Qs per session</span>
                    </div>
                    <Button className="w-full btn-premium text-white" onClick={() => startQuiz(level.id)}>
                      Start Level
                    </Button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </motion.div>
    </Layout>
  );
}
