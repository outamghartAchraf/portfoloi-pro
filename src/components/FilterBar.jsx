function FilterBar({ filters, active, onChange }) {
  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {filters.map(({ id, label }) => (
        <button key={id} onClick={() => onChange(id)} className={`px-4 py-1.5 rounded-full border text-xs font-semibold transition-all ${active === id ? "border-blue-500/50 bg-blue-500/20 text-white" : "border-white/10 bg-white/5 text-slate-400 hover:text-slate-200"}`}>
          {label}
        </button>
      ))}
    </div>
  );
}

export default FilterBar;
