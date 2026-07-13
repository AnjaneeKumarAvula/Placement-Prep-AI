import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { companies } from "@/lib/companies";
import type { Company } from "@/lib/companies";
import { cn } from "@/lib/utils";
import {
  Building2, ChevronRight, CheckCircle2, Users, BookOpen,
  Lightbulb, Code2, Target, ArrowLeft, Clock, BarChart2,
} from "lucide-react";
import { Button } from "@/components/ui/button";

type Tab = "process" | "aptitude" | "hr" | "technical" | "tips";

const TAB_CONFIG: { id: Tab; label: string; icon: React.ElementType }[] = [
  { id: "process", label: "Hiring Process", icon: Target },
  { id: "aptitude", label: "Aptitude Pattern", icon: BarChart2 },
  { id: "hr", label: "HR Questions", icon: Users },
  { id: "technical", label: "Technical Questions", icon: Code2 },
  { id: "tips", label: "Prep Tips", icon: Lightbulb },
];

function CompanyCard({ company, onClick }: { company: Company; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="glass-card rounded-2xl p-6 text-left hover:scale-[1.02] transition-all duration-200 animate-fade-up w-full group"
    >
      <div className="flex items-center gap-4 mb-4">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-white font-bold text-lg flex-shrink-0"
          style={{ backgroundColor: company.color, boxShadow: `0 0 16px ${company.color}40` }}
        >
          {company.logo}
        </div>
        <div>
          <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">{company.name}</h3>
          <span className="text-xs text-muted-foreground">{company.sector}</span>
        </div>
        <ChevronRight className="h-5 w-5 text-muted-foreground ml-auto group-hover:text-primary transition-colors" />
      </div>
      <p className="text-sm text-muted-foreground line-clamp-2">{company.about}</p>
      <div className="flex items-center gap-4 mt-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1">
          <Target className="h-3 w-3" />
          {company.hiringProcess.length} rounds
        </span>
        <span className="flex items-center gap-1">
          <Users className="h-3 w-3" />
          {company.hrQuestions.length} HR Qs
        </span>
        <span className="flex items-center gap-1">
          <Code2 className="h-3 w-3" />
          {company.technicalQuestions.length} Tech Qs
        </span>
      </div>
    </button>
  );
}

