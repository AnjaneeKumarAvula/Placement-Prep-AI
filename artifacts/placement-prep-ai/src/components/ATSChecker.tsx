import { useState, useCallback } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { ScanSearch, ChevronRight, CheckCircle2, XCircle, AlertCircle, Sparkles, RefreshCw } from "lucide-react";

// ─── ATS Analysis Engine ──────────────────────────────────────────────────────

const STOP_WORDS = new Set([
  "a","an","the","and","or","but","in","on","at","to","for","of","with","by",
  "from","is","are","was","were","be","been","being","have","has","had","do",
  "does","did","will","would","could","should","may","might","must","shall",
  "we","our","you","your","they","their","it","its","this","that","these",
  "those","i","my","me","he","she","him","her","his","us","all","any","each",
  "both","few","more","most","other","some","such","no","not","only","own",
  "same","so","than","too","very","just","as","if","about","above","after",
  "also","up","out","into","then","than","over","under","again","further",
  "once","here","there","when","where","why","how","who","what","which",
  "can","need","well","new","good","great","strong","work","working","use",
  "using","able","time","year","years","company","role","position","team",
  "knowledge","understanding","experience","ability","skills","skill",
  "looking","seeking","preferred","required","responsibilities","duties",
  "following","including","however","through","within","without","between",
]);

const ACTION_VERBS = [
  "achieved","architected","automated","boosted","built","collaborated",
  "created","delivered","deployed","designed","developed","drove","engineered",
  "enhanced","established","executed","implemented","improved","integrated",
  "launched","led","managed","mentored","migrated","optimized","orchestrated",
  "owned","pioneered","reduced","refactored","resolved","scaled","shipped",
  "spearheaded","streamlined","transformed","utilized","validated","maintained",
  "analyzed","configured","coordinated","conducted","debugged","documented",
  "established","evaluated","facilitated","generated","identified","increased",
  "initiated","introduced","investigated","leveraged","operated","performed",
  "planned","produced","provided","published","researched","reviewed","secured",
  "supervised","tested","trained","upgraded","wrote",
];

function tokenize(text: string): string[] {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s+#.]/g, " ")
    .split(/\s+/)
    .filter(w => w.length > 1);
}

function extractKeywords(text: string): string[] {
  const tokens = tokenize(text);
  const seen = new Set<string>();
  const keywords: string[] = [];

  // Multi-word tech terms first
  const multiWord = [
    "machine learning","deep learning","natural language processing","computer vision",
    "data structures","algorithms","object oriented","functional programming",
    "rest api","graphql","web services","microservices","continuous integration",
    "continuous deployment","test driven","agile methodology","scrum","kanban",
    "version control","cloud computing","big data","data analysis",
    "full stack","front end","back end","user experience","user interface",
  ];

  const lower = text.toLowerCase();
  for (const phrase of multiWord) {
    if (lower.includes(phrase) && !seen.has(phrase)) {
      seen.add(phrase);
      keywords.push(phrase);
    }
  }

  for (const token of tokens) {
    if (!STOP_WORDS.has(token) && token.length > 2 && !seen.has(token)) {
      seen.add(token);
      keywords.push(token);
    }
  }

  return keywords;
}

function scoreKeywords(resumeText: string, jdText: string) {
  const jdKeywords = extractKeywords(jdText);
  const resumeLower = resumeText.toLowerCase();

  const matched: string[] = [];
  const missing: string[] = [];

  for (const kw of jdKeywords) {
    if (resumeLower.includes(kw)) {
      matched.push(kw);
    } else {
      missing.push(kw);
    }
  }

  const ratio = jdKeywords.length > 0 ? matched.length / jdKeywords.length : 0;
  return {
    score: Math.round(ratio * 40),
    max: 40,
    matched: matched.slice(0, 30),
    missing: missing.slice(0, 30),
    total: jdKeywords.length,
    matchedCount: matched.length,
  };
}

function scoreActionVerbs(resumeText: string) {
  const lower = resumeText.toLowerCase();
  const found = ACTION_VERBS.filter(v => lower.includes(v));
  const unique = new Set(found).size;
  const score = Math.min(15, Math.round((unique / 8) * 15));
  return { score, max: 15, found: [...new Set(found)].slice(0, 12), count: unique };
}

function scoreQuantifiedImpact(resumeText: string) {
  const patterns = [
    /\d+%/g,
    /\$[\d,]+/g,
    /\d+x\b/g,
    /\b\d{4,}\b/g,
    /\b\d+\s*(times|hours|users|customers|requests|days|weeks|months|team members|engineers)\b/gi,
    /improved.*\d|reduced.*\d|increased.*\d|saved.*\d|grew.*\d/gi,
  ];
  let count = 0;
  for (const p of patterns) {
    count += (resumeText.match(p) || []).length;
  }
  const score = Math.min(15, Math.round(Math.min(count / 5, 1) * 15));
  return { score, max: 15, count };
}

