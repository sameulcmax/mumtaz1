import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useCallback, useEffect, useRef } from "react";
import { categoryLabel, type Photo } from "@/data/portfolio";
import { asset } from "@/lib/assets";
import { trapTabKey } from "@/lib/focusTrap";

interface LightboxProps {
  photos: Photo[];
  index: number | null;
  onClose: () => void;
  onNavigate: (index: number) => void;
}

/**
 * Full-screen photograph viewer with keyboard support (Esc, ←, →), focus
 * handling, scroll locking and a soft fade between photographs.
 */
export function Lightbox({ photos, index, onClose, onNavigate }: LightboxProps) {
  const isOpen = index !== null && index >= 0 && index < photos.length;
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  const goNext = useCallback(() => {
    if (index === null || photos.length === 0) return;
    onNavigate((index + 1) % photos.length);
  }, [index, onNavigate, photos.length]);

  const goPrev = useCallback(() => {
    if (index === null || photos.length === 0) return;
    onNavigate((index - 1 + photos.length) % photos.length);
  }, [index, onNavigate, photos.length]);

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    const previousFocus = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowRight") goNext();
      else if (event.key === "ArrowLeft") goPrev();
      else trapTabKey(event, dialogRef.current);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKey);
      previousFocus?.focus?.();
    };
  }, [isOpen, onClose, goNext, goPrev]);

  const photo = isOpen && index !== null ? photos[index] : null;

  return (
    <AnimatePresence>
      {photo && (
        <motion.div
          key="lightbox"
          ref={dialogRef}
          role="dialog"
          aria-modal="true"
          aria-label="Photograph viewer"
          className="fixed inset-0 z-[90] flex flex-col bg-[#12080c]/96 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="flex flex-none items-center justify-between gap-4 px-4 py-3 sm:px-8 sm:py-5">
            <p className="font-sans text-[0.62rem] font-semibold uppercase tracking-[0.26em] text-ivory/60">
              {String((index ?? 0) + 1).padStart(2, "0")}
              <span className="px-1 text-ivory/30">/</span>
              {String(photos.length).padStart(2, "0")}
            </p>
            <button
              ref={closeRef}
              type="button"
              onClick={onClose}
              aria-label="Close photograph viewer"
              className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-ivory/25 text-ivory transition-colors hover:border-gold hover:text-gold-soft"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>

          <div
            className="relative flex min-h-0 flex-1 items-center justify-center px-3 sm:px-16 lg:px-24"
            onClick={onClose}
          >
            <motion.img
              key={photo.id}
              src={asset(photo.full)}
              alt={photo.alt}
              width={photo.fullW}
              height={photo.fullH}
              onClick={(event) => event.stopPropagation()}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.42, ease: [0.22, 0.7, 0.2, 1] }}
              className="max-h-full w-auto max-w-full object-contain shadow-[0_40px_90px_-32px_rgba(0,0,0,0.95)]"
            />

            {photos.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    goPrev();
                  }}
                  aria-label="Previous photograph"
                  className="absolute left-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 bg-[#12080c]/60 text-ivory transition-colors hover:border-gold hover:bg-gold/20 hover:text-gold-soft sm:left-4 sm:h-12 sm:w-12"
                >
                  <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={(event) => {
                    event.stopPropagation();
                    goNext();
                  }}
                  aria-label="Next photograph"
                  className="absolute right-2 top-1/2 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-ivory/25 bg-[#12080c]/60 text-ivory transition-colors hover:border-gold hover:bg-gold/20 hover:text-gold-soft sm:right-4 sm:h-12 sm:w-12"
                >
                  <ChevronRight className="h-5 w-5" aria-hidden="true" />
                </button>
              </>
            )}
          </div>

          <div className="flex-none px-5 pb-5 pt-4 text-center sm:pb-8">
            <p className="mx-auto max-w-3xl font-serif text-[clamp(1rem,0.95rem+0.5vw,1.3rem)] leading-snug text-ivory">
              {photo.title}
            </p>
            <p className="mt-2 text-[0.6rem] font-semibold uppercase tracking-[0.26em] text-gold-soft">
              {categoryLabel[photo.category]}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
