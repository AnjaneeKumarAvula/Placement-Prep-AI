import { Switch, Route, Router as WouterRouter } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "next-themes";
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

function Router() {
  return (
    <Switch>
      <Route path="/" component={Dashboard} />
      <Route path="/courses" component={Courses} />
      <Route path="/courses/:courseId" component={CoursePage} />
      <Route path="/aptitude" component={AptitudePractice} />
      <Route path="/javascript" component={JavaScriptPrep} />
      <Route path="/hr-interview" component={HRInterview} />
      <Route path="/technical" component={TechnicalInterview} />
      <Route path="/mock-interview" component={MockInterview} />
      <Route path="/company-prep" component={CompanyPrep} />
      <Route path="/resume" component={ResumeBuilder} />
      <Route path="/analytics" component={Analytics} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </ThemeProvider>
  );
}

export default App;
