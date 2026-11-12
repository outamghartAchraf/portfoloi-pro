import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400";
const linkBase = `inline-flex items-center gap-1.5 rounded-md py-1 text-sm font-medium transition-colors duration-200 ${FOCUS}`;

function ProjectCard({ title, desc, tags = [], gradient, image, categories = [], github, demo }) {
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 hover:border-blue-500/40 transition-colors duration-200 motion-reduce:transition-none">
      {/* Cover: the screenshot is the main thing, so it gets real height. Gradient is the fallback. */}
      <div className={`aspect-[16/10] overflow-hidden border-b border-white/10 bg-gradient-to-br ${gradient}`}>
        {image && (
          <img
            src={image}
            alt={`Aperçu du projet ${title}`}
            loading="lazy"
            className="h-full w-full object-cover object-top"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="font-display font-bold text-lg leading-snug text-white mb-1.5">{title}</h3>
        <p className="text-sm leading-relaxed text-slate-400 line-clamp-3 mb-4">{desc}</p>

        {/* Stack as plain text, not a row of boxed chips */}
        {tags.length > 0 && (
          <ul className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-300 mb-5">
            {tags.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex items-center gap-5 border-t border-white/10 pt-3.5">
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noreferrer"
              aria-label={`${title} : voir la démo`}
              className={`${linkBase} text-blue-400 hover:text-blue-300`}
            >
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-3 h-3" /> Demo
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              aria-label={`${title} : voir le code source`}
              className={`${linkBase} text-slate-300 hover:text-white`}
            >
              <FontAwesomeIcon icon={faGithub} className="w-3.5 h-3.5" /> Code
            </a>
          )}
          {categories[0] && <span className="ml-auto text-xs capitalize text-slate-500">{categories[0]}</span>}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;