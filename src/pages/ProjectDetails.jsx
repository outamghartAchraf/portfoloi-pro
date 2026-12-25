import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faArrowLeft,
  faArrowRight,
  faArrowUpRightFromSquare,
  faCircleCheck,
  faCircleInfo,
  faClock,
  faCode,
  faDatabase,
  faDiagramProject,
  faImages,
  faLayerGroup,
  faLightbulb,
  faListCheck,
  faServer,
  faTriangleExclamation,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { faGithub } from "@fortawesome/free-brands-svg-icons";
import PageContainer from "../components/PageContainer";
import ProjectDetailSection from "../components/ProjectDetailSection";
import ProjectGallery from "../components/ProjectGallery";
import { useLanguage } from "../context/LanguageContext";
import { getProjectTechnologyGroups, PROJECTS } from "../data/projects";

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400";
const DETAILS_CSS = `
@keyframes project-details-in {
  from { opacity: 0; transform: translateY(8px); }
  to { opacity: 1; transform: translateY(0); }
}
.project-details-in { animation: project-details-in .35s cubic-bezier(.23,1,.32,1) both; }
@media (prefers-reduced-motion: reduce) { .project-details-in { animation: none; } }
`;

function getProjectTypeKey(project) {
  if (project.categories.includes("fullstack")) return "fullstack";
  if (project.categories.includes("oop")) return "backendCli";
  if (project.categories.includes("mobile")) return "mobile";
  if (project.categories.includes("backend")) return "backend";
  return "frontend";
}

function ExternalProjectLink({ href, children, icon, primary = false }) {
  if (!href) return null;

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className={`inline-flex min-h-11 items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-[transform,background-color,border-color,color] duration-200 hover:-translate-y-0.5 motion-reduce:transition-none ${
        primary
          ? "bg-gradient-to-r from-blue-500 to-cyan-400 text-white hover:from-blue-400 hover:to-cyan-300"
          : "border border-white/15 bg-white/5 text-slate-200 hover:border-blue-400/50 hover:bg-white/10"
      } ${FOCUS}`}
    >
      <FontAwesomeIcon icon={icon} className="h-3.5 w-3.5" />
      {children}
    </a>
  );
}

function ProjectNavigationCard({ project, label, direction, titleKey }) {
  if (!project) return null;

  const isPrevious = direction === "previous";
  return (
    <Link
      to={`/projects/${project.slug}`}
      className={`group flex min-w-0 items-center gap-3 rounded-2xl border border-white/10 bg-white/5 p-3 transition-[border-color,background-color] duration-200 hover:border-blue-500/40 hover:bg-white/[.08] motion-reduce:transition-none ${FOCUS} ${
        isPrevious ? "" : "sm:flex-row-reverse sm:text-right"
      }`}
    >
      <div className="h-16 w-24 shrink-0 overflow-hidden rounded-lg bg-slate-800">
        <img
          src={project.image}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top"
        />
      </div>
      <span className="min-w-0 flex-1">
        <span className="block text-xs text-slate-400">{label}</span>
        <span className="mt-1 block line-clamp-2 text-sm font-semibold text-slate-100 group-hover:text-blue-300">
          {titleKey}
        </span>
      </span>
      <FontAwesomeIcon
        icon={isPrevious ? faArrowLeft : faArrowRight}
        aria-hidden="true"
        className="h-3.5 w-3.5 shrink-0 text-blue-400"
      />
    </Link>
  );
}

