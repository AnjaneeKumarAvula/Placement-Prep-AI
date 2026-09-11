---
name: Firebase Rules Deployment
description: How Firestore rules are published and what can be verified without user credentials
---

Firestore rules are published with the Firebase CLI using a secure deploy credential; the browser `VITE_FIREBASE_API_KEY` only authenticates client SDK requests and cannot deploy rules.

**Why:** A rules-only deployment failed without CLI authentication even though the client API key was configured correctly.

**How to apply:** Deploy only `firestore.rules` with the configured Firebase project, then verify with a live unauthenticated Firestore request. Authenticated reads/writes and Google OAuth require a real user session and should not be simulated with fake accounts.