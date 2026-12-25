import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCircleCheck, faHourglassHalf, faArrowUpRightFromSquare, faAward } from "@fortawesome/free-solid-svg-icons";
import { useLanguage } from "../context/LanguageContext";

// `icon` is a FontAwesome icon (e.g. faAward). `link` is optional.
function CertCard({ icon, title, org, date, status, link }) {
  const { t } = useLanguage();
  const done = status === "done";

  return (
    <div className="group relative flex flex-col bg-white/5 border border-white/10 rounded-2xl p-4 hover:border-blue-500/30 hover:-translate-y-1 hover:shadow-[0_14px_36px_rgba(0,0,0,.4)] transition-all duration-300 motion-reduce:transition-none motion-reduce:hover:translate-y-0">
      {link && (
        <a
          href={link}
          target="_blank"
          rel="noreferrer"
          aria-label={`${t("resume.viewCertification")} ${title}`}
          className="absolute top-3.5 right-3.5 w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-slate-300 hover:text-blue-400 hover:bg-white/15 transition-all"
        >
          <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-3 h-3" />
        </a>
      )}

      <span className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center mb-3">
        <FontAwesomeIcon icon={icon || faAward} className="text-blue-400 w-[18px] h-[18px]" />
      </span>

      <p className="font-display font-bold text-sm text-white mb-1 pr-8">{title}</p>
      <p className="text-xs text-blue-400 mb-1">{org}</p>
      <p className="font-mono text-[11px] text-slate-400 mb-3">{date}</p>

      <div className="mt-auto">
        {done ? (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[10px] font-semibold">
            <FontAwesomeIcon icon={faCircleCheck} className="w-2.5 h-2.5" /> {t("resume.done")}
          </span>
        ) : (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-500/10 border border-blue-500/30 text-blue-400 text-[10px] font-semibold">
            <FontAwesomeIcon icon={faHourglassHalf} className="w-2.5 h-2.5" /> {t("resume.progress")}
          </span>
        )}
      </div>
    </div>
  );
}

export default CertCard;