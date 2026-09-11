import { useState } from "react";
import { Link, useLocation } from "wouter";
import { BrainCircuit, Loader2, Mail, CheckCircle2 } from "lucide-react";
import { useAuth } from "@/lib/AuthContext";

export default function ForgotPassword() {
  const { sendPasswordReset } = useAuth();
  const [, navigate] = useLocation();
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setError("");
    setLoading(true);
    try {
      await sendPasswordReset(email);
      setSent(true);
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : "Unable to send the reset email");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mesh-bg min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="flex flex-col items-center mb-8 animate-fade-up">
          <div className="h-14 w-14 rounded-2xl bg-primary flex items-center justify-center mb-4" style={{ boxShadow: "0 0 24px rgba(139,92,246,0.5)" }}>
            <BrainCircuit style={{ width: 28, height: 28, color: "white" }} />
          </div>
          <h1 className="text-3xl font-bold gradient-text">Placement AI</h1>
          <p className="text-muted-foreground mt-1">Reset your password securely</p>
        </div>

        <div className="glass-card rounded-2xl p-8 animate-fade-up">
          <h2 className="text-xl font-bold mb-2">Forgot password?</h2>
          <p className="text-sm text-muted-foreground mb-6">
            Enter your email and Firebase will send a secure password reset link.
          </p>

          {error && (
            <div role="alert" className="mb-4 px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm">
              {error}
            </div>
          )}

          {sent ? (
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-4 text-sm text-emerald-700 dark:text-emerald-300">
              <div className="flex items-center gap-2 font-semibold mb-1">
                <CheckCircle2 style={{ width: 18, height: 18 }} /> Check your inbox
              </div>
              If an account exists for this email, Firebase sent a password reset link.
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-1.5">Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  placeholder="you@example.com"
                  autoComplete="email"
                  required
                  className="w-full px-4 py-2.5 rounded-xl border border-border bg-background/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition"
                />
              </div>
              <button type="submit" disabled={loading} className="btn-premium w-full py-3 rounded-xl text-white font-semibold flex items-center justify-center gap-2 disabled:opacity-60">
                {loading && <Loader2 style={{ width: 16, height: 16 }} className="animate-spin" />}
                {loading ? "Sending…" : "Send reset link"}
              </button>
            </form>
          )}

          <div className="mt-6 flex justify-center gap-3 text-sm">
            <Link href="/login">
              <span className="text-primary font-semibold hover:underline cursor-pointer">Back to sign in</span>
            </Link>
            {sent && (
              <button type="button" onClick={() => navigate("/login")} className="text-muted-foreground hover:text-foreground">
                Done
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}