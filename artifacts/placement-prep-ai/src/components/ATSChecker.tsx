import { useCallback, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { AlertCircle, CheckCircle2, ChevronRight, FileUp, Loader2, RefreshCw, ScanSearch, Sparkles, XCircle } from "lucide-react";
import * as pdfjs from "pdfjs-dist";
import pdfWorkerUrl from "pdfjs-dist/build/pdf.worker.min.mjs?url";

pdfjs.GlobalWorkerOptions.workerSrc = pdfWorkerUrl;

const MAX_PDF_BYTES = 5 * 1024 * 1024;

type SkillCategory = "language" | "frontend" | "backend" | "database" | "cloud" | "data" | "tools" | "method";
type Skill = { name: string; category: SkillCategory; aliases: string[] };
type JobRequirement = {
  name: string;
  category: SkillCategory;
  kind: "skill" | "qualification" | "experience";
  priority: "Required" | "Preferred" | "Listed";
  matched: boolean;
};

const SKILLS: Skill[] = [
  { name: "JavaScript", category: "language", aliases: ["javascript", "js", "ecmascript"] },
  { name: "TypeScript", category: "language", aliases: ["typescript", "ts"] },
  { name: "Python", category: "language", aliases: ["python", "python3"] },
  { name: "Java", category: "language", aliases: ["java", "j2ee"] },
  { name: "C++", category: "language", aliases: ["c++", "cpp"] },
  { name: "C#", category: "language", aliases: ["c#", "c sharp", "dotnet"] },
  { name: "C", category: "language", aliases: ["c programming", "programming in c"] },
  { name: "Go", category: "language", aliases: ["golang", "go language", "go programming"] },
  { name: "Rust", category: "language", aliases: ["rust"] },
  { name: "SQL", category: "database", aliases: ["sql", "structured query language"] },
  { name: "HTML", category: "frontend", aliases: ["html", "html5"] },
  { name: "CSS", category: "frontend", aliases: ["css", "css3"] },
  { name: "React", category: "frontend", aliases: ["react", "react.js", "reactjs"] },
  { name: "Angular", category: "frontend", aliases: ["angular", "angularjs"] },
  { name: "Vue", category: "frontend", aliases: ["vue", "vue.js", "vuejs"] },
  { name: "Next.js", category: "frontend", aliases: ["next.js", "nextjs"] },
  { name: "Node.js", category: "backend", aliases: ["node.js", "nodejs", "node"] },
  { name: "Express", category: "backend", aliases: ["express", "express.js", "expressjs"] },
  { name: "Django", category: "backend", aliases: ["django"] },
  { name: "Flask", category: "backend", aliases: ["flask"] },
  { name: "Spring", category: "backend", aliases: ["spring framework", "spring boot", "springboot"] },
  { name: "REST APIs", category: "backend", aliases: ["rest api", "rest apis", "restful api", "restful apis"] },
  { name: "GraphQL", category: "backend", aliases: ["graphql"] },
  { name: "Microservices", category: "backend", aliases: ["microservices", "micro-service architecture"] },
  { name: "MongoDB", category: "database", aliases: ["mongodb", "mongo db"] },
  { name: "PostgreSQL", category: "database", aliases: ["postgresql", "postgres"] },
  { name: "MySQL", category: "database", aliases: ["mysql"] },
  { name: "Redis", category: "database", aliases: ["redis"] },
  { name: "Firebase", category: "database", aliases: ["firebase", "firestore"] },
  { name: "AWS", category: "cloud", aliases: ["aws", "amazon web services"] },
  { name: "Azure", category: "cloud", aliases: ["azure", "microsoft azure"] },
  { name: "Google Cloud", category: "cloud", aliases: ["google cloud", "gcp"] },
  { name: "Docker", category: "cloud", aliases: ["docker", "containerization"] },
  { name: "Kubernetes", category: "cloud", aliases: ["kubernetes", "k8s"] },
  { name: "CI/CD", category: "tools", aliases: ["ci/cd", "continuous integration", "continuous delivery", "continuous deployment"] },
  { name: "Git", category: "tools", aliases: ["git", "version control"] },
  { name: "Linux", category: "tools", aliases: ["linux", "unix"] },
  { name: "Machine Learning", category: "data", aliases: ["machine learning", "ml", "predictive modeling"] },
  { name: "Deep Learning", category: "data", aliases: ["deep learning", "neural networks", "neural network"] },
  { name: "NLP", category: "data", aliases: ["nlp", "natural language processing"] },
  { name: "Data Analysis", category: "data", aliases: ["data analysis", "data analytics", "analyze data", "analytical skills"] },
  { name: "Data Visualization", category: "data", aliases: ["data visualization", "data visualisation", "power bi", "tableau"] },
  { name: "TensorFlow", category: "data", aliases: ["tensorflow"] },
  { name: "PyTorch", category: "data", aliases: ["pytorch"] },
  { name: "Scikit-learn", category: "data", aliases: ["scikit-learn", "scikit learn", "sklearn"] },
  { name: "Pandas", category: "data", aliases: ["pandas"] },
  { name: "Agile", category: "method", aliases: ["agile", "scrum", "kanban"] },
  { name: "Testing", category: "method", aliases: ["testing", "unit testing", "integration testing", "test automation", "quality assurance", "qa"] },
  { name: "Data Structures and Algorithms", category: "method", aliases: ["data structures and algorithms", "data structures", "algorithms", "dsa"] },
  { name: "Object-oriented programming", category: "method", aliases: ["object-oriented programming", "object oriented programming", "oop"] },
  { name: "Communication", category: "method", aliases: ["communication", "communication skills", "verbal communication", "written communication"] },
  { name: "Problem solving", category: "method", aliases: ["problem solving", "problem-solving", "troubleshooting"] },
  { name: "Teamwork", category: "method", aliases: ["teamwork", "collaboration", "cross-functional"] },
];

const ACTION_VERBS = new Set([
  "achieved", "analyzed", "automated", "built", "collaborated", "created", "delivered", "deployed",
  "designed", "developed", "drove", "engineered", "enhanced", "implemented", "improved", "increased",
  "integrated", "launched", "led", "managed", "migrated", "optimized", "reduced", "refactored",
  "resolved", "scaled", "shipped", "streamlined", "tested", "validated", "wrote",
]);

const SECTION_PATTERNS = [
  { name: "Contact information", patterns: [/@/, /linkedin|github/i, /\+?\d[\d\s().-]{7,}\d/] },
  { name: "Summary / objective", patterns: [/\b(summary|objective|profile|career summary)\b/i] },
  { name: "Skills", patterns: [/\b(skills|technologies|technical skills|core competencies)\b/i] },
  { name: "Experience", patterns: [/\b(experience|employment|work history|internship)\b/i] },
  { name: "Projects", patterns: [/\b(projects|selected projects|academic projects)\b/i] },
  { name: "Education", patterns: [/\b(education|university|college|bachelor|b\.?tech|degree)\b/i] },
];

const COMMON_MISSPELLINGS: Record<string, string> = {
  "mangement": "management",
  "developement": "development",
  "experiance": "experience",
  " teh ": " the ",
  " recieve ": " receive ",
  " seperate ": " separate ",
  " enviroment": " environment",
  " responsibilites": " responsibilities",
  " acheived": " achieved",
  " succesful": " successful",
  " sucessfully": " successfully",
};

function escapeRegex(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function containsTerm(text: string, term: string): boolean {
  const normalized = term.toLowerCase().trim();
  return new RegExp(`(?:^|[^a-z0-9+#])${escapeRegex(normalized)}(?:$|[^a-z0-9+#])`, "i").test(text);
}

function findSkillMatch(text: string, skill: Skill): boolean {
  return skill.aliases.some(alias => containsTerm(text, alias));
}

function classifyPriority(text: string, aliases: string[]): JobRequirement["priority"] {
  const matchingAlias = aliases.find(alias => containsTerm(text, alias));
  if (!matchingAlias) return "Listed";
  const expression = new RegExp(escapeRegex(matchingAlias), "ig");
  const nearbyText: string[] = [];
  for (const match of text.matchAll(expression)) {
    const index = match.index ?? 0;
    nearbyText.push(text.slice(Math.max(0, index - 100), Math.min(text.length, index + matchingAlias.length + 100)));
  }
  const context = nearbyText.join(" ");
  if (/\b(required|must have|minimum|essential|need to|you will need)\b/i.test(context)) return "Required";
  if (/\b(preferred|nice to have|bonus|a plus|ideally|desirable)\b/i.test(context)) return "Preferred";
  return "Listed";
}

function classifySkillPriority(text: string, skill: Skill): JobRequirement["priority"] {
  return classifyPriority(text, skill.aliases);
}

function getRequirements(jdText: string, resumeText: string): JobRequirement[] {
  const skillRequirements = SKILLS
    .filter(skill => findSkillMatch(jdText, skill))
    .map(skill => ({
      name: skill.name,
      category: skill.category,
      kind: "skill" as const,
      priority: classifySkillPriority(jdText, skill),
      matched: findSkillMatch(resumeText, skill),
    }));
  const degrees = [
    {
      name: "Bachelor's degree",
      aliases: ["bachelor", "bachelors", "bachelor's", "b.tech", "btech", "b.e.", "b.e", "b.s.", "b.s", "undergraduate degree"],
    },
    {
      name: "Master's degree",
      aliases: ["master's degree", "masters degree", "master degree", "m.tech", "mtech", "m.e.", "m.s."],
    },
    {
      name: "Doctoral degree",
      aliases: ["phd", "ph.d.", "doctorate", "doctoral degree"],
    },
  ];
  const qualificationRequirements: JobRequirement[] = degrees
    .filter(degree => degree.aliases.some(alias => containsTerm(jdText, alias)))
    .map(degree => ({
      name: degree.name,
      category: "method",
      kind: "qualification",
      priority: classifyPriority(jdText, degree.aliases),
      matched: degree.aliases.some(alias => containsTerm(resumeText, alias)),
    }));
  const experienceRequirements: JobRequirement[] = [];
  for (const match of jdText.matchAll(/\b(\d+(?:\.\d+)?)\s*\+?\s*years?\s+(?:of\s+)?(?:relevant\s+)?experience\b/gi)) {
    const years = Number(match[1]);
    const name = `${match[1]}+ years of experience`;
    const start = match.index ?? 0;
    const context = jdText.slice(Math.max(0, start - 100), Math.min(jdText.length, start + match[0].length + 100));
    const priority = /\b(required|must have|minimum|essential)\b/i.test(context)
      ? "Required"
      : /\b(preferred|nice to have|bonus|a plus|ideally)\b/i.test(context)
        ? "Preferred"
        : "Listed";
    const resumeYears = [...resumeText.matchAll(/\b(\d+(?:\.\d+)?)\s*\+?\s*years?\s+(?:of\s+)?(?:relevant\s+)?experience\b/gi)]
      .map(resumeMatch => Number(resumeMatch[1]));
    experienceRequirements.push({
      name,
      category: "method",
      kind: "experience",
      priority,
      matched: resumeYears.some(resumeYear => resumeYear >= years),
    });
  }
  return [...skillRequirements, ...qualificationRequirements, ...experienceRequirements];
}

function getRoleRelevance(requirements: JobRequirement[]): string {
  const roleGroups: { name: string; categories: SkillCategory[] }[] = [
    { name: "Software development", categories: ["language", "backend", "method"] },
    { name: "Frontend development", categories: ["frontend", "language", "tools"] },
    { name: "Backend development", categories: ["backend", "database", "language"] },
    { name: "Data / machine learning", categories: ["data", "language", "database"] },
    { name: "Cloud / DevOps", categories: ["cloud", "tools", "language"] },
  ];
  const counts = roleGroups.map(group => ({
    ...group,
    total: requirements.filter(item => item.kind === "skill" && group.categories.includes(item.category)).length,
    matched: requirements.filter(item => item.kind === "skill" && item.matched && group.categories.includes(item.category)).length,
  })).filter(group => group.total >= 2)
    .sort((a, b) => b.total - a.total || b.matched - a.matched);
  const role = counts[0];
  if (!role) return "Not enough role-specific skills in the description to infer a role.";
  const ratio = role.total ? role.matched / role.total : 0;
  return `${role.name}: ${ratio >= 0.7 ? "strong" : ratio >= 0.4 ? "partial" : "limited"} evidence (${role.matched} of ${role.total} related requirements matched).`;
}

function scoreJobMatch(requirements: JobRequirement[]) {
  const weight = (item: JobRequirement) => item.priority === "Required" ? 3 : item.priority === "Preferred" ? 1 : 2;
  const totalWeight = requirements.reduce((sum, item) => sum + weight(item), 0);
  const matchedWeight = requirements.reduce((sum, item) => sum + (item.matched ? weight(item) : 0), 0);
  return {
    score: totalWeight ? Math.round((matchedWeight / totalWeight) * 60) : 0,
    max: 60,
    requirements,
    matched: requirements.filter(item => item.matched),
    missingRequired: requirements.filter(item => !item.matched && item.priority === "Required"),
    missingPreferred: requirements.filter(item => !item.matched && item.priority === "Preferred"),
    otherMissing: requirements.filter(item => !item.matched && item.priority === "Listed"),
    roleRelevance: getRoleRelevance(requirements),
    explanation: requirements.length
      ? `Matched ${matchedWeight} of ${totalWeight} weighted job requirements. Required items count 1.5× as much as listed skills; preferred items count half as much.`
      : "No supported skills or requirements were detected in the job description, so a job-match score cannot be meaningfully calculated.",
  };
}

function scoreSections(text: string) {
  const sections = SECTION_PATTERNS.map(section => ({
    name: section.name,
    present: section.patterns.some(pattern => pattern.test(text)),
  }));
  return { score: sections.filter(section => section.present).length * 2, max: 12, sections };
}

function getBulletLines(text: string): string[] {
  return text.split(/\r?\n/)
    .map(line => line.trim())
    .filter(line => /^(?:[-*•▪◦]|\d+[.)])\s+/.test(line))
    .map(line => line.replace(/^(?:[-*•▪◦]|\d+[.)])\s+/, "").trim())
    .filter(Boolean);
}

