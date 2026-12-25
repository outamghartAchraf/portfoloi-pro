import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function ProjectDetailSection({ id, title, icon, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="min-w-0 scroll-mt-24">
      <h2 id={`${id}-heading`} className="mb-3 flex items-center gap-2.5 font-display text-xl font-bold leading-tight tracking-tight text-white sm:mb-4 sm:text-2xl">
        <FontAwesomeIcon icon={icon} aria-hidden="true" className="section-accent h-4 w-4 shrink-0" />
        <span>{title}</span>
      </h2>
      {children}
    </section>
  );
}

export default ProjectDetailSection;
