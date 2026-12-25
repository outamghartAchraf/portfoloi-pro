function SkillCard({ name, logo }) {
  return (
    <div className="surface surface-interactive flex min-w-0 items-center gap-2.5 !rounded-[var(--radius)] px-2.5 py-2.5 sm:gap-3 sm:px-3">
      {/* light tile keeps dark logos (GitHub, MySQL) visible on the dark theme */}
      <div className="w-9 h-9 shrink-0 rounded-lg bg-white/95 flex items-center justify-center p-1.5">
        <img src={logo} alt="" className="w-full h-full object-contain" loading="lazy" />
      </div>
      <span className="[overflow-wrap:anywhere] text-[13px] font-semibold leading-snug text-slate-100 sm:text-sm">{name}</span>
    </div>
  );
}

export default SkillCard;