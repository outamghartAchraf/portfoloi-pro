import { useState } from "react";
import ProjectCard from "../components/ProjectCard";
import FilterBar from "../components/FilterBar";
import SectionHeader from "../components/SectionHeader";
import PageContainer from "../components/PageContainer";
import { useLanguage } from "../context/LanguageContext";
import { PROJECTS, PROJECT_FILTERS } from "../data/projects";

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/* Only motion on this page: a quick fade/rise when the grid appears or the filter changes. */
const PROJECTS_CSS = `
@keyframes projects-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
.projects-in { animation: projects-in .35s cubic-bezier(.23,1,.32,1) both; }
@media (prefers-reduced-motion: reduce) { .projects-in { animation: none; } }
`;

function ProjectsGrid() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = PROJECT_FILTERS.map((id) => ({
    id,
    label: t(`projects.${id}`),
  }));

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeFilter));

  return (
    <PageContainer className="pt-16 md:pt-8 pb-6 sm:pb-10">
      <style>{PROJECTS_CSS}</style>

      <SectionHeader
        num="03"
        label={t("projects.label")}
        title={t("projects.title")}
        ghost={t("projects.ghost")}
        sub={t("projects.sub")}
      />

      <div className="flex min-w-0 flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-3 mb-4 sm:mb-8">
        <div className="min-w-0 w-full overflow-x-auto touch-pan-x scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:contents">
          <FilterBar
            filters={filters}
            active={activeFilter}
            onChange={setActiveFilter}
            className="flex-nowrap sm:flex-wrap [&>button]:shrink-0 sm:[&>button]:shrink"
          />
        </div>
        <p className="self-end text-sm tabular-nums text-slate-400 whitespace-nowrap sm:self-auto" aria-live="polite">
          {filteredProjects.length} {filteredProjects.length > 1 ? t("projects.projects") : t("projects.project")}
        </p>
      </div>

      {filteredProjects.length > 0 ? (
        // key remounts the grid on filter change so the fade replays
        <div key={activeFilter} className="projects-in grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredProjects.map((project) => {
            const { key, ...cardProps } = project;
            return (
              <ProjectCard
                key={key}
                {...cardProps}
                title={t(`projects.items.${key}.title`)}
                desc={t(`projects.items.${key}.desc`)}
              />
            );
          })}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-white/15 py-12 text-center">
          <p className="text-slate-300 mb-2">{t("projects.empty")}</p>
          <button
            onClick={() => setActiveFilter("all")}
            className="rounded-md px-1 text-sm text-blue-400 hover:text-blue-300 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            {t("projects.viewAll")}
          </button>
        </div>
      )}
    </PageContainer>
  );
}

export default ProjectsGrid;