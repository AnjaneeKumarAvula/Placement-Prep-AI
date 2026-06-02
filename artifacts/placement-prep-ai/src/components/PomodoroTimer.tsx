import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Play, Pause, RotateCcw } from "lucide-react";
import { useStudyTime } from "@/lib/storage";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

const WORK_TIME = 25 * 60; // 25 minutes
const BREAK_TIME = 5 * 60; // 5 minutes

export function PomodoroTimer() {
  const [timeLeft, setTimeLeft] = useState(WORK_TIME);
  const [isRunning, setIsRunning] = useState(false);
  const [isWork, setIsWork] = useState(true);
  const [totalStudyTime, setTotalStudyTime] = useStudyTime();

  const reset = useCallback(() => {
    setIsRunning(false);
    setIsWork(true);
    setTimeLeft(WORK_TIME);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;

    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
        if (isWork) {
          // Increment total study time every second while working
          setTotalStudyTime((prev) => prev + 1);
        }
      }, 1000);
    } else if (isRunning && timeLeft === 0) {
      // Switch modes when timer hits 0
      const newIsWork = !isWork;
      setIsWork(newIsWork);
      setTimeLeft(newIsWork ? WORK_TIME : BREAK_TIME);
      
      // Optional: Play a sound here
      if ("Notification" in window && Notification.permission === "granted") {
         new Notification(`Pomodoro: Time for a ${newIsWork ? 'work session' : 'break'}!`);
      }
    }

    return () => clearInterval(interval);
  }, [isRunning, timeLeft, isWork, setTotalStudyTime]);

  const toggle = () => setIsRunning(!isRunning);

  const formatTime = (seconds: number) => {
    const m = Math.floor(seconds / 60);
    const s = seconds % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const progress = isWork 
    ? ((WORK_TIME - timeLeft) / WORK_TIME) * 100 
    : ((BREAK_TIME - timeLeft) / BREAK_TIME) * 100;

  return (
    <div className={cn("glass-card rounded-2xl relative overflow-hidden transition-all duration-300", isRunning ? (isWork ? "border-primary/50 shadow-[0_0_30px_rgba(139,92,246,0.15)]" : "border-accent/50 shadow-[0_0_30px_rgba(245,158,11,0.15)]") : "")}>
      {/* Background progress bar */}
      <div className="absolute bottom-0 left-0 h-1.5 bg-muted/30 w-full">
        <motion.div 
          className={cn("h-full transition-colors duration-500", isWork ? "bg-primary" : "bg-accent")}
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 1, ease: "linear" }}
        />
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between mb-6">
          <span className="text-sm font-medium text-foreground">Focus Timer</span>
          <motion.span 
            className={cn("text-xs font-semibold px-3 py-1.5 rounded-full transition-colors", isWork ? 'bg-primary/10 text-primary' : 'bg-accent/10 text-accent')}
            animate={{ scale: isRunning ? [1, 1.05, 1] : 1 }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            {isWork ? "Work" : "Break"}
          </motion.span>
        </div>
        
        <div className="flex flex-col items-center">
          <motion.div 
            className="text-5xl font-bold tracking-tighter mb-8 font-mono text-foreground"
            key={isWork ? "work" : "break"}
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {formatTime(timeLeft)}
          </motion.div>
          
          <div className="flex space-x-3">
            <Button 
              variant={isRunning ? "outline" : "default"} 
              size="icon" 
              onClick={toggle}
              data-testid="button-pomodoro-toggle"
              className={cn("h-12 w-12 rounded-full", !isRunning ? "btn-premium text-white" : "")}
            >
              {isRunning ? <Pause className="h-5 w-5" /> : <Play className="h-5 w-5 ml-1" />}
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              onClick={reset}
              data-testid="button-pomodoro-reset"
              className="h-12 w-12 rounded-full"
            >
              <RotateCcw className="h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
