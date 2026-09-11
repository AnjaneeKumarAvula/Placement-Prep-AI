---
name: Firebase Auth and Data
description: Authentication and user-progress storage architecture for Placement Prep AI
---

Firebase Authentication is the frontend auth source, with browser-local persistence. User documents live at `users/{uid}` and learning records live in UID-scoped subcollections protected by `firestore.rules`.

**Why:** The product requirements call for Firebase Auth, Google sign-in, password reset, and Firestore data isolation without removing the existing application or legacy server code.

**How to apply:** Keep the existing progress API function names as the UI boundary, but route new reads and writes through the Firestore client service. Treat the PostgreSQL/session routes as compatibility code until an explicit backend migration is requested.