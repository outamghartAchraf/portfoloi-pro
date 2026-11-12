import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { NAV_ITEMS } from "../data/nav";
import profileImg from "../assets/profile.jpg"; // same photo as About/Home

const linkCls = ({ isActive }) =>
  `group relative w-10 h-10 rounded-xl border flex items-center justify-center transition-all outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60 ${
    isActive
      ? "border-blue-500/40 text-blue-400 bg-blue-500/10 shadow-[0_0_18px_rgba(59,130,246,.25)]"
      : "border-transparent text-slate-400 hover:text-slate-100 hover:bg-white/10"
  }`;

const iconBtn =
  "group relative w-8 h-8 flex items-center justify-center text-slate-400 hover:text-blue-400 rounded-lg hover:bg-white/10 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60";

function Tooltip({ children }) {
  return (
    <span
      role="tooltip"
      className="pointer-events-none absolute left-full ml-3 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-white/15 text-xs font-medium text-slate-100 whitespace-nowrap shadow-[0_8px_24px_rgba(0,0,0,.4)] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-150"
    >
      {children}
    </span>
  );
}

function Sidebar({ darkMode, toggleTheme }) {
  return (
    <>
      {/* ───────── Desktop: vertical bar ───────── */}
      <nav
        aria-label="Navigation principale"
        className="hidden md:flex fixed left-0 top-0 bottom-0 w-[72px] z-[200] flex-col items-center py-4 gap-1 border-r border-white/10 bg-[rgba(5,7,20,.85)] backdrop-blur-xl"
      >
        <NavLink to="/" aria-label="Accueil" className="mb-4 rounded-xl p-[1.5px] bg-gradient-to-br from-blue-500 to-cyan-400 hover:shadow-[0_0_20px_rgba(59,130,246,.45)] transition-shadow">
          <img src={profileImg} alt="Achraf" className="w-9 h-9 rounded-[10px] object-cover" />
        </NavLink>

        {NAV_ITEMS.map(({ path, tip, icon }) => (
          <NavLink key={path} to={path} end={path === "/"} aria-label={tip} className={linkCls}>
            {({ isActive }) => (
              <>
                {isActive && <span className="absolute -left-[16px] w-[3px] h-5 rounded-r bg-gradient-to-b from-blue-500 to-cyan-400" />}
                <FontAwesomeIcon icon={icon} className="w-[17px] h-[17px]" />
                <Tooltip>{tip}</Tooltip>
              </>
            )}
          </NavLink>
        ))}

        <div className="mt-auto flex flex-col gap-0.5 items-center pt-3 border-t border-white/10 w-8">
          <a href="https://github.com/achrafoutamghart" target="_blank" rel="noreferrer" aria-label="GitHub" className={iconBtn}>
            <FontAwesomeIcon icon={faGithub} className="w-4 h-4" />
            <Tooltip>GitHub</Tooltip>
          </a>
          <a href="https://linkedin.com/in/achrafoutamghart" target="_blank" rel="noreferrer" aria-label="LinkedIn" className={iconBtn}>
            <FontAwesomeIcon icon={faLinkedin} className="w-4 h-4" />
            <Tooltip>LinkedIn</Tooltip>
          </a>
          <button onClick={toggleTheme} aria-label={darkMode ? "Passer en mode clair" : "Passer en mode sombre"} className={iconBtn}>
            <FontAwesomeIcon icon={darkMode ? faMoon : faSun} className="w-4 h-4" />
            <Tooltip>{darkMode ? "Mode clair" : "Mode sombre"}</Tooltip>
          </button>
        </div>
      </nav>

      {/* ───────── Mobile: bottom bar ───────── */}
      <nav
        aria-label="Navigation principale"
        className="flex md:hidden fixed bottom-0 left-0 right-0 z-[200] border-t border-white/10 bg-[rgba(5,7,20,.95)] backdrop-blur-xl pb-[env(safe-area-inset-bottom,0px)]"
      >
        {NAV_ITEMS.map(({ path, tip, icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            style={{ flex: 1 }}
            className={({ isActive }) =>
              `relative flex flex-col items-center justify-center py-2 gap-0.5 text-[10px] font-mono transition-colors ${
                isActive ? "text-blue-400" : "text-slate-400"
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && <span className="absolute top-0 w-8 h-[3px] rounded-b bg-gradient-to-r from-blue-500 to-cyan-400" />}
                <FontAwesomeIcon icon={icon} className="w-[17px] h-[17px]" />
                {tip}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </>
  );
}

export default Sidebar;