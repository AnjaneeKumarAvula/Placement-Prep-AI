import { useState, useEffect, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Play, Pause, RotateCcw } from "lucide-react";
import { useStudyTime } from "@/lib/storage";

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
    <Card className="relative overflow-hidden border-sidebar-border shadow-sm">
      {/* Background progress bar */}
      <div 
        className="absolute bottom-0 left-0 h-1 bg-primary/20 w-full"
      >
        <div 
          className="h-full bg-primary transition-all duration-1000 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>

      <CardHeader className="pb-2">
        <CardTitle className="text-sm font-medium flex items-center justify-between">
          <span>Focus Timer</span>
          <span className={`text-xs font-semibold px-2 py-1 rounded-full ${isWork ? 'bg-primary/10 text-primary' : 'bg-accent/10 text-accent'}`}>
            {isWork ? "Work" : "Break"}
          </span>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col items-center">
          <div className="text-4xl font-bold tracking-tighter mb-4 font-mono text-foreground">
            {formatTime(timeLeft)}
          </div>
          
          <div className="flex space-x-2">
            <Button 
              variant={isRunning ? "outline" : "default"} 
              size="icon" 
              onClick={toggle}
              data-testid="button-pomodoro-toggle"
              className={!isRunning ? "bg-primary text-primary-foreground hover:bg-primary/90" : ""}
            >
              {isRunning ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
            </Button>
            <Button 
              variant="outline" 
              size="icon" 
              onClick={reset}
              data-testid="button-pomodoro-reset"
            >
              <RotateCcw className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
