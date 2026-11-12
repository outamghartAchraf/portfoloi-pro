import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faEnvelope, faLocationDot, faGraduationCap, faBriefcase, faGlobe } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import SectionHeader from "../components/SectionHeader";
import PageContainer from "../components/PageContainer";
import profileImg from "../assets/profile.jpg"; // your photo (change path if needed)

/*
  HYBRID: the calm structure of the new design (plain heading, facts as a divided list,
  quiet buttons, one load sequence) + ONE bold element kept from the first design:
  the profile card with its gradient frame, glow and ringed avatar.
  Everything bold lives in that card; the rest of the page stays quiet.
*/

// Content is unchanged on purpose: fix the text after the design is final.
const INFO_ITEMS = [
  { icon: faLocationDot, label: "Localisation", value: "Maroc — Remote" },
  { icon: faGraduationCap, label: "Formation", value: "Dev Digital ISTA" },
  { icon: faBriefcase, label: "Statut", value: "Disponible Freelance" },
  { icon: faGlobe, label: "Langues", value: "Darija · FR · EN" },
];

const SOCIALS = [
  { href: "https://github.com/achraf-outamghart", icon: faGithub, label: "GitHub", external: true },
  { href: "https://linkedin.com/in/achraf-outamghart", icon: faLinkedin, label: "LinkedIn", external: true },
  { href: "mailto:outamghart2000@gmail.com", icon: faEnvelope, label: "Email" },
];

const FOCUS_TAGS = ["React", "Laravel", "MySQL", "Tailwind"];

/* One short load sequence (card, then text). The avatar ring keeps its slow orbit
   (18s per turn, switched off for people who prefer reduced motion). */
const ABOUT_CSS = `
@keyframes about-rise { from { opacity: 0; transform: translateY(14px); } to { opacity: 1; transform: none; } }
.about-rise { animation: about-rise .6s cubic-bezier(.23,1,.32,1) both; animation-delay: var(--d, 0ms); }
@media (prefers-reduced-motion: reduce) { .about-rise { animation: none; } }
`;

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400";
const PRESS = "active:scale-[0.97] transition-[transform,box-shadow,background-color,border-color,color] duration-200 ease-out";
const delay = (ms) => ({ "--d": `${ms}ms` });

