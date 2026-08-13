---
name: Auth Architecture
description: How authentication is implemented in the placement-prep-ai app.
---

**Stack:** express-session + bcryptjs + connect-pg-simple (PostgreSQL session store)

**Session secret:** `SESSION_SECRET` env var (already configured in Replit secrets). Falls back to a dev string if missing.

**Cookie config:** httpOnly, 7-day maxAge, `sameSite: "lax"` in dev, `sameSite: "none" + secure` in production.

**DB tables:** `users` (id, email, name, password_hash), `user_progress` (user_id, course_id, topic_id), `quiz_scores`, `mock_interview_sessions` — all in `lib/db/src/schema/`

**API routes:** All under `/api/auth/*` and `/api/progress/*` — served by `artifacts/api-server`

**Frontend:** `AuthContext` in `artifacts/placement-prep-ai/src/lib/AuthContext.tsx` — wraps app, provides `user`, `login`, `signup`, `logout`. `ProtectedRoute` component in App.tsx redirects to `/login` if not authenticated.

**Why:** Session-based (not JWT) so logout is server-side, tokens don't need to be stored client-side, and works out of the box with the existing PostgreSQL DB.

**How to apply:** To add new protected API routes, import `requireAuth` from `../middlewares/requireAuth`. To read userId in a route: `req.session.userId!` (already guaranteed non-null after requireAuth).

**Security rule:** Successful signup and login must rotate and explicitly save the session before returning; logout should be idempotent and treat an already-anonymous session as success.

**Why:** Session rotation prevents session fixation, while idempotent logout avoids turning a harmless repeated sign-out into a user-facing server error.
