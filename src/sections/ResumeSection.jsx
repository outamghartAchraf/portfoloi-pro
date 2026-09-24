import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDownload, faFilePdf } from "@fortawesome/free-solid-svg-icons";
import SectionHeader from "../components/SectionHeader";
import { CERTIFICATIONS, EDUCATION, EXPERIENCE, TABS } from "../data/resume";
import TimelineItem from "../components/TimelineItem";
import CertCard from "../components/CertCard";
import mycv from "../assets/mycv.pdf";

function ResumeSection({ darkMode }) {
  const [activeTab, setActiveTab] = useState("edu");
  const tabsCls = (id) => `px-4 py-2 rounded-xl border text-sm transition-all ${activeTab === id ? "border-blue-500/40 bg-blue-500/20 text-white" : "border-white/10 bg-white/5 text-slate-400"}`;
  const stats = [["2+", "Ans d'exp."], ["6+", "Certifications"], ["30+", "Projets"], ["10+", "Technologies"]];

  return (
    <div className="max-w-[1240px] mx-auto px-4 sm:px-8 lg:px-14 py-8 sm:py-[60px]">
      <SectionHeader num="05" label="Resume" title="Mon" ghost="Parcours" sub="Formation, expérience et certifications." />

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 mb-10 sm:mb-12">{stats.map(([n, l]) => <div key={l} className="border border-white/10 bg-white/5 rounded-2xl p-4 sm:p-5 text-center"><div className="font-display font-bold text-2xl sm:text-3xl mb-1 bg-gradient-to-r from-blue-400 to-cyan-400 text-transparent bg-clip-text">{n}</div><div className="text-[10px] tracking-widest uppercase text-slate-400">{l}</div></div>)}</div>

      <div className="flex flex-wrap gap-2 mb-6">
        {TABS.map((t) => <button key={t.id} onClick={() => setActiveTab(t.id)} className={tabsCls(t.id)}>{t.label}</button>)}
      </div>

      {activeTab === "edu" && <div className="pl-6 sm:pl-8 border-l border-blue-500/20 space-y-6">{EDUCATION.map((item) => <TimelineItem key={item.title} {...item} />)}</div>}
      {activeTab === "exp" && <div className="pl-6 sm:pl-8 border-l border-blue-500/20 space-y-6">{EXPERIENCE.map((item) => <TimelineItem key={item.title} {...item} />)}</div>}
      {activeTab === "cert" && <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">{CERTIFICATIONS.map((cert) => <CertCard key={cert.title} {...cert} />)}</div>}

      <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6 mt-12 sm:mt-16 p-6 sm:p-8 border border-white/10 bg-white/5 rounded-2xl text-center sm:text-left">
        <FontAwesomeIcon icon={faFilePdf} className="text-blue-400 text-3xl sm:text-4xl" />
        <div>
          <div className="font-display font-bold text-base sm:text-lg text-white">Télécharger mon CV complet</div>
          <div className="text-sm mt-1 text-slate-400">Format PDF · Mis à jour 2025</div>
        </div>
        <a href={mycv} download className="sm:ml-auto inline-flex items-center gap-2 bg-gradient-to-r from-blue-500 to-cyan-400 text-white px-5 sm:px-6 py-3 rounded-xl font-bold text-sm hover:-translate-y-0.5 transition-all">Télécharger CV <FontAwesomeIcon icon={faDownload} className="w-4 h-4" /></a>
      </div>
    </div>
  );
}

export default ResumeSection;
