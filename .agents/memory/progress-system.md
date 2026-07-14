---
name: Placement Prep AI Progress System
description: Full DB-backed progress tracking — tables, API routes, frontend hooks, and pages built.
---

## What was built

### DB Tables (lib/db)
- `users` — auth accounts
- `user_progress` — completed course topics (courseId, topicId)
- `quiz_scores` — quiz attempts per topic
- `mock_interview_sessions` — mock interview results
- `hr_interview_answers` — HR answer text per (userId, categoryId, questionText); upsert on conflict

### API Routes (artifacts/api-server)
- `/progress/topics` GET/POST — topic completion
- `/progress/quiz-scores` GET/POST — quiz scores
- `/progress/mock-sessions` GET/POST — mock interview sessions
- `/progress/hr-answers` GET/POST — HR interview answers (upsert)
- `/progress/summary` GET — aggregated stats

### Frontend (artifacts/placement-prep-ai)
- `src/lib/progressApi.ts` — raw fetch helpers for all progress endpoints
- `src/lib/useProgressData.ts` — React hook that fetches all progress in parallel; returns `{ summary, topics, quizScores, mockSessions, hrAnswers, loading, reload }`
- `src/pages/Profile.tsx` — full profile page with stats, course bars, quiz history, mock history
- `src/pages/Dashboard.tsx` — uses useProgressData (no localStorage)
- `src/pages/Analytics.tsx` — uses useProgressData (no localStorage)
- `src/pages/CoursePage.tsx` — DB-backed progress; all 7 courses loaded
- `src/pages/MockInterview.tsx` — saves session to DB when results phase reached
- `src/pages/HRInterview.tsx` — saves answers to DB on save/navigate/timer

## Key constraints
- CoursePage: Topic type uses `explanation`, `realWorldExample`, `keyPoints` — NOT `content`
- Exercise type has NO `id` field — use array index as key
- api-server uses Zod v3 (import from "zod") — NEVER "zod/v4"
- All 7 courses: javascript, react, dsa, dbms, os, cn, sql — registered in Courses.tsx AND CoursePage.tsx
- Sidebar Profile nav link uses `/profile` route
- `useStreak()` still uses localStorage — intentional (streak is session-local, augments DB data)
- Pre-existing type error in aptitude.ts (category string ≠ AptitudeCategory) is NOT related to this feature

**Why DB over localStorage:** User requirement — "no localStorage for primary data, real database"
