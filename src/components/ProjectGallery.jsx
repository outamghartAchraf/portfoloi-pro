import { useEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight, faXmark } from "@fortawesome/free-solid-svg-icons";

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400";

function ProjectGallery({ images = [], title, labels, darkMode }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const dialogRef = useRef(null);
  const closeButtonRef = useRef(null);

  useEffect(() => {
    if (activeIndex === null) return undefined;

    const previousFocus = document.activeElement;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        setActiveIndex(null);
      } else if (event.key === "ArrowLeft" && images.length > 1) {
        setActiveIndex((index) => (index - 1 + images.length) % images.length);
      } else if (event.key === "ArrowRight" && images.length > 1) {
        setActiveIndex((index) => (index + 1) % images.length);
      } else if (event.key === "Tab") {
        const controls = dialogRef.current?.querySelectorAll("button:not(:disabled)");
        if (!controls?.length) return;
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus?.();
    };
  }, [activeIndex, images.length]);

  if (!images.length) return null;

  const activeImage = activeIndex === null ? null : images[activeIndex];
  const activeSrc = typeof activeImage === "string" ? activeImage : activeImage?.src;
  const activeAlt = typeof activeImage === "string" ? `${title} ${activeIndex + 1}` : activeImage?.alt || `${title} ${activeIndex + 1}`;

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {images.map((image, index) => {
          const src = typeof image === "string" ? image : image.src;
          const alt = typeof image === "string" ? `${title} ${index + 1}` : image.alt || `${title} ${index + 1}`;

          return (
            <button
              key={`${src}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`${labels.openImage}: ${alt}`}
              className={`group overflow-hidden rounded-xl border ${darkMode ? "border-white/10 bg-white/5" : "border-slate-200 bg-white"} ${FOCUS}`}
            >
              <span className="flex aspect-[16/10] items-center justify-center">
                <img src={src} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-contain" />
              </span>
            </button>
          );
        })}
      </div>

      {activeImage && (
        <div
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label={title}
          tabIndex={-1}
          onClick={(event) => {
            if (event.target === event.currentTarget) setActiveIndex(null);
          }}
          className="fixed inset-0 z-[300] flex items-center justify-center bg-slate-950/95 p-4 backdrop-blur-sm"
        >
          <button
            ref={closeButtonRef}
            type="button"
            onClick={() => setActiveIndex(null)}
            aria-label={labels.closeImage}
            className={`absolute right-4 top-4 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20 ${FOCUS}`}
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>

          {images.length > 1 && (
            <button
              type="button"
              onClick={() => setActiveIndex((index) => (index - 1 + images.length) % images.length)}
              aria-label={labels.previousImage}
              className={`absolute left-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20 sm:left-6 ${FOCUS}`}
            >
              <FontAwesomeIcon icon={faChevronLeft} />
            </button>
          )}

          <img
            src={activeSrc}
            alt={activeAlt}
            decoding="async"
            className="max-h-[85vh] max-w-full object-contain"
          />

          {images.length > 1 && (
            <button
              type="button"
              onClick={() => setActiveIndex((index) => (index + 1) % images.length)}
              aria-label={labels.nextImage}
              className={`absolute right-3 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20 sm:right-6 ${FOCUS}`}
            >
              <FontAwesomeIcon icon={faChevronRight} />
            </button>
          )}
        </div>
      )}
    </>
  );
}

export default ProjectGallery;
