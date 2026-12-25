function FilterBar({ filters, active, onChange, ariaLabel }) {
  return (
    <div role="group" aria-label={ariaLabel} className="flex min-w-0 flex-wrap gap-1.5 sm:gap-2">
      {filters.map(({ id, label }) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => onChange(id)}
            aria-pressed={isActive}
            className="filter-pill px-3 text-xs sm:px-4 sm:text-sm"
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}

export default FilterBar;