function AboutHeroHybrid() {
  const iconBtn = `w-10 h-10 rounded-xl border border-white/10 bg-white/5 flex items-center justify-center text-slate-300 hover:border-blue-500/50 hover:text-blue-400 hover:bg-white/10 ${PRESS} ${FOCUS}`;
  const strong = "font-semibold text-white";

  return (
    <PageContainer className="py-6 sm:py-10">
      <style>{ABOUT_CSS}</style>

      <SectionHeader
        num="01"
        label="About Me"
        title="Qui"
        ghost="Suis‑Je ?"
        sub="Un développeur passionné qui transforme des idées en expériences digitales."
      />

      <div className="grid grid-cols-1 lg:grid-cols-[.85fr_1.15fr] gap-10 lg:gap-16 items-center">
        {/* ───────── The ONE bold element (from the first design): framed profile card ───────── */}
        <div className="about-rise mx-auto w-full max-w-[400px] lg:max-w-none" style={delay(0)}>
          <div className="rounded-[28px] bg-gradient-to-br from-blue-500/60 via-white/10 to-cyan-400/40 p-[1.5px] shadow-[0_32px_80px_-20px_rgba(0,0,0,.5)]">
            <div className="relative flex flex-col items-center gap-5 overflow-hidden rounded-[26.5px] bg-slate-900/90 px-6 py-8 sm:px-8 sm:py-9">
              {/* glow behind the content (decorative) */}
              <div aria-hidden="true" className="pointer-events-none absolute -top-16 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-blue-500/20 blur-[90px]" />

              {/* avatar with ring */}
              <div className="relative z-10 mt-2">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-[-16px] animate-spin rounded-full border border-dashed border-blue-500/30 motion-reduce:animate-none"
                  style={{ animationDuration: "18s" }}
                >
                  <span className="absolute left-1/2 top-2 h-2 w-2 -translate-x-1/2 rounded-full bg-blue-500 shadow-[0_0_12px_#3B82F6]" />
                </div>
                <img
                  src={profileImg}
                  alt="Achraf Outamghart"
                  className="relative h-28 w-28 rounded-full object-cover shadow-[0_0_0_4px_rgba(59,130,246,.25),0_0_0_9px_rgba(59,130,246,.08)] sm:h-32 sm:w-32"
                />
              </div>

              <div className="relative z-10 text-center">
                <h3 className="mb-1 font-display text-xl font-bold text-white">Achraf Outamghart</h3>
                <p className="text-sm text-slate-300">Développeur Full‑Stack</p>
              </div>

              <ul className="relative z-10 flex flex-wrap justify-center gap-2">
                {FOCUS_TAGS.map((t) => (
                  <li key={t} className="rounded-md border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-slate-300">
                    {t}
                  </li>
                ))}
              </ul>

              <div className="relative z-10 flex w-full justify-center gap-3 border-t border-white/10 pt-5">
                {SOCIALS.map(({ href, icon, label, external }) => (
                  <a
                    key={href}
                    href={href}
                    {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                    aria-label={label}
                    title={label}
                    className={iconBtn}
                  >
                    <FontAwesomeIcon icon={icon} className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ───────── Calm text ───────── */}
        <div className="about-rise text-center lg:text-left" style={delay(120)}>
          <h2 className="mb-5 font-display text-2xl font-bold leading-[1.1] tracking-[-0.02em] text-white sm:text-3xl">
            <span className="block">Passionné du</span>
            <span className="block">Code</span>
          </h2>

          <p className="mx-auto mb-3 max-w-[560px] text-[15px] leading-relaxed text-slate-400 lg:mx-0">
            Je suis <strong className={strong}>Achraf Outamghart</strong>, développeur Full‑Stack basé au <strong className={strong}>Maroc</strong>. Je
            crée des expériences web modernes, performantes et accessibles.
          </p>
          <p className="mx-auto mb-8 max-w-[560px] text-[15px] leading-relaxed text-slate-400 lg:mx-0">
            Ma passion : transformer des idées complexes en interfaces <strong className={strong}>intuitives et élégantes</strong>. Toujours en
            apprentissage, attiré par les nouvelles technologies et les architectures <strong className={strong}>scalables</strong>.
          </p>

          <dl className="mb-8 grid grid-cols-1 gap-x-10 border-b border-white/10 text-left sm:grid-cols-2">
            {INFO_ITEMS.map(({ icon, label, value }) => (
              <div key={label} className="flex items-center gap-3 border-t border-white/10 py-3.5">
                <FontAwesomeIcon icon={icon} className="h-4 w-4 shrink-0 text-blue-400" />
                <div>
                  <dt className="mb-0.5 text-xs text-slate-400">{label}</dt>
                  <dd className="text-sm font-medium text-white">{value}</dd>
                </div>
              </div>
            ))}
          </dl>

          <div className="flex flex-wrap justify-center gap-3 lg:justify-start">
            <Link
              to="/contact"
              className={`group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-500 to-cyan-400 px-6 py-3.5 text-sm font-semibold text-white shadow-[0_8px_24px_-6px_rgba(59,130,246,.5)] hover:-translate-y-0.5 hover:shadow-[0_12px_30px_-6px_rgba(59,130,246,.6)] active:translate-y-0 ${PRESS} ${FOCUS}`}
            >
              Me contacter
              <FontAwesomeIcon icon={faArrowRight} className="h-3.5 w-3.5 transition-transform duration-200 ease-out group-hover:translate-x-0.5" />
            </Link>
            <Link
              to="/projects"
              className={`inline-flex items-center rounded-xl border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-medium text-slate-200 hover:border-blue-500/60 hover:bg-white/10 ${PRESS} ${FOCUS}`}
            >
              Mes projets
            </Link>
          </div>
        </div>
      </div>
    </PageContainer>
  );
}

export default AboutHeroHybrid;