import { useLanguage } from "../context/LanguageContext";

function PageLoader({ darkMode, exiting }) {
  const { t } = useLanguage();

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-[999] flex items-center justify-center overflow-hidden transition-opacity duration-[250ms] ease-out motion-reduce:transition-none ${
        darkMode ? "bg-[#050714]" : "bg-[#F0F4FF]"
      } ${exiting ? "pointer-events-none opacity-0" : "opacity-100"}`}
    >
      <style>{`
        @keyframes signature-reveal {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes signature-sweep {
          from { transform: translateX(-100%); }
          to { transform: translateX(280%); }
        }
        .signature-reveal {
          opacity: 0;
          animation: signature-reveal .55s cubic-bezier(.22,1,.36,1) both;
        }
        .signature-name { animation-delay: 110ms; }
        .signature-title { animation-delay: 190ms; }
        .signature-progress { animation: signature-sweep 1.4s ease-in-out infinite; }
        @media (prefers-reduced-motion: reduce) {
          .signature-reveal, .signature-progress {
            animation: none;
            opacity: 1;
            transform: none;
          }
        }
      `}</style>

      <div className="flex w-full max-w-[360px] flex-col items-center px-4 text-center">
        <div
          aria-hidden="true"
          className={`signature-reveal font-display text-[56px] font-bold leading-none tracking-[-0.09em] sm:text-[72px] ${
            darkMode ? "text-white" : "text-[#050714]"
          }`}
        >
          A<span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">O.</span>
        </div>

        <p className={`signature-reveal signature-name mt-6 max-w-full text-xs font-medium uppercase tracking-[0.22em] ${
          darkMode ? "text-white" : "text-slate-900"
        }`}>
          Achraf Outamghart
        </p>

        <p className={`signature-reveal signature-title mt-2 max-w-full text-[10px] uppercase tracking-[0.2em] ${
          darkMode ? "text-slate-400" : "text-slate-600"
        }`}>
          {t("loader")}
        </p>

        <div
          aria-hidden="true"
          className={`mt-8 h-[2px] w-[120px] overflow-hidden rounded-full ${
            darkMode ? "bg-white/10" : "bg-slate-900/10"
          }`}
        >
          <div className="signature-progress h-full w-1/3 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400" />
        </div>
      </div>
    </div>
  );
}

export default PageLoader;
