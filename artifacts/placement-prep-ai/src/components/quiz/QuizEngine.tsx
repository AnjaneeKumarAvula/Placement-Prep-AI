import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { CheckCircle2, XCircle, ArrowRight, RotateCcw } from "lucide-react";
import { useQuizHistory } from "@/lib/storage";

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
  category: string;
  onComplete?: () => void;
};

export function QuizEngine({ title, questions, category, onComplete }: QuizEngineProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [isFinished, setIsFinished] = useState(false);
  const [_, setQuizHistory] = useQuizHistory();

  const currentQuestion = questions[currentIndex];
  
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
    setIsFinished(true);
    const finalScore = score + (selectedAnswer === currentQuestion.correctIndex ? 1 : 0);
    
    setQuizHistory(prev => [...prev, {
      category,
      score: finalScore,
      total: questions.length,
      date: new Date().toISOString()
    }]);

    if (onComplete) onComplete();
  };

  const resetQuiz = () => {
    setCurrentIndex(0);
    setSelectedAnswer(null);
    setIsSubmitted(false);
    setScore(0);
    setIsFinished(false);
  };

  if (isFinished) {
    const percentage = Math.round((score / questions.length) * 100);
    return (
      <Card className="w-full max-w-3xl mx-auto border-sidebar-border shadow-sm">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">Quiz Completed!</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-col items-center py-8">
          <div className="relative w-40 h-40 flex items-center justify-center rounded-full border-8 border-muted mb-6">
             <div className="absolute inset-0 rounded-full border-8 border-primary" style={{ clipPath: `polygon(0 0, 100% 0, 100% ${percentage}%, 0 ${percentage}%)`}} />
            <div className="text-center">
              <div className="text-4xl font-bold">{score}/{questions.length}</div>
              <div className="text-sm text-muted-foreground">{percentage}%</div>
            </div>
          </div>
          
          <p className="text-lg font-medium mb-8 text-center max-w-md">
            {percentage >= 80 ? "Excellent work! You've mastered this topic." 
             : percentage >= 60 ? "Good effort. Review the concepts you missed." 
             : "Keep practicing. Focus on understanding the core concepts."}
          </p>
          
          <div className="flex gap-4">
            <Button onClick={resetQuiz} variant="outline" data-testid="button-retry-quiz">
              <RotateCcw className="mr-2 h-4 w-4" /> Retry Quiz
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  const progress = ((currentIndex) / questions.length) * 100;

  return (
    <Card className="w-full max-w-3xl mx-auto border-sidebar-border shadow-sm">
      <CardHeader>
        <div className="flex justify-between items-center mb-4">
          <span className="text-sm font-medium text-muted-foreground">{title}</span>
          <span className="text-sm font-medium bg-secondary text-secondary-foreground px-3 py-1 rounded-full">
            {currentIndex + 1} / {questions.length}
          </span>
        </div>
        <Progress value={progress} className="h-2" />
      </CardHeader>
      
      <CardContent className="pt-6">
        <h3 className="text-xl font-semibold mb-6 text-foreground">{currentQuestion.question}</h3>
        
        <div className="space-y-3">
          {currentQuestion.options.map((option, idx) => {
            const isSelected = selectedAnswer === idx;
            const isCorrect = idx === currentQuestion.correctIndex;
            
            let btnClass = "w-full justify-start text-left h-auto py-4 px-6 border hover:bg-secondary/50 transition-colors";
            
            if (isSubmitted) {
              if (isCorrect) {
                btnClass = "w-full justify-start text-left h-auto py-4 px-6 border-green-500 bg-green-500/10 text-green-700 dark:text-green-400";
              } else if (isSelected && !isCorrect) {
                btnClass = "w-full justify-start text-left h-auto py-4 px-6 border-red-500 bg-red-500/10 text-red-700 dark:text-red-400";
              } else {
                btnClass = "w-full justify-start text-left h-auto py-4 px-6 border-muted bg-transparent opacity-50";
              }
            } else if (isSelected) {
              btnClass = "w-full justify-start text-left h-auto py-4 px-6 border-primary bg-primary/5 text-primary";
            }
            
            return (
              <Button
                key={idx}
                variant="outline"
                className={btnClass}
                onClick={() => handleSelect(idx)}
                disabled={isSubmitted}
                data-testid={`button-option-${idx}`}
              >
                <div className="flex items-center w-full">
                  <span className="mr-4 w-6 h-6 flex items-center justify-center rounded bg-background border text-xs font-medium">
                    {String.fromCharCode(65 + idx)}
                  </span>
                  <span className="flex-1 whitespace-pre-wrap">{option}</span>
                  
                  {isSubmitted && isCorrect && <CheckCircle2 className="h-5 w-5 text-green-500 ml-2 flex-shrink-0" />}
                  {isSubmitted && isSelected && !isCorrect && <XCircle className="h-5 w-5 text-red-500 ml-2 flex-shrink-0" />}
                </div>
              </Button>
            );
          })}
        </div>

        {isSubmitted && (
          <div className="mt-6 p-4 rounded-lg bg-secondary/50 border border-border">
            <h4 className="font-semibold text-sm mb-2 text-foreground flex items-center">
              <BrainCircuit className="w-4 h-4 mr-2 text-primary" />
              Explanation
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed">{currentQuestion.explanation}</p>
          </div>
        )}
      </CardContent>
      
      <CardFooter className="flex justify-end border-t pt-6 bg-muted/20">
        {!isSubmitted ? (
          <Button 
            onClick={handleSubmit} 
            disabled={selectedAnswer === null}
            className="w-full sm:w-auto"
            data-testid="button-submit-answer"
          >
            Submit Answer
          </Button>
        ) : (
          <Button 
            onClick={handleNext}
            className="w-full sm:w-auto"
            data-testid="button-next-question"
          >
            {currentIndex < questions.length - 1 ? "Next Question" : "Finish Quiz"}
            <ArrowRight className="ml-2 h-4 w-4" />
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}

// Add import that was missing
import { BrainCircuit } from "lucide-react";
