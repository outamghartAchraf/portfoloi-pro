function PageLoader() {
  return (
    <div className="fixed inset-0 z-[999] flex flex-col items-center justify-center gap-6 bg-[#050714]">
      <div className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl font-black text-white" style={{ background: "linear-gradient(135deg,#3B82F6,#06B6D4)" }}>A</div>
      <div className="w-10 h-10 rounded-full border-2 border-white/10 border-t-blue-500 animate-spin" />
      <p className="font-mono text-[11px] text-slate-600 tracking-[.3em] uppercase">Loading...</p>
    </div>
  );
}

export default PageLoader;
