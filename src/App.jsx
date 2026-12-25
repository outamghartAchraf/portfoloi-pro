import { useState, useEffect } from "react";
import { BrowserRouter, Link, Routes, Route } from "react-router-dom";
import RouteEffects from "./components/RouteEffects";
import { useLanguage } from "./context/LanguageContext";
import Sidebar from "./components/Sidebar";
import PageLoader from "./components/PageLoader";
import BackgroundEffects from "./components/BackgroundEffects";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Resume from "./pages/Resume";
import Contact from "./pages/Contact";
import ProjectDetails from "./pages/ProjectDetails";

// Remember the visitor's theme choice (safe if storage is unavailable)
const getInitialTheme = () => {
  try {
    return localStorage.getItem("theme") !== "light";
  } catch {
    return true;
  }
};

function MissingPage() {
  const { t } = useLanguage();
  return (
    <div className="px-4 py-24 text-center">
      <h1 className="font-display text-3xl font-bold text-white">404 · {t("missingPage")}</h1>
      <div className="mt-6 flex justify-center gap-6 text-blue-400 underline">
        <Link to="/">{t("nav.home")}</Link>
        <Link to="/projects">{t("nav.projects")}</Link>
      </div>
    </div>
  );
}

function App() {
  const [loaderVisible, setLoaderVisible] = useState(true);
  const [loaderExiting, setLoaderExiting] = useState(false);
  const [darkMode, setDarkMode] = useState(getInitialTheme);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setLoaderVisible(false);
      return;
    }

    setLoaderExiting(true);
    const timeoutId = window.setTimeout(() => setLoaderVisible(false), 250);
    return () => window.clearTimeout(timeoutId);
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.style.colorScheme = darkMode ? "dark" : "light";
    root.style.backgroundColor = darkMode ? "#050714" : "#F0F4FF";
    document.querySelector('meta[name="theme-color"]').content = root.style.backgroundColor;
    try {
      localStorage.setItem("theme", darkMode ? "dark" : "light");
    } catch {
      /* ignore */
    }
  }, [darkMode]);

  return (
    <BrowserRouter>
      <RouteEffects />
      {/* the "light" class switches on the light-mode rules in index.css */}
      <div className={darkMode ? "portfolio min-h-screen bg-[#050714] text-slate-200" : "portfolio light min-h-screen bg-[#F0F4FF] text-slate-800"}>
        <BackgroundEffects />
        <Sidebar darkMode={darkMode} toggleTheme={() => setDarkMode((d) => !d)} />
        <main className="md:ml-[72px] pb-[calc(68px+env(safe-area-inset-bottom,0px))] md:pb-0 relative z-10">
          <Routes>
            <Route path="/" element={<Home darkMode={darkMode} />} />
            <Route path="/projects/:slug" element={<ProjectDetails darkMode={darkMode} />} />
            <Route path="/about" element={<About darkMode={darkMode} />} />
            <Route path="/skills" element={<Skills darkMode={darkMode} />} />
            <Route path="/projects" element={<Projects darkMode={darkMode} />} />
            <Route path="/resume" element={<Resume darkMode={darkMode} />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<MissingPage />} />
          </Routes>
        </main>
      </div>
      {loaderVisible && <PageLoader darkMode={darkMode} exiting={loaderExiting} />}
    </BrowserRouter>
  );
}

export default App;