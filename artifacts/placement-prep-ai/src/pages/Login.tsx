import { useState } from "react";
import { Link, useLocation } from "wouter";
import { useAuth } from "@/lib/AuthContext";
import { BrainCircuit, Eye, EyeOff, Loader2, Mail } from "lucide-react";

export default function Login() {
  const { login, loginWithGoogle } = useAuth();
  const [, navigate] = useLocation();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      await login(email, password);
      navigate("/");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Login failed");
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleLogin = async () => {
    setError("");
    setGoogleLoading(true);
    try {
      await loginWithGoogle();
      navigate("/");
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Google sign-in failed");
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="mesh-bg min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="flex flex-col items-center mb-8 animate-fade-up">
          <div className="h-14 w-14 rounded-2xl bg-primary flex items-center justify-center mb-4"
            style={{ boxShadow: "0 0 24px rgba(139,92,246,0.5)" }}>
            <BrainCircuit style={{ width: 28, height: 28, color: "white" }} />
          </div>
          <h1 className="text-3xl font-bold gradient-text">Placement AI</h1>
          <p className="text-muted-foreground mt-1">Sign in to continue your prep</p>
        </div>

        {/* Card */}
        <div className="glass-card rounded-2xl p-8 animate-fade-up" style={{ animationDelay: "80ms", animationFillMode: "both" }}>
          <h2 className="text-xl font-bold mb-6">Welcome back</h2>

          {error && (
            <div className="mb-4 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1.5">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                autoComplete="email"
                required
                className="w-full px-4 py-2.5 rounded-xl border border-border bg-background/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  required
                  className="w-full px-4 py-2.5 pr-10 rounded-xl border border-border bg-background/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition"
                >
                  {showPass
                    ? <EyeOff style={{ width: 16, height: 16 }} />
                    : <Eye style={{ width: 16, height: 16 }} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || googleLoading}
              className="btn-premium w-full py-3 rounded-xl text-white font-semibold flex items-center justify-center gap-2 disabled:opacity-60"
            >
              {loading && <Loader2 style={{ width: 16, height: 16 }} className="animate-spin" />}
              {loading ? "Signing in…" : "Sign In"}
            </button>
          </form>

          <div className="relative my-5">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-border" /></div>
            <div className="relative flex justify-center"><span className="bg-card px-3 text-xs text-muted-foreground">or</span></div>
          </div>

          <button
            type="button"
            onClick={() => void handleGoogleLogin()}
            disabled={loading || googleLoading}
            className="w-full py-3 rounded-xl border border-border bg-background/50 font-semibold flex items-center justify-center gap-2 hover:bg-muted/50 transition disabled:opacity-60"
          >
            {googleLoading ? <Loader2 style={{ width: 16, height: 16 }} className="animate-spin" /> : <span className="text-base font-bold">G</span>}
            {googleLoading ? "Connecting…" : "Continue with Google"}
          </button>

          <div className="mt-4 flex justify-center">
            <Link href="/forgot-password">
              <span className="inline-flex items-center gap-1.5 text-sm text-primary font-semibold hover:underline cursor-pointer">
                <Mail style={{ width: 14, height: 14 }} /> Forgot password?
              </span>
            </Link>
          </div>

          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don't have an account?{" "}
            <Link href="/signup">
              <span className="text-primary font-semibold hover:underline cursor-pointer">Create one</span>
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
