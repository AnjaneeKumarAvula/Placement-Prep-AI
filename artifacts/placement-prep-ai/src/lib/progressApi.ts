const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");

async function apiFetch(path: string, options?: RequestInit) {
  return fetch(`${BASE}/api${path}`, {
    credentials: "include",
    headers: { "Content-Type": "application/json" },
    ...options,
  });
}

async function errorMessage(res: Response, fallback: string): Promise<string> {
  try {
    const data: unknown = await res.json();
    if (
      typeof data === "object" &&
      data !== null &&
      "error" in data &&
      typeof data.error === "string"
    ) {
      return data.error;
    }
  } catch {
    // Keep the fallback for empty or non-JSON server responses.
  }
  return fallback;
}

async function ensureOk(res: Response, fallback: string): Promise<Response> {
  if (!res.ok) {
    throw new Error(await errorMessage(res, fallback));
  }
  return res;
}

// ─── Topics ───────────────────────────────────────────────────────────────────

export async function apiMarkTopicComplete(courseId: string, topicId: string) {
  const res = await apiFetch("/progress/topics", {
    method: "POST",
    body: JSON.stringify({ courseId, topicId }),
  });
  return (await ensureOk(res, "Failed to save progress")).json();
}

export async function apiGetProgress(): Promise<Array<{ courseId: string; topicId: string }>> {
  const res = await apiFetch("/progress/topics");
  return (await ensureOk(res, "Unable to load progress")).json();
}

// ─── Quiz Scores ──────────────────────────────────────────────────────────────

export async function apiSaveQuizScore(courseId: string, topicId: string, score: number, total: number) {
  const res = await apiFetch("/progress/quiz-scores", {
    method: "POST",
    body: JSON.stringify({ courseId, topicId, score, total }),
  });
  return (await ensureOk(res, "Failed to save quiz score")).json();
}

export async function apiGetQuizScores(): Promise<Array<{
  id: number; courseId: string; topicId: string; score: number; total: number; createdAt: string;
}>> {
  const res = await apiFetch("/progress/quiz-scores");
  return (await ensureOk(res, "Unable to load quiz scores")).json();
}

// ─── Mock Sessions ────────────────────────────────────────────────────────────

export async function apiSaveMockSession(role: string, roundType: string, score: number, total: number) {
  const res = await apiFetch("/progress/mock-sessions", {
    method: "POST",
    body: JSON.stringify({ role, roundType, score, total }),
  });
  return (await ensureOk(res, "Failed to save session")).json();
}

export async function apiGetMockSessions(): Promise<Array<{
  id: number; role: string; roundType: string; score: number; total: number; createdAt: string;
}>> {
  const res = await apiFetch("/progress/mock-sessions");
  return (await ensureOk(res, "Unable to load interview sessions")).json();
}

// ─── HR Answers ───────────────────────────────────────────────────────────────

export async function apiSaveHrAnswer(categoryId: string, questionText: string, answerText: string) {
  const res = await apiFetch("/progress/hr-answers", {
    method: "POST",
    body: JSON.stringify({ categoryId, questionText, answerText }),
  });
  return (await ensureOk(res, "Failed to save HR answer")).json();
}

export async function apiGetHrAnswers(): Promise<Array<{
  id: number; categoryId: string; questionText: string; answerText: string; savedAt: string;
}>> {
  const res = await apiFetch("/progress/hr-answers");
  return (await ensureOk(res, "Unable to load HR answers")).json();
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
  return (await ensureOk(res, "Unable to load progress summary")).json();
}
