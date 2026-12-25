function CodeCard() {
  return (
    <div className="bg-white/5 border border-white/15 backdrop-blur-2xl rounded-2xl overflow-hidden shadow-[0_32px_80px_rgba(0,0,0,.4)]" style={{ animation: "float 5s ease-in-out infinite" }}>
      <div className="bg-white/5 px-4 py-3 flex items-center gap-2 border-b border-white/10"><span className="w-2.5 h-2.5 rounded-full bg-[#ff5f57]" /><span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" /><span className="w-2.5 h-2.5 rounded-full bg-[#28c840]" /><span className="font-mono text-[11px] text-slate-600 ml-2">achraf.config.js</span></div>
      <div className="px-7 py-6 font-mono text-[12.5px] leading-[2.1]">
        <span className="block text-slate-600">// ✦ Développeur Web Full-Stack</span>
        <span className="block"><span className="text-violet-400">const</span><span className="text-slate-200"> coder = {"{"}</span></span>
        <span className="block pl-5"><span className="text-slate-200">name: </span><span className="text-emerald-400">'Achraf Outamghart'</span><span className="text-slate-200">,</span></span>
        <span className="block pl-5"><span className="text-slate-200">location: </span><span className="text-amber-300">'Maroc · Remote 🇲🇦'</span><span className="text-slate-200">,</span></span>
        <span className="block pl-5"><span className="text-slate-200">skills: [</span><span className="text-amber-300">'Laravel'</span><span className="text-slate-200">, </span><span className="text-amber-300">'React'</span><span className="text-slate-200">, </span><span className="text-amber-300">'MySQL'</span><span className="text-slate-200">],</span></span>
        <span className="block pl-5"><span className="text-slate-200">hireable: </span><span className="text-violet-400">{"() =>"}</span><span className="text-blue-400"> true</span></span>
        <span className="block"><span className="text-slate-200">{"}"}</span></span>
      </div>
    </div>
  );
}

export default CodeCard;
