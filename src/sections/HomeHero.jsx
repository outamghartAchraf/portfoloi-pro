import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faFileArrowDown, faLocationDot } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { MARQUEE_ITEMS } from "../data/skills";
import StatusBadge from "./StatusBadge";
import PageContainer from "../components/PageContainer";
import mycv from "../assets/mycv.pdf";
import profileImg from "../assets/profile1.jpg"; // your photo (change path if needed)

/*
  HYBRID: the calm structure of the new design (solid name, quiet stats, one glow,
  one load sequence) + ONE bold element kept from the first design:
  the gradient-framed photo with the achraf.config.js card.
  Everything bold lives in that single cluster; the rest stays quiet.
*/

// Content is unchanged on purpose: fix the numbers after the design is final.
const STATS = [
  ["3+", "Années"],
  ["20+", "Projets"],
  ["10+", "Technos"],
];

const SOCIALS = [
  { href: "https://github.com/achraf-outamghart", icon: faGithub, label: "GitHub" },
  { href: "https://linkedin.com/in/achraf-outamghart", icon: faLinkedin, label: "LinkedIn" },
];

const HERO_CSS = `
@keyframes hero-rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
@keyframes hero-marquee { to { transform: translateX(-50%); } }
.hero-rise { animation: hero-rise .6s cubic-bezier(.23,1,.32,1) both; animation-delay: var(--d, 0ms); }
.hero-marquee-track { animation: hero-marquee 45s linear infinite; }
.hero-marquee:hover .hero-marquee-track { animation-play-state: paused; }
@media (prefers-reduced-motion: reduce) {
  .hero-rise, .hero-marquee-track { animation: none; }
}
`;

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400";
const PRESS = "active:scale-[0.97] transition-[transform,box-shadow,background-color,border-color,color] duration-200 ease-out";
const delay = (ms) => ({ "--d": `${ms}ms` });

function HomeHeroHybrid() {
  const marquee = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  const iconBtn = `w-10 h-10 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-slate-300 hover:border-blue-500/50 hover:text-blue-400 hover:bg-white/10 ${PRESS} ${FOCUS}`;

  return (
    <div className="relative z-10">
      <style>{HERO_CSS}</style>

      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-1/2 right-[6%] -translate-y-1/2 w-[460px] h-[460px] rounded-full bg-blue-500/15 blur-[120px]" />
      </div>

      <PageContainer className="min-h-[calc(100vh-72px)] md:min-h-[calc(100vh-44px)] grid grid-cols-1 lg:grid-cols-[1.1fr_.9fr] items-center gap-12 lg:gap-16 py-8 sm:py-12">
        {/* ───────── Left: calm text ───────── */}
        <div className="order-2 lg:order-1 text-center lg:text-left">
          <div className="hero-rise mb-7" style={delay(0)}>
            <StatusBadge />
          </div>

          <h1
            className="hero-rise font-display font-extrabold text-white text-5xl sm:text-6xl xl:text-7xl leading-[.95] tracking-[-0.035em] mb-5"
            style={delay(60)}
          >
            <span className="block">Achraf</span>
            <span className="block">Outamghart</span>
          </h1>

          <p className="hero-rise text-lg sm:text-xl text-slate-300 mb-4" style={delay(120)}>
            Développeur Full‑Stack
          </p>

          <p
            className="hero-rise text-[15px] leading-relaxed text-slate-400 max-w-[480px] mx-auto lg:mx-0 mb-8"
            style={delay(180)}
          >
            Technicien spécialisé en Développement Digital, passionné par les interfaces modernes, les technologies émergentes et la résolution de problèmes.
          </p>

          <div className="hero-rise flex flex-wrap gap-3 justify-center lg:justify-start mb-8" style={delay(240)}>
            <Link
              to="/projects"
              className={`group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(59,130,246,.5)] hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-6px_rgba(59,130,246,.6)] active:translate-y-0 ${PRESS} ${FOCUS}`}
            >
              Voir mes projets
              <FontAwesomeIcon
                icon={faArrowRight}
                className="w-3.5 h-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
              />
            </Link>
            <Link
              to="/about"
              className={`inline-flex items-center rounded-xl border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-medium text-slate-200 hover:border-blue-500/60 hover:bg-white/10 ${PRESS} ${FOCUS}`}
            >
              À propos de moi
            </Link>
          </div>

          <div className="hero-rise flex items-center gap-3 justify-center lg:justify-start mb-10" style={delay(300)}>
            {SOCIALS.map(({ href, icon, label }) => (
              <a key={href} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label} className={iconBtn}>
                <FontAwesomeIcon icon={icon} className="w-4 h-4" />
              </a>
            ))}
            <span aria-hidden="true" className="mx-1 h-5 w-px bg-white/10" />
            <a
              href={mycv}
              download
              className={`inline-flex items-center gap-2 rounded-lg px-1 py-2 text-sm text-slate-300 hover:text-blue-400 ${FOCUS} transition-colors duration-200`}
            >
              <FontAwesomeIcon icon={faFileArrowDown} className="w-4 h-4 text-blue-400" />
              Télécharger le CV
            </a>
          </div>

          <div
            className="hero-rise flex flex-wrap justify-center lg:justify-start gap-x-8 gap-y-3 pt-7 border-t border-white/10 max-w-[480px] mx-auto lg:mx-0"
            style={delay(360)}
          >
            {STATS.map(([num, lbl]) => (
              <div key={lbl} className="flex items-baseline gap-2">
                <span className="font-display text-2xl font-bold tabular-nums text-white">{num}</span>
                <span className="text-sm text-slate-400">{lbl}</span>
              </div>
            ))}
          </div>
        </div>

        {/* ───────── Right: the ONE bold element (from the first design) ───────── */}
        <figure
          className="hero-rise relative order-1 lg:order-2 mx-auto lg:mx-0 lg:justify-self-end w-full max-w-[300px] sm:max-w-[340px]"
          style={delay(120)}
        >
          {/* gradient frame, kept from v1 (the only place amber appears) */}
          <div className="rounded-[30px] bg-gradient-to-br from-blue-500/80 via-cyan-400/30 to-amber-300/60 p-[1.5px] shadow-[0_32px_80px_-20px_rgba(0,0,0,.55)]">
            <div className="aspect-[4/5] overflow-hidden rounded-[28.5px] bg-slate-900">
              <img src={profileImg} alt="Achraf Outamghart" className="h-full w-full object-cover" />
            </div>
          </div>

          {/* config card, kept from v1, fixed: no awkward line wrap, desktop only */}
          <div
            aria-hidden="true"
            className="hidden lg:block absolute -bottom-9 -left-14 w-[270px] overflow-hidden rounded-2xl border border-white/15 bg-slate-900/90 backdrop-blur-2xl shadow-[0_24px_60px_rgba(0,0,0,.5)]"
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

          <figcaption className="mt-5 lg:mt-14 flex items-center justify-center lg:justify-end gap-2 text-sm text-slate-400">
            <FontAwesomeIcon icon={faLocationDot} className="h-3.5 w-3.5 text-slate-500" />
            Maroc, Remote
          </figcaption>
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