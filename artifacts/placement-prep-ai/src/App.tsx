import { Switch, Route, Router as WouterRouter, Redirect } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "next-themes";
import { AuthProvider, useAuth } from "@/lib/AuthContext";
import NotFound from "@/pages/not-found";

import Dashboard from "@/pages/Dashboard";
import AptitudePractice from "@/pages/AptitudePractice";
import JavaScriptPrep from "@/pages/JavaScriptPrep";
import HRInterview from "@/pages/HRInterview";
import TechnicalInterview from "@/pages/TechnicalInterview";
import ResumeBuilder from "@/pages/ResumeBuilder";
import Analytics from "@/pages/Analytics";
import Courses from "@/pages/Courses";
import CoursePage from "@/pages/CoursePage";
import CompanyPrep from "@/pages/CompanyPrep";
import MockInterview from "@/pages/MockInterview";
import Login from "@/pages/Login";
import Signup from "@/pages/Signup";
import ForgotPassword from "@/pages/ForgotPassword";
import Profile from "@/pages/Profile";
import { Loader2 } from "lucide-react";

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }
  if (!user) return <Redirect to="/login" />;
  return <Component />;
}

function PublicOnlyRoute({ component: Component }: { component: React.ComponentType }) {
  const { user, loading } = useAuth();
  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary" />
      </div>
    );
  }
  if (user) return <Redirect to="/" />;
  return <Component />;
}

function Router() {
  return (
    <Switch>
      <Route path="/login" component={() => <PublicOnlyRoute component={Login} />} />
      <Route path="/signup" component={() => <PublicOnlyRoute component={Signup} />} />
      <Route path="/forgot-password" component={() => <PublicOnlyRoute component={ForgotPassword} />} />
      <Route path="/" component={() => <ProtectedRoute component={Dashboard} />} />
      <Route path="/courses" component={() => <ProtectedRoute component={Courses} />} />
      <Route path="/courses/:courseId" component={() => <ProtectedRoute component={CoursePage} />} />
      <Route path="/aptitude" component={() => <ProtectedRoute component={AptitudePractice} />} />
      <Route path="/javascript" component={() => <ProtectedRoute component={JavaScriptPrep} />} />
      <Route path="/hr-interview" component={() => <ProtectedRoute component={HRInterview} />} />
      <Route path="/technical" component={() => <ProtectedRoute component={TechnicalInterview} />} />
      <Route path="/mock-interview" component={() => <ProtectedRoute component={MockInterview} />} />
      <Route path="/company-prep" component={() => <ProtectedRoute component={CompanyPrep} />} />
      <Route path="/resume" component={() => <ProtectedRoute component={ResumeBuilder} />} />
      <Route path="/analytics" component={() => <ProtectedRoute component={Analytics} />} />
      <Route path="/profile" component={() => <ProtectedRoute component={Profile} />} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <AuthProvider>
            <Router />
          </AuthProvider>
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </ThemeProvider>
  );
}

export default App;
