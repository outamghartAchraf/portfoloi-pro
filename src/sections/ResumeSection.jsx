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
      <SectionHeader num="04" label={t("resume.label")} title={t("resume.title")} ghost={t("resume.ghost")} sub={t("resume.sub")} />

      {/* Stats */}
      <div className="grid grid-cols-3 gap-2 sm:gap-3 mb-4 sm:mb-8">
        {STATS.map(([n, labelKey]) => (
          <div
            key={labelKey}
            className="group relative min-w-0 overflow-hidden border border-white/10 bg-white/5 rounded-2xl py-3 sm:py-4 px-2 sm:px-4 text-center hover:border-blue-500/30 transition-colors"
          >
            <div aria-hidden="true" className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 w-24 h-24 rounded-full bg-blue-500/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative font-display font-bold text-2xl sm:text-3xl mb-1 bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">{n}</div>
            <div className="relative mx-auto max-w-full text-[9px] leading-tight tracking-wide text-slate-400 sm:text-[10px] sm:tracking-widest">
              {t(labelKey)}
            </div>
          </div>
        ))}
      </div>

      {/* Tabs (segmented control) */}
      <div role="tablist" aria-label={t("resume.label")} className="inline-flex w-full scroll-mt-16 md:scroll-mt-0 flex-nowrap gap-1 p-1 mb-4 rounded-2xl border border-white/10 bg-white/5 sm:mb-6 sm:w-fit sm:flex-wrap">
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
            className={`min-w-0 flex-1 scroll-mt-16 md:scroll-mt-0 whitespace-nowrap px-1 py-2 text-xs rounded-xl font-medium transition-all sm:flex-initial sm:px-5 sm:text-sm ${
              activeTab === tab.id
                ? "bg-gradient-to-r from-blue-500/30 to-cyan-400/20 text-white border border-blue-500/40 shadow-[0_4px_16px_rgba(59,130,246,.2)]"
                : "text-slate-400 border border-transparent hover:text-slate-200"
            }`}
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
      <div className="relative overflow-hidden flex flex-col sm:flex-row items-center gap-4 sm:gap-5 mt-8 sm:mt-10 p-5 sm:p-6 border border-blue-500/20 bg-gradient-to-br from-blue-500/10 via-white/5 to-cyan-400/5 rounded-3xl text-center sm:text-left">
        <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-10 w-48 h-48 rounded-full bg-cyan-400/10 blur-3xl" />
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
          className="relative sm:ml-auto inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-[0_10px_30px_rgba(59,130,246,.35)] hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(59,130,246,.45)] transition-all"
        >
          {t("resume.download")} <FontAwesomeIcon icon={faDownload} className="w-4 h-4" />
        </a>
      </div>
    </PageContainer>
  );
}

export default ResumeSection;