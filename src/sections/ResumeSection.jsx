import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload, faFilePdf } from "@fortawesome/free-solid-svg-icons";
import SectionHeader from "../components/SectionHeader";
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, TABS } from "../data/resume";
import TimelineItem from "../components/TimelineItem";
import CertCard from "../components/CertCard";
import PageContainer from "../components/PageContainer";
import mycv from "../assets/mycv.pdf";


const STATS = [
  ["2+", "Ans d'exp."],
  ["6+", "Certifications"],
  ["30+", "Projets"],
  ["10+", "Technologies"],
];
const CV_UPDATED = "2025";  
function ResumeSection() {
  const [activeTab, setActiveTab] = useState("edu");

  const timeline = activeTab === "edu" ? EDUCATION : activeTab === "exp" ? EXPERIENCE : null;

  return (
    <PageContainer className="py-6 sm:py-10">
      <SectionHeader num="05" label="Resume" title="Mon" ghost="Parcours" sub="Formation, expérience et certifications." />

      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-2.5 sm:gap-3 mb-6 sm:mb-8">
        {STATS.map(([n, l]) => (
          <div
            key={l}
            className="group relative overflow-hidden border border-white/10 bg-white/5 rounded-2xl py-4 px-4 text-center hover:border-blue-500/30 transition-colors"
          >
            <div aria-hidden="true" className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 w-24 h-24 rounded-full bg-blue-500/20 blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative font-display font-bold text-2xl sm:text-3xl mb-1 bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">{n}</div>
            <div className="relative text-[10px] tracking-widest uppercase text-slate-400">{l}</div>
          </div>
        ))}
      </div>

      {/* Tabs (segmented control) */}
      <div role="tablist" className="inline-flex flex-wrap gap-1 p-1 mb-6 rounded-2xl border border-white/10 bg-white/5">
        {TABS.map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={activeTab === t.id}
            onClick={() => setActiveTab(t.id)}
            className={`px-5 py-2 rounded-xl text-sm font-medium transition-all ${
              activeTab === t.id
                ? "bg-gradient-to-r from-blue-500/30 to-cyan-400/20 text-white border border-blue-500/40 shadow-[0_4px_16px_rgba(59,130,246,.2)]"
                : "text-slate-400 border border-transparent hover:text-slate-200"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* Content */}
      <div role="tabpanel">
        {timeline && (
          <div className="relative pl-6 sm:pl-8 space-y-4">
            <div aria-hidden="true" className="absolute left-0 top-2 bottom-2 w-px bg-gradient-to-b from-blue-500/60 via-blue-500/20 to-transparent" />
            {timeline.map((item) => (
              <TimelineItem key={item.title} {...item} />
            ))}
          </div>
        )}
        {activeTab === "cert" && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {CERTIFICATIONS.map((cert) => (
              <CertCard key={cert.title} {...cert} />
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
          <div className="font-display font-bold text-base sm:text-lg text-white">Télécharger mon CV complet</div>
          <div className="text-sm mt-1 text-slate-400">Format PDF · Mis à jour {CV_UPDATED}</div>
        </div>
        <a
          href={mycv}
          download
          className="relative sm:ml-auto inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-6 py-3 rounded-xl font-bold text-sm shadow-[0_10px_30px_rgba(59,130,246,.35)] hover:-translate-y-0.5 hover:shadow-[0_14px_36px_rgba(59,130,246,.45)] transition-all"
        >
          Télécharger CV <FontAwesomeIcon icon={faDownload} className="w-4 h-4" />
        </a>
      </div>
    </PageContainer>
  );
}

export default ResumeSection;