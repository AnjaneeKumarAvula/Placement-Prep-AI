import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { hrQuestions } from "@/lib/questions/hr";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useHrAnswers } from "@/lib/storage";
import { ChevronLeft, ChevronRight, CheckCircle2, Save, Lightbulb } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export default function HRInterview() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useHrAnswers();
  const [currentDraft, setCurrentDraft] = useState(answers[hrQuestions[currentIndex]?.id] || "");
  const [showHint, setShowHint] = useState(false);
  const { toast } = useToast();

  const question = hrQuestions[currentIndex];

  if (!question) return <Layout><div>Loading...</div></Layout>;

  const handleSave = () => {
    setAnswers(prev => ({ ...prev, [question.id]: currentDraft }));
    toast({
      title: "Answer saved",
      description: "Your draft has been saved to local storage.",
    });
  };

  const handleNext = () => {
    if (currentIndex < hrQuestions.length - 1) {
      handleSave();
      setCurrentIndex(prev => prev + 1);
      setCurrentDraft(answers[hrQuestions[currentIndex + 1]?.id] || "");
      setShowHint(false);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      handleSave();
      setCurrentIndex(prev => prev - 1);
      setCurrentDraft(answers[hrQuestions[currentIndex - 1]?.id] || "");
      setShowHint(false);
    }
  };

  const isAnswered = !!answers[question.id];

  return (
    <Layout>
      <motion.div className="flex flex-col gap-6 max-w-5xl mx-auto animate-fade-up">
        <div className="flex justify-between items-end mb-2">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">HR Interview Prep</h1>
            <p className="text-muted-foreground mt-2">Draft and refine answers to common behavioral questions.</p>
          </div>
          <div className="text-sm font-bold text-primary bg-primary/10 px-4 py-1.5 rounded-full border border-primary/20">
            {currentIndex + 1} / {hrQuestions.length}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-6">
            <div className="glass-card rounded-2xl overflow-hidden flex flex-col">
              <div className="p-6 border-b border-border/50 bg-muted/10">
                <div className="flex justify-between items-start gap-4">
                  <h2 className="text-xl font-semibold leading-relaxed text-foreground">{question.question}</h2>
                  {isAnswered && <CheckCircle2 className="h-6 w-6 text-emerald-500 flex-shrink-0 mt-1 drop-shadow-sm" />}
                </div>
              </div>
              <div className="p-6">
                <Textarea 
                  value={currentDraft}
                  onChange={(e) => setCurrentDraft(e.target.value)}
                  placeholder="Draft your answer here. Use the STAR method (Situation, Task, Action, Result) for behavioral questions."
                  className="min-h-[250px] resize-none text-base p-5 bg-background/50 border-border/50 focus-visible:ring-primary/30 rounded-xl"
                />
                
                <div className="flex justify-between items-center mt-6">
                  <Button variant="outline" onClick={handlePrev} disabled={currentIndex === 0} className="rounded-xl">
                    <ChevronLeft className="mr-2 h-4 w-4" /> Previous
                  </Button>
                  
                  <Button onClick={handleSave} variant="secondary" className="gap-2 rounded-xl bg-secondary hover:bg-secondary/80">
                    <Save className="h-4 w-4" /> Save Draft
                  </Button>

                  <Button onClick={handleNext} disabled={currentIndex === hrQuestions.length - 1} className="rounded-xl btn-premium text-white">
                    Next <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {showHint && (
              <motion.div 
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="glass-card rounded-2xl p-6 border-primary/20 bg-primary/5"
              >
                <h3 className="text-lg font-semibold flex items-center text-primary mb-4">
                  <Lightbulb className="mr-2 h-5 w-5" /> Sample Answer
                </h3>
                <p className="text-muted-foreground whitespace-pre-wrap leading-relaxed">{question.sampleAnswer}</p>
              </motion.div>
            )}
          </div>

          <div className="space-y-6">
            <div className="glass-card rounded-2xl p-6">
              <Button 
                variant="outline" 
                className="w-full justify-start text-primary border-primary/30 hover:bg-primary/10 rounded-xl h-12"
                onClick={() => setShowHint(!showHint)}
              >
                <Lightbulb className="mr-3 h-5 w-5" />
                {showHint ? "Hide Sample Answer" : "Show Sample Answer"}
              </Button>
            </div>

            <div className="glass-card rounded-2xl overflow-hidden flex flex-col max-h-[600px]">
              <div className="p-5 border-b border-border/50 bg-muted/10">
                <h3 className="text-lg font-semibold">Question List</h3>
                <p className="text-sm text-muted-foreground mt-1">Jump to specific questions</p>
              </div>
              <div className="p-0 overflow-y-auto flex-1">
                <div className="divide-y border-t-0">
                  {hrQuestions.map((q, idx) => (
                    <button
                      key={q.id}
                      onClick={() => {
                        handleSave();
                        setCurrentIndex(idx);
                        setCurrentDraft(answers[q.id] || "");
                        setShowHint(false);
                      }}
                      className={cn(
                        "w-full text-left p-4 hover:bg-secondary/50 transition-colors flex items-start gap-3 text-sm",
                        currentIndex === idx ? "bg-primary/5 border-l-4 border-l-primary" : "border-l-4 border-l-transparent"
                      )}
                    >
                      <span className={cn("w-5 flex-shrink-0 font-medium", currentIndex === idx ? "text-primary" : "text-muted-foreground")}>{idx + 1}.</span>
                      <span className="line-clamp-2 leading-tight flex-1">{q.question}</span>
                      {answers[q.id] && <CheckCircle2 className="h-4 w-4 text-emerald-500 flex-shrink-0 ml-auto mt-0.5" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </Layout>
  );
}
