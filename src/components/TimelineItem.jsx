import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircle } from "@fortawesome/free-solid-svg-icons";

// `icon` is a FontAwesome icon (e.g. faGraduationCap). Falls back to a dot if missing.
function TimelineItem({ icon, title, org, date, desc, tags = [] }) {
  return (
    <div className="relative group">
      {/* dot sits exactly on the vertical line */}
      <div className="absolute -left-[26px] sm:-left-[38px] top-5 w-3 h-3 rounded-full bg-[#050714] border-2 border-blue-500 shadow-[0_0_0_4px_rgba(59,130,246,.15)] group-hover:bg-blue-500 transition-colors" />

      <div className="surface surface-interactive p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-2 sm:gap-3 mb-2.5">
          <div className="flex basis-full min-w-0 items-center gap-3 sm:basis-auto sm:min-w-auto">
            <span className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
              <FontAwesomeIcon icon={icon || faCircle} className="text-blue-400 w-[18px] h-[18px]" />
            </span>
            <div className="min-w-0">
              <p className="font-display font-bold text-white text-base sm:text-[17px] leading-snug break-words sm:break-normal">{title}</p>
              <p className="section-accent text-[13px] mt-0.5 break-words sm:break-normal">{org}</p>
            </div>
          </div>
          <span className="ml-auto font-mono text-[11px] text-blue-300 bg-blue-500/10 border border-blue-500/25 rounded-full px-3 py-1 whitespace-nowrap sm:ml-0">{date}</span>
        </div>

        <p className="section-copy mb-3 text-sm leading-relaxed break-words sm:break-normal">{desc}</p>

        <div className="flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <span key={t} className="tech-chip max-w-full break-words">{t}</span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TimelineItem;