/*
  Same props as before (filters, active, onChange).
  Changes: no built-in bottom margin (it pushed the counter next to it out of line),
  bigger touch targets, keyboard focus ring, and aria-pressed for screen readers.
*/
function FilterBar({ filters, active, onChange, ariaLabel = "Filtres", className = "flex-wrap" }) {
  return (
    <div role="group" aria-label={ariaLabel} className={`flex ${className} gap-2`}>
      {filters.map(({ id, label }) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            aria-pressed={isActive}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-[background-color,border-color,color,transform] duration-200 ease-out active:scale-[0.97] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 ${
              isActive
                ? "border-blue-500/50 bg-blue-500/20 text-white"
                : "border-white/10 bg-white/5 text-slate-400 hover:border-white/20 hover:text-slate-200"
            }`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

export default FilterBar;