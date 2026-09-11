import {
  addDoc,
  collection,
  doc,
  getDoc,
  getDocs,
  increment,
  limit,
  orderBy,
  query,
  runTransaction,
  serverTimestamp,
  setDoc,
  type DocumentData,
  type Timestamp,
} from "firebase/firestore";
import { z } from "zod";
import { firestore, firebaseAuth } from "@/lib/firebase";
import type { User as FirebaseUser } from "firebase/auth";

const topicSchema = z.object({
  courseId: z.string().trim().min(1).max(100),
  topicId: z.string().trim().min(1).max(160),
});

const quizSchema = topicSchema.extend({
  score: z.number().int().min(0),
  total: z.number().int().positive(),
}).superRefine((value, ctx) => {
  if (value.score > value.total) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["score"], message: "Score cannot exceed total questions" });
  }
});

const mockSchema = z.object({
  role: z.string().trim().min(1).max(100),
  roundType: z.string().trim().min(1).max(40),
  score: z.number().int().min(0),
  total: z.number().int().positive(),
}).superRefine((value, ctx) => {
  if (value.score > value.total) {
    ctx.addIssue({ code: z.ZodIssueCode.custom, path: ["score"], message: "Score cannot exceed total questions" });
  }
});

const hrAnswerSchema = z.object({
  categoryId: z.string().trim().min(1).max(100),
  questionText: z.string().trim().min(1).max(1000),
  answerText: z.string().max(10000),
});

export interface FirestoreUserProfile {
  name: string;
  email: string;
  profile: {
    photoURL: string | null;
    provider: string;
  };
  registrationDate: string;
  lastLogin: string;
  learningStreak: number;
  totalStudyTimeMinutes: number;
}

