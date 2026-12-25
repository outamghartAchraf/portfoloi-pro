import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { NAV_ITEMS } from "../data/nav";
import { useLanguage } from "../context/LanguageContext";
import profileImg from "../assets/profile3.webp";  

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
  const { language, toggleLanguage, t } = useLanguage();
  const navTips = {
    "/": t("nav.home"),
    "/about": t("nav.about"),
    "/skills": t("nav.skills"),
    "/projects": t("nav.projects"),
    "/resume": t("nav.resume"),
    "/contact": t("nav.contact"),
  };

  return (
    <>
      {/* ───────── Mobile: floating controls ───────── */}
      <div className={`md:hidden fixed top-3 right-3 z-50 flex items-center gap-1.5 px-2 py-1 text-[11px] rounded-2xl backdrop-blur-md border shadow-lg ${
        darkMode
          ? "bg-[#0B0F19]/85 border-white/10"
          : "bg-white/85 border-slate-200 text-slate-700"
      }`}>
        <button
          type="button"
          onClick={toggleLanguage}
          aria-label={language === "fr" ? t("nav.switchToEnglish") : t("nav.switchToFrench")}
          className="w-11 h-10 flex items-center justify-center rounded-xl text-slate-300 hover:text-blue-400 hover:bg-white/10 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
        >
          <span className="text-[10px] font-mono font-semibold tracking-tight">{language === "fr" ? "FR / EN" : "EN / FR"}</span>
        </button>
        <span aria-hidden="true" className={`w-[1px] h-4 ${darkMode ? "bg-white/10" : "bg-slate-300"}`} />
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={darkMode ? t("nav.ariaThemeLight") : t("nav.ariaThemeDark")}
          className="w-10 h-10 flex items-center justify-center rounded-xl text-slate-300 hover:text-blue-400 hover:bg-white/10 transition-colors outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
        >
          <FontAwesomeIcon icon={darkMode ? faMoon : faSun} className="w-4 h-4" />
        </button>
      </div>

      {/* ───────── Desktop: vertical bar ───────── */}
      <nav
        aria-label={language === "fr" ? "Navigation principale" : "Main navigation"}
        className="hidden md:flex fixed left-0 top-0 bottom-0 w-[72px] z-[200] flex-col items-center py-4 gap-1 border-r border-white/10 bg-[rgba(5,7,20,.85)] backdrop-blur-xl"
      >
        <NavLink to="/" aria-label={t("nav.home")} className="mb-4 rounded-xl p-[1.5px] bg-gradient-to-br from-blue-500 to-cyan-400 hover:shadow-[0_0_20px_rgba(59,130,246,.45)] transition-shadow">
          <img src={profileImg} alt="Achraf" className="w-9 h-9 rounded-[10px] object-cover" />
        </NavLink>

        {NAV_ITEMS.map(({ path, tip, icon }) => (
          <NavLink key={path} to={path} end={path === "/"} aria-label={navTips[path] || tip} className={linkCls}>
            {({ isActive }) => (
              <>
                {isActive && <span className="absolute -left-[16px] w-[3px] h-5 rounded-r bg-gradient-to-b from-blue-500 to-cyan-400" />}
                <FontAwesomeIcon icon={icon} className="w-[17px] h-[17px]" />
                <Tooltip>{navTips[path] || tip}</Tooltip>
              </>
            )}
          </NavLink>
        ))}

        <div className="mt-auto flex flex-col gap-0.5 items-center pt-3 border-t border-white/10 w-8">
          <a href="https://github.com/outamghartAchraf" target="_blank" rel="noreferrer" aria-label="GitHub" className={iconBtn}>
            <FontAwesomeIcon icon={faGithub} className="w-4 h-4" />
            <Tooltip>GitHub</Tooltip>
          </a>
          <a href="https://linkedin.com/in/achraf-outamghart" target="_blank" rel="noreferrer" aria-label="LinkedIn" className={iconBtn}>
            <FontAwesomeIcon icon={faLinkedin} className="w-4 h-4" />
            <Tooltip>LinkedIn</Tooltip>
          </a>
          <button
            type="button"
            onClick={toggleLanguage}
            aria-label={language === "fr" ? t("nav.switchToEnglish") : t("nav.switchToFrench")}
            className={iconBtn}
          >
            <span className="text-[10px] font-mono font-semibold tracking-tight">{language === "fr" ? "FR" : "EN"}</span>
            <Tooltip>{language === "fr" ? "EN" : "FR"}</Tooltip>
          </button>
          <button onClick={toggleTheme} aria-label={darkMode ? t("nav.ariaThemeLight") : t("nav.ariaThemeDark")} className={iconBtn}>
            <FontAwesomeIcon icon={darkMode ? faMoon : faSun} className="w-4 h-4" />
            <Tooltip>{darkMode ? t("nav.themeLight") : t("nav.themeDark")}</Tooltip>
          </button>
        </div>
      </nav>

      {/* ───────── Mobile: bottom bar ───────── */}
      <nav
        aria-label={language === "fr" ? "Navigation principale" : "Main navigation"}
        className={`flex md:hidden fixed bottom-0 left-0 right-0 z-[200] border-t backdrop-blur-xl pb-[env(safe-area-inset-bottom,0px)] ${
          darkMode
            ? "border-white/10 bg-[rgba(5,7,20,.95)]"
            : "border-slate-200 bg-white/90"
        }`}
      >
        {NAV_ITEMS.map(({ path, tip, icon }) => (
          <NavLink
            key={path}
            to={path}
            end={path === "/"}
            style={{ flex: 1 }}
            className={({ isActive }) =>
              `relative min-h-[52px] flex flex-col items-center justify-center px-0.5 py-2 gap-0.5 text-[9px] sm:text-[10px] font-mono transition-colors ${
                isActive ? "text-blue-400" : "text-slate-400"
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && <span className="absolute top-0 w-8 h-[3px] rounded-b bg-gradient-to-r from-blue-500 to-cyan-400" />}
                <FontAwesomeIcon icon={icon} className="w-[17px] h-[17px]" />
                {navTips[path] || tip}
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </>
  );
}

export default Sidebar;