function scoreActionVerbs(bullets: string[]) {
  const found = bullets.filter(line => ACTION_VERBS.has((line.match(/^[A-Za-z]+/)?.[0] ?? "").toLowerCase()));
  return { score: Math.min(8, found.length * 2), max: 8, count: found.length };
}

function scoreQuantifiedImpact(bullets: string[]) {
  const quantified = bullets.filter(line => /\b\d+(?:\.\d+)?%?\b|\$[\d,]+|\b\d+x\b/i.test(line));
  return { score: Math.min(8, quantified.length * 2), max: 8, count: quantified.length };
}

function scoreBulletQuality(bullets: string[]) {
  const vagueStarts = /^(?:responsible for|helped|assisted with|worked on|involved in|tasked with|duties included)\b/i;
  const weak = bullets.filter(line => vagueStarts.test(line));
  const score = bullets.length === 0 ? 0 : Math.max(0, 6 - Math.min(6, weak.length * 2) - (bullets.length < 2 ? 2 : 0));
  return { score, max: 6, total: bullets.length, weak };
}

function scoreLength(text: string) {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  const score = words < 100 ? 0 : words < 250 ? 1 : words <= 800 ? 3 : words <= 1000 ? 2 : 1;
  const note = words < 250
    ? "Short resumes may need more evidence from projects, coursework, or internships."
    : words <= 800
      ? "A concise length for most student and early-career resumes."
      : "Consider trimming repeated or less relevant detail.";
  return { score, max: 3, words, note };
}