export interface TopicRecord {
  id: string;
  courseId: string;
  topicId: string;
  completedAt: string;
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

function requireUid(): string {
  const uid = firebaseAuth.currentUser?.uid;
  if (!uid) throw new Error("Not authenticated");
  return uid;
}

function userRef(uid = requireUid()) {
  return doc(firestore, "users", uid);
}

function subcollection(uid: string, name: string) {
  return collection(firestore, "users", uid, name);
}

function safeId(...parts: string[]): string {
  return encodeURIComponent(parts.join("::")).slice(0, 1_500);
}

function isoDate(value: unknown): string {
  if (value && typeof value === "object" && "toDate" in value && typeof value.toDate === "function") {
    return (value as Timestamp).toDate().toISOString();
  }
  if (typeof value === "string" && value) return value;
  if (value instanceof Date) return value.toISOString();
  return new Date().toISOString();
}

function numberValue(value: unknown, fallback = 0): number {
  return typeof value === "number" && Number.isFinite(value) ? value : fallback;
}

function mapTopic(id: string, data: DocumentData): TopicRecord {
  return {
    id,
    courseId: String(data.courseId ?? ""),
    topicId: String(data.topicId ?? ""),
    completedAt: isoDate(data.completedAt),
  };
}

function mapQuiz(id: string, data: DocumentData): QuizScoreRecord {
  return {
    id,
    courseId: String(data.courseId ?? ""),
    topicId: String(data.topicId ?? ""),
    score: numberValue(data.score),
    total: numberValue(data.total, 1),
    createdAt: isoDate(data.createdAt),
  };
}

function mapMock(id: string, data: DocumentData): MockSessionRecord {
  return {
    id,
    role: String(data.role ?? ""),
    roundType: String(data.roundType ?? ""),
    score: numberValue(data.score),
    total: numberValue(data.total, 1),
    createdAt: isoDate(data.createdAt),
  };
}

function mapHrAnswer(id: string, data: DocumentData): HrAnswerRecord {
  return {
    id,
    categoryId: String(data.categoryId ?? ""),
    questionText: String(data.questionText ?? ""),
    answerText: String(data.answerText ?? ""),
    savedAt: isoDate(data.savedAt),
  };
}

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function providerName(user: FirebaseUser): string {
  return user.providerData[0]?.providerId ?? "password";
}

export async function ensureUserProfile(user: FirebaseUser): Promise<FirestoreUserProfile> {
  const ref = userRef(user.uid);
  const today = todayKey();

  await runTransaction(firestore, async (transaction) => {
    const snapshot = await transaction.get(ref);
    const existing = snapshot.exists() ? snapshot.data() : {};
    const previousVisit = typeof existing.learningStreakLastVisit === "string"
      ? existing.learningStreakLastVisit
      : null;
    const currentStreak = numberValue(existing.learningStreak);
    let nextStreak = currentStreak;

    if (previousVisit !== today) {
      if (!previousVisit) nextStreak = 1;
      else {
        const previous = new Date(`${previousVisit}T00:00:00Z`);
        const current = new Date(`${today}T00:00:00Z`);
        const days = Math.round((current.getTime() - previous.getTime()) / 86_400_000);
        nextStreak = days === 1 ? currentStreak + 1 : 1;
      }
    }

    transaction.set(ref, {
      name: user.displayName?.trim() || existing.name || user.email?.split("@")[0] || "Learner",
      email: user.email ?? "",
      profile: {
        photoURL: user.photoURL ?? null,
        provider: providerName(user),
      },
      registrationDate: existing.registrationDate ?? serverTimestamp(),
      lastLogin: serverTimestamp(),
      learningStreak: nextStreak,
      learningStreakLastVisit: today,
      totalStudyTimeMinutes: numberValue(existing.totalStudyTimeMinutes),
    }, { merge: true });
  });

  const snapshot = await getDoc(ref);
  const data = snapshot.data() ?? {};
  return {
    name: String(data.name ?? user.displayName ?? "Learner"),
    email: String(data.email ?? user.email ?? ""),
    profile: {
      photoURL: typeof data.profile?.photoURL === "string" ? data.profile.photoURL : null,
      provider: String(data.profile?.provider ?? providerName(user)),
    },
    registrationDate: isoDate(data.registrationDate),
    lastLogin: isoDate(data.lastLogin),
    learningStreak: numberValue(data.learningStreak),
    totalStudyTimeMinutes: numberValue(data.totalStudyTimeMinutes),
  };
}

export async function markTopicComplete(courseId: string, topicId: string): Promise<TopicRecord> {
  const parsed = topicSchema.safeParse({ courseId, topicId });
  if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Invalid topic");

  const uid = requireUid();
  const topicRef = doc(subcollection(uid, "completedTopics"), safeId(courseId, topicId));
  await runTransaction(firestore, async (transaction) => {
    const existing = await transaction.get(topicRef);
    if (!existing.exists()) {
      transaction.set(topicRef, {
        courseId: parsed.data.courseId,
        topicId: parsed.data.topicId,
        completedAt: serverTimestamp(),
      });
      transaction.set(userRef(uid), { totalStudyTimeMinutes: increment(15) }, { merge: true });
    }
  });

  const snapshot = await getDoc(topicRef);
  return mapTopic(snapshot.id, snapshot.data() ?? parsed.data);
}

export async function getProgress(): Promise<TopicRecord[]> {
  const uid = requireUid();
  const snapshot = await getDocs(query(subcollection(uid, "completedTopics"), orderBy("completedAt", "desc")));
  return snapshot.docs.map((item) => mapTopic(item.id, item.data()));
}

export async function saveQuizScore(courseId: string, topicId: string, score: number, total: number): Promise<QuizScoreRecord> {
  const parsed = quizSchema.safeParse({ courseId, topicId, score, total });
  if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Invalid quiz score");

  const ref = await addDoc(subcollection(requireUid(), "quizAttempts"), {
    ...parsed.data,
    createdAt: serverTimestamp(),
  });
  const snapshot = await getDoc(ref);
  return mapQuiz(ref.id, snapshot.data() ?? parsed.data);
}

export async function getQuizScores(): Promise<QuizScoreRecord[]> {
  const snapshot = await getDocs(query(subcollection(requireUid(), "quizAttempts"), orderBy("createdAt", "desc")));
  return snapshot.docs.map((item) => mapQuiz(item.id, item.data()));
}

export async function saveMockSession(role: string, roundType: string, score: number, total: number): Promise<MockSessionRecord> {
  const parsed = mockSchema.safeParse({ role, roundType, score, total });
  if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Invalid interview result");

  const ref = await addDoc(subcollection(requireUid(), "mockSessions"), {
    ...parsed.data,
    createdAt: serverTimestamp(),
  });
  const snapshot = await getDoc(ref);
  return mapMock(ref.id, snapshot.data() ?? parsed.data);
}

export async function getMockSessions(): Promise<MockSessionRecord[]> {
  const snapshot = await getDocs(query(subcollection(requireUid(), "mockSessions"), orderBy("createdAt", "desc")));
  return snapshot.docs.map((item) => mapMock(item.id, item.data()));
}

export async function saveHrAnswer(categoryId: string, questionText: string, answerText: string): Promise<HrAnswerRecord> {
  const parsed = hrAnswerSchema.safeParse({ categoryId, questionText, answerText });
  if (!parsed.success) throw new Error(parsed.error.issues[0]?.message ?? "Invalid HR answer");

  const ref = doc(subcollection(requireUid(), "hrAnswers"), safeId(parsed.data.categoryId, parsed.data.questionText));
  await setDoc(ref, { ...parsed.data, savedAt: serverTimestamp() }, { merge: true });
  const snapshot = await getDoc(ref);
  return mapHrAnswer(ref.id, snapshot.data() ?? parsed.data);
}

export async function getHrAnswers(): Promise<HrAnswerRecord[]> {
  const snapshot = await getDocs(query(subcollection(requireUid(), "hrAnswers"), orderBy("savedAt", "desc")));
  return snapshot.docs.map((item) => mapHrAnswer(item.id, item.data()));
}

export async function getProgressSummary(): Promise<{
  topicsCompleted: number;
  quizzesTaken: number;
  avgQuizScore: number;
  mockSessionsCompleted: number;
  avgMockScore: number;
  studyMinutes: number;
}> {
  const [topics, quizzes, sessions, profile] = await Promise.all([
    getProgress(),
    getQuizScores(),
    getMockSessions(),
    getDoc(userRef()),
  ]);
  const avgQuizScore = quizzes.length
    ? quizzes.reduce((sum, quiz) => sum + (quiz.score / quiz.total) * 100, 0) / quizzes.length
    : 0;
  const avgMockScore = sessions.length
    ? sessions.reduce((sum, session) => sum + (session.score / session.total) * 100, 0) / sessions.length
    : 0;
  return {
    topicsCompleted: topics.length,
    quizzesTaken: quizzes.length,
    avgQuizScore: Math.round(avgQuizScore),
    mockSessionsCompleted: sessions.length,
    avgMockScore: Math.round(avgMockScore),
    studyMinutes: numberValue(profile.data()?.totalStudyTimeMinutes, topics.length * 15),
  };
}
