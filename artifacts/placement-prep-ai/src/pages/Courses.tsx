import { Layout } from "@/components/layout/Layout";
import { Link } from "wouter";
import { useProgressData } from "@/lib/useProgressData";
import { javascriptCourse } from "@/lib/courses/javascript-course";
import { dsaCourse } from "@/lib/courses/dsa-course";
import { reactCourse } from "@/lib/courses/react-course";
import { dbmsCourse } from "@/lib/courses/dbms-course";
import { osCourse } from "@/lib/courses/os-course";
import { cnCourse } from "@/lib/courses/cn-course";
import { sqlCourse } from "@/lib/courses/sql-course";
import type { Course } from "@/lib/courses/types";
import {
  GraduationCap, GitBranch, Clock, BarChart2, ChevronRight,
  Atom, Database, Cpu, Network, Table2, Loader2,
} from "lucide-react";
import { cn } from "@/lib/utils";

const allCourses: Course[] = [
  javascriptCourse,
  reactCourse,
  dsaCourse,
  dbmsCourse,
  osCourse,
  cnCourse,
  sqlCourse,
];

const courseIcons: Record<string, React.ReactNode> = {
  Code2: <GraduationCap style={{ width: 24, height: 24, color: "white" }} />,
  GitBranch: <GitBranch style={{ width: 24, height: 24, color: "white" }} />,
  Atom: <Atom style={{ width: 24, height: 24, color: "white" }} />,
  Database: <Database style={{ width: 24, height: 24, color: "white" }} />,
  Cpu: <Cpu style={{ width: 24, height: 24, color: "white" }} />,
  Network: <Network style={{ width: 24, height: 24, color: "white" }} />,
  Table: <Table2 style={{ width: 24, height: 24, color: "white" }} />,
};

const levelColors: Record<string, string> = {
  Beginner: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  Intermediate: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  Advanced: "bg-rose-500/10 text-rose-500 border-rose-500/20",
  "All Levels": "bg-primary/10 text-primary border-primary/20",
};

const courseAccentColors: Record<string, string> = {
  javascript: "from-yellow-500/20 to-transparent",
  react: "from-sky-500/20 to-transparent",
  dsa: "from-violet-500/20 to-transparent",
  dbms: "from-emerald-500/20 to-transparent",
  os: "from-rose-500/20 to-transparent",
  cn: "from-orange-500/20 to-transparent",
  sql: "from-blue-500/20 to-transparent",
};

export default function Courses() {
  const { topics, loading, error, reload } = useProgressData();

  return (
    <Layout>
      <div className="flex flex-col gap-8 pb-10">
        <div className="animate-fade-up">
          <h1 className="text-3xl font-bold tracking-tight">
            Learning <span className="gradient-text">Paths</span>
          </h1>
          <p className="text-muted-foreground mt-1">
            {allCourses.length} complete courses from beginner to advanced — with quizzes, exercises, and progress tracking.
          </p>
        </div>

        {error && (
          <div role="alert" className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-700 dark:text-rose-300">
            <span>{error}</span>
            <button type="button" onClick={() => void reload()} className="self-start sm:self-auto rounded-lg border border-rose-500/30 px-3 py-1.5 font-medium hover:bg-rose-500/10">
              Try again
            </button>
          </div>
        )}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {allCourses.map((course, idx) => {
            const completedCount = topics.filter((topic) => topic.courseId === course.id).length;
            const pct = Math.round((completedCount / course.totalTopics) * 100);
            const accentGradient = courseAccentColors[course.id] || "from-primary/20 to-transparent";
            return (
              <div
                key={course.id}
                className="glass-card rounded-2xl p-6 flex flex-col animate-fade-up relative overflow-hidden"
                style={{ animationDelay: `${idx * 80}ms`, animationFillMode: "both" }}
              >
                {/* Accent gradient */}
                <div className={cn("absolute inset-0 bg-gradient-to-br pointer-events-none", accentGradient)} />

                <div className="relative flex items-start justify-between mb-4">
                  <div className="h-12 w-12 rounded-xl bg-primary flex items-center justify-center flex-shrink-0"
                    style={{ boxShadow: "0 0 16px rgba(139,92,246,0.3)" }}>
                    {courseIcons[course.icon] ?? <GraduationCap style={{ width: 24, height: 24, color: "white" }} />}
                  </div>
                  <span className={cn(
                    "text-xs px-2.5 py-1 rounded-full border font-medium",
                    levelColors[course.level] || levelColors["All Levels"]
                  )}>
                    {course.level}
                  </span>
                </div>

                <h2 className="relative text-xl font-bold mb-1">{course.title}</h2>
                <p className="relative text-sm text-muted-foreground mb-4 flex-1">{course.description}</p>

                <div className="relative flex items-center gap-4 text-xs text-muted-foreground mb-4">
                  <span className="flex items-center gap-1">
                    <Clock style={{ width: 12, height: 12 }} />
                    {course.estimatedHours}h
                  </span>
                  <span className="flex items-center gap-1">
                    <BarChart2 style={{ width: 12, height: 12 }} />
                    {course.totalTopics} topics
                  </span>
                </div>

                <div className="relative mb-4">
                  <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
                   <span>{loading ? <Loader2 className="inline h-3 w-3 animate-spin" /> : `${completedCount}/${course.totalTopics} completed`}</span>
                   <span>{loading ? "…" : `${pct}%`}</span>
                  </div>
                  <div className="h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-full transition-all duration-500"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>

                <Link href={`/courses/${course.id}`}>
                  <button
                    className="relative btn-premium text-white w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
                    data-testid={`btn-start-course-${course.id}`}
                  >
                     {completedCount > 0 ? "Continue Learning" : "Start Learning"}
                    <ChevronRight style={{ width: 16, height: 16 }} />
                  </button>
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </Layout>
  );
}