function scoreFormatting(text: string) {
  const email = /\b[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}\b/i.test(text);
  const standardHeading = SECTION_PATTERNS.slice(1).some(section => section.patterns.some(pattern => pattern.test(text)));
  const bullets = getBulletLines(text).length > 0;
  return { score: Number(email) + Number(standardHeading) + Number(bullets), max: 3, email, standardHeading, bullets };
}

function findWritingIssues(text: string, bullets: string[]) {
  const lower = ` ${text.toLowerCase()} `;
  const misspellings = Object.entries(COMMON_MISSPELLINGS)
    .filter(([typo]) => lower.includes(typo))
    .map(([typo, correction]) => `Possible spelling: "${typo.trim()}" → "${correction.trim()}".`);
  const repeatedWords = text.match(/\b(\w+)\s+\1\b/gi) ?? [];
  const weakBullets = bullets.filter(line => /^(?:responsible for|helped|assisted with|worked on|involved in|tasked with|duties included)\b/i.test(line));
  const issues = [...misspellings];
  if (repeatedWords.length) issues.push(`Review repeated words: ${[...new Set(repeatedWords.map(word => word.toLowerCase()))].join(", ")}.`);
  if (weakBullets.length) issues.push(`${weakBullets.length} bullet${weakBullets.length === 1 ? "" : "s"} begin with vague wording such as "helped" or "responsible for".`);
  return issues;
}

