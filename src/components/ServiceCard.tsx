import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { Service } from "@/data/content";
import { asset } from "@/lib/assets";
import { cn } from "@/utils/cn";
import { Reveal } from "./Reveal";

interface ServiceCardProps {
  service: Service;
  index?: number;
  /** vertical stagger on large screens for an asymmetric rhythm */
  stagger?: boolean;
  className?: string;
}

/** Photographic service card used on the homepage and the services overview. */
export function ServiceCard({ service, index = 0, stagger = false, className }: ServiceCardProps) {
  const href = `/services?s=${service.slug}`;
  const [imgW, imgH] = service.illustrative ? [900, 1121] : [1500, 1125];

  return (
    <Reveal
      delay={Math.min(index * 0.07, 0.4)}
      className={cn("h-full", stagger && "lg:mt-10", className)}
    >
      <article className="group flex h-full flex-col">
        <Link to={href} aria-label={`${service.name} — explore service`} className="zoom-frame tile block aspect-[16/11] sm:aspect-[4/5]">
          <img
            src={asset(service.image)}
            alt={service.imageAlt}
            width={imgW}
            height={imgH}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
          {service.illustrative && (
            <span className="absolute left-3 top-3 inline-flex items-center rounded-[2px] border border-ivory/45 bg-[#12080c]/45 px-2 py-1 text-[0.52rem] font-semibold uppercase tracking-[0.18em] text-ivory/90 backdrop-blur-sm">
              Illustration
            </span>
          )}
        </Link>

        <div className="mt-5 flex flex-1 flex-col">
          <p className="font-sans text-[0.6rem] font-bold uppercase tracking-[0.24em] text-gold-deep">
            {service.subtitle}
          </p>
          <h3 className="display-3 mt-2 text-ink">{service.name}</h3>
          <p className="body-text mt-3 flex-1">{service.summary}</p>
          <Link to={href} className="link-arrow mt-5 self-start" aria-label={`Explore ${service.name}`}>
            Explore Service
            <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </article>
    </Reveal>
  );
}
