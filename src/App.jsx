import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import PageLoader from "./components/PageLoader";
import BackgroundEffects from "./components/BackgroundEffects";
import Home from "./pages/Home";
import About from "./pages/About";
import Skills from "./pages/Skills";
import Projects from "./pages/Projects";
import Resume from "./pages/Resume";
import Contact from "./pages/Contact";

// Remember the visitor's theme choice (safe if storage is unavailable)
const getInitialTheme = () => {
  try {
    return localStorage.getItem("theme") !== "light";
  } catch {
    return true;
  }
};

function App() {
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(getInitialTheme);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 1200);
    return () => clearTimeout(t);
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem("theme", darkMode ? "dark" : "light");
    } catch {
      /* ignore */
    }
  }, [darkMode]);

  if (loading) return <PageLoader />;

  return (
    <BrowserRouter>
      {/* the "light" class switches on the light-mode rules in index.css */}
      <div className={darkMode ? "min-h-screen bg-[#050714] text-slate-200" : "light min-h-screen bg-[#F0F4FF] text-slate-800"}>
        <BackgroundEffects />
        <Sidebar darkMode={darkMode} toggleTheme={() => setDarkMode((d) => !d)} />
        <main className="md:ml-[72px] pb-[68px] md:pb-0 relative z-10">
          <Routes>
            <Route path="/" element={<Home darkMode={darkMode} />} />
            <Route path="/about" element={<About darkMode={darkMode} />} />
            <Route path="/skills" element={<Skills darkMode={darkMode} />} />
            <Route path="/projects" element={<Projects darkMode={darkMode} />} />
            <Route path="/resume" element={<Resume darkMode={darkMode} />} />
            <Route path="/contact" element={<Contact darkMode={darkMode} />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;