export interface ATSResult {
  overall: number | null;
  quality: number;
  jobMatch: ReturnType<typeof scoreJobMatch>;
  qualityCategories: {
    sections: ReturnType<typeof scoreSections>;
    actionVerbs: ReturnType<typeof scoreActionVerbs>;
    quantified: ReturnType<typeof scoreQuantifiedImpact>;
    bullets: ReturnType<typeof scoreBulletQuality>;
    length: ReturnType<typeof scoreLength>;
    formatting: ReturnType<typeof scoreFormatting>;
  };
  strengths: string[];
  weaknesses: string[];
  writingIssues: string[];
  tips: string[];
}

function buildTips(result: Omit<ATSResult, "tips" | "overall">): string[] {
  const tips: string[] = [];
  const required = result.jobMatch.missingRequired.slice(0, 3).map(item => item.name);
  const preferred = result.jobMatch.missingPreferred.slice(0, 3).map(item => item.name);
  if (required.length) tips.push(`If you have this experience, add evidence for required skills: ${required.join(", ")}.`);
  if (preferred.length) tips.push(`Consider adding relevant preferred skills with a project or coursework example: ${preferred.join(", ")}.`);
  if (!result.qualityCategories.sections.sections.find(section => section.name === "Skills")?.present)
    tips.push("Add a clearly titled Skills section with technologies you can discuss confidently.");
  if (!result.qualityCategories.sections.sections.find(section => section.name === "Projects")?.present)
    tips.push("Include 1–3 relevant projects, describing your personal contribution and the tools used.");
  if (result.qualityCategories.bullets.weak.length)
    tips.push('Rewrite vague bullets to show what you did and the result (for example, replace "helped with" with a specific action).');
  if (result.qualityCategories.actionVerbs.score < result.qualityCategories.actionVerbs.max)
    tips.push("Start experience and project bullets with specific action verbs such as built, tested, analyzed, or deployed.");
  if (result.qualityCategories.quantified.score < result.qualityCategories.quantified.max)
    tips.push("Add truthful scale or outcome details where available (users, time saved, test coverage, or measured results).");
  if (result.qualityCategories.length.score < result.qualityCategories.length.max)
    tips.push(result.qualityCategories.length.note);
  if (result.writingIssues.length) tips.push("Proofread the flagged wording; these basic checks are heuristic and may need human review.");
  if (!tips.length) tips.push("Your resume shows evidence across the checked areas. Tailor examples to the specific role and keep every claim accurate.");
  return tips;
}

