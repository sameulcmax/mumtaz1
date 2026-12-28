import { motion } from "framer-motion";
import { Expand } from "lucide-react";
import { useCallback, useMemo, useState } from "react";
import { categoryLabel, galleryCategories, type GalleryCategory, type Photo } from "@/data/portfolio";
import { asset } from "@/lib/assets";
import { cn } from "@/utils/cn";
import { Lightbox } from "./Lightbox";

interface GalleryGridProps {
  photos: Photo[];
  /** show the category filter (only categories that actually have photographs) */
  filterable?: boolean;
  className?: string;
  columnsClassName?: string;
}

/**
 * Masonry portfolio grid. Every image is lazy-loaded with its intrinsic
 * dimensions reserved, so tiles never shift while scrolling.
 */
export function GalleryGrid({ photos, filterable = false, className, columnsClassName }: GalleryGridProps) {
  const [active, setActive] = useState<GalleryCategory | "all">("all");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const counts = useMemo(() => {
    const map: Record<string, number> = { all: photos.length };
    for (const photo of photos) map[photo.category] = (map[photo.category] ?? 0) + 1;
    return map;
  }, [photos]);

  const visible = useMemo(
    () => (filterable && active !== "all" ? photos.filter((photo) => photo.category === active) : photos),
    [photos, active, filterable],
  );

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  return (
    <div className={className}>
      {filterable && (
        <div role="group" aria-label="Filter photographs by category" className="mb-8 flex flex-wrap gap-2 sm:mb-10">
          {galleryCategories.map((category) => {
            const count = counts[category.id] ?? 0;
            if (count === 0) return null;
            const isActive = active === category.id;
            return (
              <button
                key={category.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActive(category.id)}
                className={cn(
                  "inline-flex items-center gap-2 rounded-[2px] border px-3.5 py-2.5 text-[0.6rem] font-semibold uppercase tracking-[0.18em] transition-colors duration-300 sm:px-4 sm:text-[0.62rem]",
                  isActive
                    ? "border-burgundy bg-burgundy text-ivory"
                    : "border-line bg-white/60 text-ink/70 hover:border-gold hover:text-burgundy",
                )}
              >
                {category.label}
                <span className={cn("text-[0.56rem]", isActive ? "text-ivory/60" : "text-muted/70")}>{count}</span>
              </button>
            );
          })}
        </div>
      )}

      <motion.div
        key={active}
        className={cn("masonry columns-1 min-[480px]:columns-2 lg:columns-3", columnsClassName)}
      >
        {visible.map((photo, index) => (
          <motion.div
            key={photo.id}
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: Math.min(index * 0.02, 0.3), ease: [0.22, 0.7, 0.2, 1] }}
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(index)}
              className="group tile block w-full text-left"
              aria-label={`Open larger photograph: ${photo.alt}`}
            >
              <img
                src={asset(photo.thumb)}
                alt={photo.alt}
                width={photo.thumbW}
                height={photo.thumbH}
                loading="lazy"
                decoding="async"
                className="block h-auto w-full"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-3 inline-flex h-9 w-9 translate-y-1 items-center justify-center rounded-full border border-ivory/40 bg-[#12080c]/45 text-ivory opacity-0 backdrop-blur-sm transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100"
              >
                <Expand className="h-4 w-4" />
              </span>
              <span className="tile-caption pointer-events-none block">{categoryLabel[photo.category]}</span>
            </button>
          </motion.div>
        ))}
      </motion.div>

      <Lightbox photos={visible} index={lightboxIndex} onClose={closeLightbox} onNavigate={setLightboxIndex} />
    </div>
  );
}
