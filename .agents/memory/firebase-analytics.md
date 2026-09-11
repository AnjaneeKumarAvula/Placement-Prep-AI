---
name: Firebase Analytics Setup
description: Firebase web SDK initialization and the current Analytics availability constraint
---

Firebase app initialization is kept separate from Analytics. Analytics is opt-in through `VITE_FIREBASE_ENABLE_ANALYTICS=true` because the supplied Firebase API key returned `400 INVALID_ARGUMENT: API key not valid` during browser verification.

**Why:** Automatically calling Analytics with the rejected key produced browser errors and failed installation/config requests.

**How to apply:** Verify or replace the Firebase API key in the Firebase project before enabling Analytics. The Firebase app can remain initialized independently of Analytics.