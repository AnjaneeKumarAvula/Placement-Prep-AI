import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { QuizEngine } from "@/components/quiz/QuizEngine";
import { javascriptQuestions } from "@/lib/questions/javascript";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Code2, Braces, Layers } from "lucide-react";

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
      color: "text-green-500",
      bg: "bg-green-500/10",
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
      color: "text-red-500",
      bg: "bg-red-500/10",
      questions: javascriptQuestions.filter(q => q.level === "Advanced")
    }
  ];

  if (activeLevel) {
    const levelInfo = levels.find(l => l.id === activeLevel);
    return (
      <Layout>
        <div className="mb-6">
          <Button variant="ghost" onClick={() => setActiveLevel(null)} className="mb-4">
            ← Back to Levels
          </Button>
        </div>
        {levelInfo && (
          <QuizEngine 
            title={`JavaScript - ${levelInfo.title}`}
            category={`JavaScript - ${levelInfo.title}`}
            questions={levelInfo.questions.slice(0, 10)}
          />
        )}
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="flex flex-col gap-6 max-w-5xl mx-auto">
        <div className="bg-secondary p-8 rounded-xl border mb-6 relative overflow-hidden">
            <div className="absolute right-0 top-0 text-[120px] text-primary/5 font-bold font-mono -translate-y-6 translate-x-4">JS</div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground relative z-10">JavaScript Prep</h1>
            <p className="text-muted-foreground mt-2 max-w-2xl relative z-10">
                Master core JavaScript concepts essential for frontend developer interviews. 
                Progress through levels from basic syntax to advanced engine internals.
            </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {levels.map((level) => {
            const Icon = level.icon;
            return (
              <Card key={level.id} className="flex flex-col border-sidebar-border hover:shadow-md transition-shadow">
                <CardHeader>
                  <div className={`h-12 w-12 rounded-lg flex items-center justify-center mb-4 ${level.bg}`}>
                    <Icon className={`h-6 w-6 ${level.color}`} />
                  </div>
                  <CardTitle>{level.title}</CardTitle>
                  <CardDescription>{level.description}</CardDescription>
                </CardHeader>
                <CardContent className="mt-auto pt-4 border-t border-border/50">
                  <div className="flex justify-between items-center mb-4">
                      <span className="text-sm text-muted-foreground">10 Questions per session</span>
                  </div>
                  <Button className="w-full" onClick={() => startQuiz(level.id)}>
                    Start Level
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}
