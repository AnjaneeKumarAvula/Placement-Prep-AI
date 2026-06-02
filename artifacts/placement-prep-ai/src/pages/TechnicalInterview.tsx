import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { QuizEngine } from "@/components/quiz/QuizEngine";
import { technicalQuestions } from "@/lib/questions/technical";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Database, Network, Binary, Cpu } from "lucide-react";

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
        <div className="mb-6">
          <Button variant="ghost" onClick={() => setActiveCategory(null)} className="mb-4">
            ← Back to Subjects
          </Button>
        </div>
        {catInfo && (
          <QuizEngine 
            title={`Technical - ${catInfo.title}`}
            category={`Technical - ${catInfo.title}`}
            questions={catInfo.questions.slice(0, 10)}
          />
        )}
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="flex flex-col gap-6 max-w-5xl mx-auto">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Technical Interview</h1>
          <p className="text-muted-foreground mt-2">Test your Computer Science fundamentals.</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <Card key={cat.id} className="flex flex-col border-sidebar-border hover:border-primary/50 transition-colors">
                <CardHeader>
                  <div className="flex items-center gap-4 mb-2">
                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                        <CardTitle className="text-xl">{cat.title}</CardTitle>
                        <CardDescription>{cat.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="mt-auto pt-4">
                  <Button className="w-full" onClick={() => startQuiz(cat.id)}>
                    Start 10 Qs Quiz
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
