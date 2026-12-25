import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload, faFilePdf, faRocket } from "@fortawesome/free-solid-svg-icons";
import SectionHeader from "../components/SectionHeader";
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, TABS } from "../data/resume";
import TimelineItem from "../components/TimelineItem";
import CertCard from "../components/CertCard";
import PageContainer from "../components/PageContainer";
import { useLanguage } from "../context/LanguageContext";
import mycv from "../assets/mycv.pdf";
import { PROJECTS } from "../data/projects";
import { SKILLS } from "../data/skills";


const STATS = [
  ["2+", "resume.stats.0"],
  [`${PROJECTS.length}+`, "resume.stats.1"],
  [`${SKILLS.length}`, "resume.stats.2"],
];
const CV_UPDATED = "2026";
function ResumeSection() {
  const { t } = useLanguage();
  const [activeTab, setActiveTab] = useState("edu");
  const projectWork = t("resume.projectWork");
  function handleTabKey(event, index) {
    const destinations = {
      ArrowLeft: (index + TABS.length - 1) % TABS.length,
      ArrowRight: (index + 1) % TABS.length,
      Home: 0,
      End: TABS.length - 1,
    };
    const next = TABS[destinations[event.key]];
    if (!next) return;
    event.preventDefault();
    setActiveTab(next.id);
    document.getElementById(`resume-${next.id}`).focus();
  }

  const sourceTimeline = activeTab === "edu" ? EDUCATION : activeTab === "exp" ? EXPERIENCE : null;
  const timeline = sourceTimeline?.map((item) => {
    const section = activeTab === "edu" ? "educationItems" : "experienceItems";
    const translated = t(`resume.${section}.${item.title}`);
    return typeof translated === "object"
      ? { ...item, ...translated, date: translated.date || item.date }
      : item;
  });

  return (
    <PageContainer className="pt-16 md:pt-8 pb-6 sm:pb-10">
      <SectionHeader title={t("resume.title")} ghost={t("resume.ghost")} sub={t("resume.sub")} />

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-4 sm:mb-8">
        {STATS.map(([n, labelKey]) => (
          <div
            key={labelKey}
            className="surface min-w-0 px-2 py-3 text-center sm:px-4 sm:py-4"
          >
            <div className="relative font-display font-bold text-2xl sm:text-3xl mb-1 section-accent">{n}</div>
            <div className="relative mx-auto max-w-full text-[9px] leading-tight section-copy sm:text-xs">
              {t(labelKey)}
            </div>
          </div>
        ))}
      </div>

      {/* Tabs (segmented control) */}
      <div role="tablist" aria-label={t("resume.label")} className="surface mb-4 grid w-full grid-cols-3 gap-1 p-1 sm:mb-6 sm:inline-flex sm:w-fit">
        {TABS.map((tab, index) => (
          <button
            key={tab.id}
            role="tab"
            id={`resume-${tab.id}`}
            aria-controls="resume-panel"
            tabIndex={activeTab === tab.id ? 0 : -1}
            onKeyDown={(event) => handleTabKey(event, index)}
            aria-selected={activeTab === tab.id}
            onClick={() => setActiveTab(tab.id)}
            className="resume-tab min-h-11 min-w-0 rounded-[var(--radius)] px-1 py-2 text-xs font-semibold sm:px-5 sm:text-sm"
          >
            {t(`resume.tabs.${tab.id}`)}
          </button>
        ))}
      </div>

      {/* Content */}
      <div role="tabpanel" id="resume-panel" aria-labelledby={`resume-${activeTab}`} tabIndex={0}>
        {timeline && (
          <div className="relative pl-5 sm:pl-8 space-y-3 sm:space-y-4">
            <div aria-hidden="true" className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-blue-500/60 via-blue-500/20 to-transparent" />
            {activeTab === "exp" && (
              <section aria-label={projectWork.type}>
                <TimelineItem
                  icon={faRocket}
                  title={projectWork.title}
                  org={projectWork.type}
                  date={projectWork.date}
                  desc={projectWork.desc}
                  tags={["Laravel", "React", "PHP", "JavaScript", "MySQL"]}
                />
              </section>
            )}
            <section
              aria-label={activeTab === "edu" ? t("resume.tabs.edu") : t("resume.professionalExperience")}
              className="space-y-3 sm:space-y-4"
            >
              {timeline.map((item) => (
                <TimelineItem key={item.title} {...item} />
              ))}
            </section>
          </div>
        )}
        {activeTab === "cert" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {CERTIFICATIONS.map((cert) => (
              <CertCard
                key={cert.title}
                {...cert}
                date={t(`resume.certificationDates.${cert.title}`)}
              />
            ))}
          </div>
        )}
      </div>

      {/* CV download */}
      <div className="surface mt-8 flex flex-col items-center gap-4 p-5 text-center sm:mt-10 sm:flex-row sm:gap-5 sm:p-6 sm:text-left">
        <span className="relative w-12 h-12 rounded-2xl bg-blue-500/15 border border-blue-500/30 flex items-center justify-center flex-shrink-0">
          <FontAwesomeIcon icon={faFilePdf} className="text-blue-400 text-xl" />
        </span>
        <div className="relative">
          <div className="font-display font-bold text-base sm:text-lg text-white">{t("resume.downloadTitle")}</div>
          <div className="text-sm mt-1 text-slate-400">PDF · {t("resume.updated")} {CV_UPDATED}</div>
        </div>
        <a
          href={mycv}
          download="CV_Achraf_Outamghart.pdf"
          className="action-primary sm:ml-auto"
        >
          {t("resume.download")} <FontAwesomeIcon icon={faDownload} className="w-4 h-4" />
        </a>
      </div>
    </PageContainer>
  );
}

export default ResumeSection;