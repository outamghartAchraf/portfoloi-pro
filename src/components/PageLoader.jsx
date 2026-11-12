function PageLoader() {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[999] flex flex-col items-center justify-center gap-8 bg-[#050714] overflow-hidden"
    >
      {/* keyframes for the progress bar (self-contained) */}
      <style>{`
        @keyframes loader-slide { 0% { transform: translateX(-100%); } 100% { transform: translateX(250%); } }
        @media (prefers-reduced-motion: reduce) { .loader-bar { animation: none !important; width: 100% !important; opacity: .6; } }
      `}</style>

      {/* background glows */}
      <div aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[420px] h-[420px] rounded-full bg-blue-500/20 blur-[120px]" />
      <div aria-hidden="true" className="pointer-events-none absolute bottom-[15%] right-[20%] w-[240px] h-[240px] rounded-full bg-cyan-400/10 blur-[100px]" />

      {/* logo with orbiting ring */}
      <div className="relative w-24 h-24 flex items-center justify-center">
        <div aria-hidden="true" className="absolute inset-0 rounded-full border border-dashed border-blue-500/30 animate-spin motion-reduce:animate-none" style={{ animationDuration: "10s" }} />
        <div aria-hidden="true" className="absolute inset-0 rounded-full border-2 border-transparent border-t-blue-500 border-r-cyan-400/60 animate-spin motion-reduce:animate-none" style={{ animationDuration: "1.2s" }} />
        <div
          className="relative w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black text-white shadow-[0_0_40px_rgba(59,130,246,.45)] animate-pulse motion-reduce:animate-none"
          style={{ background: "linear-gradient(135deg,#3B82F6,#06B6D4)" }}
        >
          A
        </div>
      </div>

      {/* name + progress bar */}
      <div className="relative flex flex-col items-center gap-4">
        <p className="font-display font-bold text-lg tracking-tight text-white">
          Achraf <span style={{ background: "linear-gradient(135deg,#60A5FA,#06B6D4)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>Outamghart</span>
        </p>

        <div className="w-44 h-[3px] rounded-full bg-white/10 overflow-hidden">
          <div
            className="loader-bar h-full w-2/5 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400"
            style={{ animation: "loader-slide 1.4s ease-in-out infinite" }}
          />
        </div>

        <p className="font-mono text-[11px] text-slate-400 tracking-[.3em] uppercase">Chargement</p>
      </div>
    </div>
  );
}

export default PageLoader;
