import { NavLink } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMoon, faSun } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { NAV_ITEMS } from "../data/nav";
import { useLanguage } from "../context/LanguageContext";
import profileImg from "../assets/profile3.webp";

const linkCls = "nav-rail-link group relative grid h-11 w-11 shrink-0 place-items-center rounded-[var(--radius)]";

const iconBtn =
  "nav-rail-link group relative grid h-9 w-9 shrink-0 place-items-center rounded-[var(--radius)]";

function Tooltip({ children }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute left-full ml-3 px-2.5 py-1.5 rounded-lg bg-slate-900 border border-white/15 text-xs font-medium text-slate-100 whitespace-nowrap shadow-[0_8px_24px_rgba(0,0,0,.4)] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:translate-x-0 transition-all duration-150 motion-reduce:transition-none"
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
      <div className={`md:hidden fixed top-3 right-3 z-50 flex items-center gap-1.5 px-2 py-1 text-[11px] rounded-2xl border shadow-md ${
        darkMode
          ? "bg-[#0B0F19] border-white/10 text-slate-300"
          : "bg-white border-slate-200 text-slate-700"
      }`}>
        <button
          type="button"
          onClick={toggleLanguage}
          aria-label={language === "fr" ? t("nav.switchToEnglish") : t("nav.switchToFrench")}
          className="w-11 h-10 flex items-center justify-center rounded-xl hover:bg-blue-500/10 transition-colors motion-reduce:transition-none outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
        >
          <span className="text-[10px] font-mono font-semibold tracking-tight">{language === "fr" ? "FR / EN" : "EN / FR"}</span>
        </button>
        <span aria-hidden="true" className={`w-[1px] h-4 ${darkMode ? "bg-white/10" : "bg-slate-300"}`} />
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={darkMode ? t("nav.ariaThemeLight") : t("nav.ariaThemeDark")}
          className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-blue-500/10 transition-colors motion-reduce:transition-none outline-none focus-visible:ring-2 focus-visible:ring-blue-500/60"
        >
          <FontAwesomeIcon icon={darkMode ? faMoon : faSun} className="w-4 h-4" />
        </button>
      </div>

      {/* ───────── Desktop: vertical bar ───────── */}
      <nav
        aria-label={language === "fr" ? "Navigation principale" : "Main navigation"}
        className="nav-rail hidden md:flex fixed left-0 top-0 bottom-0 w-[72px] z-[200] flex-col items-center py-4 gap-1 border-r border-white/10"
      >
        <NavLink to="/" aria-label={t("nav.home")} className="nav-rail-brand mb-3 shrink-0 rounded-[var(--radius)] border border-blue-400/45 bg-blue-400/10 p-0.5">
          <img src={profileImg} alt="Achraf" className="w-9 h-9 rounded-[10px] object-cover" />
        </NavLink>

        {NAV_ITEMS.map(({ path, tip, icon }) => (
          <NavLink key={path} to={path} end={path === "/"} aria-label={navTips[path] || tip} className={linkCls}>
            <FontAwesomeIcon icon={icon} className="h-4 w-4" />
            <Tooltip>{navTips[path] || tip}</Tooltip>
          </NavLink>
        ))}

        <div className="mt-auto flex flex-col gap-0.5 items-center pt-2 border-t border-white/10 w-9">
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
        className={`mobile-nav flex md:hidden fixed bottom-0 left-0 right-0 z-[200] border-t backdrop-blur-xl pb-[env(safe-area-inset-bottom,0px)] ${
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
            className={({ isActive }) =>
              `relative flex-auto min-h-[52px] min-w-11 flex flex-col items-center justify-center py-1 gap-0.5 text-[9px] min-[360px]:text-[10px] font-sans font-semibold transition-colors motion-reduce:transition-none ${
                isActive ? "text-blue-400" : "text-slate-400"
              }`
            }
          >
            {({ isActive }) => (
              <>
                {isActive && <span className="absolute top-0 w-8 h-[3px] rounded-b bg-gradient-to-r from-blue-500 to-cyan-400" />}
                <span className="mobile-nav-icon grid h-6 w-8 place-items-center rounded-lg">
                  <FontAwesomeIcon icon={icon} className="h-4 w-4" />
                </span>
                <span>{navTips[path] || tip}</span>
              </>
            )}
          </NavLink>
        ))}
      </nav>
    </>
  );
}

export default Sidebar;