function analyzeResume(resumeText: string, jdText: string): ATSResult {
  const bullets = getBulletLines(resumeText);
  const jobMatch = scoreJobMatch(getRequirements(jdText, resumeText));
  const qualityCategories = {
    sections: scoreSections(resumeText),
    actionVerbs: scoreActionVerbs(bullets),
    quantified: scoreQuantifiedImpact(bullets),
    bullets: scoreBulletQuality(bullets),
    length: scoreLength(resumeText),
    formatting: scoreFormatting(resumeText),
  };
  const quality = Object.values(qualityCategories).reduce((score, category) => score + category.score, 0);
  const overall = jobMatch.requirements.length ? Math.round(jobMatch.score + quality) : null;
  const strengths: string[] = [];
  const weaknesses: string[] = [];
  const matchedRequired = jobMatch.matched.filter(item => item.priority === "Required").length;
  if (matchedRequired) strengths.push(`${matchedRequired} required job skill${matchedRequired === 1 ? "" : "s"} matched.`);
  if (qualityCategories.sections.score >= 8) strengths.push("Most standard resume sections are present.");
  if (qualityCategories.quantified.count) strengths.push(`${qualityCategories.quantified.count} bullet${qualityCategories.quantified.count === 1 ? "" : "s"} include a measurable result or scale.`);
  if (!jobMatch.missingRequired.length && jobMatch.requirements.length) strengths.push("No explicitly required skills from the detected list are missing.");
  if (jobMatch.missingRequired.length) weaknesses.push(`${jobMatch.missingRequired.length} required skill${jobMatch.missingRequired.length === 1 ? "" : "s"} not evidenced in the resume.`);
  if (qualityCategories.sections.score < 8) weaknesses.push("Several conventional resume sections are not detected.");
  if (!qualityCategories.quantified.count) weaknesses.push("No quantified outcomes were found in bullet points.");
  if (qualityCategories.bullets.weak.length) weaknesses.push("Some bullet points use vague or passive descriptions.");
  const resultWithoutTips = {
    overall, quality, jobMatch, qualityCategories, strengths, weaknesses,
    writingIssues: findWritingIssues(resumeText, bullets),
  };
  return { ...resultWithoutTips, tips: buildTips(resultWithoutTips) };
}

function ScoreRing({ score, caption }: { score: number; caption: string }) {
  const radius = 54;
  const circumference = 2 * Math.PI * radius;
  const dash = (score / 100) * circumference;
  const color = score >= 75 ? "#22c55e" : score >= 50 ? "#f59e0b" : "#ef4444";
  const label = score >= 75 ? "Strong" : score >= 50 ? "Developing" : "Needs work";
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="relative h-[140px] w-[140px]">
        <svg width="140" height="140" className="-rotate-90" aria-hidden="true">
          <circle cx="70" cy="70" r={radius} fill="none" stroke="currentColor" strokeWidth="10" className="text-muted/20" />
          <circle cx="70" cy="70" r={radius} fill="none" stroke={color} strokeWidth="10"
            strokeDasharray={`${dash} ${circumference - dash}`} strokeLinecap="round" />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold leading-none" style={{ color }}>{score}</span>
          <span className="text-xs text-muted-foreground">/ 100</span>
        </div>
      </div>
      <span className="text-sm font-semibold" style={{ color }}>{label}</span>
      <span className="text-xs text-muted-foreground">{caption}</span>
    </div>
  );
}