function scoreSections(resumeText: string) {
  const lower = resumeText.toLowerCase();
  const sections = [
    { name: "Contact Info", patterns: ["@", "phone", "linkedin", "github", "email", ".com"], weight: 4 },
    { name: "Summary / Objective", patterns: ["objective", "summary", "profile", "about me", "career"], weight: 4 },
    { name: "Skills", patterns: ["skills", "technologies", "languages", "frameworks", "tools", "proficient"], weight: 4 },
    { name: "Experience", patterns: ["experience", "internship", "intern", "work history", "employment", "worked"], weight: 4 },
    { name: "Education", patterns: ["education", "university", "college", "degree", "b.tech", "b.e", "bachelor", "cgpa", "gpa"], weight: 4 },
  ];

  const results = sections.map(s => ({
    name: s.name,
    present: s.patterns.some(p => lower.includes(p)),
    weight: s.weight,
  }));

  const score = results.reduce((sum, s) => sum + (s.present ? s.weight : 0), 0);
  return { score, max: 20, sections: results };
}

function scoreLength(resumeText: string) {
  const words = resumeText.trim().split(/\s+/).filter(Boolean).length;
  let score: number;
  let note: string;
  if (words < 150) { score = 3; note = "Too short — add more detail to experience and projects."; }
  else if (words < 300) { score = 6; note = "A bit brief — expand your experience descriptions."; }
  else if (words <= 700) { score = 10; note = "Good length for a one-page resume."; }
  else if (words <= 1000) { score = 8; note = "Slightly long — consider trimming to one page."; }
  else { score = 5; note = "Too long — ATS systems prefer concise, focused resumes."; }
  return { score, max: 10, words, note };
}

export interface ATSResult {
  overall: number;
  keywords: ReturnType<typeof scoreKeywords>;
  actionVerbs: ReturnType<typeof scoreActionVerbs>;
  quantified: ReturnType<typeof scoreQuantifiedImpact>;
  sections: ReturnType<typeof scoreSections>;
  length: ReturnType<typeof scoreLength>;
  tips: string[];
}

function buildTips(result: Omit<ATSResult, "tips" | "overall">): string[] {
  const tips: string[] = [];

  if (result.keywords.score < 25) {
    const top = result.keywords.missing.slice(0, 5).join(", ");
    tips.push(`Add missing keywords from the JD: ${top || "paste a job description to detect them"}.`);
  }
  if (result.actionVerbs.count < 5)
    tips.push("Start bullet points with strong action verbs like 'Developed', 'Optimized', 'Led', 'Deployed'.");
  if (result.quantified.count < 3)
    tips.push("Quantify your achievements — add numbers, %, $ values, team sizes, or time saved.");
  if (!result.sections.sections.find(s => s.name === "Summary / Objective")?.present)
    tips.push("Add a 2–3 line professional summary at the top that mirrors the job description.");
  if (!result.sections.sections.find(s => s.name === "Skills")?.present)
    tips.push("Add a dedicated Skills section listing relevant technologies and tools.");
  if (result.length.words < 250)
    tips.push("Expand your resume — describe your impact in each role with 3–5 bullet points.");
  if (result.length.words > 900)
    tips.push("Trim your resume to one page — remove outdated or irrelevant experience.");
  if (tips.length === 0)
    tips.push("Great job! Keep tailoring your resume for each specific job description.");
  return tips;
}

function analyzeResume(resumeText: string, jdText: string): ATSResult {
  const keywords = scoreKeywords(resumeText, jdText);
  const actionVerbs = scoreActionVerbs(resumeText);
  const quantified = scoreQuantifiedImpact(resumeText);
  const sections = scoreSections(resumeText);
  const length = scoreLength(resumeText);
  const overall = keywords.score + actionVerbs.score + quantified.score + sections.score + length.score;
  const tips = buildTips({ keywords, actionVerbs, quantified, sections, length });
  return { overall, keywords, actionVerbs, quantified, sections, length, tips };
}

// ─── Sub-components ───────────────────────────────────────────────────────────

