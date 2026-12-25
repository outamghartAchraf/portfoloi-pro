import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400";
const linkBase = `inline-flex items-center gap-1.5 rounded-md py-1 text-sm font-medium transition-colors duration-200 ${FOCUS}`;

function ProjectCard({ title, desc, tags = [], gradient, image, categories = [], github, demo, slug }) {
  const { t } = useLanguage();
  return (
    <article className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/5 hover:border-blue-500/40 transition-colors duration-200 motion-reduce:transition-none">
      {/* Cover: the screenshot is the main thing, so it gets real height. Gradient is the fallback. */}
      <div className={`aspect-[16/10] overflow-hidden border-b border-white/10 bg-gradient-to-br ${gradient}`}>
        {image && (
          <img
            src={image}
            alt={`${t("projects.preview")} ${title}`}
            loading="lazy"
            onError={(event) => { event.currentTarget.style.display = "none"; }}
            className="h-full w-full object-cover object-top"
          />
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h2 className="font-display font-bold text-lg leading-snug text-white mb-1.5">{title}</h2>
        <p className="text-sm leading-relaxed text-slate-400 line-clamp-3 mb-4">{desc}</p>

        {/* Stack as plain text, not a row of boxed chips */}
        {tags.length > 0 && (
          <ul className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-slate-300 mb-5">
            {tags.map((tag) => (
              <li key={tag}>{t("technologyNames")[tag] || tag}</li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-white/10 pt-3.5">
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noreferrer"
              aria-label={`${title} : ${t("projects.demoAria")}`}
              className={`${linkBase} text-blue-400 hover:text-blue-300`}
            >
              <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-3 h-3" /> {t("projects.demo")}
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noreferrer"
              aria-label={`${title} : ${t("projects.codeAria")}`}
              className={`${linkBase} text-slate-300 hover:text-white`}
            >
              <FontAwesomeIcon icon={faGithub} className="w-3.5 h-3.5" /> {t("projects.code")}
            </a>
          )}
          {slug && (
            <Link
              to={`/projects/${slug}`}
              aria-label={`${title} : ${t("projects.detailsAria")}`}
              className={`${linkBase} text-slate-300 hover:text-blue-400`}
            >
              {t("projects.details")} <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" />
            </Link>
          )}
          {categories[0] && <span className="ml-auto text-xs capitalize text-slate-500">{categories[0]}</span>}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;