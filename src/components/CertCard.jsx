import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck, faHourglassHalf, faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";

function CertCard({ emoji, title, org, date, status }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-5 relative hover:border-blue-500/30 hover:-translate-y-1 transition-all">
      <a href="#" className="absolute top-4 right-4 w-7 h-7 rounded-lg bg-white/10 flex items-center justify-center text-slate-500 hover:text-blue-400 transition-all"><FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-3 h-3" /></a>
      <span className="text-3xl mb-3 block">{emoji}</span>
      <p className="font-bold text-sm text-white mb-1 pr-8">{title}</p>
      <p className="text-xs text-blue-400 mb-1">{org}</p>
      <p className="font-mono text-[10px] text-slate-600 mb-3">{date}</p>
      {status === "done"
        ? <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-semibold"><FontAwesomeIcon icon={faCircleCheck} className="w-2.5 h-2.5" /> Valide</span>
        : <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-[10px] font-semibold"><FontAwesomeIcon icon={faHourglassHalf} className="w-2.5 h-2.5" /> En cours</span>
      }
    </div>
  );
}

export default CertCard;
