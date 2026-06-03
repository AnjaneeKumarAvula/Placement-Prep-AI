import { useState } from "react";
import { Layout } from "@/components/layout/Layout";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Download, ScanSearch, FileText } from "lucide-react";
import { motion } from "framer-motion";
import ATSChecker from "@/components/ATSChecker";
import { cn } from "@/lib/utils";

export default function ResumeBuilder() {
  const [activeTab, setActiveTab] = useState<"builder" | "ats">("builder");
  const [personal, setPersonal] = useState({
    name: "John Doe",
    email: "john@example.com",
    phone: "+1 234 567 8900",
    linkedin: "linkedin.com/in/johndoe",
    github: "github.com/johndoe",
    objective: "Highly motivated Software Engineering student seeking an entry-level development role."
  });

  const [education, setEducation] = useState([
    { id: 1, institution: "State University", degree: "B.Tech Computer Science", year: "2020-2024", cgpa: "8.5" }
  ]);

  const [skills, setSkills] = useState({
    languages: "JavaScript, Python, C++",
    frameworks: "React, Node.js, Express",
    tools: "Git, Docker, AWS"
  });

  const [projects, setProjects] = useState([
    { id: 1, title: "E-Commerce App", description: "Full stack MERN application with Stripe integration.", tech: "MongoDB, Express, React, Node", link: "github.com/johndoe/ecommerce" }
  ]);

  const [experience, setExperience] = useState([
    { id: 1, company: "Tech Corp", role: "Software Engineering Intern", duration: "Summer 2023", description: "Developed internal dashboard using React and GraphQL. Improved query performance by 20%." }
  ]);

  const addEducation = () => setEducation([...education, { id: Date.now(), institution: "", degree: "", year: "", cgpa: "" }]);
  const removeEducation = (id: number) => setEducation(education.filter(e => e.id !== id));
  const updateEducation = (id: number, field: string, value: string) => {
    setEducation(education.map(e => e.id === id ? { ...e, [field]: value } : e));
  };

  const addProject = () => setProjects([...projects, { id: Date.now(), title: "", description: "", tech: "", link: "" }]);
  const removeProject = (id: number) => setProjects(projects.filter(p => p.id !== id));
  const updateProject = (id: number, field: string, value: string) => {
    setProjects(projects.map(p => p.id === id ? { ...p, [field]: value } : p));
  };

  const addExperience = () => setExperience([...experience, { id: Date.now(), company: "", role: "", duration: "", description: "" }]);
  const removeExperience = (id: number) => setExperience(experience.filter(e => e.id !== id));
  const updateExperience = (id: number, field: string, value: string) => {
    setExperience(experience.map(e => e.id === id ? { ...e, [field]: value } : e));
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <Layout>
      <motion.div className="flex flex-col h-[calc(100vh-100px)] print:h-auto print:block animate-fade-up">
        {/* Header */}
        <motion.div
          className="flex justify-between items-center mb-5 print:hidden"
          initial={{ opacity: 0, y: -16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <div>
            <h1 className="text-3xl font-bold tracking-tight text-foreground gradient-text inline-block">Resume Tools</h1>
            <p className="text-muted-foreground mt-1">
              {activeTab === "builder" ? "Fill the details and export a clean PDF." : "Check how well your resume passes ATS filters."}
            </p>
          </div>
          {activeTab === "builder" && (
            <Button onClick={handlePrint} className="gap-2 btn-premium text-white">
              <Download className="h-4 w-4" /> Export PDF
            </Button>
          )}
        </motion.div>

        {/* Tabs */}
        <div className="flex gap-1 p-1 bg-muted/30 rounded-xl w-fit mb-6 print:hidden">
          <button
            onClick={() => setActiveTab("builder")}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
              activeTab === "builder"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <FileText className="h-4 w-4" /> Resume Builder
          </button>
          <button
            onClick={() => setActiveTab("ats")}
            className={cn(
              "flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all",
              activeTab === "ats"
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <ScanSearch className="h-4 w-4" /> ATS Checker
          </button>
        </div>

        {/* ATS Checker tab */}
        {activeTab === "ats" && (
          <div className="flex-1 overflow-y-auto pb-10 pr-1">
            <ATSChecker />
          </div>
        )}

        {/* Builder tab */}
        {activeTab === "builder" && <div className="flex gap-8 flex-1 overflow-hidden print:block print:overflow-visible">
          {/* Editor Form Panel */}
          <div className="w-1/2 overflow-y-auto pr-4 space-y-6 pb-20 print:hidden">
            <div className="glass-card rounded-2xl p-6">
              <div className="mb-4">
                <h3 className="text-xl font-semibold">Personal Info</h3>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Full Name</Label>
                    <Input value={personal.name} onChange={e => setPersonal({...personal, name: e.target.value})} className="bg-background/50 border-border/50" />
                  </div>
                  <div className="space-y-2">
                    <Label>Email</Label>
                    <Input value={personal.email} onChange={e => setPersonal({...personal, email: e.target.value})} className="bg-background/50 border-border/50" />
                  </div>
                  <div className="space-y-2">
                    <Label>Phone</Label>
                    <Input value={personal.phone} onChange={e => setPersonal({...personal, phone: e.target.value})} className="bg-background/50 border-border/50" />
                  </div>
                  <div className="space-y-2">
                    <Label>LinkedIn</Label>
                    <Input value={personal.linkedin} onChange={e => setPersonal({...personal, linkedin: e.target.value})} className="bg-background/50 border-border/50" />
                  </div>
                  <div className="space-y-2">
                    <Label>GitHub</Label>
                    <Input value={personal.github} onChange={e => setPersonal({...personal, github: e.target.value})} className="bg-background/50 border-border/50" />
                  </div>
                </div>
                <div className="space-y-2 mt-4">
                  <Label>Objective</Label>
                  <Textarea value={personal.objective} onChange={e => setPersonal({...personal, objective: e.target.value})} className="bg-background/50 border-border/50 resize-none" />
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <div className="flex flex-row items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">Education</h3>
                <Button variant="outline" size="sm" onClick={addEducation} className="rounded-xl"><Plus className="h-4 w-4 mr-2"/> Add</Button>
              </div>
              <div className="space-y-6">
                {education.map((edu, index) => (
                  <div key={edu.id} className="space-y-4 pb-4 border-b border-border/50 last:border-0 relative group">
                    <Button variant="ghost" size="icon" className="absolute -right-2 -top-2 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => removeEducation(edu.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Institution</Label>
                        <Input value={edu.institution} onChange={e => updateEducation(edu.id, 'institution', e.target.value)} className="bg-background/50 border-border/50" />
                      </div>
                      <div className="space-y-2">
                        <Label>Degree/Course</Label>
                        <Input value={edu.degree} onChange={e => updateEducation(edu.id, 'degree', e.target.value)} className="bg-background/50 border-border/50" />
                      </div>
                      <div className="space-y-2">
                        <Label>Year (e.g. 2020-2024)</Label>
                        <Input value={edu.year} onChange={e => updateEducation(edu.id, 'year', e.target.value)} className="bg-background/50 border-border/50" />
                      </div>
                      <div className="space-y-2">
                        <Label>CGPA / %</Label>
                        <Input value={edu.cgpa} onChange={e => updateEducation(edu.id, 'cgpa', e.target.value)} className="bg-background/50 border-border/50" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <div className="mb-4">
                <h3 className="text-xl font-semibold">Skills</h3>
              </div>
              <div className="space-y-4">
                <div className="space-y-2">
                  <Label>Languages</Label>
                  <Input value={skills.languages} onChange={e => setSkills({...skills, languages: e.target.value})} placeholder="e.g. C++, Java, Python" className="bg-background/50 border-border/50" />
                </div>
                <div className="space-y-2">
                  <Label>Frameworks/Libraries</Label>
                  <Input value={skills.frameworks} onChange={e => setSkills({...skills, frameworks: e.target.value})} placeholder="e.g. React, Node, Express" className="bg-background/50 border-border/50" />
                </div>
                <div className="space-y-2">
                  <Label>Tools</Label>
                  <Input value={skills.tools} onChange={e => setSkills({...skills, tools: e.target.value})} placeholder="e.g. Git, Docker, Linux" className="bg-background/50 border-border/50" />
                </div>
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <div className="flex flex-row items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">Projects</h3>
                <Button variant="outline" size="sm" onClick={addProject} className="rounded-xl"><Plus className="h-4 w-4 mr-2"/> Add</Button>
              </div>
              <div className="space-y-6">
                {projects.map((proj) => (
                  <div key={proj.id} className="space-y-4 pb-4 border-b border-border/50 last:border-0 relative group">
                    <Button variant="ghost" size="icon" className="absolute -right-2 -top-2 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => removeProject(proj.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Project Title</Label>
                        <Input value={proj.title} onChange={e => updateProject(proj.id, 'title', e.target.value)} className="bg-background/50 border-border/50" />
                      </div>
                      <div className="space-y-2">
                        <Label>Link/Repo</Label>
                        <Input value={proj.link} onChange={e => updateProject(proj.id, 'link', e.target.value)} className="bg-background/50 border-border/50" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Tech Stack</Label>
                      <Input value={proj.tech} onChange={e => updateProject(proj.id, 'tech', e.target.value)} className="bg-background/50 border-border/50" />
                    </div>
                    <div className="space-y-2">
                      <Label>Description</Label>
                      <Textarea value={proj.description} onChange={e => updateProject(proj.id, 'description', e.target.value)} className="bg-background/50 border-border/50 resize-none" />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="glass-card rounded-2xl p-6">
              <div className="flex flex-row items-center justify-between mb-4">
                <h3 className="text-xl font-semibold">Experience</h3>
                <Button variant="outline" size="sm" onClick={addExperience} className="rounded-xl"><Plus className="h-4 w-4 mr-2"/> Add</Button>
              </div>
              <div className="space-y-6">
                {experience.map((exp) => (
                  <div key={exp.id} className="space-y-4 pb-4 border-b border-border/50 last:border-0 relative group">
                    <Button variant="ghost" size="icon" className="absolute -right-2 -top-2 text-muted-foreground hover:text-destructive opacity-0 group-hover:opacity-100 transition-opacity" onClick={() => removeExperience(exp.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Company</Label>
                        <Input value={exp.company} onChange={e => updateExperience(exp.id, 'company', e.target.value)} className="bg-background/50 border-border/50" />
                      </div>
                      <div className="space-y-2">
                        <Label>Role</Label>
                        <Input value={exp.role} onChange={e => updateExperience(exp.id, 'role', e.target.value)} className="bg-background/50 border-border/50" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Duration</Label>
                      <Input value={exp.duration} onChange={e => updateExperience(exp.id, 'duration', e.target.value)} className="bg-background/50 border-border/50" />
                    </div>
                    <div className="space-y-2">
                      <Label>Description</Label>
                      <Textarea value={exp.description} onChange={e => updateExperience(exp.id, 'description', e.target.value)} className="bg-background/50 border-border/50 resize-none" />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Live Preview Panel */}
          <div className="w-1/2 overflow-y-auto bg-white dark:bg-zinc-100 rounded-2xl shadow-sm border p-8 print:w-full print:border-none print:shadow-none print:p-0">
            <div className="max-w-[800px] mx-auto text-black font-sans print:max-w-none">
              
              {/* Header */}
              <div className="text-center border-b-2 border-zinc-800 pb-4 mb-4">
                <h1 className="text-3xl font-bold mb-2 uppercase">{personal.name || 'YOUR NAME'}</h1>
                <div className="flex flex-wrap justify-center gap-x-4 gap-y-1 text-sm text-zinc-700">
                  {personal.email && <span>{personal.email}</span>}
                  {personal.phone && <span>• {personal.phone}</span>}
                  {personal.linkedin && <span>• {personal.linkedin}</span>}
                  {personal.github && <span>• {personal.github}</span>}
                </div>
              </div>

              {/* Objective */}
              {personal.objective && (
                <div className="mb-4">
                  <p className="text-sm text-zinc-800 leading-relaxed">{personal.objective}</p>
                </div>
              )}

              {/* Education */}
              {education.length > 0 && (
                <div className="mb-4">
                  <h2 className="text-lg font-bold uppercase border-b border-zinc-300 mb-2">Education</h2>
                  <div className="space-y-3">
                    {education.map(edu => (
                      <div key={edu.id} className="text-sm">
                        <div className="flex justify-between font-bold">
                          <span>{edu.institution}</span>
                          <span>{edu.year}</span>
                        </div>
                        <div className="flex justify-between text-zinc-700">
                          <span>{edu.degree}</span>
                          {edu.cgpa && <span>CGPA/Percentage: {edu.cgpa}</span>}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Skills */}
              {(skills.languages || skills.frameworks || skills.tools) && (
                <div className="mb-4">
                  <h2 className="text-lg font-bold uppercase border-b border-zinc-300 mb-2">Skills</h2>
                  <div className="text-sm space-y-1">
                    {skills.languages && <div><span className="font-bold">Languages: </span>{skills.languages}</div>}
                    {skills.frameworks && <div><span className="font-bold">Frameworks: </span>{skills.frameworks}</div>}
                    {skills.tools && <div><span className="font-bold">Tools: </span>{skills.tools}</div>}
                  </div>
                </div>
              )}

              {/* Projects */}
              {projects.length > 0 && projects.some(p => p.title) && (
                <div className="mb-4">
                  <h2 className="text-lg font-bold uppercase border-b border-zinc-300 mb-2">Projects</h2>
                  <div className="space-y-3">
                    {projects.map(proj => (
                      proj.title && (
                        <div key={proj.id} className="text-sm">
                          <div className="flex justify-between font-bold">
                            <span>{proj.title}</span>
                            {proj.link && <span className="font-normal text-blue-600 underline">{proj.link}</span>}
                          </div>
                          {proj.tech && <div className="text-zinc-700 italic mb-1">{proj.tech}</div>}
                          <div className="text-zinc-800">{proj.description}</div>
                        </div>
                      )
                    ))}
                  </div>
                </div>
              )}

              {/* Experience */}
              {experience.length > 0 && experience.some(e => e.company) && (
                <div className="mb-4">
                  <h2 className="text-lg font-bold uppercase border-b border-zinc-300 mb-2">Experience</h2>
                  <div className="space-y-3">
                    {experience.map(exp => (
                      exp.company && (
                        <div key={exp.id} className="text-sm">
                          <div className="flex justify-between font-bold">
                            <span>{exp.company}</span>
                            <span>{exp.duration}</span>
                          </div>
                          <div className="font-semibold text-zinc-700 italic mb-1">{exp.role}</div>
                          <div className="text-zinc-800">{exp.description}</div>
                        </div>
                      )
                    ))}
                  </div>
                </div>
              )}

            </div>
          </div>
        </div>}
      </motion.div>

      {/* Styles to handle print specifically */}
      <style>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .print\\:block, .print\\:block * {
            visibility: visible;
          }
          .print\\:block {
            position: absolute;
            left: 0;
            top: 0;
            width: 100%;
          }
        }
      `}</style>
    </Layout>
  );
}