function CategoryBar({ label, score, max, color }: { label: string; score: number; max: number; color: string }) {
  const percent = Math.round((score / max) * 100);
  return (
    <div className="space-y-1">
      <div className="flex justify-between gap-3 text-sm">
        <span className="font-medium text-foreground/80">{label}</span>
        <span className="font-semibold text-foreground">{score}/{max}</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-muted/30">
        <div className="h-full rounded-full transition-all duration-700" style={{ width: `${percent}%`, backgroundColor: color }} />
      </div>
    </div>
  );
}

function Chip({ text, variant }: { text: string; variant: "match" | "miss" }) {
  return (
    <span className={cn(
      "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium",
      variant === "match" ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400" : "bg-rose-500/10 text-rose-600 dark:text-rose-400",
    )}>
      {variant === "match" ? <CheckCircle2 className="h-3 w-3" /> : <XCircle className="h-3 w-3" />}
      {text}
    </span>
  );
}

async function extractPdfText(file: File): Promise<string> {
  const loadingTask = pdfjs.getDocument({ data: new Uint8Array(await file.arrayBuffer()) });
  try {
    const document = await loadingTask.promise;
    const pages: string[] = [];
    for (let pageNumber = 1; pageNumber <= document.numPages; pageNumber += 1) {
      const page = await document.getPage(pageNumber);
      const content = await page.getTextContent();
      const pageText = content.items
        .filter((item): item is typeof item & { str: string; hasEOL?: boolean } => "str" in item)
        .map(item => `${item.str}${item.hasEOL ? "\n" : " "}`)
        .join("")
        .replace(/[ \t]+\n/g, "\n")
        .trim();
      if (pageText) pages.push(pageText);
    }
    return pages.join("\n\n");
  } finally {
    await loadingTask.destroy();
  }
}

