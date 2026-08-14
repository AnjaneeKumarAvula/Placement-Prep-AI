import { Layout } from "@/components/layout/Layout";
import { useAuth } from "@/lib/AuthContext";
import { useProgressData } from "@/lib/useProgressData";
import { javascriptCourse } from "@/lib/courses/javascript-course";
import { reactCourse } from "@/lib/courses/react-course";
import { dsaCourse } from "@/lib/courses/dsa-course";
import { dbmsCourse } from "@/lib/courses/dbms-course";
import { osCourse } from "@/lib/courses/os-course";
import { cnCourse } from "@/lib/courses/cn-course";
import { sqlCourse } from "@/lib/courses/sql-course";
import type { Course } from "@/lib/courses/types";
import {
  User, Mail, Calendar, BookOpen, Trophy, Target, Clock, Mic2,
  CheckCircle2, MessageSquare, TrendingUp, BarChart2, Loader2,
  Star, Flame,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useStreak } from "@/lib/storage";

const allCourses: Course[] = [
  javascriptCourse, reactCourse, dsaCourse, dbmsCourse, osCourse, cnCourse, sqlCourse,
];

function StatCard({ icon: Icon, label, value, sub, color }: {
  icon: React.ElementType; label: string; value: string | number; sub?: string; color: string;
}) {
  return (
    <div className="glass-card rounded-2xl p-5 flex items-start gap-4">
      <div className={cn("h-10 w-10 rounded-xl flex items-center justify-center flex-shrink-0", color)}>
        <Icon style={{ width: 20, height: 20 }} />
      </div>
      <div>
        <p className="text-2xl font-bold">{value}</p>
        <p className="text-sm font-medium">{label}</p>
        {sub && <p className="text-xs text-muted-foreground mt-0.5">{sub}</p>}
      </div>
    </div>
  );
}

