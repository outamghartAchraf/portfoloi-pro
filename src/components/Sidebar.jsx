import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { NAV_ITEMS } from "../data/nav";

const linkCls = ({ isActive }) =>
  `relative w-11 h-11 rounded-xl border flex items-center justify-center transition-all ${
    isActive ? "border-blue-500/40 text-blue-400 bg-blue-500/10" : "border-transparent text-slate-500 hover:bg-white/10"
  }`;

function Sidebar({ darkMode, toggleTheme }) {
  return (
    <>
      <nav className="hidden md:flex fixed left-0 top-0 bottom-0 w-[72px] z-[200] flex-col items-center py-6 gap-1 border-r border-white/10 bg-[rgba(5,7,20,.85)] backdrop-blur-xl">
        <span className="w-10 h-10 mb-5 rounded-xl flex items-center justify-center font-black text-lg text-white" style={{ background: "linear-gradient(135deg,#3B82F6,#06B6D4)" }}>A</span>
        {NAV_ITEMS.map(({ path, tip, icon }) => (
          <NavLink key={path} to={path} end={path === "/"} title={tip} className={linkCls}>
            {({ isActive }) => (
              <>
                {isActive && <span className="absolute left-0 w-[3px] h-5 rounded-r bg-blue-500" />}
                <FontAwesomeIcon icon={icon} className="w-[18px] h-[18px]" />
              </>
            )}
          </NavLink>
        ))}
        <div className="mt-auto flex flex-col gap-1 items-center">
          <a href="https://github.com/achraf-outamghart" target="_blank" rel="noreferrer" className="w-9 h-9 flex items-center justify-center text-slate-500 hover:text-blue-400 rounded-lg hover:bg-white/10"><FontAwesomeIcon icon={faGithub} className="w-4 h-4" /></a>
          <a href="https://linkedin.com/in/achraf-outamghart" target="_blank" rel="noreferrer" className="w-9 h-9 flex items-center justify-center text-slate-500 hover:text-blue-400 rounded-lg hover:bg-white/10"><FontAwesomeIcon icon={faLinkedin} className="w-4 h-4" /></a>
          <button onClick={toggleTheme} className="w-9 h-9 flex items-center justify-center text-slate-500 hover:text-blue-400 rounded-lg hover:bg-white/10">
            <FontAwesomeIcon icon={darkMode ? faMoon : faSun} className="w-4 h-4" />
          </button>
        </div>
      </nav>

      <nav className="flex md:hidden fixed bottom-0 left-0 right-0 z-[200] border-t border-white/10 bg-[rgba(5,7,20,.95)] backdrop-blur-xl">
        {NAV_ITEMS.map(({ path, tip, icon }) => (
          <NavLink key={path} to={path} end={path === "/"} style={{ flex: 1 }} className={({ isActive }) => `flex flex-col items-center justify-center py-2.5 gap-0.5 text-[9px] font-mono transition-colors ${isActive ? "text-blue-400" : "text-slate-500"}`}>
            <FontAwesomeIcon icon={icon} className="w-[17px] h-[17px]" />
            {tip}
          </NavLink>
        ))}
      </nav>
    </>
  );
}

export default Sidebar;
