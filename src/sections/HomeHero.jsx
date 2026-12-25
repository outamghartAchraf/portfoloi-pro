import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faFileArrowDown } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { MARQUEE_ITEMS } from "../data/skills";
import { PROJECTS } from "../data/projects";
import { SKILLS } from "../data/skills";
import StatusBadge from "./StatusBadge";
import PageContainer from "../components/PageContainer";
import { useLanguage } from "../context/LanguageContext";
import mycv from "../assets/mycv.pdf";
import portraitSmall from "../assets/portrait-420.webp";
import portraitLarge from "../assets/portrait-840.webp";

/*
  HYBRID: the calm structure of the new design (solid name, quiet stats, one glow,
  one load sequence) + ONE bold element kept from the first design:
  the gradient-framed photo with the achraf.config.js card.
  Everything bold lives in that single cluster; the rest stays quiet.
*/

const STATS = [
  ["2+", "hero.stats.0"],
  [`${PROJECTS.length}+`, "hero.stats.1"],
  [`${SKILLS.length}`, "hero.stats.2"],
];

const SOCIALS = [
  { href: "https://github.com/outamghartAchraf", icon: faGithub, label: "GitHub" },
  { href: "https://linkedin.com/in/achraf-outamghart", icon: faLinkedin, label: "LinkedIn" },
];

const HERO_CSS = `
@keyframes hero-rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes hero-marquee { to { transform: translateX(-50%); } }
.hero-rise { animation: hero-rise .6s cubic-bezier(.23,1,.32,1) both; animation-delay: var(--d, 0ms); }
.hero-marquee-track { animation: hero-marquee 45s linear infinite; }
.hero-marquee:hover .hero-marquee-track { animation-play-state: paused; }
.hero-profile-frame { box-shadow: 0 32px 80px -20px rgba(0,0,0,.55); transition: box-shadow .45s ease; }
.light main .hero-profile-frame { box-shadow: 0 20px 55px -22px rgba(37,99,235,.28); }
.hero-profile-surface {
  position: relative;
  isolation: isolate;
  background: radial-gradient(ellipse at 50% 35%, rgba(34,211,238,.18), transparent 58%), radial-gradient(ellipse at 50% 50%, #111d36 0%, #080d1b 82%);
}
.hero-profile-surface::before {
  content: "";
  position: absolute;
  z-index: 0;
  inset: 0;
  border-radius: inherit;
  background: radial-gradient(ellipse at 50% 35%, rgba(125,211,252,.32), transparent 62%), linear-gradient(145deg, #fff 5%, #eaf3ff 100%);
  opacity: 0;
  transition: opacity .45s ease;
  pointer-events: none;
}
.light main .hero-profile-surface::before { opacity: 1; }
.hero-profile-surface img { position: relative; z-index: 1; }
.hero-config-card { box-shadow: 0 24px 60px rgba(0,0,0,.5); transition: box-shadow .3s ease; }
.light main .hero-config-card { box-shadow: 0 12px 28px rgba(15,23,42,.16); }
@media (prefers-reduced-motion: reduce) {
  .hero-rise, .hero-marquee-track, .hero-profile-surface::before, .hero-profile-frame, .hero-config-card { animation: none; transition: none; }
}
`;

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400";
const PRESS = "active:scale-[0.97] transition-[transform,box-shadow,background-color,border-color,color] duration-200 ease-out";
const delay = (ms) => ({ "--d": `${ms}ms` });

