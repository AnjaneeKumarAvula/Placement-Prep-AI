import { Layout } from "@/components/layout/Layout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { useQuizHistory } from "@/lib/storage";
import { useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  Legend
} from "recharts";

export default function Analytics() {
  const [quizHistory] = useQuizHistory();

  const { chartData, radarData, strongAreas, weakAreas } = useMemo(() => {
    // Process history for bar chart (last 10 sessions)
    const recentHistory = [...quizHistory].slice(-10).map((h, i) => ({
      name: `S${i + 1}`,
      score: Math.round((h.score / h.total) * 100),
      category: h.category,
      date: new Date(h.date).toLocaleDateString()
    }));

    // Process history for radar chart and strengths/weaknesses
    const categoryStats: Record<string, { totalScore: number, maxScore: number, attempts: number }> = {};
    
    quizHistory.forEach(h => {
      // Extract base category (e.g., "Aptitude - Quantitative" -> "Quantitative")
      let cat = h.category;
      if (cat.includes(' - ')) {
        cat = cat.split(' - ')[1];
      } else if (cat.startsWith('Aptitude') || cat.startsWith('JavaScript') || cat.startsWith('Technical')) {
         cat = cat.replace(/(Aptitude|JavaScript|Technical) - /, '');
      }

      if (!categoryStats[cat]) {
        categoryStats[cat] = { totalScore: 0, maxScore: 0, attempts: 0 };
      }
      categoryStats[cat].totalScore += h.score;
      categoryStats[cat].maxScore += h.total;
      categoryStats[cat].attempts += 1;
    });

    const processedRadarData = Object.entries(categoryStats).map(([subject, stats]) => ({
      subject,
      score: Math.round((stats.totalScore / stats.maxScore) * 100),
      fullMark: 100
    }));

    // Identify strong and weak areas based on average score > 80% or < 60%
    const strong: string[] = [];
    const weak: string[] = [];
    
    processedRadarData.forEach(d => {
      if (d.score >= 80) strong.push(`${d.subject} (${d.score}%)`);
      else if (d.score < 60) weak.push(`${d.subject} (${d.score}%)`);
    });

    return { 
      chartData: recentHistory, 
      radarData: processedRadarData,
      strongAreas: strong,
      weakAreas: weak
    };
  }, [quizHistory]);

  return (
    <Layout>
      <div className="flex flex-col gap-6 max-w-6xl mx-auto">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-foreground">Progress Analytics</h1>
          <p className="text-muted-foreground mt-2">Track your improvement across different subjects over time.</p>
        </div>

        {quizHistory.length === 0 ? (
          <Card className="mt-8 border-dashed bg-muted/20">
            <CardContent className="flex flex-col items-center justify-center py-20 text-center">
              <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
                <BarChart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2">No data yet</h3>
              <p className="text-muted-foreground max-w-md">
                Complete a few quizzes in Aptitude, JavaScript, or Technical sections to see your analytics here.
              </p>
            </CardContent>
          </Card>
        ) : (
          <>
            <div className="grid md:grid-cols-2 gap-6 mt-4">
              <Card className="border-sidebar-border shadow-sm">
                <CardHeader>
                  <CardTitle>Recent Session Scores (%)</CardTitle>
                  <CardDescription>Your performance in the last 10 quizzes.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                        <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" />
                        <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                        <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`} />
                        <Tooltip 
                          cursor={{ fill: 'hsl(var(--muted))' }}
                          contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '8px' }}
                        />
                        <Bar dataKey="score" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} maxBarSize={50} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-sidebar-border shadow-sm">
                <CardHeader>
                  <CardTitle>Skills Radar</CardTitle>
                  <CardDescription>Visual breakdown of your strengths by category.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                        <PolarGrid stroke="hsl(var(--border))" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: 'hsl(var(--foreground))', fontSize: 12 }} />
                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                        <Radar name="Score" dataKey="score" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.4} />
                        <Tooltip />
                      </RadarChart>
                    </ResponsiveContainer>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-sidebar-border shadow-sm bg-green-50/50 dark:bg-green-950/10 border-green-200 dark:border-green-900/50">
                <CardHeader>
                  <CardTitle className="text-green-700 dark:text-green-400">Strong Areas (≥ 80%)</CardTitle>
                </CardHeader>
                <CardContent>
                  {strongAreas.length > 0 ? (
                    <ul className="list-disc list-inside space-y-2 text-foreground">
                      {strongAreas.map((area, i) => <li key={i}>{area}</li>)}
                    </ul>
                  ) : (
                    <p className="text-muted-foreground text-sm">Keep practicing! You'll get there.</p>
                  )}
                </CardContent>
              </Card>

              <Card className="border-sidebar-border shadow-sm bg-red-50/50 dark:bg-red-950/10 border-red-200 dark:border-red-900/50">
                <CardHeader>
                  <CardTitle className="text-red-700 dark:text-red-400">Needs Improvement (&lt; 60%)</CardTitle>
                </CardHeader>
                <CardContent>
                  {weakAreas.length > 0 ? (
                    <ul className="list-disc list-inside space-y-2 text-foreground">
                      {weakAreas.map((area, i) => <li key={i}>{area}</li>)}
                    </ul>
                  ) : (
                    <p className="text-muted-foreground text-sm">Great job! You don't have any major weak areas right now.</p>
                  )}
                </CardContent>
              </Card>
            </div>
          </>
        )}
      </div>
    </Layout>
  );
}
