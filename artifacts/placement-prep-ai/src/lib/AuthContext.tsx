import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
  type User as FirebaseUser,
} from "firebase/auth";
import {
  ensureUserProfile,
  type FirestoreUserProfile,
} from "@/lib/firestoreProgress";
import { firebaseAuth, firebasePersistence, googleProvider } from "@/lib/firebase";

export interface AuthUser {
  id: string;
  email: string;
  name: string;
  createdAt: string;
  lastLogin: string;
  photoURL: string | null;
  learningStreak: number;
  totalStudyTimeMinutes: number;
}

interface AuthContextValue {
  user: AuthUser | null;
  loading: boolean;
  loggingOut: boolean;
  login: (email: string, password: string) => Promise<void>;
  signup: (email: string, name: string, password: string) => Promise<void>;
  loginWithGoogle: () => Promise<void>;
  sendPasswordReset: (email: string) => Promise<void>;
  logout: () => Promise<void>;
}

const AuthContext = createContext<AuthContextValue | null>(null);

function friendlyAuthError(error: unknown, fallback: string): Error {
  const code = error && typeof error === "object" && "code" in error
    ? String((error as { code?: unknown }).code ?? "")
    : "";
  const messages: Record<string, string> = {
    "auth/invalid-credential": "The email or password is incorrect.",
    "auth/invalid-email": "Enter a valid email address.",
    "auth/email-already-in-use": "An account already exists with this email.",
    "auth/weak-password": "Choose a stronger password with at least 6 characters.",
    "auth/popup-closed-by-user": "Google sign-in was cancelled.",
    "auth/popup-blocked": "Your browser blocked the Google sign-in window. Allow popups and try again.",
    "auth/account-exists-with-different-credential": "This email is already registered with another sign-in method.",
    "auth/too-many-requests": "Too many attempts. Wait a moment and try again.",
    "auth/network-request-failed": "Network error. Check your connection and try again.",
    "auth/api-key-not-valid": "Firebase configuration is invalid. Update the Firebase API key and try again.",
  };
  return new Error(messages[code] ?? (error instanceof Error ? error.message : fallback));
}

function authUserFromProfile(user: FirebaseUser, profile: FirestoreUserProfile): AuthUser {
  return {
    id: user.uid,
    email: profile.email || user.email || "",
    name: profile.name || user.displayName || user.email?.split("@")[0] || "Learner",
    createdAt: profile.registrationDate || user.metadata.creationTime || new Date().toISOString(),
    lastLogin: profile.lastLogin || new Date().toISOString(),
    photoURL: profile.profile.photoURL || user.photoURL,
    learningStreak: profile.learningStreak,
    totalStudyTimeMinutes: profile.totalStudyTimeMinutes,
  };
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [loading, setLoading] = useState(true);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => {
    let active = true;
    let unsubscribe: (() => void) | undefined;

    void firebasePersistence
      .then(() => {
        if (!active) return;
        unsubscribe = onAuthStateChanged(firebaseAuth, async (firebaseUser) => {
          if (!firebaseUser) {
            if (active) {
              setUser(null);
              setLoading(false);
            }
            return;
          }

          try {
            const profile = await ensureUserProfile(firebaseUser);
            if (active) setUser(authUserFromProfile(firebaseUser, profile));
          } catch {
            // Keep the auth state usable even if the profile write is temporarily unavailable.
            if (active) {
              setUser({
                id: firebaseUser.uid,
                email: firebaseUser.email ?? "",
                name: firebaseUser.displayName || firebaseUser.email?.split("@")[0] || "Learner",
                createdAt: firebaseUser.metadata.creationTime ?? new Date().toISOString(),
                lastLogin: new Date().toISOString(),
                photoURL: firebaseUser.photoURL,
                learningStreak: 0,
                totalStudyTimeMinutes: 0,
              });
            }
          } finally {
            if (active) setLoading(false);
          }
        });
      })
      .catch(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
      unsubscribe?.();
    };
  }, []);

  const login = async (email: string, password: string) => {
    try {
      await firebasePersistence;
      await signInWithEmailAndPassword(firebaseAuth, email.trim().toLowerCase(), password);
    } catch (error) {
      throw friendlyAuthError(error, "Unable to sign in right now.");
    }
  };

  const signup = async (email: string, name: string, password: string) => {
    try {
      await firebasePersistence;
      const credentials = await createUserWithEmailAndPassword(
        firebaseAuth,
        email.trim().toLowerCase(),
        password,
      );
      await updateProfile(credentials.user, { displayName: name.trim() });
      await ensureUserProfile(credentials.user);
    } catch (error) {
      throw friendlyAuthError(error, "Unable to create your account right now.");
    }
  };

  const loginWithGoogle = async () => {
    try {
      await firebasePersistence;
      await signInWithPopup(firebaseAuth, googleProvider);
    } catch (error) {
      throw friendlyAuthError(error, "Unable to sign in with Google right now.");
    }
  };

  const resetPassword = async (email: string) => {
    try {
      await firebasePersistence;
      await sendPasswordResetEmail(firebaseAuth, email.trim().toLowerCase());
    } catch (error) {
      throw friendlyAuthError(error, "Unable to send the password reset email.");
    }
  };

  const logout = async () => {
    if (loggingOut) return;
    setLoggingOut(true);
    try {
      await signOut(firebaseAuth);
      setUser(null);
    } catch (error) {
      throw friendlyAuthError(error, "Unable to sign out right now.");
    } finally {
      setLoggingOut(false);
    }
  };

  return (
    <AuthContext.Provider value={{
      user,
      loading,
      loggingOut,
      login,
      signup,
      loginWithGoogle,
      sendPasswordReset: resetPassword,
      logout,
    }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}