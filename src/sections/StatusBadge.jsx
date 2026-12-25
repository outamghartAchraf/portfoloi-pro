import { useLanguage } from "../context/LanguageContext";

function StatusBadge() {
  const { t } = useLanguage();

  return (
    <div className="inline-flex rounded-full border border-[var(--edge)] bg-[var(--surface)] text-[var(--accent)] max-w-full items-center gap-2 px-3 py-1.5 text-center text-[10px] font-semibold leading-4 sm:text-xs">
      <span aria-hidden="true" className="h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-500" />
      {t("status")}
    </div>
  );
}

export default StatusBadge;