function ScoreRing({ score }: { score: number }) {
  const r = 54;
  const circ = 2 * Math.PI * r;
  const dash = (score / 100) * circ;
  const color = score >= 75 ? "#22c55e" : score >= 50 ? "#f59e0b" : "#ef4444";
  const label = score >= 75 ? "Strong" : score >= 50 ? "Fair" : "Weak";

  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative w-[140px] h-[140px]">
        <svg width="140" height="140" className="-rotate-90">
          <circle cx="70" cy="70" r={r} fill="none" stroke="currentColor" strokeWidth="10" className="text-muted/20" />
          <circle
            cx="70" cy="70" r={r} fill="none"
            stroke={color} strokeWidth="10"
            strokeDasharray={`${dash} ${circ - dash}`}
            strokeLinecap="round"
            style={{ transition: "stroke-dasharray 0.8s ease" }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold leading-none" style={{ color }}>{score}</span>
          <span className="text-xs text-muted-foreground font-medium">/ 100</span>
        </div>
      </div>
      <span className="text-sm font-semibold" style={{ color }}>{label}</span>
    </div>
  );
}

function CategoryBar({ label, score, max, color }: { label: string; score: number; max: number; color: string }) {
  const pct = Math.round((score / max) * 100);
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span className="text-foreground/80 font-medium">{label}</span>
        <span className="font-semibold text-foreground">{score}/{max}</span>
      </div>
      <div className="h-2 rounded-full bg-muted/30 overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-700"
          style={{ width: `${pct}%`, backgroundColor: color }}
        />
      </div>
    </div>
  );
}

