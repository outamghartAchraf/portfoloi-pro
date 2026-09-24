function SectionHeader({ num, label, title, ghost, sub }) {
  return (
    <div className="mb-10">
      <p className="flex items-center gap-2 font-mono text-[10px] text-blue-400 tracking-widest uppercase mb-2"><span className="w-5 h-px bg-blue-500" />{num} - {label}</p>
      <h2 className="font-display font-bold text-3xl sm:text-5xl text-white leading-none mb-2">{title} <span className="text-transparent" style={{ WebkitTextStroke: "1px rgba(255,255,255,.15)" }}>{ghost}</span></h2>
      {sub && <p className="text-sm text-slate-400">{sub}</p>}
    </div>
  );
}

export default SectionHeader;
