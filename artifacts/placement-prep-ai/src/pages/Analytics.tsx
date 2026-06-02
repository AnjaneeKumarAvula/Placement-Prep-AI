import { Layout } from "@/components/layout/Layout";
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
  Radar
} from "recharts";
import { motion } from "framer-motion";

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
      <motion.div className="flex flex-col gap-6 max-w-6xl mx-auto animate-fade-up">
        <motion.div 
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <h1 className="text-3xl font-bold tracking-tight text-foreground gradient-text inline-block">Progress Analytics</h1>
          <p className="text-muted-foreground mt-2 text-lg">Track your improvement across different subjects over time.</p>
        </motion.div>

        {quizHistory.length === 0 ? (
          <div className="mt-8 glass-card border-dashed bg-muted/10 rounded-2xl p-6">
            <div className="flex flex-col items-center justify-center py-20 text-center">
              <div className="h-16 w-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
                <BarChart className="h-8 w-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold mb-2 text-foreground">No data yet</h3>
              <p className="text-muted-foreground max-w-md">
                Complete a few quizzes in Aptitude, JavaScript, or Technical sections to see your analytics here.
              </p>
            </div>
          </div>
        ) : (
          <>
            <div className="grid md:grid-cols-2 gap-6 mt-4">
              <div className="glass-card rounded-2xl p-6">
                <div className="mb-6">
                  <h3 className="text-xl font-semibold">Recent Session Scores (%)</h3>
                  <p className="text-sm text-muted-foreground mt-1">Your performance in the last 10 quizzes.</p>
                </div>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={chartData} margin={{ top: 20, right: 30, left: 0, bottom: 5 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="hsl(var(--border))" opacity={0.5} />
                      <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                      <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`} />
                      <Tooltip 
                        cursor={{ fill: 'hsl(var(--muted))', opacity: 0.4 }}
                        contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '12px', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
                      />
                      <Bar dataKey="score" fill="hsl(var(--primary))" radius={[6, 6, 0, 0]} maxBarSize={50} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              <div className="glass-card rounded-2xl p-6">
                <div className="mb-6">
                  <h3 className="text-xl font-semibold">Skills Radar</h3>
                  <p className="text-sm text-muted-foreground mt-1">Visual breakdown of your strengths by category.</p>
                </div>
                <div className="h-[300px] w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="70%" data={radarData}>
                      <PolarGrid stroke="hsl(var(--border))" opacity={0.5} />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: 'hsl(var(--foreground))', fontSize: 12, fontWeight: 500 }} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                      <Radar name="Score" dataKey="score" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.4} />
                      <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--card))', borderColor: 'hsl(var(--border))', borderRadius: '12px' }} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="glass-card rounded-2xl p-6 bg-emerald-500/5 dark:bg-emerald-900/10 border-emerald-500/20">
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-emerald-700 dark:text-emerald-400">Strong Areas (≥ 80%)</h3>
                </div>
                <div>
                  {strongAreas.length > 0 ? (
                    <ul className="list-disc list-inside space-y-2 text-foreground font-medium">
                      {strongAreas.map((area, i) => <li key={i}>{area}</li>)}
                    </ul>
                  ) : (
                    <p className="text-muted-foreground text-sm">Keep practicing! You'll get there.</p>
                  )}
                </div>
              </div>

              <div className="glass-card rounded-2xl p-6 bg-rose-500/5 dark:bg-rose-900/10 border-rose-500/20">
                <div className="mb-4">
                  <h3 className="text-lg font-semibold text-rose-700 dark:text-rose-400">Needs Improvement (&lt; 60%)</h3>
                </div>
                <div>
                  {weakAreas.length > 0 ? (
                    <ul className="list-disc list-inside space-y-2 text-foreground font-medium">
                      {weakAreas.map((area, i) => <li key={i}>{area}</li>)}
                    </ul>
                  ) : (
                    <p className="text-muted-foreground text-sm">Great job! You don't have any major weak areas right now.</p>
                  )}
                </div>
              </div>
            </div>
          </>
        )}
      </motion.div>
    </Layout>
  );
}
