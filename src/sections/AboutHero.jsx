import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faEnvelope, faLocationDot, faGraduationCap, faBriefcase, faGlobe, faBolt, faCircle } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import SectionHeader from "../components/SectionHeader";

const INFO_ITEMS = [
  { icon: faLocationDot, label: "Localisation", value: "Maroc — Remote" },
  { icon: faGraduationCap, label: "Formation", value: "Dev Digital ISTA" },
  { icon: faBriefcase, label: "Statut", value: "Disponible Freelance" },
  { icon: faGlobe, label: "Langues", value: "Darija · FR · EN" },
];
const SOCIALS = [
  { href: "https://github.com/achraf-outamghart", icon: faGithub },
  { href: "https://linkedin.com/in/achraf-outamghart", icon: faLinkedin },
  { href: "mailto:achraf@example.com", icon: faEnvelope },
];

function AboutHero() {
  const navigate = useNavigate();
  const cardCls = "border border-white/10 bg-white/5";

  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-8 lg:px-14 py-8 sm:py-[60px]">
      <SectionHeader num="01" label="About Me" title="Qui" ghost="Suis‑Je ?" sub="Un développeur passionné qui transforme des idées en expériences digitales." />
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-center">
        <div className="relative mx-auto w-full max-w-[400px] lg:max-w-none">
          <div className={`${cardCls} rounded-3xl p-8 sm:p-10 flex flex-col items-center gap-5 overflow-hidden`}>
            <div className="relative mb-2">
              <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center font-display font-bold text-4xl sm:text-5xl text-white shadow-[0_0_0_4px_rgba(59,130,246,.2),0_0_0_8px_rgba(59,130,246,.08)]">A</div>
              <div className="absolute inset-[-20px] rounded-full border border-dashed border-blue-500/25 animate-spin"><span className="absolute top-2.5 left-1/2 w-2 h-2 rounded-full bg-blue-500 -translate-x-1/2 shadow-[0_0_12px_#3B82F6]" /></div>
            </div>
            <div className="text-center">
              <div className="font-display font-bold text-xl mb-1.5 text-white">Achraf Outamghart</div>
              <div className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500/20 to-cyan-400/10 border border-blue-500/30 rounded-full px-3.5 py-1 text-xs font-semibold text-blue-400"><FontAwesomeIcon icon={faBolt} className="w-3 h-3" /><span>Full‑Stack Développeur</span></div>
            </div>
            <div className="flex gap-2 mt-2">{SOCIALS.map(({ href, icon }) => <a key={href} href={href} target="_blank" rel="noreferrer" className={`${cardCls} w-8 h-8 rounded-lg flex items-center justify-center hover:text-blue-400 hover:bg-white/10 transition-all text-slate-400`}><FontAwesomeIcon icon={icon} className="w-3.5 h-3.5" /></a>)}</div>
          </div>
          <div className={`${cardCls} absolute top-[-14px] right-[-14px] flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-[11px] font-mono font-medium text-emerald-400 whitespace-nowrap`}><FontAwesomeIcon icon={faCircle} className="w-3 h-3 animate-pulse" /><span>Open to work</span></div>
        </div>
        <div>
          <h2 className="font-display font-bold leading-tight tracking-tight mb-6 text-2xl sm:text-3xl lg:text-4xl text-white">Passionné du<br /><span style={{ background: "linear-gradient(135deg,#60A5FA,#06B6D4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Code & Design</span></h2>
          <p className="text-sm leading-loose mb-4 text-slate-400">Je suis <strong className="text-blue-300 font-semibold">Achraf Outamghart</strong>, développeur Full‑Stack basé au <strong className="text-blue-300 font-semibold">Maroc</strong>. Je crée des expériences web modernes, performantes et accessibles.</p>
          <p className="text-sm leading-loose mb-7 text-slate-400">Ma passion : transformer des idées complexes en interfaces <strong className="text-blue-300 font-semibold">intuitives et élégantes</strong>. Toujours en apprentissage, attiré par les nouvelles technologies et les architectures <strong className="text-blue-300 font-semibold">scalables</strong>.</p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mb-7">{INFO_ITEMS.map(({ icon, label, value }) => <div key={label} className={`${cardCls} flex items-center gap-3 rounded-xl px-4 py-3`}><FontAwesomeIcon icon={icon} className="text-blue-400 w-4 h-4 flex-shrink-0" /><div><div className="font-mono text-[9px] tracking-widest uppercase mb-0.5 text-slate-400">{label}</div><div className="text-sm font-medium text-white">{value}</div></div></div>)}</div>
          <div className="flex gap-3 flex-wrap">
            <button onClick={() => navigate("/contact")} className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-6 py-3 rounded-xl font-bold text-sm hover:-translate-y-0.5 transition-all">Me contacter <FontAwesomeIcon icon={faArrowRight} className="w-4 h-4" /></button>
            <button onClick={() => navigate("/projects")} className="inline-flex items-center gap-2 border border-white/10 bg-white/5 px-5 py-3 rounded-xl text-sm text-slate-200 hover:border-blue-500 transition-all">Mes projets <FontAwesomeIcon icon={faArrowRight} className="w-4 h-4" /></button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutHero;
