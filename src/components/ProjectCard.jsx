import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";

function ProjectCard({ title, desc, tags, gradient, image, github, demo }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden hover:border-blue-500/30 hover:-translate-y-1 transition-all">
      <div className={`h-28 bg-gradient-to-br ${gradient} overflow-hidden relative`}>
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>
      <div className="p-5">
        <h3 className="font-display font-bold text-white mb-1">{title}</h3>
        <p className="text-xs text-slate-400 mb-3 leading-relaxed">{desc}</p>
        <div className="flex flex-wrap gap-1.5 mb-4">
          {tags.map((t) => <span key={t} className="font-mono text-[10px] px-2 py-0.5 border border-blue-500/30 rounded text-blue-400">{t}</span>)}
        </div>
        <div className="flex gap-2">
          <a href={github} target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-white/5 border border-white/10 rounded-xl text-xs text-slate-400 hover:text-blue-400 transition-all"><FontAwesomeIcon icon={faGithub} className="w-3 h-3" /> GitHub</a>
          <a href={demo} target="_blank" rel="noreferrer" className="flex-1 flex items-center justify-center gap-1.5 py-2 bg-blue-500/10 border border-blue-500/20 rounded-xl text-xs text-blue-400 hover:border-blue-500/50 transition-all"><FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-3 h-3" /> Demo</a>
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;