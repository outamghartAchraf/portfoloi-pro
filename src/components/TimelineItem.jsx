function TimelineItem({ emoji, title, org, date, desc, tags }) {
  return (
    <div className="relative">
      <div className="absolute left-[-7px] top-2 w-3 h-3 rounded-full bg-[#050714] border-2 border-blue-500" />
      <div className="bg-white/5 border border-white/10 rounded-2xl p-5 hover:border-blue-500/30 hover:translate-x-1 transition-all">
        <div className="flex flex-wrap items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <span className="w-10 h-10 rounded-xl bg-white/10 flex items-center justify-center text-xl flex-shrink-0">{emoji}</span>
            <div>
              <p className="font-display font-bold text-white text-sm">{title}</p>
              <p className="text-xs text-blue-400">{org}</p>
            </div>
          </div>
          <span className="font-mono text-[10px] text-blue-300 bg-blue-500/10 border border-blue-500/25 rounded-full px-3 py-1">{date}</span>
        </div>
        <p className="text-xs text-slate-400 mb-3 leading-relaxed">{desc}</p>
        <div className="flex flex-wrap gap-1.5">
          {tags.map((t) => <span key={t} className="font-mono text-[10px] px-2 py-0.5 border border-blue-500/30 rounded text-blue-400">{t}</span>)}
        </div>
      </div>
    </div>
  );
}

export default TimelineItem;
