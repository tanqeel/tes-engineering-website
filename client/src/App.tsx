import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/NotFound";
import { Route, Switch, useLocation } from "wouter";
import { useEffect } from "react";
import ErrorBoundary from "./components/ErrorBoundary";
import AnalyticsEvents from "./components/AnalyticsEvents";
import MotionEnhancer from "./components/MotionEnhancer";
import SeoHead from "./components/SeoHead";
import ScrollProgress from "./components/ScrollProgress";
import { ThemeProvider } from "./contexts/ThemeContext";
import Home from "./pages/Home";
import ContactPage from "./pages/ContactPage";
import ProjectCaseStudy from "./pages/ProjectCaseStudy";
import ProjectsIndex from "./pages/ProjectsIndex";
import ServicePage from "./pages/ServicePage";
import ServicesIndex from "./pages/ServicesIndex";
import InformationPage from "./pages/InformationPage";
import AboutPage from "./pages/AboutPage";
import ProcessPage from "./pages/ProcessPage";
import ReviewsPage from "./pages/ReviewsPage";

function Router() {
  // make sure to consider if you need authentication for certain routes
  return (
    <Switch>
      <Route path={"/"} component={Home} />
      <Route path={"/projects"} component={ProjectsIndex} />
      <Route path={"/projects/:slug"} component={ProjectCaseStudy} />
      <Route path={"/services"} component={ServicesIndex} />
      <Route path={"/services/:slug"} component={ServicePage} />
      <Route path={"/process"} component={ProcessPage} />
      <Route path={"/about"} component={AboutPage} />
      <Route path={"/reviews"} component={ReviewsPage} />
      <Route path={"/contact"} component={ContactPage} />
      <Route path={"/privacy"} component={InformationPage} />
      <Route path={"/accessibility"} component={InformationPage} />
      <Route path={"/404"} component={NotFound} />
      {/* Final fallback route */}
      <Route component={NotFound} />
    </Switch>
  );
}

function ScrollToTop() {
  const [location] = useLocation();

  useEffect(() => {
    if (location.includes("#")) {
      return;
    }

    window.scrollTo(0, 0);
  }, [location]);

  return null;
}

// NOTE: About Theme
// - First choose a default theme according to your design style (dark or light bg), than change color palette in index.css
//   to keep consistent foreground/background color across components
// - If you want to make theme switchable, pass `switchable` ThemeProvider and use `useTheme` hook

function App() {
  return (
    <ErrorBoundary>
      <AnalyticsEvents />
      <ThemeProvider defaultTheme="dark" switchable>
        <TooltipProvider>
          <Toaster />
          <SeoHead />
          <ScrollProgress />
          <ScrollToTop />
          <MotionEnhancer />
          <Router />
        </TooltipProvider>
      </ThemeProvider>
    </ErrorBoundary>
  );
}

export default App;
