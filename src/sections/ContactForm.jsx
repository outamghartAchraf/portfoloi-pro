import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faLocationDot, faPaperPlane, faArrowUpRightFromSquare, faCircleCheck, faPhone } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import SectionHeader from "../components/SectionHeader";
import PageContainer from "../components/PageContainer";
import { useLanguage } from "../context/LanguageContext";

const EMAIL = "outamghart2000@gmail.com";
const PHONE = "+212 604 845 480";

const GRADIENT_TEXT = {
  background: "linear-gradient(135deg,#60A5FA,#06B6D4)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

const labelCls = "block font-mono text-[10px] tracking-widest uppercase mb-1.5 text-slate-400";
const fieldCls =
  "w-full border border-white/10 bg-black/30 text-slate-100 placeholder:text-slate-500 rounded-xl px-4 py-2.5 text-base sm:text-sm outline-none focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/20 transition-all";

function ContactForm({ darkMode }) {
  const { t } = useLanguage();
  const [form, setForm] = useState({ email: "", subject: "", message: "" });
  const contactItems = [
    { icon: faEnvelope, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
    { icon: faPhone, label: t("contact.phone"), value: PHONE, href: "tel:+212604845480" },
    { icon: faGithub, label: "GitHub", value: "github.com/outamghartAchraf", href: "https://github.com/outamghartAchraf", external: true },
    { icon: faLinkedin, label: "LinkedIn", value: "linkedin.com/in/achraf-outamghart", href: "https://linkedin.com/in/achraf-outamghart", external: true },
    { icon: faLocationDot, label: t("contact.locationLabel"), value: t("contact.location") },
  ];
  const [mailRequested, setMailRequested] = useState(false);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  // Opens the visitor's mail app with the message filled in.
  // To send without a mail app, replace this with EmailJS or Formspree.
  const onSubmit = (e) => {
    e.preventDefault();
    const body = `${form.message}\n\n— ${form.email}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    setMailRequested(true);
  };

  return (
    <PageContainer className="pt-16 md:pt-8 pb-16 sm:pb-10">
      <SectionHeader num="05" label={t("contact.label")} title={t("contact.title")} ghost={t("contact.ghost")} sub={t("contact.sub")} />

      <div className="-mt-3 grid grid-cols-1 lg:grid-cols-[.9fr_1.1fr] gap-5 sm:mt-0 sm:gap-8 lg:gap-12 items-start">
        {/* ───────── Left ───────── */}
        <div className="text-center lg:text-left">
     

          <h3 className="font-display font-bold text-3xl sm:text-4xl leading-tight tracking-tight mb-2 sm:mb-3 text-white">
            {t("contact.heading1")}<br /> <span style={GRADIENT_TEXT}>{t("contact.headingProject")}</span>{t("contact.heading3")}
          </h3>
          <p className="text-sm leading-relaxed mb-4 sm:mb-6 text-slate-400 max-w-[440px] mx-auto lg:mx-0">
            {t("contact.intro")}
          </p>

          <div className="flex flex-col gap-2 sm:gap-2.5 text-left">
            {contactItems.map(({ icon, label, value, href, external }) => {
              const inner = (
                <>
                  <span className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
                    <FontAwesomeIcon icon={icon} className="w-4 h-4 text-blue-400" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="font-mono text-[10px] tracking-widest uppercase mb-0.5 text-slate-400">{label}</div>
                    <div className="text-sm font-medium text-white break-words sm:truncate">{value}</div>
                  </div>
                  {href && (
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-3 h-3 text-slate-500 group-hover:text-blue-400 transition-colors" />
                  )}
                </>
              );
              const cls = "group flex min-w-0 items-center gap-3 border border-white/10 bg-white/5 rounded-2xl px-3 py-2.5 sm:min-w-[auto] sm:gap-3.5 sm:px-4 sm:py-3";
              return href ? (
                <a
                  key={label}
                  href={href}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className={`${cls} hover:border-blue-500/40 hover:bg-white/[.08] hover:translate-x-1 transition-all motion-reduce:hover:translate-x-0`}
                >
                  {inner}
                </a>
              ) : (
                <div key={label} className={cls}>{inner}</div>
              );
            })}
          </div>
        </div>

        {/* ───────── Form ───────── */}
        <div className={`relative p-[1.5px] rounded-[28px] shadow-[0_32px_80px_rgba(0,0,0,.4)] ${
          darkMode
            ? "bg-gradient-to-br from-blue-500/50 via-white/10 to-cyan-400/30"
            : "bg-gradient-to-br from-blue-500/30 via-slate-200 to-cyan-400/30"
        }`}>
          <form
            onSubmit={onSubmit}
            className={`relative overflow-hidden rounded-[26.5px] p-5 sm:p-7 ${
              darkMode ? "bg-slate-900/90" : "bg-white/80"
            }`}
          >
            <div aria-hidden="true" className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-blue-500/15 blur-[80px]" />

            <div className={`relative font-display font-bold text-base mb-5 inline-flex items-center gap-2.5 ${darkMode ? "text-white" : "text-slate-900"}`}>
              <span className="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-500/25 flex items-center justify-center">
                <FontAwesomeIcon icon={faPaperPlane} className="w-3.5 h-3.5 text-blue-400" />
              </span>
              {t("contact.formTitle")}
            </div>

            <div className="relative">
              <label htmlFor="email" className={`${labelCls} ${darkMode ? "" : "!text-slate-600"}`}>Email</label>
              <input id="email" name="email" type="email" required autoComplete="email" value={form.email} onChange={onChange} placeholder={t("contact.emailPlaceholder")} className={`${fieldCls} ${darkMode ? "" : "!bg-slate-100/90 !text-slate-800 !border-slate-300 placeholder:!text-slate-500"} mb-3`} />

              <label htmlFor="subject" className={`${labelCls} ${darkMode ? "" : "!text-slate-600"}`}>{t("contact.subjectLabel")}</label>
              <input id="subject" name="subject" type="text" required value={form.subject} onChange={onChange} placeholder={t("contact.subjectPlaceholder")} className={`${fieldCls} ${darkMode ? "" : "!bg-slate-100/90 !text-slate-800 !border-slate-300 placeholder:!text-slate-500"} mb-3`} />

              <label htmlFor="message" className={`${labelCls} ${darkMode ? "" : "!text-slate-600"}`}>{t("contact.messageLabel")}</label>
              <textarea id="message" name="message" required rows={4} value={form.message} onChange={onChange} placeholder={t("contact.messagePlaceholder")} className={`${fieldCls} ${darkMode ? "" : "!bg-slate-100/90 !text-slate-800 !border-slate-300 placeholder:!text-slate-500"} resize-none mb-4`} />

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-display font-bold text-sm tracking-wide rounded-xl shadow-[0_8px_32px_rgba(59,130,246,.3)] hover:-translate-y-0.5 hover:shadow-[0_12px_36px_rgba(59,130,246,.45)] transition-all inline-flex items-center justify-center gap-2"
              >
                <span>{t("contact.send")}</span>
                <FontAwesomeIcon icon={faPaperPlane} className="w-4 h-4" />
              </button>

              {mailRequested && (
                <p role="status" className="mt-3 flex items-center justify-center gap-2 text-xs text-emerald-400">
                  <FontAwesomeIcon icon={faCircleCheck} className="w-3.5 h-3.5" />
                  {t("contact.mailHint")}
                </p>
              )}
            </div>
          </form>
        </div>
      </div>
    </PageContainer>
  );
}

export default ContactForm;