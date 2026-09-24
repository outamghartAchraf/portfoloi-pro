import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faLocationDot, faPaperPlane } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import SectionHeader from "../components/SectionHeader";

const CONTACT_ITEMS = [
  { icon: faEnvelope, label: "Email", value: "outamghart2000@gmail.com", href: "mailto:outamghart2000@gmail.com" },
  { icon: faGithub, label: "GitHub", value: "github.com/achraf-outamghart", href: "https://github.com/achraf-outamghart" },
  { icon: faLocationDot, label: "Localisation", value: "Maroc - Remote OK", href: "#" },
];

function ContactForm() {

  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-8 lg:px-14 py-8 sm:py-[60px]">
      <SectionHeader num="06" label="Contact" title="Travaillons" ghost="Ensemble" sub="Disponible pour missions freelance et collaborations." />
 
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 items-start">
        <div>
          <h3 className="font-display font-bold text-3xl sm:text-[38px] leading-tight tracking-tight mb-4 text-white">Vous avez<br />un <span style={{ background: "linear-gradient(135deg,#60A5FA,#06B6D4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>projet</span> ?</h3>
          <p className="text-sm leading-relaxed mb-7 sm:mb-9 text-slate-400">Je suis disponible pour des missions freelance et collaborations.</p>
          <div className="flex flex-col gap-2.5">
            {CONTACT_ITEMS.map(({ icon, label, value, href }) => (
              <a key={label} href={href} target="_blank" rel="noreferrer" className="flex items-center gap-4 border border-white/10 bg-white/5 rounded-xl px-4 sm:px-5 py-3.5 sm:py-4 hover:border-blue-500/35 transition-all">
                <span className="w-8 flex items-center justify-center text-blue-400 flex-shrink-0">
                  <FontAwesomeIcon icon={icon} className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] tracking-widest uppercase mb-0.5 text-slate-400">{label}</div>
                  <div className="text-sm font-medium truncate text-white">{value}</div>
                </div>
              </a>
            ))}
          </div>
        </div>

        <form className="border border-white/10 bg-white/5 rounded-2xl p-6 sm:p-9">
          <div className="font-display font-bold text-lg mb-6 sm:mb-7 inline-flex items-center gap-2 text-white">
            <FontAwesomeIcon icon={faPaperPlane} className="w-4 h-4" />
            <span>Envoyer un message</span>
          </div>

          <label className="block font-mono text-[10px] tracking-widest uppercase mb-2 text-slate-400">Email</label>
          <input type="email" placeholder="votre@email.com" className="w-full border border-white/10 bg-black/30 text-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-500/50 mb-4" />
          <label className="block font-mono text-[10px] tracking-widest uppercase mb-2 text-slate-400">Sujet</label>
          <input type="text" placeholder="Votre sujet" className="w-full border border-white/10 bg-black/30 text-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-500/50 mb-4" />
          <label className="block font-mono text-[10px] tracking-widest uppercase mb-2 text-slate-400">Message</label>
          <textarea placeholder="Decrivez votre projet..." rows={4} className="w-full border border-white/10 bg-black/30 text-slate-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-blue-500/50 resize-none mb-5" />
          <button className="w-full py-3.5 sm:py-4 bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-display font-bold text-sm tracking-wide rounded-xl shadow-[0_8px_32px_rgba(59,130,246,.3)] hover:-translate-y-0.5 transition-all inline-flex items-center justify-center gap-2">
            <span>Envoyer</span>
            <FontAwesomeIcon icon={faPaperPlane} className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

export default ContactForm;
