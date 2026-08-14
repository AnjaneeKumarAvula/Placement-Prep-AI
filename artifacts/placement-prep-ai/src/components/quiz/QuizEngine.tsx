import { useCallback, useState } from "react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, XCircle, ArrowRight, RotateCcw, BrainCircuit } from "lucide-react";
import { apiSaveQuizScore } from "@/lib/progressApi";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export type Question = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  category?: string;
};

type QuizEngineProps = {
  title: string;
  questions: Question[];
  courseId: string;
  topicId: string;
};

type SaveState = "idle" | "saving" | "saved" | "error";

export function QuizEngine({ title, questions, courseId, topicId }: QuizEngineProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [saveState, setSaveState] = useState<SaveState>("idle");

  const currentQuestion = questions[currentIndex];

  const saveScore = useCallback(async (finalScore: number) => {
    setSaveState("saving");
    try {
      await apiSaveQuizScore(courseId, topicId, finalScore, questions.length);
      setSaveState("saved");
    } catch {
      setSaveState("error");
    }
  }, [courseId, topicId, questions.length]);
  
  if (!currentQuestion) {
    return <div>No questions available.</div>;
  }

  const handleSelect = (index: number) => {
    if (!isSubmitted) {
      setSelectedAnswer(index);
    }
  };

  const handleSubmit = () => {
    if (selectedAnswer === null) return;
    
    setIsSubmitted(true);
    if (selectedAnswer === currentQuestion.correctIndex) {
      setScore(prev => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setIsSubmitted(false);
    } else {
      handleFinish();
    }
  };

  const handleFinish = () => {
    const finalScore = score + (selectedAnswer === currentQuestion.correctIndex ? 1 : 0);
    setScore(finalScore);
    setIsFinished(true);
    void saveScore(finalScore);
  };

  const resetQuiz = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setIsSubmitted(false);
    setScore(0);
    setIsFinished(false);
    setSaveState("idle");
  };

  if (isFinished) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <div className="glass-card rounded-2xl w-full max-w-3xl mx-auto overflow-hidden animate-fade-in">
        <div className="text-center p-8 border-b border-border/50 bg-muted/10">
          <h2 className="text-2xl font-bold">Quiz Completed!</h2>
        </div>
        <div className="flex flex-col items-center py-12 p-8">
          <div className="relative w-48 h-48 flex items-center justify-center rounded-full border-[10px] border-muted mb-8 shadow-inner">
             <motion.div 
              className="absolute inset-0 rounded-full border-[10px] border-primary" 
              initial={{ clipPath: `polygon(0 0, 100% 0, 100% 0%, 0 0%)` }}
              animate={{ clipPath: `polygon(0 0, 100% 0, 100% ${percentage}%, 0 ${percentage}%)`}} 
              transition={{ duration: 1, ease: "easeOut" }}
             />
            <div className="text-center">
              <div className="text-5xl font-bold tracking-tighter">{score}/{questions.length}</div>
              <div className="text-base text-muted-foreground font-medium mt-1">{percentage}%</div>
            </div>
          </div>
          
          <p className="text-xl font-medium mb-10 text-center max-w-md leading-relaxed text-foreground">
            {percentage >= 80 ? "Excellent work! You've mastered this topic." 
             : percentage >= 60 ? "Good effort. Review the concepts you missed." 
             : "Keep practicing. Focus on understanding the core concepts."}
          </p>

          <div className="mb-8 min-h-5 text-center text-sm" aria-live="polite">
            {saveState === "saving" && <span className="text-muted-foreground">Saving your score…</span>}
            {saveState === "saved" && <span className="text-emerald-600 dark:text-emerald-400">Score saved to your progress.</span>}
            {saveState === "error" && (
              <span className="text-rose-600 dark:text-rose-400">
                Score could not be saved.{" "}
                <button type="button" className="font-semibold underline" onClick={() => void saveScore(score)}>
                  Try again
                </button>
              </span>
            )}
          </div>
          
          <div className="flex gap-4">
            <Button onClick={resetQuiz} variant="outline" className="rounded-xl h-12 px-6" data-testid="button-retry-quiz">
              <RotateCcw className="mr-2 h-4 w-4" /> Retry Quiz
            </Button>
          </div>
        </div>
      </div>
    );
  }

  const progress = ((currentIndex) / questions.length) * 100;

  return (
    <div className="glass-card rounded-2xl w-full max-w-3xl mx-auto overflow-hidden animate-fade-in flex flex-col">
      <div className="p-6 border-b border-border/50 bg-muted/10">
        <div className="flex justify-between items-center mb-5">
          <span className="text-base font-semibold text-foreground">{title}</span>
          <span className="text-sm font-bold bg-primary/10 text-primary border border-primary/20 px-3 py-1.5 rounded-full">
            {currentIndex + 1} / {questions.length}
          </span>
        </div>
        <Progress value={progress} className="h-2.5 rounded-full bg-primary/10" />
      </div>
      
      <div className="p-8">
        <motion.h3 
          key={currentIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-xl font-semibold mb-8 text-foreground leading-relaxed"
        >
          {currentQuestion.question}
        </motion.h3>
        
        <div className="space-y-4">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedAnswer === idx;
            const isCorrect = idx === currentQuestion.correctIndex;
            
            let btnClass = "w-full justify-start text-left h-auto py-4 px-6 border hover:bg-secondary/50 transition-all duration-200 rounded-xl hover:scale-[1.01]";
            
            if (isSubmitted) {
              if (isCorrect) {
                btnClass = "w-full justify-start text-left h-auto py-4 px-6 border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 rounded-xl";
              } else if (isSelected && !isCorrect) {
                btnClass = "w-full justify-start text-left h-auto py-4 px-6 border-rose-500/30 bg-rose-500/10 text-rose-600 rounded-xl";
              } else {
                btnClass = "w-full justify-start text-left h-auto py-4 px-6 border-muted bg-transparent opacity-40 rounded-xl pointer-events-none";
              }
            } else if (isSelected) {
              btnClass = "w-full justify-start text-left h-auto py-4 px-6 border-primary bg-primary/5 text-primary rounded-xl scale-[1.01] shadow-sm";
            }
            
            return (
              <motion.div key={idx} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: idx * 0.05 }}>
                <Button
                  variant="outline"
                  className={cn(btnClass, "whitespace-normal")}
                  onClick={() => handleSelect(idx)}
                  disabled={isSubmitted}
                  data-testid={`button-option-${idx}`}
                >
                  <div className="flex items-center w-full">
                    <span className={cn(
                      "mr-4 w-7 h-7 flex items-center justify-center rounded-lg border text-sm font-semibold flex-shrink-0 transition-colors",
                      isSelected && !isSubmitted ? "bg-primary text-white border-primary" : "bg-background",
                      isSubmitted && isCorrect ? "bg-emerald-500 text-white border-emerald-500" : "",
                      isSubmitted && isSelected && !isCorrect ? "bg-rose-500 text-white border-rose-500" : ""
                    )}>
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="flex-1 font-medium">{option}</span>
                    
                    {isSubmitted && isCorrect && <CheckCircle2 className="h-6 w-6 text-emerald-500 ml-3 flex-shrink-0" />}
                    {isSubmitted && isSelected && !isCorrect && <XCircle className="h-6 w-6 text-rose-500 ml-3 flex-shrink-0" />}
                  </div>
                </Button>
              </motion.div>
            );
          })}
        </div>

        {isSubmitted && (
          <motion.div 
            initial={{ opacity: 0, y: 10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            className="mt-8 p-5 rounded-xl bg-primary/5 border border-primary/20"
          >
            <h4 className="font-semibold text-base mb-2 text-primary flex items-center">
              <BrainCircuit className="w-5 h-5 mr-2" />
              Explanation
            </h4>
            <p className="text-sm text-foreground leading-relaxed font-medium">{currentQuestion.explanation}</p>
          </motion.div>
        )}
      </div>
      
      <div className="flex justify-end p-6 border-t border-border/50 bg-muted/10 mt-auto">
        {!isSubmitted ? (
          <Button 
            onClick={handleSubmit} 
            disabled={selectedAnswer === null}
            className="w-full sm:w-auto h-12 px-8 rounded-xl font-semibold btn-premium text-white"
            data-testid="button-submit-answer"
          >
            Submit Answer
          </Button>
        ) : (
          <Button 
            onClick={handleNext}
            className="w-full sm:w-auto h-12 px-8 rounded-xl font-semibold btn-premium text-white"
            data-testid="button-next-question"
          >
            {currentIndex < questions.length - 1 ? "Next Question" : "Finish Quiz"}
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        )}
      </div>
    </div>
  );
}
