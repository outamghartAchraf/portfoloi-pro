function SectionHeader({ num, label, title, ghost, sub }) {
  return (
    <div className="mb-7">
      <p className="flex items-center gap-2.5 font-mono text-[11px] text-blue-400 tracking-widest uppercase mb-2.5">
        <span className="w-6 h-px bg-gradient-to-r from-blue-500 to-cyan-400" />
        {num} - {label}
      </p>

      <h2 className="font-display font-bold text-3xl sm:text-4xl text-white leading-none tracking-tight mb-2.5">
        {title}{" "}
        {/* outlined word: stronger stroke + faint fill so it stays readable on the dark background */}
        <span
          className="text-blue-400/10"
          style={{ WebkitTextStroke: "1.5px rgba(147,197,253,.6)" }}
        >
          {ghost}
        </span>
      </h2>

      {sub && <p className="text-sm text-slate-400 max-w-[640px]">{sub}</p>}
    </div>
  );
}

export default SectionHeader;