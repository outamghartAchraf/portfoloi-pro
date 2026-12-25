import { useLanguage } from "../context/LanguageContext";

function StatusBadge() {
  const { t } = useLanguage();

  return (
    <div className="inline-flex max-w-full items-center justify-center rounded-full border border-white/15 bg-white/5 px-3 py-2 text-center text-[10px] font-medium leading-4 tracking-wide text-blue-300 backdrop-blur-xl sm:text-xs sm:tracking-widest">
      {t("status")}
    </div>
  );
}

export default StatusBadge;
