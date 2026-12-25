import { useLayoutEffect, useRef, useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faChevronLeft, faChevronRight, faXmark } from "@fortawesome/free-solid-svg-icons";

const FOCUS = "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400";

function ProjectGallery({ images = [], title, labels }) {
  const [activeIndex, setActiveIndex] = useState(null);
  const dialogRef = useRef(null);
  const openerRef = useRef(null);
  const activeImage = images[activeIndex];

  // Keep the same modal and keyboard focus while moving between images.
  const open = Boolean(activeImage);
  useLayoutEffect(() => {
    if (!open) return;
    const dialog = dialogRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    dialog.showModal();
    return () => {
      dialog.close();
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  function closeGallery() {
    dialogRef.current.close();
    openerRef.current?.focus({ preventScroll: true });
    setActiveIndex(null);
  }

  function move(step) {
    setActiveIndex((index) => (index + step + images.length) % images.length);
  }

  function handleKeyDown(event) {
    if (event.key === "ArrowLeft") move(-1);
    if (event.key === "ArrowRight") move(1);
    if (event.key !== "Tab") return;

    const buttons = event.currentTarget.querySelectorAll("button");
    const first = buttons[0];
    const last = buttons[buttons.length - 1];
    if (event.target === (event.shiftKey ? first : last)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  }

  if (!images.length) return null;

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
              onClick={(event) => {
                openerRef.current = event.currentTarget;
                setActiveIndex(index);
              }}
              aria-label={`${labels.openImage}: ${alt}`}
              className="surface surface-interactive overflow-hidden"
            >
              <span className="flex aspect-[16/10] items-center justify-center">
                <img src={src} alt={alt} loading="lazy" decoding="async" className="h-full w-full object-contain" />
              </span>
            </button>
          );
        })}
      </div>

      {activeImage && (
        <dialog
          ref={dialogRef}
          onKeyDown={handleKeyDown}
          onCancel={(event) => {
            event.preventDefault();
            closeGallery();
          }}
          aria-label={title}
          onClick={(event) => {
            if (event.target === event.currentTarget) closeGallery();
          }}
          className="fixed inset-0 m-0 h-[100dvh] max-h-none w-full max-w-none flex-col items-center justify-center bg-slate-950/95 px-4 pb-20 pt-16 open:flex sm:px-16"
        >
          <button
            type="button"
            onClick={closeGallery}
            aria-label={labels.closeImage}
            className={`absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-slate-900/90 text-white hover:bg-slate-800 ${FOCUS}`}
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>

          {images.length > 1 && (
            <button
              type="button"
              onClick={() => move(-1)}
              aria-label={labels.previousImage}
              className={`absolute bottom-4 left-4 flex h-11 w-11 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-slate-900/90 text-white hover:bg-slate-800 sm:left-6 ${FOCUS}`}
            >
              <FontAwesomeIcon icon={faChevronLeft} />
            </button>
          )}

          <span className="sr-only" aria-live="polite">{activeAlt} ({activeIndex + 1}/{images.length})</span>
          <span aria-hidden="true" className="absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full border border-white/15 bg-slate-900 px-3 py-2 text-xs font-semibold tabular-nums text-white">
            {activeIndex + 1} / {images.length}
          </span>
          <img
            src={activeSrc}
            alt={activeAlt}
            decoding="async"
            className="max-h-full max-w-full rounded-lg object-contain"
          />

          {images.length > 1 && (
            <button
              type="button"
              onClick={() => move(1)}
              aria-label={labels.nextImage}
              className={`absolute bottom-4 right-4 flex h-11 w-11 sm:bottom-auto sm:top-1/2 sm:-translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-slate-900/90 text-white hover:bg-slate-800 sm:right-6 ${FOCUS}`}
            >
              <FontAwesomeIcon icon={faChevronRight} />
            </button>
          )}
        </dialog>
      )}
    </>
  );
}

export default ProjectGallery;