export default function ATSChecker() {
  const [resumeText, setResumeText] = useState("");
  const [jdText, setJdText] = useState("");
  const [result, setResult] = useState<ATSResult | null>(null);
  const [pdfName, setPdfName] = useState("");
  const [pdfLoading, setPdfLoading] = useState(false);
  const [pdfError, setPdfError] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAnalyze = useCallback(() => {
    if (!resumeText.trim()) return;
    setResult(analyzeResume(resumeText, jdText));
  }, [resumeText, jdText]);

  const handlePdfUpload = async (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.currentTarget.files?.[0];
    event.currentTarget.value = "";
    if (!file) return;
    setPdfError("");
    setPdfName(file.name);
    if (!file.name.toLowerCase().endsWith(".pdf")) {
      setPdfError("Choose a PDF file to extract your resume.");
      return;
    }
    if (file.size > MAX_PDF_BYTES) {
      setPdfError("This PDF is larger than 5 MB. Choose a smaller file.");
      return;
    }
    setPdfLoading(true);
    try {
      const text = await extractPdfText(file);
      if (!text.trim()) {
        throw new Error("No selectable text was found. This may be a scanned PDF; paste its text or use a text-based PDF.");
      }
      setResumeText(text);
      setResult(null);
    } catch (error) {
      setPdfError(error instanceof Error ? error.message : "The PDF could not be read. Try another file.");
    } finally {
      setPdfLoading(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setResumeText("");
    setJdText("");
    setPdfName("");
    setPdfError("");
  };

  const scoreColor = (score: number, max: number) => {
    const ratio = score / max;
    return ratio >= 0.75 ? "#22c55e" : ratio >= 0.5 ? "#f59e0b" : "#ef4444";
  };

  const wordCount = resumeText.trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="space-y-6">
      {!result ? (
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <div className="glass-card space-y-3 rounded-2xl p-6">
            <div className="mb-1 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-violet-500/10">
                <span className="text-sm font-bold text-violet-500">R</span>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Your Resume</h3>
                <p className="text-xs text-muted-foreground">Paste your resume or upload a PDF (up to 5 MB)</p>
              </div>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              accept=".pdf,application/pdf"
              onChange={handlePdfUpload}
              className="sr-only"
              aria-label="Upload a PDF resume"
            />
            <Button
              type="button"
              variant="outline"
              disabled={pdfLoading}
              onClick={() => fileInputRef.current?.click()}
              className="w-full justify-center gap-2"
            >
              {pdfLoading ? <Loader2 className="h-4 w-4 animate-spin" /> : <FileUp className="h-4 w-4" />}
              {pdfLoading ? "Extracting resume text…" : "Upload PDF resume"}
            </Button>
            {pdfName && (
              <p className="break-all text-xs text-muted-foreground" role="status">
                {pdfLoading ? "Reading" : "Selected"}: {pdfName}
              </p>
            )}
            {pdfError && <p className="text-sm text-rose-600 dark:text-rose-400" role="alert">{pdfError}</p>}
            <Textarea
              value={resumeText}
              onChange={event => setResumeText(event.target.value)}
              placeholder={"Paste your full resume text here…\n\nExample:\nJane Doe | jane@email.com | linkedin.com/in/janedoe\n\nEDUCATION\nB.S. Computer Science\n\nSKILLS\nJavaScript, React, Node.js, Python"}
              className="min-h-[280px] resize-none border-border/50 bg-background/50 font-mono text-sm"
              aria-label="Resume text"
            />
            <p className="text-xs text-muted-foreground">{wordCount} words</p>
          </div>

          <div className="glass-card space-y-3 rounded-2xl p-6">
            <div className="mb-1 flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-sky-500/10">
                <span className="text-sm font-bold text-sky-500">JD</span>
              </div>
              <div>
                <h3 className="font-semibold text-foreground">Job Description</h3>
                <p className="text-xs text-muted-foreground">Add the target job description for a relevant match score</p>
              </div>
            </div>
            <Textarea
              value={jdText}
              onChange={event => setJdText(event.target.value)}
              placeholder={"Paste the job description here…\n\nExample:\nWe are looking for a Software Engineer with experience in React, Node.js, and AWS. Knowledge of data structures, REST APIs, and Agile is required."}
              className="min-h-[280px] resize-none border-border/50 bg-background/50 font-mono text-sm"
              aria-label="Job description"
            />
            <p className="text-xs text-muted-foreground">
              {jdText.trim() ? `${SKILLS.filter(skill => findSkillMatch(jdText, skill)).length} skill groups recognized` : "Job match requires a job description"}
            </p>
          </div>

          <div className="flex justify-center pt-2 lg:col-span-2">
            <Button onClick={handleAnalyze} disabled={!resumeText.trim()} className="btn-premium gap-2 px-8 py-5 text-base text-white">
              <ScanSearch className="h-5 w-5" /> Analyze ATS fit
            </Button>
          </div>
          <p className="text-center text-xs text-muted-foreground lg:col-span-2">
            Private, browser-based heuristic analysis. It is an aid—not a hiring decision or a guarantee of ATS results.
          </p>
        </div>
      ) : (
        <div className="animate-fade-up space-y-6">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="glass-card flex flex-col items-center justify-center gap-2 rounded-2xl p-6">
              <p className="mb-1 text-center text-sm font-semibold uppercase tracking-wide text-muted-foreground">
                {result.overall === null ? "Resume Quality (normalized)" : "Combined ATS Estimate"}
              </p>
              <ScoreRing
                score={result.overall ?? Math.round((result.quality / 40) * 100)}
                caption={result.overall === null ? "Quality only — no job match" : "60% job match + 40% quality"}
              />
              <p className="mt-2 max-w-[220px] text-center text-xs text-muted-foreground">
                {result.overall === null
                  ? "No supported job requirements were found. Add a more detailed job description for a combined score."
                  : "A transparent estimate based on detected requirements and resume evidence—not a prediction of hiring outcomes."}
              </p>
            </div>

            <div className="glass-card space-y-4 rounded-2xl p-6 lg:col-span-2">
              <h3 className="font-semibold text-foreground">Score Breakdown</h3>
              <CategoryBar label="Job Match" score={result.jobMatch.score} max={result.jobMatch.max} color={scoreColor(result.jobMatch.score, result.jobMatch.max)} />
              <CategoryBar label="Resume Quality" score={result.quality} max={40} color={scoreColor(result.quality, 40)} />
              <p className="text-xs leading-relaxed text-muted-foreground">{result.jobMatch.explanation}</p>
              <p className="text-xs text-muted-foreground">Quality score is based on section presence, bullet/action-verb evidence, measurable outcomes, length, and plain-text formatting checks.</p>
            </div>
          </div>

          <div className="glass-card space-y-4 rounded-2xl p-6">
            <div>
              <h3 className="font-semibold text-foreground">Job Match Evidence</h3>
              <p className="mt-1 text-sm text-muted-foreground">{result.jobMatch.roleRelevance}</p>
            </div>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              <div className="space-y-2">
                <h4 className="text-sm font-medium text-emerald-600 dark:text-emerald-400">
                  Matched requirements ({result.jobMatch.matched.length})
                </h4>
                {result.jobMatch.matched.length
                  ? <div className="flex flex-wrap gap-2">{result.jobMatch.matched.map(item => <Chip key={item.name} text={item.name} variant="match" />)}</div>
                  : <p className="text-sm text-muted-foreground">No recognized requirements matched yet.</p>}
              </div>
              {(["Required", "Preferred", "Listed"] as const).map(priority => {
                const missing = result.jobMatch.requirements.filter(item => !item.matched && item.priority === priority);
                if (!missing.length) return null;
                return (
                  <div key={priority} className="space-y-2">
                    <h4 className="text-sm font-medium text-rose-600 dark:text-rose-400">
                      Missing {priority.toLowerCase()} ({missing.length})
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {missing.map(item => <Chip key={item.name} text={item.name} variant="miss" />)}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="glass-card space-y-4 rounded-2xl p-6">
              <h3 className="font-semibold text-foreground">Resume Quality Breakdown</h3>
              <CategoryBar label="Sections detected" score={result.qualityCategories.sections.score} max={12} color={scoreColor(result.qualityCategories.sections.score, 12)} />
              <CategoryBar label="Action-led bullets" score={result.qualityCategories.actionVerbs.score} max={8} color={scoreColor(result.qualityCategories.actionVerbs.score, 8)} />
              <CategoryBar label="Quantified impact" score={result.qualityCategories.quantified.score} max={8} color={scoreColor(result.qualityCategories.quantified.score, 8)} />
              <CategoryBar label="Bullet clarity" score={result.qualityCategories.bullets.score} max={6} color={scoreColor(result.qualityCategories.bullets.score, 6)} />
              <CategoryBar label="Length" score={result.qualityCategories.length.score} max={3} color={scoreColor(result.qualityCategories.length.score, 3)} />
              <CategoryBar label="Plain-text indicators" score={result.qualityCategories.formatting.score} max={3} color={scoreColor(result.qualityCategories.formatting.score, 3)} />
            </div>

            <div className="glass-card space-y-4 rounded-2xl p-6">
              <h3 className="font-semibold text-foreground">Section Checklist</h3>
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {result.qualityCategories.sections.sections.map(section => (
                  <div key={section.name} className={cn(
                    "rounded-xl border p-3 text-center",
                    section.present ? "border-emerald-500/20 bg-emerald-500/10" : "border-rose-500/20 bg-rose-500/10",
                  )}>
                    {section.present
                      ? <CheckCircle2 className="mx-auto mb-1 h-5 w-5 text-emerald-500" />
                      : <XCircle className="mx-auto mb-1 h-5 w-5 text-rose-500" />}
                    <p className={cn("text-xs font-medium", section.present ? "text-emerald-600 dark:text-emerald-400" : "text-rose-600 dark:text-rose-400")}>
                      {section.name}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            <div className="glass-card space-y-3 rounded-2xl p-6">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                <h3 className="font-semibold text-foreground">Strengths</h3>
              </div>
              {result.strengths.length
                ? <ul className="space-y-2">{result.strengths.map(item => <li key={item} className="text-sm text-foreground/80">{item}</li>)}</ul>
                : <p className="text-sm text-muted-foreground">No strong evidence identified by these checks yet.</p>}
            </div>
            <div className="glass-card space-y-3 rounded-2xl p-6">
              <div className="flex items-center gap-2">
                <XCircle className="h-4 w-4 text-rose-500" />
                <h3 className="font-semibold text-foreground">Gaps to address</h3>
              </div>
              {result.weaknesses.length
                ? <ul className="space-y-2">{result.weaknesses.map(item => <li key={item} className="text-sm text-foreground/80">{item}</li>)}</ul>
                : <p className="text-sm text-muted-foreground">No major gaps detected by these checks.</p>}
            </div>
          </div>

          <div className="glass-card space-y-3 rounded-2xl p-6">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-4 w-4 text-amber-500" />
              <h3 className="font-semibold text-foreground">Writing checks</h3>
            </div>
            {result.writingIssues.length
              ? <ul className="space-y-2">{result.writingIssues.map(issue => <li key={issue} className="text-sm text-foreground/80">{issue}</li>)}</ul>
              : <p className="text-sm text-muted-foreground">No issues found by the limited spelling and repeated-word checks. This is not a full grammar proofread.</p>}
          </div>

          <div className="glass-card space-y-3 rounded-2xl p-6">
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-amber-500" />
              <h3 className="font-semibold text-foreground">Actionable improvements</h3>
            </div>
            <ul className="space-y-2">
              {result.tips.map((tip, index) => (
                <li key={index} className="flex items-start gap-2 text-sm text-foreground/80">
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-500" />
                  {tip}
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card flex items-center gap-3 rounded-2xl p-4">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-sky-500/10">
              <ChevronRight className="h-4 w-4 text-sky-500" />
            </div>
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">{result.qualityCategories.length.words} words</span> — {result.qualityCategories.length.note}
            </p>
          </div>
          <p className="text-center text-xs text-muted-foreground">
            Matching uses a curated synonym list and transparent heuristics; it is not an AI model or a validated hiring benchmark. Confirm suggested skills are accurate before adding them.
          </p>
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
