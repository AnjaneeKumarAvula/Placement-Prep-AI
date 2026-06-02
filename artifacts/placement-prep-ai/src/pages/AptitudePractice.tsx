import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { QuizEngine } from "@/components/quiz/QuizEngine";
import { aptitudeQuestions } from "@/lib/questions/aptitude";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { BrainCircuit, Calculator, MessageSquare } from "lucide-react";
import { motion } from "framer-motion";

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
        <motion.div 
          className="mb-6"
          initial={{ opacity: 0, x: -16 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <Button variant="ghost" onClick={() => setActiveQuiz(null)} className="mb-4">
            ← Back to Categories
          </Button>
        </motion.div>
        {categoryInfo && (
          <QuizEngine 
            title={`${categoryInfo.title} Practice`}
            category={`Aptitude - ${categoryInfo.title}`}
            questions={categoryInfo.questions.slice(0, 10)}
            onComplete={() => {}}
          />
        )}
      </Layout>
    );
  }

  return (
    <Layout>
      <motion.div 
        className="flex flex-col gap-6 max-w-5xl mx-auto animate-fade-up"
      >
        <motion.div 
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Aptitude Practice</h1>
          <p className="text-muted-foreground mt-2">Master the initial screening rounds with targeted practice.</p>
        </motion.div>

        <Tabs defaultValue="all" className="w-full mt-4">
          <TabsList className="w-full max-w-md grid grid-cols-4 bg-muted/50 p-1 rounded-xl">
            <TabsTrigger value="all" className="rounded-lg">All</TabsTrigger>
            <TabsTrigger value="quant" className="rounded-lg">Quant</TabsTrigger>
            <TabsTrigger value="logic" className="rounded-lg">Logic</TabsTrigger>
            <TabsTrigger value="verbal" className="rounded-lg">Verbal</TabsTrigger>
          </TabsList>
          
          <TabsContent value="all" className="mt-6">
            <div className="grid gap-6 md:grid-cols-3">
              {categories.map((cat, i) => {
                const Icon = cat.icon;
                return (
                  <motion.div key={cat.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
                    <div className="glass-card rounded-2xl p-6 flex flex-col h-full group">
                      <div className="mb-4">
                        <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                          <Icon className="h-6 w-6 text-primary" />
                        </div>
                        <h3 className="text-xl font-semibold mb-2">{cat.title}</h3>
                        <p className="text-sm text-muted-foreground">{cat.description}</p>
                      </div>
                      <div className="mt-auto pt-6">
                        <Button className="w-full btn-premium text-white" onClick={() => startQuiz(cat.id)}>
                          Start 10 Qs Quiz
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </TabsContent>

          {['quant', 'logic', 'verbal'].map(tabValue => {
            const filterId = tabValue === 'quant' ? 'Quantitative' : tabValue === 'logic' ? 'Logical' : 'Verbal';
            return (
              <TabsContent key={tabValue} value={tabValue} className="mt-6">
                 <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                    {categories.filter(c => c.id === filterId).map((cat) => {
                        const Icon = cat.icon;
                        return (
                        <div key={cat.id} className="glass-card rounded-2xl p-6 flex flex-col h-full group">
                            <div className="mb-4">
                              <div className="h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                                <Icon className="h-6 w-6 text-primary" />
                              </div>
                              <h3 className="text-xl font-semibold mb-2">{cat.title}</h3>
                              <p className="text-sm text-muted-foreground">{cat.description}</p>
                            </div>
                            <div className="mt-auto pt-6">
                              <Button className="w-full btn-premium text-white" onClick={() => startQuiz(cat.id)}>
                                Start Practice
                              </Button>
                            </div>
                        </div>
                        );
                    })}
                 </div>
              </TabsContent>
            )
          })}
        </Tabs>
      </motion.div>
    </Layout>
  );
}