function HomeHeroHybrid() {
  const { t } = useLanguage();
  const marquee = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  const iconBtn = `w-10 h-10 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-slate-300 hover:border-blue-500/50 hover:text-blue-400 hover:bg-white/10 ${PRESS} ${FOCUS}`;

  return (
    <div className="relative z-10">
      <style>{HERO_CSS}</style>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/2 right-[6%] -translate-y-1/2 w-[460px] h-[460px] rounded-full bg-blue-500/15 blur-[120px]" />
      </div>

      <PageContainer className="min-h-[calc(100vh-72px)] md:min-h-[calc(100vh-44px)] grid grid-cols-1 lg:grid-cols-[1.1fr_.9fr] items-center gap-5 sm:gap-8 lg:gap-16 pt-4 sm:pt-4 md:pt-0 pb-20 sm:pb-12 md:pb-12">
        {/* ───────── Left: calm text ───────── */}
        <div className="order-2 lg:order-1 text-center lg:text-left">
          <div className="hero-rise hidden md:block mb-7" style={delay(0)}>
            <StatusBadge />
          </div>

          <div className="hero-rise mb-2 flex justify-center md:hidden" style={delay(0)}>
            <StatusBadge />
          </div>

          <h1
            className="hero-rise font-display font-extrabold text-white text-4xl sm:text-5xl lg:text-6xl xl:text-7xl leading-[.95] tracking-[-0.035em] mb-2.5 sm:mb-4"
            style={delay(60)}
          >
            <span className="block">Achraf</span>
            <span className="block">Outamghart</span>
          </h1>

          <p className="hero-rise text-base sm:text-lg lg:text-xl text-slate-300 mb-3 sm:mb-4" style={delay(120)}>
            {t("hero.role")}
          </p>

          <p
            className="hero-rise text-[14px] sm:text-[15px] leading-[1.55] sm:leading-relaxed text-slate-400 max-w-[480px] mx-auto lg:mx-0 mb-5 sm:mb-8"
            style={delay(180)}
          >
            {t("hero.intro")}
          </p>

          <div className="hero-rise flex flex-wrap gap-2.5 sm:gap-3 justify-center lg:justify-start mb-5 sm:mb-8" style={delay(240)}>
            <Link
              to="/projects"
              className={`group inline-flex min-h-11 items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 px-5 sm:px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(59,130,246,.5)] hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-6px_rgba(59,130,246,.6)] active:translate-y-0 ${PRESS} ${FOCUS}`}
            >
              {t("hero.projects")}
              <FontAwesomeIcon
                icon={faArrowRight}
                className="w-3.5 h-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              to="/about"
              className={`inline-flex min-h-11 items-center rounded-xl border border-white/10 bg-white/5 px-5 sm:px-6 py-3 text-sm font-medium text-slate-200 hover:border-blue-500/60 hover:bg-white/10 ${PRESS} ${FOCUS}`}
            >
              {t("hero.about")}
            </Link>
          </div>

          <div className="hero-rise flex items-center gap-2 sm:gap-3 justify-center lg:justify-start mb-5 sm:mb-10" style={delay(300)}>
            {SOCIALS.map(({ href, icon, label }) => (
              <a key={href} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label} className={`${iconBtn} w-11 h-11 sm:w-10 sm:h-10`}>
                <FontAwesomeIcon icon={icon} className="w-4 h-4" />
              </a>
            ))}
            <span aria-hidden="true" className="mx-1 h-5 w-px bg-white/10" />
            <a
              href={mycv}
              download="CV_Achraf_Outamghart.pdf"
              className={`inline-flex items-center gap-2 rounded-lg px-1 py-2 text-sm text-slate-300 hover:text-blue-400 ${FOCUS} transition-colors duration-200`}
            >
              <FontAwesomeIcon icon={faFileArrowDown} className="w-4 h-4 text-blue-400" />
              {t("hero.download")}
            </a>
          </div>

          <div
            className="hero-rise grid grid-cols-3 gap-1.5 sm:gap-3 pt-4 sm:pt-7 border-t border-white/10 max-w-[480px] mx-auto lg:mx-0"
            style={delay(360)}
          >
            {STATS.map(([num, labelKey], index) => (
              <div key={labelKey} className="min-w-0 flex flex-col items-center gap-1 text-center">
                <span className="whitespace-nowrap font-display text-xl sm:text-2xl font-bold tabular-nums text-white">{num}</span>
                <span className="w-full min-w-0 max-w-full text-center text-[9px] leading-tight text-slate-400 sm:text-[11px] lg:text-sm">
                  {t(labelKey)}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ───────── Right: the ONE bold element (from the first design) ───────── */}
        <figure
          className="hero-rise relative order-1 mt-12 max-[359px]:mt-10 max-[359px]:w-[142px] lg:order-2 mx-auto lg:mx-0 lg:justify-self-end w-[170px] max-w-full sm:w-[220px] md:mt-0 md:w-[260px] lg:w-full lg:max-w-[420px]"
          style={delay(120)}
        >
          {/* gradient frame, kept from v1 (the only place amber appears) */}
          <div className="hero-profile-frame rounded-[30px] bg-gradient-to-br from-blue-500/80 via-cyan-400/30 to-amber-300/60 p-[1.5px]">
            <div className="hero-profile-surface overflow-hidden rounded-[28.5px] lg:aspect-[4/5]">
              <img
                src={portraitLarge}
                srcSet={`${portraitSmall} 420w, ${portraitLarge} 840w`}
                sizes="(min-width: 1024px) 420px, (min-width: 768px) 260px, (min-width: 640px) 220px, 170px"
                width="840"
                height="1046"
                alt="Achraf Outamghart"
                className="h-auto w-full object-contain lg:h-full lg:object-cover"
              />
            </div>
          </div>

          {/* config card, kept from v1, fixed: no awkward line wrap, desktop only */}
          <div
            aria-hidden="true"
            className="hero-config-card hidden lg:block absolute -bottom-9 -left-14 w-[270px] overflow-hidden rounded-2xl border border-white/15 bg-slate-900/90 backdrop-blur-2xl"
          >
            <div className="flex items-center gap-2 border-b border-white/10 bg-white/5 px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#ffbd2e]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
              <span className="ml-2 font-mono text-[11px] text-slate-400">achraf.config.js</span>
            </div>
            <pre className="whitespace-pre px-5 py-4 font-mono text-[11.5px] leading-[1.9] text-slate-200">
              <span className="text-violet-400">const</span> coder = {"{"}
              {"\n  "}stack: [<span className="text-amber-300">'Laravel'</span>, <span className="text-amber-300">'React'</span>],
              {"\n  "}hireable: <span className="text-blue-400">true</span>
              {"\n}"}
            </pre>
          </div>

        </figure>
      </PageContainer>

      <div
        aria-hidden="true"
        className="hero-marquee overflow-hidden border-y border-white/10 bg-white/[.02] py-3.5"
        style={{
          maskImage: "linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)",
          WebkitMaskImage: "linear-gradient(90deg,transparent,#000 8%,#000 92%,transparent)",
        }}
      >
        {/* w-max matters: translateX(-50%) must equal exactly one copy of the list, otherwise the loop jumps */}
        <div className="hero-marquee-track flex w-max whitespace-nowrap">
          {marquee.map((item, i) => (
            <span key={i} className="inline-flex items-center gap-3 px-6 sm:px-8 font-display text-xs text-slate-400">
              <span className="h-1 w-1 rounded-full bg-slate-500" />
              {item}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default HomeHeroHybrid;