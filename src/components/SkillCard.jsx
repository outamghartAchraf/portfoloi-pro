function SkillCard({ name, logo }) {
  return (
    <div className="flex flex-col items-center gap-2 p-3 sm:p-4 bg-white/5 border border-white/10 rounded-2xl hover:border-blue-500/40 hover:-translate-y-1 transition-all cursor-default">
      <img src={logo} alt={name} className="w-10 h-10 sm:w-12 sm:h-12 object-contain" loading="lazy" />
      <span className="text-[10px] sm:text-xs font-semibold text-slate-300 text-center">{name}</span>
    </div>
  );
}

export default SkillCard;