function HiringProcess({ company }: { company: Company }) {
  return (
    <div className="space-y-4">
      <div className="glass-card rounded-2xl p-5">
        <h3 className="font-semibold text-foreground mb-1">Overview</h3>
        <p className="text-sm text-muted-foreground">{company.about}</p>
      </div>
      {company.hiringProcess.map((round, i) => (
        <div key={i} className="glass-card rounded-2xl p-5 animate-fade-up" style={{ animationDelay: `${i * 80}ms`, animationFillMode: "both" }}>
          <div className="flex items-start gap-4">
            <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-primary text-sm font-bold">{i + 1}</span>
            </div>
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <h4 className="font-semibold text-foreground">{round.name}</h4>
                <span className="text-xs text-muted-foreground flex items-center gap-1">
                  <Clock className="h-3 w-3" />{round.duration}
                </span>
              </div>
              <p className="text-sm text-muted-foreground mb-3">{round.description}</p>
              <div className="space-y-1">
                {round.tips.map((tip, j) => (
                  <div key={j} className="flex items-start gap-2 text-xs text-foreground/70">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 mt-0.5 shrink-0" />
                    {tip}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

function AptitudePattern({ company }: { company: Company }) {
  const ap = company.aptitudePattern;
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-3 gap-4">
        <div className="glass-card rounded-2xl p-4 text-center">
          <p className="text-2xl font-bold text-primary">{ap.totalQuestions}</p>
          <p className="text-xs text-muted-foreground mt-1">Total Questions</p>
        </div>
        <div className="glass-card rounded-2xl p-4 text-center">
          <p className="text-2xl font-bold text-amber-500">{ap.duration.split(" ")[0]}</p>
          <p className="text-xs text-muted-foreground mt-1">{ap.duration.split(" ").slice(1).join(" ")}</p>
        </div>
        <div className="glass-card rounded-2xl p-4 text-center">
          <p className="text-sm font-bold text-foreground leading-tight">{ap.difficulty}</p>
          <p className="text-xs text-muted-foreground mt-1">Difficulty</p>
        </div>
      </div>
      <div className="glass-card rounded-2xl p-5">
        <h4 className="font-semibold text-foreground mb-3">Sections</h4>
        <div className="space-y-2">
          {ap.sections.map((section, i) => (
            <div key={i} className="flex items-center gap-2 text-sm">
              <div className="w-2 h-2 rounded-full bg-primary/70 flex-shrink-0" />
              <span className="text-foreground/80">{section}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="glass-card rounded-2xl p-5">
        <h4 className="font-semibold text-foreground mb-3 flex items-center gap-2">
          <Lightbulb className="h-4 w-4 text-amber-500" /> Preparation Tips
        </h4>
        <div className="space-y-2">
          {ap.tips.map((tip, i) => (
            <div key={i} className="flex items-start gap-2 text-sm text-foreground/80">
              <CheckCircle2 className="h-4 w-4 text-emerald-500 mt-0.5 shrink-0" />
              {tip}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function QuestionList({ questions, type }: { questions: { question: string; hint?: string }[]; type: string }) {
  const [expanded, setExpanded] = useState<number | null>(null);
  return (
    <div className="space-y-2">
      {questions.map((q, i) => (
        <div
          key={i}
          className="glass-card rounded-xl overflow-hidden animate-fade-up"
          style={{ animationDelay: `${i * 40}ms`, animationFillMode: "both" }}
        >
          <button
            className="w-full text-left p-4 flex items-start justify-between gap-3"
            onClick={() => setExpanded(expanded === i ? null : i)}
          >
            <div className="flex items-start gap-3">
              <span className="text-xs font-bold text-primary bg-primary/10 rounded-lg px-2 py-1 flex-shrink-0 mt-0.5">Q{i + 1}</span>
              <span className="text-sm text-foreground font-medium">{q.question}</span>
            </div>
            <ChevronRight className={cn("h-4 w-4 text-muted-foreground flex-shrink-0 mt-0.5 transition-transform", expanded === i && "rotate-90")} />
          </button>
          {expanded === i && q.hint && (
            <div className="px-4 pb-4">
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-xl p-3 text-sm text-foreground/80">
                <span className="font-semibold text-amber-600 dark:text-amber-400">💡 Hint: </span>
                {q.hint}
              </div>
            </div>
          )}
          {expanded === i && !q.hint && (
            <div className="px-4 pb-4">
              <div className="bg-primary/5 border border-primary/10 rounded-xl p-3 text-sm text-muted-foreground">
                Practice your answer out loud using the STAR method (Situation, Task, Action, Result).
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

function PrepTips({ company }: { company: Company }) {
  return (
    <div className="space-y-3">
      <div className="glass-card rounded-2xl p-5">
        <h4 className="font-semibold text-foreground mb-4 flex items-center gap-2">
          <Lightbulb className="h-4 w-4 text-amber-500" /> {company.name} Preparation Guide
        </h4>
        <div className="space-y-3">
          {company.prepTips.map((tip, i) => (
            <div key={i} className="flex items-start gap-3 p-3 rounded-xl bg-muted/30 animate-fade-up" style={{ animationDelay: `${i * 60}ms`, animationFillMode: "both" }}>
              <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs font-bold">{i + 1}</span>
              </div>
              <p className="text-sm text-foreground/80">{tip}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function CompanyDetail({ company, onBack }: { company: Company; onBack: () => void }) {
  const [activeTab, setActiveTab] = useState<Tab>("process");

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-4">
        <Button variant="ghost" size="icon" onClick={onBack} className="rounded-xl">
          <ArrowLeft className="h-5 w-5" />
        </Button>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white font-bold" style={{ backgroundColor: company.color }}>
            {company.logo}
          </div>
          <div>
            <h2 className="text-2xl font-bold gradient-text">{company.name}</h2>
            <p className="text-sm text-muted-foreground">{company.sector}</p>
          </div>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-muted/30 rounded-xl overflow-x-auto">
        {TAB_CONFIG.map(tab => {
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={cn(
                "flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium transition-all whitespace-nowrap",
                activeTab === tab.id
                  ? "bg-background text-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              )}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Content */}
      <div className="pb-10">
        {activeTab === "process" && <HiringProcess company={company} />}
        {activeTab === "aptitude" && <AptitudePattern company={company} />}
        {activeTab === "hr" && <QuestionList questions={company.hrQuestions} type="hr" />}
        {activeTab === "technical" && <QuestionList questions={company.technicalQuestions} type="technical" />}
        {activeTab === "tips" && <PrepTips company={company} />}
      </div>
    </div>
  );
}

export default function CompanyPrep() {
  const [selected, setSelected] = useState<Company | null>(null);

  return (
    <Layout>
      <div className="h-[calc(100vh-100px)] overflow-y-auto pr-1">
        {selected ? (
          <CompanyDetail company={selected} onBack={() => setSelected(null)} />
        ) : (
          <div className="space-y-6 pb-10">
            <div className="animate-fade-up">
              <h1 className="text-3xl font-bold tracking-tight">
                Company <span className="gradient-text">Preparation</span>
              </h1>
              <p className="text-muted-foreground mt-1">
                Detailed prep guides for {companies.length} top companies — hiring process, aptitude pattern, HR & technical questions.
              </p>
            </div>

            <div className="glass-card rounded-2xl p-4 border-l-4 border-primary animate-fade-up delay-100">
              <div className="flex items-center gap-3">
                <BookOpen className="h-5 w-5 text-primary flex-shrink-0" />
                <p className="text-sm text-foreground/80">
                  <span className="font-semibold">Pro tip:</span> Study the hiring process and aptitude pattern first, then practice HR and technical questions for your target company.
                </p>
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-2">
              {companies.map((company, i) => (
                <div key={company.id} className="animate-fade-up" style={{ animationDelay: `${i * 60}ms`, animationFillMode: "both" }}>
                  <CompanyCard company={company} onClick={() => setSelected(company)} />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </Layout>
  );
}
