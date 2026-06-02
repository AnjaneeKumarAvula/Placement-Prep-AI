import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { QuizEngine } from "@/components/quiz/QuizEngine";
import { aptitudeQuestions } from "@/lib/questions/aptitude";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BrainCircuit, Calculator, MessageSquare } from "lucide-react";

export default function AptitudePractice() {
  const [activeQuiz, setActiveQuiz] = useState<string | null>(null);

  const startQuiz = (category: string) => {
    setActiveQuiz(category);
  };

  const categories = [
    {
      id: "Quantitative",
      title: "Quantitative Aptitude",
      description: "Numbers, percentages, time & work, averages.",
      icon: Calculator,
      questions: aptitudeQuestions.filter(q => q.category === "Quantitative" || !q.category)
    },
    {
      id: "Logical",
      title: "Logical Reasoning",
      description: "Syllogisms, blood relations, series completion.",
      icon: BrainCircuit,
      questions: aptitudeQuestions.filter(q => q.category === "Logical")
    },
    {
      id: "Verbal",
      title: "Verbal Ability",
      description: "Reading comprehension, grammar, vocabulary.",
      icon: MessageSquare,
      questions: aptitudeQuestions.filter(q => q.category === "Verbal")
    }
  ];

  if (activeQuiz) {
    const categoryInfo = categories.find(c => c.id === activeQuiz);
    return (
      <Layout>
        <div className="mb-6">
          <Button variant="ghost" onClick={() => setActiveQuiz(null)} className="mb-4">
            ← Back to Categories
          </Button>
        </div>
        {categoryInfo && (
          <QuizEngine 
            title={`${categoryInfo.title} Practice`}
            category={`Aptitude - ${categoryInfo.title}`}
            questions={categoryInfo.questions.slice(0, 10)} // Take 10 questions for a session
            onComplete={() => {}}
          />
        )}
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="flex flex-col gap-6 max-w-5xl mx-auto">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Aptitude Practice</h1>
          <p className="text-muted-foreground mt-2">Master the initial screening rounds with targeted practice.</p>
        </div>

        <Tabs defaultValue="all" className="w-full mt-4">
          <TabsList className="w-full max-w-md grid grid-cols-4">
            <TabsTrigger value="all">All</TabsTrigger>
            <TabsTrigger value="quant">Quant</TabsTrigger>
            <TabsTrigger value="logic">Logic</TabsTrigger>
            <TabsTrigger value="verbal">Verbal</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all" className="mt-6">
            <div className="grid gap-6 md:grid-cols-3">
              {categories.map((cat) => {
                const Icon = cat.icon;
                return (
                  <Card key={cat.id} className="flex flex-col border-sidebar-border hover:border-primary/50 transition-colors">
                    <CardHeader>
                      <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                        <Icon className="h-6 w-6 text-primary" />
                      </div>
                      <CardTitle>{cat.title}</CardTitle>
                      <CardDescription>{cat.description}</CardDescription>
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
          </TabsContent>
          
          <TabsContent value="quant" className="mt-6">
             <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {categories.filter(c => c.id === 'Quantitative').map((cat) => {
                    const Icon = cat.icon;
                    return (
                    <Card key={cat.id} className="flex flex-col border-sidebar-border hover:border-primary/50 transition-colors">
                        <CardHeader>
                        <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                            <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <CardTitle>{cat.title}</CardTitle>
                        <CardDescription>{cat.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="mt-auto pt-4">
                        <Button className="w-full" onClick={() => startQuiz(cat.id)}>
                            Start Practice
                        </Button>
                        </CardContent>
                    </Card>
                    );
                })}
             </div>
          </TabsContent>
          
          <TabsContent value="logic" className="mt-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {categories.filter(c => c.id === 'Logical').map((cat) => {
                    const Icon = cat.icon;
                    return (
                    <Card key={cat.id} className="flex flex-col border-sidebar-border hover:border-primary/50 transition-colors">
                        <CardHeader>
                        <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                            <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <CardTitle>{cat.title}</CardTitle>
                        <CardDescription>{cat.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="mt-auto pt-4">
                        <Button className="w-full" onClick={() => startQuiz(cat.id)}>
                            Start Practice
                        </Button>
                        </CardContent>
                    </Card>
                    );
                })}
             </div>
          </TabsContent>
          
          <TabsContent value="verbal" className="mt-6">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                {categories.filter(c => c.id === 'Verbal').map((cat) => {
                    const Icon = cat.icon;
                    return (
                    <Card key={cat.id} className="flex flex-col border-sidebar-border hover:border-primary/50 transition-colors">
                        <CardHeader>
                        <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                            <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <CardTitle>{cat.title}</CardTitle>
                        <CardDescription>{cat.description}</CardDescription>
                        </CardHeader>
                        <CardContent className="mt-auto pt-4">
                        <Button className="w-full" onClick={() => startQuiz(cat.id)}>
                            Start Practice
                        </Button>
                        </CardContent>
                    </Card>
                    );
                })}
             </div>
          </TabsContent>
        </Tabs>
      </div>
    </Layout>
  );
}
