import { useState, useEffect, useCallback } from "react";
import { useAuth } from "@/lib/AuthContext";
import {
  apiGetProgressSummary,
  apiGetProgress,
  apiGetQuizScores,
  apiGetMockSessions,
  apiGetHrAnswers,
} from "@/lib/progressApi";

export interface ProgressSummary {
  topicsCompleted: number;
  quizzesTaken: number;
  avgQuizScore: number;
  mockSessionsCompleted: number;
  avgMockScore: number;
  studyMinutes: number;
}

export interface TopicRecord {
  id?: string;
  courseId: string;
  topicId: string;
  completedAt?: string;
}

export interface QuizScoreRecord {
  id: string;
  courseId: string;
  topicId: string;
  score: number;
  total: number;
  createdAt: string;
}

export interface MockSessionRecord {
  id: string;
  role: string;
  roundType: string;
  score: number;
  total: number;
  createdAt: string;
}

export interface HrAnswerRecord {
  id: string;
  categoryId: string;
  questionText: string;
  answerText: string;
  savedAt: string;
}

interface ProgressData {
  summary: ProgressSummary | null;
  topics: TopicRecord[];
  quizScores: QuizScoreRecord[];
  mockSessions: MockSessionRecord[];
  hrAnswers: HrAnswerRecord[];
  loading: boolean;
  error: string | null;
}

export function useProgressData(): ProgressData & { reload: () => Promise<void> } {
  const { user } = useAuth();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [summary, setSummary] = useState<ProgressSummary | null>(null);
  const [topics, setTopics] = useState<TopicRecord[]>([]);
  const [quizScores, setQuizScores] = useState<QuizScoreRecord[]>([]);
  const [mockSessions, setMockSessions] = useState<MockSessionRecord[]>([]);
  const [hrAnswers, setHrAnswers] = useState<HrAnswerRecord[]>([]);

  const reload = useCallback(async () => {
    if (!user) {
      setLoading(false);
      setError(null);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const [s, t, q, m, h] = await Promise.all([
        apiGetProgressSummary(),
        apiGetProgress(),
        apiGetQuizScores(),
        apiGetMockSessions(),
        apiGetHrAnswers(),
      ]);
      setSummary(s);
      setTopics(t);
      setQuizScores(q);
      setMockSessions(m);
      setHrAnswers(h);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load your progress");
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void reload();
  }, [user, reload]);

  return { summary, topics, quizScores, mockSessions, hrAnswers, loading, error, reload };
}

/** Compute per-course stats from raw topic + score records */
export function useCourseProgressStats(
  topics: TopicRecord[],
  quizScores: QuizScoreRecord[],
  courseId: string,
  allTopicIds: string[]
): {
  completedTopics: Set<string>;
  bestScores: Record<string, number>;
  completedCount: number;
  totalCount: number;
  pct: number;
} {
  const completedTopics = new Set(
    topics.filter((t) => t.courseId === courseId).map((t) => t.topicId)
  );

  const bestScores: Record<string, number> = {};
  quizScores
    .filter((s) => s.courseId === courseId)
    .forEach((s) => {
      const pct = Math.round((s.score / s.total) * 100);
      bestScores[s.topicId] = Math.max(bestScores[s.topicId] ?? 0, pct);
    });

  const completedCount = completedTopics.size;
  const totalCount = allTopicIds.length;
  const pct = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return { completedTopics, bestScores, completedCount, totalCount, pct };
}
