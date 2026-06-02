export type Difficulty = "easy" | "medium" | "hard";

export type QuizQuestion = {
  id: string;
  question: string;
  code?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  difficulty: Difficulty;
};

export type Exercise = {
  title: string;
  description: string;
  hint: string;
  solution: string;
};

export type Topic = {
  id: string;
  title: string;
  estimatedMinutes: number;
  explanation: string;
  realWorldExample: string;
  keyPoints: string[];
  exercises: Exercise[];
  quiz: QuizQuestion[];
};

export type Course = {
  id: string;
  title: string;
  description: string;
  icon: string;
  totalTopics: number;
  estimatedHours: number;
  level: "Beginner" | "Intermediate" | "Advanced" | "All Levels";
  topics: Topic[];
};

export type TopicProgress = {
  topicId: string;
  completed: boolean;
  bestScore: number;
  attempts: number;
  unlockedAt?: string;
  completedAt?: string;
};

export type CourseProgress = {
  courseId: string;
  enrolledAt: string;
  currentTopicId: string;
  topicProgress: Record<string, TopicProgress>;
};