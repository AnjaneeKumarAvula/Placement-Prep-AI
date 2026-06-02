import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { hrQuestions } from "@/lib/questions/hr";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useHrAnswers } from "@/lib/storage";
import { ChevronLeft, ChevronRight, CheckCircle2, Save, Lightbulb } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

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
      <div className="flex flex-col gap-6 max-w-4xl mx-auto">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">HR Interview Prep</h1>
            <p className="text-muted-foreground mt-2">Draft and refine answers to common behavioral questions.</p>
          </div>
          <div className="text-sm font-medium text-muted-foreground bg-secondary px-3 py-1 rounded-full">
            {currentIndex + 1} / {hrQuestions.length}
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <Card className="border-sidebar-border">
              <CardHeader className="pb-4 border-b">
                <div className="flex justify-between items-start gap-4">
                  <CardTitle className="text-xl leading-relaxed">{question.question}</CardTitle>
                  {isAnswered && <CheckCircle2 className="h-5 w-5 text-green-500 flex-shrink-0 mt-1" />}
                </div>
              </CardHeader>
              <CardContent className="pt-6">
                <Textarea 
                  value={currentDraft}
                  onChange={(e) => setCurrentDraft(e.target.value)}
                  placeholder="Draft your answer here. Use the STAR method (Situation, Task, Action, Result) for behavioral questions."
                  className="min-h-[250px] resize-none text-base p-4"
                />
                
                <div className="flex justify-between items-center mt-6">
                  <Button variant="outline" onClick={handlePrev} disabled={currentIndex === 0}>
                    <ChevronLeft className="mr-2 h-4 w-4" /> Previous
                  </Button>
                  
                  <Button onClick={handleSave} variant="secondary" className="gap-2">
                    <Save className="h-4 w-4" /> Save Draft
                  </Button>

                  <Button onClick={handleNext} disabled={currentIndex === hrQuestions.length - 1}>
                    Next <ChevronRight className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>

            {showHint && (
              <Card className="bg-primary/5 border-primary/20">
                <CardHeader>
                  <CardTitle className="text-lg flex items-center text-primary">
                    <Lightbulb className="mr-2 h-5 w-5" /> Sample Answer
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground whitespace-pre-wrap">{question.sampleAnswer}</p>
                </CardContent>
              </Card>
            )}
          </div>

          <div className="space-y-6">
            <Card>
              <CardContent className="p-6">
                <Button 
                  variant="outline" 
                  className="w-full justify-start text-primary border-primary/20 hover:bg-primary/10"
                  onClick={() => setShowHint(!showHint)}
                >
                  <Lightbulb className="mr-2 h-4 w-4" />
                  {showHint ? "Hide Sample Answer" : "Show Sample Answer"}
                </Button>
              </CardContent>
            </Card>

            <Card className="border-sidebar-border">
              <CardHeader>
                <CardTitle className="text-lg">Question List</CardTitle>
                <CardDescription>Jump to specific questions</CardDescription>
              </CardHeader>
              <CardContent className="p-0 max-h-[400px] overflow-y-auto">
                <div className="divide-y border-t">
                  {hrQuestions.map((q, idx) => (
                    <button
                      key={q.id}
                      onClick={() => {
                        handleSave();
                        setCurrentIndex(idx);
                        setCurrentDraft(answers[q.id] || "");
                        setShowHint(false);
                      }}
                      className={`w-full text-left p-4 hover:bg-secondary/50 transition-colors flex items-start gap-3 text-sm ${
                        currentIndex === idx ? "bg-secondary border-l-4 border-l-primary" : "border-l-4 border-l-transparent"
                      }`}
                    >
                      <span className="text-muted-foreground w-4 flex-shrink-0">{idx + 1}.</span>
                      <span className="line-clamp-2 leading-tight">{q.question}</span>
                      {answers[q.id] && <CheckCircle2 className="h-4 w-4 text-green-500 flex-shrink-0 ml-auto" />}
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
