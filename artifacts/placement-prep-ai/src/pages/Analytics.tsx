import { Layout } from "@/components/layout/Layout";
import { useProgressData } from "@/lib/useProgressData";
import { useMemo } from "react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, LineChart, Line,
} from "recharts";
import { motion } from "framer-motion";
import { Loader2, BarChart2 } from "lucide-react";
import { javascriptCourse } from "@/lib/courses/javascript-course";
import { reactCourse } from "@/lib/courses/react-course";
import { dsaCourse } from "@/lib/courses/dsa-course";
import { dbmsCourse } from "@/lib/courses/dbms-course";
import { osCourse } from "@/lib/courses/os-course";
import { cnCourse } from "@/lib/courses/cn-course";
import { sqlCourse } from "@/lib/courses/sql-course";
import type { Course } from "@/lib/courses/types";

const allCourses: Course[] = [
  javascriptCourse, reactCourse, dsaCourse, dbmsCourse, osCourse, cnCourse, sqlCourse,
];

const courseShortNames: Record<string, string> = {
  javascript: "JS", react: "React", dsa: "DSA",
  dbms: "DBMS", os: "OS", cn: "CN", sql: "SQL",
};

export default function Analytics() {
  const { quizScores, mockSessions, topics, summary, loading, error, reload } = useProgressData();

  const { recentScores, radarData, strongAreas, weakAreas, courseProgress, trendData } = useMemo(() => {
    // Last 10 quiz sessions — bar chart
    const sorted = [...quizScores].sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    const recentScores = sorted.slice(-10).map((q, i) => ({
      name: `Q${i + 1}`,
      score: Math.round((q.score / q.total) * 100),
      course: courseShortNames[q.courseId] ?? q.courseId,
    }));

    // Per-course avg for radar
    const courseStats: Record<string, { total: number; max: number }> = {};
    quizScores.forEach((q) => {
      const key = courseShortNames[q.courseId] ?? q.courseId;
      if (!courseStats[key]) courseStats[key] = { total: 0, max: 0 };
      courseStats[key].total += q.score;
      courseStats[key].max += q.total;
    });
    const radarData = Object.entries(courseStats).map(([subject, s]) => ({
      subject,
      score: s.max > 0 ? Math.round((s.total / s.max) * 100) : 0,
      fullMark: 100,
    }));

    const strongAreas = radarData.filter((d) => d.score >= 80).map((d) => `${d.subject} (${d.score}%)`);
    const weakAreas = radarData.filter((d) => d.score < 60 && d.score > 0).map((d) => `${d.subject} (${d.score}%)`);

    // Per-course completion progress
    const courseProgress = allCourses.map((course) => {
      const done = topics.filter((t) => t.courseId === course.id).length;
      const pct = Math.round((done / course.topics.length) * 100);
      return {
        name: courseShortNames[course.id] ?? course.id,
        completed: done,
        total: course.topics.length,
        pct,
      };
    });

    // Mock interview trend
    const sortedSessions = [...mockSessions]
      .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
      .slice(-8)
      .map((s, i) => ({
        name: `M${i + 1}`,
        score: Math.round((s.score / s.total) * 100),
        role: s.role.split(" ")[0],
      }));

    return { recentScores, radarData, strongAreas, weakAreas, courseProgress, trendData: sortedSessions };
  }, [quizScores, mockSessions, topics]);

  const hasData = quizScores.length > 0 || topics.length > 0 || mockSessions.length > 0;

  return (
    <Layout>
      <motion.div className="flex flex-col gap-6 max-w-6xl mx-auto pb-10"
        initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>

        <div>
          <h1 className="text-3xl font-bold tracking-tight gradient-text inline-block">Progress Analytics</h1>
          <p className="text-muted-foreground mt-1">Track improvement across courses, quizzes, and mock interviews.</p>
        </div>

        {error && (
          <div role="alert" className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-300">
            <span>{error}</span>
            <button type="button" onClick={() => void reload()} className="self-start sm:self-auto rounded-lg border border-rose-500/30 px-3 py-1.5 font-medium hover:bg-rose-500/10">
              Try again
            </button>
          </div>
        )}

        {/* Summary stats */}
        {summary && (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { label: "Topics Done", value: summary.topicsCompleted },
              { label: "Quizzes Taken", value: summary.quizzesTaken },
              { label: "Quiz Avg", value: `${summary.avgQuizScore}%` },
              { label: "Mock Sessions", value: summary.mockSessionsCompleted },
              { label: "Mock Avg", value: `${summary.avgMockScore}%` },
              { label: "Study Time", value: `${Math.floor(summary.studyMinutes / 60)}h ${summary.studyMinutes % 60}m` },
            ].map(({ label, value }) => (
              <div key={label} className="glass-card rounded-xl p-3 text-center">
                <p className="text-xl font-bold">{value}</p>
                <p className="text-xs text-muted-foreground mt-0.5">{label}</p>
              </div>
            ))}
          </div>
        )}

        {loading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
          </div>
        ) : !hasData ? (
          <div className="mt-8 glass-card border-dashed bg-muted/10 rounded-2xl p-6">
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <BarChart2 className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No data yet</h3>
              <p className="text-muted-foreground max-w-md">
                Complete course topics, take quizzes, or run mock interviews to see your analytics here.
              </p>
            </div>
          </div>
        ) : (
          <>
            {/* Charts row 1 */}
            <div className="grid md:grid-cols-2 gap-6">
              {recentScores.length > 0 && (
                <div className="glass-card rounded-2xl p-6">
                  <h3 className="text-lg font-semibold mb-1">Recent Quiz Scores</h3>
                  <p className="text-sm text-muted-foreground mb-4">Last {recentScores.length} quiz attempts.</p>
                  <div className="h-[260px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={recentScores} margin={{ top: 10, right: 10, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.5} />
                        <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
                        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}%`} domain={[0, 100]} />
                        <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "12px" }}
                          formatter={(v: number) => [`${v}%`, "Score"]} />
                        <Bar dataKey="score" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} maxBarSize={48} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}

              {radarData.length > 0 && (
                <div className="glass-card rounded-2xl p-6">
                  <h3 className="text-lg font-semibold mb-1">Skills Radar</h3>
                  <p className="text-sm text-muted-foreground mb-4">Average score by course.</p>
                  <div className="h-[260px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                        <PolarGrid stroke="hsl(var(--border))" opacity={0.5} />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: "hsl(var(--foreground))", fontSize: 12, fontWeight: 500 }} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                        <Radar name="Score" dataKey="score" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.4} />
                        <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "12px" }}
                          formatter={(v: number) => [`${v}%`, "Avg Score"]} />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              )}
            </div>

            {/* Course completion + Mock trend */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="glass-card rounded-2xl p-6">
                <h3 className="text-lg font-semibold mb-4">Course Completion</h3>
                <div className="space-y-3">
                  {courseProgress.map(({ name, completed, total, pct }) => (
                    <div key={name}>
                      <div className="flex justify-between text-sm mb-1">
                        <span className="font-medium">{name}</span>
                        <span className="text-muted-foreground">{completed}/{total} · {pct}%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div className="h-full bg-primary rounded-full transition-all duration-700"
                          style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {trendData.length > 0 ? (
                <div className="glass-card rounded-2xl p-6">
                  <h3 className="text-lg font-semibold mb-1">Mock Interview Trend</h3>
                  <p className="text-sm text-muted-foreground mb-4">Score progression over sessions.</p>
                  <div className="h-[220px]">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={trendData} margin={{ top: 10, right: 10, left: -10, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.5} />
                        <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} />
                        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={11} tickLine={false} axisLine={false} domain={[0, 100]} />
                        <Tooltip contentStyle={{ backgroundColor: "hsl(var(--card))", borderColor: "hsl(var(--border))", borderRadius: "12px" }}
                          formatter={(v: number) => [`${v}%`, "Score"]} />
                        <Line type="monotone" dataKey="score" stroke="hsl(var(--primary))" strokeWidth={2.5} dot={{ fill: "hsl(var(--primary))", r: 4 }} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              ) : (
                <div className="glass-card rounded-2xl p-6 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-muted-foreground text-sm">Complete mock interviews to see your trend.</p>
                  </div>
                </div>
              )}
            </div>

            {/* Strong / Weak areas */}
            <div className="grid md:grid-cols-2 gap-6">
              <div className="glass-card rounded-2xl p-6 bg-emerald-500/5 border-emerald-500/20">
                <h3 className="text-lg font-semibold text-emerald-700 dark:text-emerald-400 mb-3">Strong Areas ≥ 80%</h3>
                {strongAreas.length > 0 ? (
                  <ul className="list-disc list-inside space-y-2 text-sm font-medium">
                    {strongAreas.map((a, i) => <li key={i}>{a}</li>)}
                  </ul>
                ) : (
                  <p className="text-muted-foreground text-sm">Keep practicing! You'll get there.</p>
                )}
              </div>
              <div className="glass-card rounded-2xl p-6 bg-rose-500/5 border-rose-500/20">
                <h3 className="text-lg font-semibold text-rose-700 dark:text-rose-400 mb-3">Needs Improvement &lt; 60%</h3>
                {weakAreas.length > 0 ? (
                  <ul className="list-disc list-inside space-y-2 text-sm font-medium">
                    {weakAreas.map((a, i) => <li key={i}>{a}</li>)}
                  </ul>
                ) : (
                  <p className="text-muted-foreground text-sm">Great job! No major weak areas right now.</p>
                )}
              </div>
            </div>
          </>
        )}
      </motion.div>
    </Layout>
  );
}
