import { useState } from "react";
import SkillCard from "../components/SkillCard";
import FilterBar from "../components/FilterBar";
import SectionHeader from "../components/SectionHeader";
import { SKILLS, SKILL_FILTERS } from "../data/skills";

function SkillsGrid() {
  const [activeFilter, setActiveFilter] = useState("all");
  const filters = SKILL_FILTERS;
  const filteredSkills = activeFilter === "all" ? SKILLS : SKILLS.filter((skill) => skill.category === activeFilter);

  return (
    <div className="max-w-[1340px] mx-auto px-4 sm:px-8 lg:px-14 py-8 sm:py-[60px]">
      <SectionHeader num="02" label="Skills" title="Mes" ghost="Technologies" sub="Les outils que j'utilise pour creer des solutions digitales." />
      <FilterBar filters={filters} active={activeFilter} onChange={setActiveFilter} />
      <div className="grid grid-cols-3 sm:grid-cols-4 lg:grid-cols-5 gap-3">
        {filteredSkills.map((skill) => <SkillCard key={skill.name} name={skill.name} logo={skill.logo} />)}
      </div>
    </div>
  );
}

export default SkillsGrid;
