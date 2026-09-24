import { useState } from "react";
import ProjectCard from "../components/ProjectCard";
import FilterBar from "../components/FilterBar";
import SectionHeader from "../components/SectionHeader";
import { PROJECTS, PROJECT_FILTERS } from "../data/projects";

function ProjectsGrid() {
  const [activeFilter, setActiveFilter] = useState("all");
  const filters = PROJECT_FILTERS.map((id) => ({ id, label: id }));
  const filteredProjects = activeFilter === "all" ? PROJECTS : PROJECTS.filter((project) => project.categories.includes(activeFilter));

  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-8 lg:px-14 py-8 sm:py-[60px]">
      <SectionHeader num="03" label="Projects" title="Mes" ghost="Projets" sub="Une selection de mes realisations recentes." />
      <FilterBar filters={filters} active={activeFilter} onChange={setActiveFilter} />
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
        {filteredProjects.map((project) => <ProjectCard key={project.title} {...project} />)}
      </div>
    </div>
  );
}

export default ProjectsGrid;
