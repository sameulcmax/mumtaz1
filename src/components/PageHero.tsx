import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";
import { asset } from "@/lib/assets";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  lede?: string;
  image: string;
  imageAlt: string;
  /** short label used in the breadcrumb, defaults to the title */
  crumb?: string;
}

/**
 * Photographic banner used at the top of every inner page. The fixed header
 * sits transparently over it, so the section reserves space at the top.
 */
export function PageHero({ eyebrow, title, lede, image, imageAlt, crumb }: PageHeroProps) {
  return (
    <section className="relative isolate flex min-h-[clamp(20rem,46vw,32rem)] items-end overflow-hidden bg-burgundy-deep">
      <img
        src={asset(image)}
        alt={imageAlt}
        width={1800}
        height={1350}
        loading="eager"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
      />
      <div className="banner-vignette absolute inset-0 -z-10" aria-hidden="true" />
      <div className="container-x relative pb-9 pt-32 sm:pb-12 sm:pt-36 lg:pb-16 lg:pt-44">
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, ease: [0.22, 0.7, 0.2, 1], delay: 0.08 }}
          className="max-w-3xl"
        >
          <nav aria-label="Breadcrumb" className="mb-5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.6rem] font-semibold uppercase tracking-[0.24em] text-ivory/60">
            <Link to="/" className="transition-colors hover:text-gold-soft">
              Home
            </Link>
            <ChevronRight className="h-3 w-3 text-ivory/35" aria-hidden="true" />
            <span className="text-gold-soft" aria-current="page">
              {crumb ?? title}
            </span>
          </nav>
          <p className="eyebrow eyebrow--light">{eyebrow}</p>
          <h1 className="display-2 mt-4 text-ivory">{title}</h1>
          {lede && <p className="mt-5 max-w-2xl text-[clamp(0.95rem,0.9rem+0.25vw,1.08rem)] leading-relaxed text-ivory/75">{lede}</p>}
        </motion.div>
      </div>
    </section>
  );
}
