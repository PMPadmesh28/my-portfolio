import { useCallback, useEffect, useRef, useState } from "react";
import {
  ROUTES,
  getCurrentPath,
  getPageTitle,
  normalizePath,
} from "@/router";
import { AnimatedBackground } from "@/components/AnimatedBackground";
import { Navbar } from "@/components/Navbar";
import { LoadingScreen } from "@/components/LoadingScreen";
import { PageTransition } from "@/components/PageTransition";
import { Home } from "@/pages/Home";
import { About } from "@/pages/About";
import { Interests } from "@/pages/Interests";
import { Projects } from "@/pages/Projects";
import { Contact } from "@/pages/Contact";
import { NotFound } from "@/pages/NotFound";

export function App() {
  const [currentPath, setCurrentPath] = useState(getCurrentPath);
  const [transitionPhase, setTransitionPhase] = useState("entering");
  const transitionTimerRef = useRef(null);

  useEffect(() => {
    document.title = getPageTitle(currentPath);
  }, [currentPath]);

  useEffect(() => {
    function handlePopState() {
      if (transitionTimerRef.current) {
        window.clearTimeout(transitionTimerRef.current);
      }
      setCurrentPath(getCurrentPath());
      setTransitionPhase("entering");
      window.scrollTo(0, 0);
    }

    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("popstate", handlePopState);
      if (transitionTimerRef.current) {
        window.clearTimeout(transitionTimerRef.current);
      }
    };
  }, []);

  const navigate = useCallback(
    (rawPath) => {
      const targetPath = normalizePath(rawPath);
      if (targetPath === currentPath) {
        window.scrollTo({ top: 0, behavior: "smooth" });
        return;
      }

      if (transitionTimerRef.current) {
        window.clearTimeout(transitionTimerRef.current);
      }

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (prefersReduced) {
        window.history.pushState({}, "", targetPath);
        setCurrentPath(targetPath);
        setTransitionPhase("entering");
        window.scrollTo(0, 0);
        return;
      }

      setTransitionPhase("exiting");
      transitionTimerRef.current = window.setTimeout(() => {
        window.history.pushState({}, "", targetPath);
        setCurrentPath(targetPath);
        setTransitionPhase("entering");
        window.scrollTo(0, 0);
      }, 180);
    },
    [currentPath]
  );

  function renderPage() {
    switch (currentPath) {
      case ROUTES.HOME:
        return <Home onNavigate={navigate} />;
      case ROUTES.ABOUT:
        return <About onNavigate={navigate} />;
      case ROUTES.INTERESTS:
        return <Interests />;
      case ROUTES.PROJECTS:
        return <Projects />;
      case ROUTES.CONTACT:
        return <Contact />;
      default:
        return <NotFound onNavigate={navigate} />;
    }
  }

  return (
    <div className="app-shell">
      <AnimatedBackground />
      <LoadingScreen />
      <Navbar currentPath={currentPath} onNavigate={navigate} />
      <main className="app-main">
        <PageTransition routeKey={currentPath} phase={transitionPhase}>
          {renderPage()}
        </PageTransition>
      </main>
    </div>
  );
}

export default App;
