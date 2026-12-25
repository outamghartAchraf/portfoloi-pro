import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faLocationDot, faPaperPlane, faArrowUpRightFromSquare, faCircleCheck, faPhone } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import SectionHeader from "../components/SectionHeader";
import PageContainer from "../components/PageContainer";
import { useLanguage } from "../context/LanguageContext";

const EMAIL = "outamghart2000@gmail.com";
const PHONE = "+212 604 845 480";

const labelCls = "section-copy mb-1.5 block text-xs font-semibold";
const fieldCls = "form-field w-full rounded-[var(--radius)] px-3.5 py-2.5 text-base sm:text-sm";

function ContactForm() {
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
      <SectionHeader title={t("contact.title")} ghost={t("contact.ghost")} sub={t("contact.sub")} />

      <div className="-mt-3 grid grid-cols-1 lg:grid-cols-[.9fr_1.1fr] gap-5 sm:mt-0 sm:gap-8 lg:gap-9 items-start">
        {/* ───────── Left ───────── */}
        <div className="text-center lg:text-left">
     

          <h2 className="font-display font-bold text-3xl sm:text-4xl leading-tight tracking-tight mb-2 sm:mb-3 text-white">
            {t("contact.heading1")}<br /> <span className="section-accent">{t("contact.headingProject")}</span>{t("contact.heading3")}
          </h2>
          <p className="section-copy text-sm leading-relaxed mb-4 sm:mb-6 max-w-[440px] mx-auto lg:mx-0">
            {t("contact.intro")}
          </p>

          <div className="flex flex-col gap-2 sm:gap-2.5 text-left">
            {contactItems.map(({ icon, label, value, href, external }) => {
              const inner = (
                <>
                  <span className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
                    <FontAwesomeIcon icon={icon} className="section-accent h-4 w-4" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="section-copy mb-0.5 text-[11px] font-semibold">{label}</div>
                    <div className="text-sm font-medium text-white break-words">{value}</div>
                  </div>
                  {href && (
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-3 h-3 text-slate-500 group-hover:text-blue-400 transition-colors" />
                  )}
                </>
              );
              const cls = "surface group flex min-w-0 items-center gap-3 px-3 py-2.5 sm:gap-3.5 sm:px-4 sm:py-3";
              return href ? (
                <a
                  key={label}
                  href={href}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className={`${cls} surface-interactive`}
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
        <form onSubmit={onSubmit} className="surface p-5 shadow-[var(--shadow)] sm:p-7">
          <h2 className="mb-5 inline-flex items-center gap-2.5 font-display text-lg font-bold text-white">
            <span className="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-500/25 flex items-center justify-center">
              <FontAwesomeIcon icon={faPaperPlane} className="w-3.5 h-3.5 text-blue-400" />
            </span>
            {t("contact.formTitle")}
          </h2>

          <label htmlFor="email" className={labelCls}>Email</label>
          <input id="email" name="email" type="email" required autoComplete="email" value={form.email} onChange={onChange} placeholder={t("contact.emailPlaceholder")} className={`${fieldCls} mb-3`} />

          <label htmlFor="subject" className={labelCls}>{t("contact.subjectLabel")}</label>
          <input id="subject" name="subject" type="text" required value={form.subject} onChange={onChange} placeholder={t("contact.subjectPlaceholder")} className={`${fieldCls} mb-3`} />

          <label htmlFor="message" className={labelCls}>{t("contact.messageLabel")}</label>
          <textarea id="message" name="message" required rows={4} value={form.message} onChange={onChange} placeholder={t("contact.messagePlaceholder")} className={`${fieldCls} resize-none mb-4`} />

          <button
            type="submit"
            className="action-primary w-full"
          >
            <span>{t("contact.send")}</span>
            <FontAwesomeIcon icon={faPaperPlane} className="w-4 h-4" />
          </button>

          {mailRequested && (
            <p role="status" className="mt-3 flex items-center justify-center gap-2 section-copy text-xs">
              <FontAwesomeIcon icon={faCircleCheck} className="w-3.5 h-3.5" />
              {t("contact.mailHint")}
            </p>
          )}
        </form>
      </div>
    </PageContainer>
  );
}

export default ContactForm;