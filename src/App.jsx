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

function App() {
  const [loading, setLoading] = useState(true);
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => { setTimeout(() => setLoading(false), 1200); }, []);

  if (loading) return <PageLoader />;

  return (
    <BrowserRouter>
      <div className={darkMode ? "min-h-screen bg-[#050714] text-slate-200" : "min-h-screen bg-[#F0F4FF] text-slate-800"}>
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
