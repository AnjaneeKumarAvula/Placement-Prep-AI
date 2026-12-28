import { getAnalytics, isSupported, type Analytics } from "firebase/analytics";
import { initializeApp } from "firebase/app";
import {
  getAuth,
  GoogleAuthProvider,
  browserLocalPersistence,
  setPersistence,
} from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyBiQZ388nbtX0rm4I1UxGJs2vVp-RF576o",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "placement-prep-ai-9ffd2.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "placement-prep-ai-9ffd2",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "placement-prep-ai-9ffd2.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "772943642895",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:772943642895:web:ccdcc0c3a6f8e0f9903e7a",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-VNQE73R9JC",
};

export const firebaseApp = initializeApp(firebaseConfig);
export const firebaseAuth = getAuth(firebaseApp);
export const googleProvider = new GoogleAuthProvider();
export const firestore = getFirestore(firebaseApp);

// Keep the Firebase session across browser restarts and tabs.
export const firebasePersistence = setPersistence(firebaseAuth, browserLocalPersistence);

/**
 * Analytics is opt-in because it requires a valid Firebase API key and may be
 * unavailable in privacy-restricted browsers or non-browser previews. Set
 * VITE_FIREBASE_ENABLE_ANALYTICS=true after the Firebase key is verified.
 */
export const firebaseAnalytics: Promise<Analytics | null> =
  import.meta.env.VITE_FIREBASE_ENABLE_ANALYTICS !== "true" || typeof window === "undefined"
    ? Promise.resolve(null)
    : isSupported()
        .then((supported) => (supported ? getAnalytics(firebaseApp) : null))
        .catch(() => null);