function Chip({ text, variant }: { text: string; variant: "match" | "miss" }) {
  return (
    <span className={cn(
      "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-medium",
      variant === "match"
        ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400"
        : "bg-rose-500/10 text-rose-600 dark:text-rose-400"
    )}>
      {variant === "match" ? <CheckCircle2 className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
      {text}
    </span>
  );
}

// ─── Main Component ───────────────────────────────────────────────────────────

export default function ATSChecker() {
  const [resumeText, setResumeText] = useState("");
  const [jdText, setJdText] = useState("");
  const [result, setResult] = useState<ATSResult | null>(null);
  const [loading, setLoading] = useState(false);

  const handleAnalyze = useCallback(() => {
    if (!resumeText.trim()) return;
    setLoading(true);
    setTimeout(() => {
      setResult(analyzeResume(resumeText, jdText));
      setLoading(false);
    }, 600);
  }, [resumeText, jdText]);

  const handleReset = () => {
    setResult(null);
    setResumeText("");
    setJdText("");
  };

  const scoreColor = (score: number, max: number) => {
    const p = score / max;
    return p >= 0.75 ? "#22c55e" : p >= 0.5 ? "#f59e0b" : "#ef4444";
  };

  return (
    <div className="space-y-6">
      {!result ? (
        /* ── Input panel ── */
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="glass-card rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-8 h-8 rounded-lg bg-violet-500/10 flex items-center justify-center">
                <span className="text-violet-500 text-sm font-bold">R</span>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Your Resume</h3>
                <p className="text-xs text-muted-foreground">Paste your resume as plain text</p>
              </div>
            </div>
            <Textarea
              value={resumeText}
              onChange={e => setResumeText(e.target.value)}
              placeholder="Paste your full resume text here…&#10;&#10;Example:&#10;John Doe | john@email.com | linkedin.com/in/johndoe&#10;&#10;OBJECTIVE&#10;Software Engineering student seeking...&#10;&#10;SKILLS&#10;JavaScript, React, Node.js, Python..."
              className="min-h-[280px] bg-background/50 border-border/50 resize-none text-sm font-mono"
            />
            <p className="text-xs text-muted-foreground">
              {resumeText.trim().split(/\s+/).filter(Boolean).length} words
            </p>
          </div>

          <div className="glass-card rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 mb-1">
              <div className="w-8 h-8 rounded-lg bg-sky-500/10 flex items-center justify-center">
                <span className="text-sky-500 text-sm font-bold">JD</span>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Job Description</h3>
                <p className="text-xs text-muted-foreground">Paste the job description (optional but recommended)</p>
              </div>
            </div>
            <Textarea
              value={jdText}
              onChange={e => setJdText(e.target.value)}
              placeholder="Paste the job description here…&#10;&#10;Example:&#10;We are looking for a Software Engineer with experience in React, Node.js, and AWS. The ideal candidate should have strong knowledge of data structures and algorithms, REST APIs, and agile development practices..."
              className="min-h-[280px] bg-background/50 border-border/50 resize-none text-sm font-mono"
            />
            <p className="text-xs text-muted-foreground">
              {jdText.trim() ? `${extractKeywords(jdText).length} keywords detected` : "No JD — scoring sections, verbs & metrics only"}
            </p>
          </div>

          <div className="lg:col-span-2 flex justify-center pt-2">
            <Button
              onClick={handleAnalyze}
              disabled={!resumeText.trim() || loading}
              className="btn-premium text-white gap-2 px-8 py-5 text-base"
            >
              {loading ? (
                <><RefreshCw className="h-5 w-5 animate-spin" /> Analyzing…</>
              ) : (
                <><ScanSearch className="h-5 w-5" /> Analyze ATS Score</>
              )}
            </Button>
          </div>
        </div>
      ) : (
        /* ── Results panel ── */
        <div className="space-y-6 animate-fade-up">
          {/* Top row: score + categories */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Overall score */}
            <div className="glass-card rounded-2xl p-6 flex flex-col items-center justify-center gap-2">
              <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide mb-1">ATS Score</p>
              <div className="relative flex flex-col items-center">
                <ScoreRing score={result.overall} />
              </div>
              <p className="text-xs text-muted-foreground text-center mt-2 max-w-[160px]">
                {result.overall >= 75
                  ? "Your resume is well-optimised for ATS systems."
                  : result.overall >= 50
                  ? "Moderate match — follow the tips to improve."
                  : "Needs work — review missing keywords and sections."}
              </p>
            </div>

            {/* Category breakdown */}
            <div className="lg:col-span-2 glass-card rounded-2xl p-6 space-y-4">
              <h3 className="font-semibold text-foreground mb-2">Score Breakdown</h3>
              <CategoryBar label="Keyword Match" score={result.keywords.score} max={40} color={scoreColor(result.keywords.score, 40)} />
              <CategoryBar label="Section Completeness" score={result.sections.score} max={20} color={scoreColor(result.sections.score, 20)} />
              <CategoryBar label="Action Verbs" score={result.actionVerbs.score} max={15} color={scoreColor(result.actionVerbs.score, 15)} />
              <CategoryBar label="Quantified Impact" score={result.quantified.score} max={15} color={scoreColor(result.quantified.score, 15)} />
              <CategoryBar label="Resume Length" score={result.length.score} max={10} color={scoreColor(result.length.score, 10)} />
            </div>
          </div>

          {/* Sections check */}
          <div className="glass-card rounded-2xl p-6">
            <h3 className="font-semibold text-foreground mb-4">Section Checklist</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {result.sections.sections.map(s => (
                <div key={s.name} className={cn(
                  "rounded-xl p-3 text-center border",
                  s.present
                    ? "bg-emerald-500/10 border-emerald-500/20"
                    : "bg-rose-500/10 border-rose-500/20"
                )}>
                  {s.present
                    ? <CheckCircle2 className="h-5 w-5 text-emerald-500 mx-auto mb-1" />
                    : <XCircle className="h-5 w-5 text-rose-500 mx-auto mb-1" />}
                  <p className={cn("text-xs font-medium", s.present ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400")}>
                    {s.name}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Keywords */}
          {(result.keywords.matched.length > 0 || result.keywords.missing.length > 0) && (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {result.keywords.matched.length > 0 && (
                <div className="glass-card rounded-2xl p-6 space-y-3">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                    <h3 className="font-semibold text-foreground">
                      Matched Keywords <span className="text-emerald-500">({result.keywords.matchedCount})</span>
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {result.keywords.matched.map(k => <Chip key={k} text={k} variant="match" />)}
                  </div>
                </div>
              )}
              {result.keywords.missing.length > 0 && (
                <div className="glass-card rounded-2xl p-6 space-y-3">
                  <div className="flex items-center gap-2">
                    <XCircle className="h-4 w-4 text-rose-500" />
                    <h3 className="font-semibold text-foreground">
                      Missing Keywords <span className="text-rose-500">({result.keywords.missing.length})</span>
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {result.keywords.missing.map(k => <Chip key={k} text={k} variant="miss" />)}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Tips */}
          <div className="glass-card rounded-2xl p-6 space-y-3">
            <div className="flex items-center gap-2 mb-1">
              <Sparkles className="h-4 w-4 text-amber-500" />
              <h3 className="font-semibold text-foreground">Improvement Tips</h3>
            </div>
            <ul className="space-y-2">
              {result.tips.map((tip, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-foreground/80">
                  <AlertCircle className="h-4 w-4 text-amber-500 mt-0.5 shrink-0" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          {/* Length note */}
          <div className="glass-card rounded-2xl p-4 flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-sky-500/10 flex items-center justify-center shrink-0">
              <ChevronRight className="h-4 w-4 text-sky-500" />
            </div>
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">{result.length.words} words</span> — {result.length.note}
            </p>
          </div>

          {/* Reset */}
          <div className="flex justify-center pt-2">
            <Button variant="outline" onClick={handleReset} className="gap-2 rounded-xl">
              <RefreshCw className="h-4 w-4" /> Check Another Resume
            </Button>
          </div>
        </div>
      )}
    </div>
  );
}
