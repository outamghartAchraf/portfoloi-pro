import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

function ProjectDetailSection({ id, title, icon, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-heading`} className="min-w-0 scroll-mt-24">
      <h2 id={`${id}-heading`} className="mb-4 flex items-center gap-3 font-display text-2xl font-bold tracking-tight text-white sm:mb-5 sm:text-3xl">
        <FontAwesomeIcon icon={icon} aria-hidden="true" className="h-4 w-4 shrink-0 text-blue-400 sm:h-5 sm:w-5" />
        <span>{title}</span>
      </h2>
      {children}
    </section>
  );
}

export default ProjectDetailSection;
