const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

async function apiFetch(path: string, options?: RequestInit) {
  return fetch(`${BASE}/api${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    ...options,
  });
}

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

export async function apiSaveQuizScore(courseId: string, topicId: string, score: number, total: number) {
  const res = await apiFetch("/progress/quiz-scores", {
    method: "POST",
    body: JSON.stringify({ courseId, topicId, score, total }),
  });
  if (!res.ok) throw new Error("Failed to save quiz score");
  return res.json();
}

export async function apiGetQuizScores() {
  const res = await apiFetch("/progress/quiz-scores");
  if (!res.ok) return [];
  return res.json();
}

export async function apiSaveMockSession(role: string, roundType: string, score: number, total: number) {
  const res = await apiFetch("/progress/mock-sessions", {
    method: "POST",
    body: JSON.stringify({ role, roundType, score, total }),
  });
  if (!res.ok) throw new Error("Failed to save session");
  return res.json();
}

export async function apiGetProgressSummary() {
  const res = await apiFetch("/progress/summary");
  if (!res.ok) return null;
  return res.json() as Promise<{
    topicsCompleted: number;
    quizzesTaken: number;
    avgQuizScore: number;
    mockSessionsCompleted: number;
    avgMockScore: number;
    studyMinutes: number;
  }>;
}
