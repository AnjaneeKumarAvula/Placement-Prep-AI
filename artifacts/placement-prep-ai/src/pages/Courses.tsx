import { Layout } from "@/components/layout/Layout";
import { Link } from "wouter";
import { getCompletedCount } from "@/lib/courseStorage";
import { javascriptCourse } from "@/lib/courses/javascript-course";
import { dsaCourse } from "@/lib/courses/dsa-course";
import type { Course } from "@/lib/courses/types";
import { GraduationCap, GitBranch, Clock, BarChart2, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const allCourses: Course[] = [javascriptCourse, dsaCourse];

const courseIcons: Record<string, React.ReactNode> = {
  Code2: <GraduationCap style={{ width: 24, height: 24, color: "white" }} />,
  GitBranch: <GitBranch style={{ width: 24, height: 24, color: "white" }} />,
};

const levelColors: Record<string, string> = {
  Beginner: "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20",
  Intermediate: "bg-amber-500/10 text-amber-600 dark:text-amber-400 border-amber-500/20",
  Advanced: "bg-rose-500/10 text-rose-500 border-rose-500/20",
  "All Levels": "bg-primary/10 text-primary border-primary/20",
};

export default function Courses() {
  return (
    <Layout>
      <div className="flex flex-col gap-8 pb-10">
        <div className="animate-fade-up">
          <h1 className="text-3xl font-bold tracking-tight">
            Learning <span className="gradient-text">Paths</span>
          </h1>
          <p className="text-muted-foreground mt-1">
            Master skills through structured, topic-by-topic courses with quizzes and progress tracking.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {allCourses.map((course, idx) => {
            const completedCount = getCompletedCount(course.id);
            const pct = Math.round((completedCount / course.totalTopics) * 100);
            return (
              <div
                key={course.id}
                className="glass-card rounded-2xl p-6 flex flex-col animate-fade-up"
                style={{ animationDelay: `${idx * 80}ms`, animationFillMode: "both" }}
              >
                <div className="flex items-start justify-between mb-4">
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

                <h2 className="text-xl font-bold mb-1">{course.title}</h2>
                <p className="text-sm text-muted-foreground mb-4 flex-1">{course.description}</p>

                <div className="flex items-center gap-4 text-xs text-muted-foreground mb-4">
                  <span className="flex items-center gap-1">
                    <Clock style={{ width: 12, height: 12 }} />
                    {course.estimatedHours}h
                  </span>
                  <span className="flex items-center gap-1">
                    <BarChart2 style={{ width: 12, height: 12 }} />
                    {course.totalTopics} topics
                  </span>
                </div>

                <div className="mb-4">
                  <div className="flex justify-between text-xs text-muted-foreground mb-1.5">
                    <span>{completedCount}/{course.totalTopics} completed</span>
                    <span>{pct}%</span>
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
                    className="btn-premium text-white w-full py-2.5 rounded-xl text-sm font-semibold flex items-center justify-center gap-2"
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
