import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faArrowRight, faArrowUpRightFromSquare } from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400";
const linkBase = `inline-flex items-center gap-1.5 rounded-md min-h-9 text-sm font-medium transition-colors duration-200 motion-reduce:transition-none ${FOCUS}`;

function ProjectCard({ title, summary, tags = [], gradient, image, categories = [], github, demo, slug }) {
  const { t } = useLanguage();
  return (
    <article className="surface surface-interactive flex min-w-0 flex-col overflow-hidden">
      {/* Cover: the screenshot is the main thing, so it gets real height. Gradient is the fallback. */}
      <div className={`project-card-image aspect-[16/10] overflow-hidden bg-gradient-to-br ${gradient}`}>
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

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h2 className="mb-2 break-words font-display text-lg font-bold leading-snug text-white xl:text-xl">{title}</h2>
        <p className="section-copy mb-4 text-sm leading-relaxed">{summary}</p>

        {tags.length > 0 && (
          <ul className="mb-4 flex flex-wrap gap-1.5">
            {tags.map((tag) => (
              <li className="tech-chip" key={tag}>{t("technologyNames")[tag] || tag}</li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-1 border-t border-[var(--edge)] pt-2">
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noreferrer"
              aria-label={`${title} : ${t("projects.demoAria")}`}
              className={`${linkBase} section-accent hover:underline`}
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
              className={`${linkBase} section-copy hover:underline`}
            >
              <FontAwesomeIcon icon={faGithub} className="w-3.5 h-3.5" /> {t("projects.code")}
            </a>
          )}
          {slug && (
            <Link
              to={`/projects/${slug}`}
              aria-label={`${title} : ${t("projects.detailsAria")}`}
              className={`${linkBase} section-accent underline-offset-4 hover:underline`}
            >
              {t("projects.details")} <FontAwesomeIcon icon={faArrowRight} className="w-3 h-3" />
            </Link>
          )}
          {categories[0] && <span className="section-copy ml-auto text-[11px]">{t(`projects.${categories[0]}`)}</span>}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;