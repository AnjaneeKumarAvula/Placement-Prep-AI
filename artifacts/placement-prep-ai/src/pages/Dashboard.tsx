import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { PomodoroTimer } from "@/components/PomodoroTimer";
import { useQuizHistory, useStudyTime, useStreak } from "@/lib/storage";
import { quotes } from "@/lib/quotes";
import { useEffect, useState, useMemo } from "react";
import { aptitudeQuestions } from "@/lib/questions/aptitude";
import { BrainCircuit, Code2, TerminalSquare, Trophy, Clock, Target, ArrowRight } from "lucide-react";

export default function Dashboard() {
  const [quizHistory] = useQuizHistory();
  const [studyTime] = useStudyTime();
  const streak = useStreak();
  const [quote, setQuote] = useState("");

  useEffect(() => {
    // Pick a random quote on mount
    setQuote(quotes[Math.floor(Math.random() * quotes.length)]);
  }, []);

  const stats = useMemo(() => {
    const totalQuizzes = quizHistory.length;
    const avgScore = totalQuizzes > 0 
      ? Math.round(quizHistory.reduce((acc, curr) => acc + (curr.score / curr.total), 0) / totalQuizzes * 100) 
      : 0;
      
    const hours = Math.floor(studyTime / 3600);
    const minutes = Math.floor((studyTime % 3600) / 60);
    const formattedTime = hours > 0 ? `${hours}h ${minutes}m` : `${minutes}m`;

    return { totalQuizzes, avgScore, formattedTime };
  }, [quizHistory, studyTime]);

  return (
    <Layout>
      <div className="flex flex-col gap-8 pb-10">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground">Welcome back</h1>
            <p className="text-muted-foreground mt-1">Ready to ace your upcoming interviews?</p>
          </div>
          
          <div className="bg-accent/10 border border-accent/20 text-accent-foreground px-4 py-3 rounded-lg max-w-md">
            <p className="text-sm italic font-serif">"{quote}"</p>
          </div>
        </div>

        {/* Top Stats Row */}
        <div className="grid gap-4 md:grid-cols-4">
          <Card className="border-sidebar-border shadow-sm">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Current Streak</p>
                <h3 className="text-3xl font-bold text-accent">{streak} <span className="text-xl">Days</span></h3>
              </div>
              <div className="h-12 w-12 rounded-full bg-accent/10 flex items-center justify-center">
                <Trophy className="h-6 w-6 text-accent" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-sidebar-border shadow-sm">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Quizzes Done</p>
                <h3 className="text-3xl font-bold text-primary">{stats.totalQuizzes}</h3>
              </div>
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Target className="h-6 w-6 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-sidebar-border shadow-sm">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Avg Score</p>
                <h3 className="text-3xl font-bold text-primary">{stats.avgScore}%</h3>
              </div>
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <BrainCircuit className="h-6 w-6 text-primary" />
              </div>
            </CardContent>
          </Card>
          
          <Card className="border-sidebar-border shadow-sm">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Study Time</p>
                <h3 className="text-3xl font-bold text-primary">{stats.formattedTime}</h3>
              </div>
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <Clock className="h-6 w-6 text-primary" />
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {/* Main content area */}
          <div className="md:col-span-2 space-y-6">
            <Card className="border-sidebar-border shadow-sm">
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Target className="mr-2 h-5 w-5 text-primary" />
                  Daily Challenge
                </CardTitle>
                <CardDescription>One random question to keep your skills sharp.</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="p-4 rounded-lg bg-secondary/50 border mb-4">
                  <p className="font-medium text-foreground mb-2">
                    {aptitudeQuestions[0]?.question || "Loading daily challenge..."}
                  </p>
                  <p className="text-sm text-muted-foreground">Category: {aptitudeQuestions[0]?.category}</p>
                </div>
                <Link href="/aptitude">
                  <Button className="w-full sm:w-auto">
                    Solve Challenge <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <h2 className="text-xl font-bold tracking-tight mt-8 mb-4">Quick Start</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <Card className="hover:border-primary/50 transition-colors group cursor-pointer border-sidebar-border">
                <Link href="/aptitude">
                  <CardHeader className="pb-2">
                    <BrainCircuit className="h-8 w-8 text-primary mb-2 group-hover:scale-110 transition-transform" />
                    <CardTitle className="text-lg">Aptitude</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Quant, Logic & Verbal reasoning.</p>
                  </CardContent>
                </Link>
              </Card>
              
              <Card className="hover:border-primary/50 transition-colors group cursor-pointer border-sidebar-border">
                <Link href="/javascript">
                  <CardHeader className="pb-2">
                    <Code2 className="h-8 w-8 text-primary mb-2 group-hover:scale-110 transition-transform" />
                    <CardTitle className="text-lg">JavaScript</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">Core JS concepts for frontend roles.</p>
                  </CardContent>
                </Link>
              </Card>
            </div>
          </div>

          {/* Sidebar content area */}
          <div className="space-y-6">
            <PomodoroTimer />
            
            <Card className="border-sidebar-border shadow-sm">
              <CardHeader>
                <CardTitle className="text-lg">Recent Activity</CardTitle>
              </CardHeader>
              <CardContent>
                {quizHistory.length > 0 ? (
                  <div className="space-y-4">
                    {quizHistory.slice(-5).reverse().map((record, i) => (
                      <div key={i} className="flex justify-between items-center text-sm border-b pb-2 last:border-0 last:pb-0">
                        <div>
                          <p className="font-medium">{record.category}</p>
                          <p className="text-xs text-muted-foreground">
                            {new Date(record.date).toLocaleDateString()}
                          </p>
                        </div>
                        <div className="font-bold">
                          {Math.round((record.score / record.total) * 100)}%
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-sm text-muted-foreground text-center py-4">No activity yet. Start a quiz!</p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </Layout>
  );
}
