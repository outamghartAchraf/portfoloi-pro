import { useNavigate } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faFileArrowDown } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import { MARQUEE_ITEMS } from "../data/skills";
import StatusBadge from "./StatusBadge";
import mycv  from "../assets/mycv.pdf";

function HomeHero() {
  const navigate = useNavigate();
  const socialCls = "w-9 h-9 rounded-[10px] border border-white/10 bg-white/5 flex items-center justify-center text-slate-400 hover:border-blue-500/40 hover:text-blue-400 transition-all";
  const actionCls = "inline-flex items-center gap-2 px-5 py-3 rounded-xl text-sm transition-all";
  const stats = [["3+", "Annees"], ["20+", "Projets"], ["10+", "Techs"]];
  const socials = [
    { href: "https://github.com/achraf-outamghart", icon: faGithub },
    { href: "https://linkedin.com/in/achraf-outamghart", icon: faLinkedin },
  ];
  const marquee = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <div className="relative z-10">
      <div className="max-w-[1240px] mx-auto min-h-[calc(100vh-72px)] md:min-h-screen grid grid-cols-1 lg:grid-cols-2 items-center gap-10 lg:gap-16 px-4 sm:px-8 lg:px-14 py-8 sm:py-[60px]">
        <div className="text-center md:text-left">
          <StatusBadge />
          <h1 className="font-display font-bold leading-[.9] tracking-tight mb-4 text-4xl sm:text-5xl lg:text-7xl text-white">Achraf<br /><span style={{ background: "linear-gradient(135deg,#60A5FA,#06B6D4,#FCD34D)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Outamghart</span></h1>
          <p className="text-base sm:text-lg font-light tracking-wide mb-4 text-slate-300">Full-Stack <strong className="text-blue-400 font-semibold">Developpeur</strong></p>
          <p className="text-sm leading-relaxed mx-auto md:mx-0 max-w-[440px] mb-8 text-slate-400">Technicien specialise en Developpement Digital - passionne par les interfaces modernes, les technologies emergentes et la resolution de problemes.</p>
          <div className="flex gap-3 flex-wrap justify-center md:justify-start mb-6">
            <button onClick={() => navigate("/projects")} className="inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-6 py-3 rounded-xl font-bold text-sm hover:-translate-y-0.5 transition-all">Voir mes projets <FontAwesomeIcon icon={faArrowRight} className="w-4 h-4" /></button>
            <button onClick={() => navigate("/about")} className={`${actionCls} border border-white/10 bg-white/5 text-slate-200 hover:border-blue-500`}>A propos de moi <FontAwesomeIcon icon={faArrowRight} className="w-4 h-4" /></button>
          </div>
          <div className="flex gap-2.5 justify-center md:justify-start mb-8">
            {socials.map(({ href, icon }) => <a key={href} href={href} target="_blank" rel="noreferrer" className={socialCls}><FontAwesomeIcon icon={icon} className="w-4 h-4" /></a>)}
            <a href={mycv} download className="w-9 h-9 rounded-[10px] border border-white/10 bg-white/5 flex items-center justify-center text-blue-400 hover:border-blue-500/40 transition-all"><FontAwesomeIcon icon={faFileArrowDown} className="w-4 h-4" /></a>
          </div>
          <div className="flex justify-center md:justify-start pt-6 border-t border-white/10">
            {stats.map(([num, lbl], i) => <div key={lbl} className={i < 2 ? "pr-9 border-r border-white/10 mr-9" : ""}><div className="font-display font-bold text-3xl sm:text-4xl" style={{ background: "linear-gradient(135deg,#60A5FA,#06B6D4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>{num}</div><div className="text-[11px] tracking-widest uppercase text-slate-600 mt-1">{lbl}</div></div>)}
          </div>
        </div>
        <div className="relative hidden lg:block">
          <div className="bg-white/5 border border-white/15 backdrop-blur-2xl rounded-2xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,.4)]"
               style={{ animation: "float 5s ease-in-out infinite" }}>

            {/* Window bar */}
            <div className="bg-white/5 px-4 py-3 flex items-center gap-2 border-b border-white/10">
              <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
              <span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" />
              <span className="font-mono text-[11px] text-slate-600 ml-2">achraf.config.js</span>
            </div>

            {/* Code content */}
            <div className="px-7 py-6 font-mono text-[12.5px] leading-[2.1]">
              <span className="block text-slate-600">// ✦ Développeur Full‑Stack</span>
              <span className="block">
                <span className="text-violet-400">const</span>
                <span className="text-slate-200"> coder = </span>
                <span className="text-slate-200">{"{"}</span>
              </span>
              <span className="block pl-5">
                <span className="text-slate-200">name: </span>
                <span className="text-emerald-400">'Achraf Outamghart'</span>
                <span className="text-slate-200">,</span>
              </span>
              <span className="block pl-5">
                <span className="text-slate-200">location: </span>
                <span className="text-amber-300">'Maroc 🇲🇦'</span>
                <span className="text-slate-200">,</span>
              </span>
              <span className="block pl-5">
                <span className="text-slate-200">skills: [</span>
                <span className="text-amber-300">'React'</span>
                <span className="text-slate-200">, </span>
                <span className="text-amber-300">'Laravel'</span>
                <span className="text-slate-200">, </span>
                <span className="text-amber-300">'JS'</span>
                <span className="text-slate-200">],</span>
              </span>
              <span className="block pl-5">
                <span className="text-slate-200">hireable: </span>
                <span className="text-violet-400">{"() =>"}</span>
                <span className="text-blue-400"> true</span>
              </span>
              <span className="block">
                <span className="text-slate-200">{"}"}</span>
              </span>
            </div>
          </div>

          {/* Open to work badge */}
          <div className="absolute right-[-22px] top-6 flex items-center gap-2 bg-white/10 border border-white/15 backdrop-blur-2xl px-4 py-2.5 rounded-xl text-[11px] shadow-[0_8px_24px_rgba(0,0,0,.3)] whitespace-nowrap">
            <span className="w-2 h-2 rounded-full bg-emerald-400" />
            <span className="text-emerald-400 font-semibold font-mono">Open to work</span>
          </div>

          {/* Full-Stack Dev badge */}
          <div className="absolute left-[-18px] bottom-9 flex items-center gap-2 bg-white/10 border border-white/15 backdrop-blur-2xl px-4 py-2.5 rounded-xl text-[11px] shadow-[0_8px_24px_rgba(0,0,0,.3)] whitespace-nowrap text-slate-300">
            ⚡ Full‑Stack Dev
          </div>
        </div>
      </div>
      <div className="overflow-hidden border-y border-white/10 py-3 bg-white/[.02]">
        <div className="flex whitespace-nowrap" style={{ animation: "marquee 22s linear infinite" }}>
          {marquee.map((item, i) => <span key={i} className="inline-flex items-center gap-3 px-5 sm:px-7 text-[10px] sm:text-[11px] tracking-[.2em] uppercase font-display text-slate-400"><span className="w-1 h-1 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />{item}</span>)}
        </div>
      </div>
    </div>
  );
}

export default HomeHero;
