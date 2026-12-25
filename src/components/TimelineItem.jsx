import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircle } from "@fortawesome/free-solid-svg-icons";

// `icon` is a FontAwesome icon (e.g. faGraduationCap). Falls back to a dot if missing.
function TimelineItem({ icon, title, org, date, desc, tags = [] }) {
  return (
    <div className="relative group">
      {/* dot sits exactly on the vertical line */}
      <div className="absolute -left-[26px] sm:-left-[38px] top-5 w-3 h-3 rounded-full bg-[#050714] border-2 border-blue-500 shadow-[0_0_0_4px_rgba(59,130,246,.15)] group-hover:bg-blue-500 transition-colors" />

      <div className="bg-white/5 border border-white/10 rounded-2xl p-4 hover:border-blue-500/30 hover:bg-white/[.07] hover:translate-x-1 transition-all motion-reduce:transition-none motion-reduce:hover:translate-x-0">
        <div className="flex flex-wrap items-start justify-between gap-2 sm:gap-3 mb-2.5">
          <div className="flex basis-full min-w-0 items-center gap-3 sm:basis-auto sm:min-w-auto">
            <span className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
              <FontAwesomeIcon icon={icon || faCircle} className="text-blue-400 w-[18px] h-[18px]" />
            </span>
            <div className="min-w-0">
              <p className="font-display font-bold text-white text-[15px] sm:text-sm leading-snug break-words sm:break-normal">{title}</p>
              <p className="text-[13px] sm:text-xs text-blue-400 mt-0.5 break-words sm:break-normal">{org}</p>
            </div>
          </div>
          <span className="ml-auto font-mono text-[11px] text-blue-300 bg-blue-500/10 border border-blue-500/25 rounded-full px-3 py-1 whitespace-nowrap sm:ml-0">{date}</span>
        </div>

        <p className="text-[13px] sm:text-xs text-slate-400 mb-3 leading-relaxed break-words sm:break-normal">{desc}</p>

        <div className="flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <span key={t} className="max-w-full font-mono text-[11px] sm:text-[10px] px-2 py-0.5 rounded border border-blue-500/20 bg-blue-500/5 text-blue-300 break-words sm:break-normal">{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TimelineItem;