import { useState } from "react";
import SkillCard from "../components/SkillCard";
import FilterBar from "../components/FilterBar";
import SectionHeader from "../components/SectionHeader";
import PageContainer from "../components/PageContainer";
import { useLanguage } from "../context/LanguageContext";
import { SKILLS, SKILL_FILTERS } from "../data/skills";

 
const SKILLS_CSS = `
@keyframes skills-in { from { opacity: 0; transform: translateY(8px); } to { opacity: 1; transform: none; } }
.skills-in { animation: skills-in .35s cubic-bezier(.23,1,.32,1) both; }
@media (prefers-reduced-motion: reduce) { .skills-in { animation: none; } }
`;

// Turns a category id into the label used by your filter bar (Front-End, Back-End...).
// Falls back to the raw category if SKILL_FILTERS has a different shape.
function categoryLabel(category, filters) {
  const match = (filters || []).find((f) =>
    typeof f === "string" ? f === category : [f.id, f.value, f.key, f.slug].includes(category)
  );
  if (typeof match === "string") return match;
  if (match && match.label) return match.label;
  return category.charAt(0).toUpperCase() + category.slice(1);
}

function groupByCategory(skills) {
  const groups = new Map();
  skills.forEach((skill) => {
    const key = skill.category || "other";
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(skill);
  });
  return [...groups.entries()];
}

const GRID = "grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-2.5 sm:gap-3";

function SkillsGrid() {
  const { t } = useLanguage();
  const [activeFilter, setActiveFilter] = useState("all");
  const filters = SKILL_FILTERS.map((filter) => ({ ...filter, label: t(`skills.filters.${filter.id}`) }));

  const filteredSkills =
    activeFilter === "all" ? SKILLS : SKILLS.filter((skill) => skill.category === activeFilter);

  return (
    <PageContainer className="pt-16 md:pt-8 pb-6 sm:pb-10">
      <style>{SKILLS_CSS}</style>

      <SectionHeader
        num="02"
        label={t("skills.label")}
        title={t("skills.title")}
        ghost={t("skills.ghost")}
        sub={t("skills.sub")}
      />

      <div className="flex min-w-0 flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-3 mb-4 sm:mb-8">
        <div className="min-w-0 w-full overflow-x-auto touch-pan-x scroll-smooth [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:contents">
          <FilterBar
            ariaLabel={t("filterLabel")}
            filters={filters}
            active={activeFilter}
            onChange={setActiveFilter}
            className="flex-nowrap sm:flex-wrap [&>button]:shrink-0 sm:[&>button]:shrink"
          />
        </div>
        <p className="self-end text-sm tabular-nums text-slate-400 whitespace-nowrap sm:self-auto" aria-live="polite">
          {filteredSkills.length} {filteredSkills.length > 1 ? t("skills.technologies") : t("skills.technology")}
        </p>
      </div>

      {/* key remounts the block on filter change so the fade replays */}
      <div key={activeFilter} className="skills-in">
        {activeFilter === "all" ? (
          // "All": grouped, so the category is stated once instead of on every card
          <div className="flex flex-col gap-9">
            {groupByCategory(filteredSkills).map(([category, items]) => (
              <section key={category} aria-label={categoryLabel(category, filters)}>
                <div className="flex items-center gap-3 mb-4">
                  <h2 className="text-sm font-semibold text-slate-200">{categoryLabel(category, filters)}</h2>
                  <span className="text-xs tabular-nums text-slate-500">{items.length}</span>
                  <span aria-hidden="true" className="h-px flex-1 bg-white/10" />
                </div>
                <div className={GRID}>
                  {items.map((skill) => (
                    <SkillCard key={skill.name} name={skill.name} logo={skill.logo} />
                  ))}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className={GRID}>
            {filteredSkills.map((skill) => (
              <SkillCard key={skill.name} name={skill.name} logo={skill.logo} />
            ))}
          </div>
        )}
      </div>
    </PageContainer>
  );
}

export default SkillsGrid;