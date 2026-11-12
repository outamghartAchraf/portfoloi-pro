function SkillCard({ name, logo }) {
  return (
    <div className="flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 cursor-default hover:border-blue-500/40 hover:bg-white/[.08] transition-colors duration-200 motion-reduce:transition-none">
      {/* light tile keeps dark logos (GitHub, MySQL) visible on the dark theme */}
      <div className="w-9 h-9 shrink-0 rounded-lg bg-white/95 flex items-center justify-center p-1.5">
        <img src={logo} alt="" className="w-full h-full object-contain" loading="lazy" />
      </div>
      <span className="text-sm font-medium text-slate-100 truncate">{name}</span>
    </div>
  );
}

export default SkillCard;