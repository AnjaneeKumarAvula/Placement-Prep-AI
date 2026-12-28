import { lazy, Suspense, type ComponentType } from "react";
import { Switch, Route, Router as WouterRouter, Redirect } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "next-themes";
import { AuthProvider, useAuth } from "@/lib/AuthContext";
import { Loader2 } from "lucide-react";

const NotFound = lazy(() => import("@/pages/not-found"));
const Dashboard = lazy(() => import("@/pages/Dashboard"));
const AptitudePractice = lazy(() => import("@/pages/AptitudePractice"));
const JavaScriptPrep = lazy(() => import("@/pages/JavaScriptPrep"));
const HRInterview = lazy(() => import("@/pages/HRInterview"));
const TechnicalInterview = lazy(() => import("@/pages/TechnicalInterview"));
const ResumeBuilder = lazy(() => import("@/pages/ResumeBuilder"));
const Analytics = lazy(() => import("@/pages/Analytics"));
const Courses = lazy(() => import("@/pages/Courses"));
const CoursePage = lazy(() => import("@/pages/CoursePage"));
const CompanyPrep = lazy(() => import("@/pages/CompanyPrep"));
const MockInterview = lazy(() => import("@/pages/MockInterview"));
const Login = lazy(() => import("@/pages/Login"));
const Signup = lazy(() => import("@/pages/Signup"));
const ForgotPassword = lazy(() => import("@/pages/ForgotPassword"));
const Profile = lazy(() => import("@/pages/Profile"));

function RouteLoader() {
  return (
    <div className="flex h-screen items-center justify-center">
      <Loader2 className="h-8 w-8 animate-spin text-primary" />
    </div>
  );
}

function ProtectedRoute({ component: Component }: { component: ComponentType }) {
  const { user, loading } = useAuth();
  if (loading) return <RouteLoader />;
  if (!user) return <Redirect to="/login" />;
  return <Component />;
}

function PublicOnlyRoute({ component: Component }: { component: ComponentType }) {
  const { user, loading } = useAuth();
  if (loading) return <RouteLoader />;
  if (user) return <Redirect to="/" />;
  return <Component />;
}

function Router() {
  return (
    <Suspense fallback={<RouteLoader />}>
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
    </Suspense>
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
