import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faEnvelope, faLocationDot, faPaperPlane, faArrowUpRightFromSquare, faCircleCheck } from "@fortawesome/free-solid-svg-icons";
import { faGithub, faLinkedin } from "@fortawesome/free-brands-svg-icons";
import SectionHeader from "../components/SectionHeader";
import PageContainer from "../components/PageContainer";

const EMAIL = "outamghart2000@gmail.com";

const CONTACT_ITEMS = [
  { icon: faEnvelope, label: "Email", value: EMAIL, href: `mailto:${EMAIL}` },
  { icon: faGithub, label: "GitHub", value: "github.com/achraf-outamghart", href: "https://github.com/achraf-outamghart", external: true },
  { icon: faLinkedin, label: "LinkedIn", value: "linkedin.com/in/achraf-outamghart", href: "https://linkedin.com/in/achraf-outamghart", external: true },
  { icon: faLocationDot, label: "Localisation", value: "Maroc - Remote OK" }, // no link
];

const GRADIENT_TEXT = {
  background: "linear-gradient(135deg,#60A5FA,#06B6D4)",
  WebkitBackgroundClip: "text",
  WebkitTextFillColor: "transparent",
};

const labelCls = "block font-mono text-[10px] tracking-widest uppercase mb-1.5 text-slate-400";
const fieldCls =
  "w-full border border-white/10 bg-black/30 text-slate-100 placeholder:text-slate-500 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/20 transition-all";

function ContactForm() {
  const [form, setForm] = useState({ email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  const onChange = (e) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  // Opens the visitor's mail app with the message filled in.
  // To send without a mail app, replace this with EmailJS or Formspree.
  const onSubmit = (e) => {
    e.preventDefault();
    const body = `${form.message}\n\n— ${form.email}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return (
    <PageContainer className="py-6 sm:py-10">
      <SectionHeader num="06" label="Contact" title="Travaillons" ghost="Ensemble" sub="Disponible pour missions freelance et collaborations." />

      <div className="grid grid-cols-1 lg:grid-cols-[.9fr_1.1fr] gap-8 lg:gap-12 items-start">
        {/* ───────── Left ───────── */}
        <div className="text-center lg:text-left">
     

          <h3 className="font-display font-bold text-3xl sm:text-4xl leading-tight tracking-tight mb-3 text-white">
            Vous avez<br />un <span style={GRADIENT_TEXT}>projet</span> ?
          </h3>
          <p className="text-sm leading-relaxed mb-6 text-slate-400 max-w-[440px] mx-auto lg:mx-0">
            Je suis disponible pour des missions freelance et des collaborations. Écrivez-moi, je serai ravi d'en discuter.
          </p>

          <div className="flex flex-col gap-2.5 text-left">
            {CONTACT_ITEMS.map(({ icon, label, value, href, external }) => {
              const inner = (
                <>
                  <span className="w-10 h-10 rounded-xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center flex-shrink-0">
                    <FontAwesomeIcon icon={icon} className="w-4 h-4 text-blue-400" />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="font-mono text-[10px] tracking-widest uppercase mb-0.5 text-slate-400">{label}</div>
                    <div className="text-sm font-medium truncate text-white">{value}</div>
                  </div>
                  {href && (
                    <FontAwesomeIcon icon={faArrowUpRightFromSquare} className="w-3 h-3 text-slate-500 group-hover:text-blue-400 transition-colors" />
                  )}
                </>
              );
              const cls = "group flex items-center gap-3.5 border border-white/10 bg-white/5 rounded-2xl px-4 py-3";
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
        <div className="relative p-[1.5px] rounded-[28px] bg-gradient-to-br from-blue-500/50 via-white/10 to-cyan-400/30 shadow-[0_32px_80px_rgba(0,0,0,.4)]">
          <form onSubmit={onSubmit} className="relative overflow-hidden rounded-[26.5px] bg-slate-900/90 p-5 sm:p-7">
            <div aria-hidden="true" className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-blue-500/15 blur-[80px]" />

            <div className="relative font-display font-bold text-base mb-5 inline-flex items-center gap-2.5 text-white">
              <span className="w-8 h-8 rounded-lg bg-blue-500/15 border border-blue-500/25 flex items-center justify-center">
                <FontAwesomeIcon icon={faPaperPlane} className="w-3.5 h-3.5 text-blue-400" />
              </span>
              Envoyer un message
            </div>

            <div className="relative">
              <label htmlFor="email" className={labelCls}>Email</label>
              <input id="email" name="email" type="email" required autoComplete="email" value={form.email} onChange={onChange} placeholder="votre@email.com" className={`${fieldCls} mb-3`} />

              <label htmlFor="subject" className={labelCls}>Sujet</label>
              <input id="subject" name="subject" type="text" required value={form.subject} onChange={onChange} placeholder="Votre sujet" className={`${fieldCls} mb-3`} />

              <label htmlFor="message" className={labelCls}>Message</label>
              <textarea id="message" name="message" required rows={4} value={form.message} onChange={onChange} placeholder="Décrivez votre projet..." className={`${fieldCls} resize-none mb-4`} />

              <button
                type="submit"
                className="w-full py-3 bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-display font-bold text-sm tracking-wide rounded-xl shadow-[0_8px_32px_rgba(59,130,246,.3)] hover:-translate-y-0.5 hover:shadow-[0_12px_36px_rgba(59,130,246,.45)] transition-all inline-flex items-center justify-center gap-2"
              >
                <span>Envoyer</span>
                <FontAwesomeIcon icon={faPaperPlane} className="w-4 h-4" />
              </button>

              {sent && (
                <p role="status" className="mt-3 flex items-center justify-center gap-2 text-xs text-emerald-400">
                  <FontAwesomeIcon icon={faCircleCheck} className="w-3.5 h-3.5" />
                  Votre application mail s'est ouverte, il ne reste qu'à envoyer.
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