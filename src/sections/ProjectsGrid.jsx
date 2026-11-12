import { useState } from "react";
import ProjectCard from "../components/ProjectCard";
import FilterBar from "../components/FilterBar";
import SectionHeader from "../components/SectionHeader";
import PageContainer from "../components/PageContainer";
import { PROJECTS, PROJECT_FILTERS } from "../data/projects";

const capitalize = (s) => s.charAt(0).toUpperCase() + s.slice(1);

/* Only motion on this page: a quick fade/rise when the grid appears or the filter changes. */
const PROJECTS_CSS = `
@keyframes projects-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
.projects-in { animation: projects-in .35s cubic-bezier(.23,1,.32,1) both; }
@media (prefers-reduced-motion: reduce) { .projects-in { animation: none; } }
`;

function ProjectsGrid() {
  const [activeFilter, setActiveFilter] = useState("all");

  const filters = PROJECT_FILTERS.map((id) => ({
    id,
    label: id === "all" ? "Tous" : capitalize(id),
  }));

  const filteredProjects =
    activeFilter === "all"
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeFilter));

  return (
    <PageContainer className="py-6 sm:py-10">
      <style>{PROJECTS_CSS}</style>

      <SectionHeader
        num="03"
        label="Projects"
        title="Mes"
        ghost="Projets"
        sub="Une sélection de mes réalisations récentes."
      />

      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-8">
        <FilterBar filters={filters} active={activeFilter} onChange={setActiveFilter} />
        <p className="text-sm tabular-nums text-slate-400 whitespace-nowrap" aria-live="polite">
          {filteredProjects.length} projet{filteredProjects.length > 1 ? "s" : ""}
        </p>
      </div>

      {filteredProjects.length > 0 ? (
        // key remounts the grid on filter change so the fade replays
        <div key={activeFilter} className="projects-in grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.title} {...project} />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-white/15 py-12 text-center">
          <p className="text-slate-300 mb-2">Aucun projet dans cette catégorie pour le moment.</p>
          <button
            onClick={() => setActiveFilter("all")}
            className="rounded-md px-1 text-sm text-blue-400 hover:text-blue-300 transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
          >
            Voir tous les projets
          </button>
        </div>
      )}
    </PageContainer>
  );
}

export default ProjectsGrid;