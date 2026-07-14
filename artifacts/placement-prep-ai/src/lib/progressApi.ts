const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

async function apiFetch(path: string, options?: RequestInit) {
  return fetch(`${BASE}/api${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    ...options,
  });
}

// ─── Topics ───────────────────────────────────────────────────────────────────

export async function apiMarkTopicComplete(courseId: string, topicId: string) {
  const res = await apiFetch("/progress/topics", {
    method: "POST",
    body: JSON.stringify({ courseId, topicId }),
  });
  if (!res.ok) throw new Error("Failed to save progress");
  return res.json();
}

export async function apiGetProgress(): Promise<Array<{ courseId: string; topicId: string }>> {
  const res = await apiFetch("/progress/topics");
  if (!res.ok) return [];
  return res.json();
}

// ─── Quiz Scores ──────────────────────────────────────────────────────────────

export async function apiSaveQuizScore(courseId: string, topicId: string, score: number, total: number) {
  const res = await apiFetch("/progress/quiz-scores", {
    method: "POST",
    body: JSON.stringify({ courseId, topicId, score, total }),
  });
  if (!res.ok) throw new Error("Failed to save quiz score");
  return res.json();
}

export async function apiGetQuizScores(): Promise<Array<{
  id: number; courseId: string; topicId: string; score: number; total: number; createdAt: string;
}>> {
  const res = await apiFetch("/progress/quiz-scores");
  if (!res.ok) return [];
  return res.json();
}

// ─── Mock Sessions ────────────────────────────────────────────────────────────

export async function apiSaveMockSession(role: string, roundType: string, score: number, total: number) {
  const res = await apiFetch("/progress/mock-sessions", {
    method: "POST",
    body: JSON.stringify({ role, roundType, score, total }),
  });
  if (!res.ok) throw new Error("Failed to save session");
  return res.json();
}

export async function apiGetMockSessions(): Promise<Array<{
  id: number; role: string; roundType: string; score: number; total: number; createdAt: string;
}>> {
  const res = await apiFetch("/progress/mock-sessions");
  if (!res.ok) return [];
  return res.json();
}

// ─── HR Answers ───────────────────────────────────────────────────────────────

export async function apiSaveHrAnswer(categoryId: string, questionText: string, answerText: string) {
  const res = await apiFetch("/progress/hr-answers", {
    method: "POST",
    body: JSON.stringify({ categoryId, questionText, answerText }),
  });
  if (!res.ok) throw new Error("Failed to save HR answer");
  return res.json();
}

export async function apiGetHrAnswers(): Promise<Array<{
  id: number; categoryId: string; questionText: string; answerText: string; savedAt: string;
}>> {
  const res = await apiFetch("/progress/hr-answers");
  if (!res.ok) return [];
  return res.json();
}

// ─── Summary ─────────────────────────────────────────────────────────────────

export async function apiGetProgressSummary(): Promise<{
  topicsCompleted: number;
  quizzesTaken: number;
  avgQuizScore: number;
  mockSessionsCompleted: number;
  avgMockScore: number;
  studyMinutes: number;
} | null> {
  const res = await apiFetch("/progress/summary");
  if (!res.ok) return null;
  return res.json();
}