function ProjectDetails({ darkMode }) {
  const { slug } = useParams();
  const { language, t } = useLanguage();
  const projectIndex = PROJECTS.findIndex((entry) => entry.slug === slug);
  const project = projectIndex >= 0 ? PROJECTS[projectIndex] : null;
  const item = project ? t(`projects.items.${project.key}`) : null;
  const stackGroups = project ? getProjectTechnologyGroups(project) : [];
  const previousProject = projectIndex > 0 ? PROJECTS[projectIndex - 1] : null;
  const nextProject = projectIndex >= 0 && projectIndex < PROJECTS.length - 1
    ? PROJECTS[projectIndex + 1]
    : null;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [slug]);

  useEffect(() => {
    const previousTitle = document.title;
    const description = document.querySelector('meta[name="description"]');
    const openGraphTitle = document.querySelector('meta[property="og:title"]');
    const openGraphDescription = document.querySelector('meta[property="og:description"]');
    const previousDescription = description?.content;
    const previousOpenGraphTitle = openGraphTitle?.content;
    const previousOpenGraphDescription = openGraphDescription?.content;
    const pageTitle = project && item
      ? `${item.title} | Achraf Outamghart`
      : `${t("projects.caseStudy.notFoundTitle")} | Achraf Outamghart`;
    const pageDescription = project && item
      ? item.summary || item.desc
      : t("projects.caseStudy.notFound");

    document.title = pageTitle;
    if (description) description.content = pageDescription;
    if (openGraphTitle) openGraphTitle.content = pageTitle;
    if (openGraphDescription) openGraphDescription.content = pageDescription;

    return () => {
      document.title = previousTitle;
      if (description && previousDescription !== undefined) description.content = previousDescription;
      if (openGraphTitle && previousOpenGraphTitle !== undefined) openGraphTitle.content = previousOpenGraphTitle;
      if (openGraphDescription && previousOpenGraphDescription !== undefined) {
        openGraphDescription.content = previousOpenGraphDescription;
      }
    };
  }, [slug, language]);

  if (!project || !item) {
    return (
      <PageContainer className="project-details-in min-h-[70vh] pt-24 pb-16 md:pt-14">
        <Link to="/projects" className={`mb-8 inline-flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-cyan-300 ${FOCUS}`}>
          <FontAwesomeIcon icon={faArrowLeft} aria-hidden="true" />
          {t("projects.caseStudy.allProjects")}
        </Link>
        <div className="mx-auto max-w-2xl rounded-3xl border border-white/10 bg-white/5 px-6 py-12 text-center sm:px-10">
          <h1 className="font-display text-3xl font-bold text-white">{t("projects.caseStudy.notFoundTitle")}</h1>
          <p className="mt-3 text-slate-400">{t("projects.caseStudy.notFound")}</p>
        </div>
      </PageContainer>
    );
  }

  const labels = t("projects.caseStudy");
  const typeLabel = t(`projects.caseStudy.types.${getProjectTypeKey(project)}`);
  const projectItemTitle = (entry) => t(`projects.items.${entry.key}.title`);
  const metadata = [
    { key: "projectType", label: labels.projectType, value: typeLabel, icon: faLayerGroup },
    project.role && { key: "role", label: labels.role, value: project.role, icon: faUser },
    ...[
      ["frontend", faCode],
      ["backend", faServer],
      ["database", faDatabase],
    ].flatMap(([category, icon]) => {
      const group = stackGroups.find((entry) => entry.category === category);
      return group
        ? [{
            key: category,
            label: labels.technologyGroups[category],
            value: group.technologies.join(", "),
            icon,
          }]
        : [];
    }),
    project.status && { key: "status", label: labels.status, value: project.status, icon: faCircleCheck },
    project.duration && { key: "duration", label: labels.duration, value: project.duration, icon: faClock },
  ].filter(Boolean);

  return (
    <PageContainer className="project-details-in pt-16 pb-8 sm:pb-12 md:pt-8">
      <style>{DETAILS_CSS}</style>

      <Link to="/projects" className={`mb-5 inline-flex min-h-10 items-center gap-2 text-sm font-medium text-blue-400 transition-colors hover:text-cyan-300 ${FOCUS}`}>
        <FontAwesomeIcon icon={faArrowLeft} aria-hidden="true" />
        {labels.back}
      </Link>

      <div className="mb-8 grid items-center gap-8 lg:mb-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-8 xl:gap-12">
        <header className="min-w-0">
          <p className="mb-3 font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-blue-400">
            {typeLabel}
          </p>
          <h1
            id="project-title"
            className={`font-display break-words bg-gradient-to-r bg-clip-text text-4xl font-bold leading-[1.05] tracking-tight text-transparent sm:text-5xl lg:text-6xl ${
              darkMode ? "from-blue-300 to-cyan-300" : "from-blue-700 to-cyan-600"
            }`}
          >
            {project.name}
          </h1>
          <p className="mt-4 text-xl font-medium leading-snug text-slate-200 sm:text-2xl">
            {item.subtitle}
          </p>
          <p className="mt-3 max-w-xl text-[15px] leading-7 text-slate-400 sm:text-base">
            {item.summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <ExternalProjectLink href={project.demo} icon={faArrowUpRightFromSquare} primary>
              {labels.liveDemo}
            </ExternalProjectLink>
            <ExternalProjectLink href={project.github} icon={faGithub}>
              {labels.sourceCode}
            </ExternalProjectLink>
          </div>
        </header>

        <div className={`min-w-0 overflow-hidden rounded-2xl border shadow-sm ${
          darkMode
            ? "border-white/10 bg-slate-900/50 shadow-black/10"
            : "border-slate-200 bg-white/70 shadow-[0_14px_40px_rgba(15,23,42,.08)]"
        }`}>
          <img
            src={project.image}
            alt={project.name}
            loading="eager"
            decoding="async"
            fetchpriority="high"
            className="block h-auto w-full"
          />
        </div>
      </div>

      <div className="space-y-8 sm:space-y-12">
        {metadata.length > 1 && (
          <ProjectDetailSection id="project-information" title={labels.information} icon={faLayerGroup}>
            <div className={`overflow-hidden rounded-2xl border ${
              darkMode ? "border-white/10 bg-white/5" : "border-slate-200 bg-white/80 shadow-sm"
            }`}>
              <dl className="grid grid-cols-2 sm:grid-cols-[repeat(auto-fit,minmax(150px,1fr))] lg:flex">
                {metadata.map(({ key, label, value, icon }, index) => (
                  <div
                    key={key}
                    className={`flex min-w-0 items-start gap-3 px-3 py-3 sm:px-4 sm:py-4 lg:flex-1 ${
                      index > 0 ? "lg:border-l lg:border-white/10" : ""
                    }`}
                  >
                    <FontAwesomeIcon icon={icon} aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400" />
                    <div className="min-w-0">
                      <dt className="text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500 sm:text-[11px]">
                        {label}
                      </dt>
                      <dd className="mt-1 break-words text-sm font-semibold leading-snug text-slate-200">
                        {value}
                      </dd>
                    </div>
                  </div>
                ))}
              </dl>
            </div>
          </ProjectDetailSection>
        )}

        <div className={`grid items-start gap-8 ${
          item.features?.length ? "lg:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]" : ""
        }`}>
          {item.desc && (
            <ProjectDetailSection id="project-overview" title={labels.overview} icon={faCircleInfo}>
              <p className="max-w-prose text-sm leading-7 text-slate-300 sm:text-[15px]">
                {item.desc}
              </p>
            </ProjectDetailSection>
          )}

          {item.features?.length > 0 && (
            <ProjectDetailSection id="project-features" title={labels.features} icon={faListCheck}>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 2xl:grid-cols-3">
                {item.features.map((feature) => (
                  <article
                    key={feature.title}
                    className={`min-w-0 rounded-2xl border p-4 ${
                      darkMode ? "border-white/10 bg-white/5" : "border-slate-200 bg-white/80 shadow-sm"
                    }`}
                  >
                    <h3 className="flex items-start gap-2 font-display text-sm font-semibold leading-snug text-white">
                      <FontAwesomeIcon icon={faCircleCheck} aria-hidden="true" className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-400" />
                      <span>{feature.title}</span>
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{feature.description}</p>
                  </article>
                ))}
              </div>
            </ProjectDetailSection>
          )}
        </div>

        {(stackGroups.length > 0 || project.architecture?.length > 0) && (
          <div className={`grid items-start gap-8 ${
            stackGroups.length > 0 && project.architecture?.length > 0 ? "lg:grid-cols-2" : ""
          }`}>
            {stackGroups.length > 0 && (
              <ProjectDetailSection id="project-stack" title={labels.technologyStack} icon={faCode}>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {stackGroups.map(({ category, technologies }) => (
                    <div
                      key={category}
                      className={`min-w-0 rounded-2xl border p-4 ${
                        darkMode ? "border-white/10 bg-white/5" : "border-slate-200 bg-white/80 shadow-sm"
                      }`}
                    >
                      <h3 className="text-xs font-semibold uppercase tracking-wide text-blue-400">
                        {labels.technologyGroups[category]}
                      </h3>
                      <ul className="mt-2.5 flex flex-wrap gap-2">
                        {technologies.map((technology) => (
                          <li key={technology} className={`max-w-full break-words rounded-lg px-2.5 py-1 text-xs ${
                            darkMode ? "bg-white/10 text-slate-200" : "bg-blue-50 text-slate-700"
                          }`}>
                            {technology}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </ProjectDetailSection>
            )}

            {project.architecture?.length > 0 && (
              <ProjectDetailSection id="project-architecture" title={labels.architecture} icon={faDiagramProject}>
                <div className={`space-y-4 rounded-2xl border p-4 ${
                  darkMode ? "border-white/10 bg-white/[.03]" : "border-slate-200 bg-white/70"
                }`} aria-label={labels.architectureFlow}>
                  {project.architecture.map((flow, flowIndex) => (
                    <div key={`${flow.join("-")}-${flowIndex}`} className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center sm:gap-3">
                      {flow.map((node, nodeIndex) => (
                        <div key={`${node}-${nodeIndex}`} className="flex min-w-0 flex-1 flex-col items-center gap-2 sm:flex-row">
                          <div className={`flex min-h-14 w-full min-w-0 items-center justify-center rounded-xl border px-3 py-3 text-center text-xs font-medium leading-relaxed ${
                            darkMode ? "border-blue-400/20 bg-slate-900/80 text-slate-200" : "border-blue-200 bg-white text-slate-700"
                          }`}>
                            {labels.architectureNodes[node]}
                          </div>
                          {nodeIndex < flow.length - 1 && (
                            <FontAwesomeIcon
                              icon={faArrowRight}
                              aria-hidden="true"
                              className="mx-auto h-3 w-3 shrink-0 rotate-90 text-cyan-400 sm:rotate-0"
                            />
                          )}
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </ProjectDetailSection>
            )}
          </div>
        )}

        {(item.challenge || item.solution) && (
          <ProjectDetailSection id="project-challenges" title={labels.challenges} icon={faTriangleExclamation}>
            <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
              {item.challenge && (
                <article className={`rounded-2xl border p-4 ${
                  darkMode ? "border-white/10 bg-white/5" : "border-slate-200 bg-white/80"
                }`}>
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-slate-500">{labels.challenge}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.challenge}</p>
                </article>
              )}
              {item.solution && (
                <article className={`rounded-2xl border p-4 ${
                  darkMode ? "border-blue-400/20 bg-blue-500/[.06]" : "border-blue-200 bg-blue-50/70"
                }`}>
                  <h3 className="text-xs font-semibold uppercase tracking-wide text-blue-400">{labels.solution}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.solution}</p>
                </article>
              )}
            </div>
          </ProjectDetailSection>
        )}

        {item.learnings?.length > 0 && (
          <ProjectDetailSection id="project-learnings" title={labels.learnings} icon={faLightbulb}>
            <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {item.learnings.map((learning) => (
                <li key={learning} className={`rounded-xl border p-4 text-sm text-slate-300 ${
                  darkMode ? "border-white/10 bg-white/5" : "border-slate-200 bg-white/80"
                }`}>
                  {learning}
                </li>
              ))}
            </ul>
          </ProjectDetailSection>
        )}

        {project.gallery?.length > 0 && (
          <ProjectDetailSection id="project-gallery" title={labels.gallery} icon={faImages}>
            <ProjectGallery
              images={project.gallery}
              title={item.title}
              labels={labels}
              darkMode={darkMode}
            />
          </ProjectDetailSection>
        )}

        <ProjectDetailSection id="project-navigation" title={labels.allProjects} icon={faArrowRight}>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <ProjectNavigationCard
              project={previousProject}
              label={labels.previousProject}
              titleKey={previousProject ? projectItemTitle(previousProject) : ""}
              direction="previous"
            />
            <ProjectNavigationCard
              project={nextProject}
              label={labels.nextProject}
              titleKey={nextProject ? projectItemTitle(nextProject) : ""}
              direction="next"
            />
          </div>
          <Link to="/projects" className={`mt-4 inline-flex items-center gap-2 text-sm font-medium text-blue-400 hover:text-cyan-300 ${FOCUS}`}>
            <FontAwesomeIcon icon={faArrowLeft} aria-hidden="true" />
            {labels.allProjects}
          </Link>
        </ProjectDetailSection>
      </div>
    </PageContainer>
  );
}

export default ProjectDetails;