export default function Profile() {
  const { user } = useAuth();
  const { summary, topics, quizScores, mockSessions, hrAnswers, loading, error, reload } = useProgressData();
  const streak = useStreak();

  const totalTopics = allCourses.reduce((s, c) => s + c.topics.length, 0);
  const completedTopicIds = new Set(topics.map((t) => `${t.courseId}:${t.topicId}`));
  const overallPct = totalTopics > 0 ? Math.round((completedTopicIds.size / totalTopics) * 100) : 0;
  const remainingTopics = totalTopics - completedTopicIds.size;

  const recentQuizzes = [...quizScores]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 8);

  const recentMockSessions = [...mockSessions]
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  return (
    <Layout>
      <div className="flex flex-col gap-8 pb-10 max-w-5xl mx-auto">

        {/* Header */}
        <div className="animate-fade-up">
          <h1 className="text-3xl font-bold tracking-tight">
            My <span className="gradient-text">Profile</span>
          </h1>
          <p className="text-muted-foreground mt-1">Your learning journey and performance at a glance.</p>
        </div>

        {error && (
          <div role="alert" className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-300">
            <span>{error}</span>
            <button type="button" onClick={() => void reload()} className="self-start sm:self-auto rounded-lg border border-rose-500/30 px-3 py-1.5 font-medium hover:bg-rose-500/10">
              Try again
            </button>
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : (
          <>
            {/* User card */}
            <div className="glass-card rounded-2xl p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5 animate-fade-up">
              <div className="h-16 w-16 rounded-2xl bg-primary/20 border-2 border-primary/30 flex items-center justify-center flex-shrink-0">
                <span className="text-2xl font-bold text-primary">
                  {user?.name?.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <h2 className="text-xl font-bold">{user?.name}</h2>
                <div className="flex flex-wrap gap-4 mt-2 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <Mail style={{ width: 14, height: 14 }} /> {user?.email}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Calendar style={{ width: 14, height: 14 }} />
                    Joined {new Date(user?.createdAt || "").toLocaleDateString("en-IN", { year: "numeric", month: "long" })}
                  </span>
                  <span className="flex items-center gap-1.5 text-amber-500 font-semibold">
                    <Flame style={{ width: 14, height: 14 }} /> {streak} day streak
                  </span>
                </div>
              </div>

              {/* Overall completion ring */}
              <div className="flex flex-col items-center gap-1 flex-shrink-0">
                <div className="relative h-20 w-20">
                  <svg width="80" height="80" className="-rotate-90">
                    <circle cx="40" cy="40" r="32" fill="none" stroke="hsl(var(--muted))" strokeWidth="6" />
                    <circle cx="40" cy="40" r="32" fill="none" stroke="hsl(var(--primary))" strokeWidth="6"
                      strokeDasharray={`${(overallPct / 100) * 2 * Math.PI * 32} ${2 * Math.PI * 32}`}
                      strokeLinecap="round" style={{ transition: "stroke-dasharray 0.8s ease" }} />
                  </svg>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-lg font-bold">{overallPct}%</span>
                  </div>
                </div>
                <p className="text-xs text-muted-foreground font-medium">Overall</p>
              </div>
            </div>

            {/* Key stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 animate-fade-up">
              <StatCard icon={CheckCircle2} label="Topics Completed" value={completedTopicIds.size}
                sub={`${remainingTopics} remaining`} color="bg-emerald-500/10 text-emerald-500" />
              <StatCard icon={Target} label="Quizzes Taken" value={summary?.quizzesTaken ?? 0}
                sub={`Avg ${summary?.avgQuizScore ?? 0}%`} color="bg-primary/10 text-primary" />
              <StatCard icon={Mic2} label="Mock Interviews" value={summary?.mockSessionsCompleted ?? 0}
                sub={`Avg ${summary?.avgMockScore ?? 0}%`} color="bg-violet-500/10 text-violet-500" />
              <StatCard icon={MessageSquare} label="HR Answers Saved" value={hrAnswers.length}
                sub="across all categories" color="bg-rose-500/10 text-rose-500" />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {/* Per-course progress */}
              <div className="glass-card rounded-2xl p-6 animate-fade-up">
                <div className="flex items-center gap-2 mb-5">
                  <BookOpen style={{ width: 18, height: 18 }} className="text-primary" />
                  <h3 className="font-bold text-lg">Course Progress</h3>
                </div>
                <div className="space-y-4">
                  {allCourses.map((course) => {
                    const completedInCourse = topics.filter((t) => t.courseId === course.id).length;
                    const pct = Math.round((completedInCourse / course.topics.length) * 100);
                    return (
                      <div key={course.id}>
                        <div className="flex justify-between text-sm mb-1.5">
                          <span className="font-medium">{course.title.split("—")[0].trim()}</span>
                          <span className="text-muted-foreground text-xs">
                            {completedInCourse}/{course.topics.length} · {pct}%
                          </span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full bg-primary rounded-full transition-all duration-700"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Performance breakdown */}
              <div className="space-y-4 animate-fade-up">
                {/* Study time */}
                <div className="glass-card rounded-2xl p-5">
                  <div className="flex items-center gap-2 mb-3">
                    <Clock style={{ width: 16, height: 16 }} className="text-primary" />
                    <h3 className="font-semibold">Study Time</h3>
                  </div>
                  <p className="text-3xl font-bold">{Math.floor((summary?.studyMinutes ?? 0) / 60)}h {(summary?.studyMinutes ?? 0) % 60}m</p>
                  <p className="text-xs text-muted-foreground mt-1">Estimated from completed topics</p>
                </div>

                {/* Score breakdown */}
                <div className="glass-card rounded-2xl p-5">
                  <div className="flex items-center gap-2 mb-4">
                    <BarChart2 style={{ width: 16, height: 16 }} className="text-primary" />
                    <h3 className="font-semibold">Score Breakdown</h3>
                  </div>
                  <div className="space-y-3">
                    {[
                      { label: "Quiz Average", value: summary?.avgQuizScore ?? 0, color: "bg-primary" },
                      { label: "Mock Interview Avg", value: summary?.avgMockScore ?? 0, color: "bg-violet-500" },
                      { label: "Overall Progress", value: overallPct, color: "bg-emerald-500" },
                    ].map(({ label, value, color }) => (
                      <div key={label}>
                        <div className="flex justify-between text-sm mb-1">
                          <span className="text-muted-foreground">{label}</span>
                          <span className="font-bold">{value}%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div className={cn("h-full rounded-full transition-all duration-700", color)}
                            style={{ width: `${value}%` }} />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Recent Quiz Scores */}
            {recentQuizzes.length > 0 && (
              <div className="glass-card rounded-2xl p-6 animate-fade-up">
                <div className="flex items-center gap-2 mb-5">
                  <Star style={{ width: 18, height: 18 }} className="text-primary" />
                  <h3 className="font-bold text-lg">Recent Quiz Scores</h3>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="text-left text-muted-foreground text-xs border-b border-border/50">
                        <th className="pb-2 font-medium">Course</th>
                        <th className="pb-2 font-medium">Topic</th>
                        <th className="pb-2 font-medium text-right">Score</th>
                        <th className="pb-2 font-medium text-right">Date</th>
                      </tr>
                    </thead>
                    <tbody>
                      {recentQuizzes.map((q) => {
                        const pct = Math.round((q.score / q.total) * 100);
                        const course = allCourses.find((c) => c.id === q.courseId);
                        const topic = course?.topics.find((t) => t.id === q.topicId);
                        return (
                          <tr key={q.id} className="border-b border-border/30 last:border-0">
                            <td className="py-2.5 font-medium">{course?.title.split("—")[0].trim() ?? q.courseId}</td>
                            <td className="py-2.5 text-muted-foreground truncate max-w-[180px]">{topic?.title ?? q.topicId}</td>
                            <td className="py-2.5 text-right">
                              <span className={cn("font-bold px-2 py-0.5 rounded-md text-xs",
                                pct >= 80 ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                                  : pct >= 60 ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                                  : "bg-rose-500/10 text-rose-500"
                              )}>
                                {q.score}/{q.total} ({pct}%)
                              </span>
                            </td>
                            <td className="py-2.5 text-right text-muted-foreground text-xs">
                              {new Date(q.createdAt).toLocaleDateString("en-IN")}
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {/* Recent Mock Sessions */}
            {recentMockSessions.length > 0 && (
              <div className="glass-card rounded-2xl p-6 animate-fade-up">
                <div className="flex items-center gap-2 mb-5">
                  <TrendingUp style={{ width: 18, height: 18 }} className="text-primary" />
                  <h3 className="font-bold text-lg">Mock Interview History</h3>
                </div>
                <div className="space-y-3">
                  {recentMockSessions.map((s) => {
                    const pct = Math.round((s.score / s.total) * 100);
                    return (
                      <div key={s.id} className="flex items-center justify-between gap-4 py-2 border-b border-border/30 last:border-0">
                        <div>
                          <p className="font-medium text-sm">{s.role}</p>
                          <p className="text-xs text-muted-foreground capitalize">{s.roundType} round · {new Date(s.createdAt).toLocaleDateString("en-IN")}</p>
                        </div>
                        <div className={cn("text-sm font-bold px-3 py-1 rounded-lg",
                          pct >= 70 ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
                            : pct >= 50 ? "bg-amber-500/10 text-amber-600 dark:text-amber-400"
                            : "bg-rose-500/10 text-rose-500"
                        )}>
                          {pct}%
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Empty state for brand-new users */}
            {completedTopicIds.size === 0 && quizScores.length === 0 && mockSessions.length === 0 && (
              <div className="glass-card rounded-2xl p-10 text-center animate-fade-up border-dashed">
                <Trophy style={{ width: 40, height: 40 }} className="text-primary/30 mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-2">Start your journey</h3>
                <p className="text-muted-foreground text-sm max-w-sm mx-auto">
                  Complete course topics, take quizzes, and practice mock interviews. Your stats will appear here.
                </p>
              </div>
            )}
          </>
        )}
      </div>
    </Layout>
  );
}
