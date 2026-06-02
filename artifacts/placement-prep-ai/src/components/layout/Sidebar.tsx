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
  Flame
} from "lucide-react";
import { useTheme } from "next-themes";
import { useStreak } from "@/lib/storage";

const navItems = [
  { href: "/", label: "Dashboard", icon: LayoutDashboard },
  { href: "/aptitude", label: "Aptitude", icon: BrainCircuit },
  { href: "/javascript", label: "JavaScript", icon: Code2 },
  { href: "/hr-interview", label: "HR Interview", icon: Users },
  { href: "/technical", label: "Technical", icon: TerminalSquare },
  { href: "/resume", label: "Resume Builder", icon: FileText },
  { href: "/analytics", label: "Analytics", icon: LineChart },
];

export function Sidebar() {
  const [location] = useLocation();
  const { theme, setTheme } = useTheme();
  const streak = useStreak();

  return (
    <div className="flex h-screen w-64 flex-col bg-sidebar border-r border-sidebar-border hidden md:flex">
      <div className="flex h-16 items-center px-6 border-b border-sidebar-border">
        <BrainCircuit className="h-6 w-6 text-primary mr-2" />
        <span className="text-lg font-bold tracking-tight text-sidebar-foreground">Placement AI</span>
      </div>

      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-1 px-3">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href;
            
            return (
              <Link key={item.href} href={item.href}>
                <div 
                  className={cn(
                    "flex items-center px-3 py-2.5 text-sm font-medium rounded-md cursor-pointer transition-colors",
                    isActive 
                      ? "bg-sidebar-accent text-sidebar-accent-foreground" 
                      : "text-sidebar-foreground hover:bg-sidebar-accent/50"
                  )}
                  data-testid={`nav-link-${item.label.toLowerCase().replace(/\s+/g, '-')}`}
                >
                  <Icon className="h-5 w-5 mr-3 flex-shrink-0" />
                  {item.label}
                </div>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-4 border-t border-sidebar-border space-y-4">
        <div className="flex items-center justify-between px-3 py-2 bg-accent/10 rounded-md border border-accent/20">
          <div className="flex items-center text-accent-foreground">
            <Flame className="h-5 w-5 text-accent mr-2" />
            <span className="text-sm font-semibold">Streak</span>
          </div>
          <span className="text-sm font-bold text-accent">{streak} Days</span>
        </div>

        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="flex w-full items-center px-3 py-2 text-sm font-medium rounded-md text-sidebar-foreground hover:bg-sidebar-accent/50 transition-colors"
          data-testid="button-theme-toggle"
        >
          {theme === "dark" ? (
            <>
              <Sun className="h-5 w-5 mr-3" />
              Light Mode
            </>
          ) : (
            <>
              <Moon className="h-5 w-5 mr-3" />
              Dark Mode
            </>
          )}
        </button>
      </div>
    </div>
  );
}
