import { useEffect, useState } from "react";

// Types for local storage
export type QuizRecord = {
  category: string;
  score: number;
  total: number;
  date: string;
};

export type StreakData = {
  lastVisit: string | null;
  count: number;
};

export type DailyChallenge = {
  date: string;
  questionIndex: number;
};

// Generic helper
export function useLocalStorage<T>(key: string, initialValue: T) {
  const [storedValue, setStoredValue] = useState<T>(() => {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.warn(`Error reading localStorage key "${key}":`, error);
      return initialValue;
    }
  });

  const setValue = (value: T | ((val: T) => T)) => {
    try {
      const valueToStore = value instanceof Function ? value(storedValue) : value;
      setStoredValue(valueToStore);
      window.localStorage.setItem(key, JSON.stringify(valueToStore));
    } catch (error) {
      console.warn(`Error setting localStorage key "${key}":`, error);
    }
  };

  return [storedValue, setValue] as const;
}

// Specific hooks
export function useQuizHistory() {
  return useLocalStorage<QuizRecord[]>("ppa_quiz_history", []);
}

export function useHrAnswers() {
  return useLocalStorage<Record<string, string>>("ppa_hr_answers", {});
}

export function useStudyTime() {
  return useLocalStorage<number>("ppa_study_time", 0);
}

export function useStreak() {
  const [streak, setStreak] = useLocalStorage<StreakData>("ppa_streak", {
    lastVisit: null,
    count: 0,
  });

  useEffect(() => {
    const today = new Date().toISOString().split("T")[0];
    
    if (streak.lastVisit !== today) {
      if (streak.lastVisit) {
        const lastVisitDate = new Date(streak.lastVisit);
        const todayDate = new Date(today);
        const diffTime = Math.abs(todayDate.getTime() - lastVisitDate.getTime());
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        
        if (diffDays === 1) {
          // Consecutive day
          setStreak({ lastVisit: today, count: streak.count + 1 });
        } else {
          // Missed a day
          setStreak({ lastVisit: today, count: 1 });
        }
      } else {
        // First visit
        setStreak({ lastVisit: today, count: 1 });
      }
    }
  }, []);

  return streak.count;
}
