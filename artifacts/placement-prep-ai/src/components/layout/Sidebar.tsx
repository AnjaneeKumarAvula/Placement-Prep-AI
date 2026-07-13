import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  BrainCircuit, 
  Code2, 
  Users, 
  TerminalSquare, 
  FileText, 
  LineChart,
  Moon,
  Sun,
  Flame,
  BookOpen,
  Building2,
  Mic2,
} from "lucide-react";
import { useTheme } from "next-themes";
import { useStreak } from "@/lib/storage";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/courses", label: "Courses", icon: BookOpen },
  { href: "/aptitude", label: "Aptitude", icon: BrainCircuit },
  { href: "/hr-interview", label: "HR Interview", icon: Users },
  { href: "/technical", label: "Technical", icon: TerminalSquare },
  { href: "/mock-interview", label: "Mock Interview", icon: Mic2 },
  { href: "/company-prep", label: "Company Prep", icon: Building2 },
  { href: "/resume", label: "Resume Builder", icon: FileText },
  { href: "/analytics", label: "Analytics", icon: LineChart },
];

export function Sidebar() {
  const [location] = useLocation();
  const { theme, setTheme } = useTheme();
  const streak = useStreak();

  return (
    <div className="glass-sidebar flex h-screen w-64 flex-col hidden md:flex">
      {/* Logo */}
      <div className="flex h-16 items-center px-6 border-b border-white/10">
        <div className="flex items-center gap-2.5">
          <div className="h-8 w-8 rounded-xl bg-primary flex items-center justify-center flex-shrink-0" style={{ boxShadow: "0 0 16px rgba(139,92,246,0.4)" }}>
            <BrainCircuit style={{ width: '18px', height: '18px', color: 'white' }} />
          </div>
          <span className="text-lg font-bold tracking-tight gradient-text">Placement AI</span>
        </div>
      </div>

      {/* Nav */}
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-1 px-3">
          {navItems.map((item, index) => {
            const Icon = item.icon;
            const isActive = location === item.href;
            
            return (
              <div
                key={item.href}
                className="animate-fade-up"
                style={{ animationDelay: `${index * 50}ms`, animationFillMode: 'both' }}
              >
                <Link href={item.href}>
                  <div 
                    className={cn(
                      "flex items-center px-3 py-2.5 text-sm font-medium rounded-xl cursor-pointer transition-all duration-200",
                      isActive 
                        ? "nav-active" 
                        : "text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/60"
                    )}
                    data-testid={`nav-link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                  >
                    <Icon
                      className={cn("mr-3 flex-shrink-0 transition-colors", isActive ? "text-primary" : "")}
                      style={{ width: '18px', height: '18px' }}
                    />
                    {item.label}
                    {isActive && (
                      <div className="ml-auto h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                    )}
                  </div>
                </Link>
              </div>
            );
          })}
        </nav>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-white/10 space-y-3">
        <div className="flex items-center justify-between px-3 py-2.5 stat-card-accent rounded-xl">
          <div className="flex items-center text-foreground">
            <Flame style={{ width: '16px', height: '16px' }} className="text-accent mr-2" />
            <span className="text-sm font-semibold">Streak</span>
          </div>
          <span className="text-sm font-bold text-accent">{streak} Days</span>
        </div>

        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="flex w-full items-center px-3 py-2.5 text-sm font-medium rounded-xl text-sidebar-foreground/70 hover:text-sidebar-foreground hover:bg-sidebar-accent/60 transition-all duration-200"
          data-testid="button-theme-toggle"
        >
          {theme === "dark" ? (
            <>
              <Sun style={{ width: '16px', height: '16px' }} className="mr-3 text-amber-400" />
              Light Mode
            </>
          ) : (
            <>
              <Moon style={{ width: '16px', height: '16px' }} className="mr-3" />
              Dark Mode
            </>
          )}
        </button>
      </div>
    </div>
  );
}
