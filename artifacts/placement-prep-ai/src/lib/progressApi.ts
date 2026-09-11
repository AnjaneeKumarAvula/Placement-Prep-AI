import {
  getProgress,
  getProgressSummary,
  getQuizScores,
  getMockSessions,
  getHrAnswers,
  markTopicComplete,
  saveQuizScore,
  saveMockSession,
  saveHrAnswer,
  type TopicRecord,
  type QuizScoreRecord,
  type MockSessionRecord,
  type HrAnswerRecord,
} from "@/lib/firestoreProgress";

export type { TopicRecord, QuizScoreRecord, MockSessionRecord, HrAnswerRecord };

export async function apiMarkTopicComplete(courseId: string, topicId: string) {
  return markTopicComplete(courseId, topicId);
}

export async function apiGetProgress(): Promise<TopicRecord[]> {
  return getProgress();
}

export async function apiSaveQuizScore(courseId: string, topicId: string, score: number, total: number) {
  return saveQuizScore(courseId, topicId, score, total);
}

export async function apiGetQuizScores(): Promise<QuizScoreRecord[]> {
  return getQuizScores();
}

export async function apiSaveMockSession(role: string, roundType: string, score: number, total: number) {
  return saveMockSession(role, roundType, score, total);
}

export async function apiGetMockSessions(): Promise<MockSessionRecord[]> {
  return getMockSessions();
}

export async function apiSaveHrAnswer(categoryId: string, questionText: string, answerText: string) {
  return saveHrAnswer(categoryId, questionText, answerText);
}

export async function apiGetHrAnswers(): Promise<HrAnswerRecord[]> {
  return getHrAnswers();
}

export async function apiGetProgressSummary(): Promise<{
  topicsCompleted: number;
  quizzesTaken: number;
  avgQuizScore: number;
  mockSessionsCompleted: number;
  avgMockScore: number;
  studyMinutes: number;
}> {
  return getProgressSummary();
}