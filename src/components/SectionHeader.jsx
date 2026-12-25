function SectionHeader({ title, ghost, sub }) {
  return (
    <header className="mb-6 border-b border-[var(--edge)] pb-4 sm:mb-8 sm:pb-5">
      <h1 className="font-display font-bold text-3xl sm:text-[2.75rem] text-white leading-[1.05] tracking-tight mb-2.5">
        {title}{" "}
        <span className="section-accent">{ghost}</span>
      </h1>

      {sub && <p className="section-copy max-w-prose text-sm leading-relaxed">{sub}</p>}
    </header>
  );
}

export default SectionHeader;