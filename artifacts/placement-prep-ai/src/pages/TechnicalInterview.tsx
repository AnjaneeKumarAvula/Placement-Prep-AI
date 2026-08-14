import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { QuizEngine } from "@/components/quiz/QuizEngine";
import { technicalQuestions } from "@/lib/questions/technical";
import { Button } from "@/components/ui/button";
import { Database, Network, Binary, Cpu } from "lucide-react";
import { motion } from "framer-motion";

export default function TechnicalInterview() {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);

  const startQuiz = (category: string) => {
    setActiveCategory(category);
  };

  const categories = [
    {
      id: "Data Structures",
      title: "Data Structures",
      description: "Arrays, Trees, Graphs, Algorithms.",
      icon: Binary,
      questions: technicalQuestions.filter(q => q.category === "Data Structures" || !q.category)
    },
    {
      id: "DBMS",
      title: "Database Management",
      description: "SQL, Normalization, ACID properties.",
      icon: Database,
      questions: technicalQuestions.filter(q => q.category === "DBMS")
    },
    {
      id: "Operating Systems",
      title: "Operating Systems",
      description: "Scheduling, Deadlocks, Memory Management.",
      icon: Cpu,
      questions: technicalQuestions.filter(q => q.category === "Operating Systems")
    },
    {
      id: "Computer Networks",
      title: "Computer Networks",
      description: "OSI Model, Protocols, IP Addressing.",
      icon: Network,
      questions: technicalQuestions.filter(q => q.category === "Computer Networks")
    }
  ];

  if (activeCategory) {
    const catInfo = categories.find(c => c.id === activeCategory);
    return (
      <Layout>
        <motion.div className="mb-6" initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }}>
          <Button variant="ghost" onClick={() => setActiveCategory(null)} className="mb-4">
            ← Back to Subjects
          </Button>
        </motion.div>
        {catInfo && (
          <QuizEngine 
            title={`Technical - ${catInfo.title}`}
            questions={catInfo.questions.slice(0, 10)}
            courseId="technical"
            topicId={catInfo.id}
          />
        )}
      </Layout>
    );
  }

  return (
    <Layout>
      <motion.div className="flex flex-col gap-6 max-w-5xl mx-auto animate-fade-up">
        <div className="mb-4">
          <h1 className="text-3xl font-bold tracking-tight text-foreground gradient-text inline-block">Technical Interview</h1>
          <p className="text-muted-foreground mt-2 text-lg">Test your Computer Science fundamentals.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {categories.map((cat, i) => {
            const Icon = cat.icon;
            return (
              <motion.div key={cat.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                <div className="glass-card rounded-2xl p-6 flex flex-col h-full group hover:border-primary/40">
                  <div className="flex items-center gap-5 mb-6">
                    <div className="h-16 w-16 rounded-xl bg-primary/10 flex items-center justify-center flex-shrink-0 group-hover:scale-105 transition-transform group-hover:bg-primary/20">
                        <Icon className="h-8 w-8 text-primary" />
                    </div>
                    <div>
                        <h3 className="text-xl font-semibold mb-1">{cat.title}</h3>
                        <p className="text-sm text-muted-foreground">{cat.description}</p>
                    </div>
                  </div>
                  <div className="mt-auto pt-2">
                    <Button className="w-full btn-premium text-white h-12 text-base rounded-xl" onClick={() => startQuiz(cat.id)}>
                      Start 10 Qs Quiz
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
