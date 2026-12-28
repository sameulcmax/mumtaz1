import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ceremonyServices, company, decorServices, eventTypes, illustrativeNote, occasions } from "@/data/content";
import { innerBanners } from "@/data/portfolio";
import { asset } from "@/lib/assets";
import { usePageMeta } from "@/lib/seo";
import { cn } from "@/utils/cn";

/** Maps a service slug to the matching option in the contact form. */
const contactType: Record<string, string> = {
  mayun: eventTypes[0],
  sanchak: eventTypes[1],
  nikah: eventTypes[2],
  walima: eventTypes[3],
  "wedding-stage-decorations": eventTypes[4],
  "lighting-event-decorations": eventTypes[5],
  "floral-decorations": eventTypes[6],
  "catering-services": eventTypes[7],
};

function scrollToSection(id: string) {
  const element = document.getElementById(id);
  if (!element) return;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top = element.getBoundingClientRect().top + window.scrollY - 104;
  window.scrollTo({ top, behavior: prefersReduced ? "auto" : "smooth" });
}

function Points({ items }: { items: string[] }) {
  return (
    <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-2 text-[0.72rem] font-semibold uppercase tracking-[0.14em] text-ink/75">
          <Check className="h-3.5 w-3.5 flex-none text-gold-deep" aria-hidden="true" strokeWidth={2} />
          {item}
        </li>
      ))}
    </ul>
  );
}

function IllustrationBadge() {
  return (
    <span className="absolute left-4 top-4 inline-flex items-center rounded-[2px] border border-ivory/45 bg-[#12080c]/50 px-2.5 py-1.5 text-[0.54rem] font-semibold uppercase tracking-[0.18em] text-ivory/90 backdrop-blur-sm">
      Supporting illustration
    </span>
  );
}

export default function Services() {
  usePageMeta(
    "Services — Mayun, Sanchak, Nikah, Walima, Décor & Catering | Mumtaz Company",
    "Traditional wedding ceremonies and complete event decoration services in Chicago: Mayun, Sanchak, Nikah, Walima, wedding stage decoration, floral décor, lighting and catering.",
  );

  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Celebrations, Completely Considered"
        lede="Traditional ceremonies and complete event decoration — designed, built and installed by our own team in Chicago, Illinois."
        image={innerBanners.services}
        imageAlt="Wedding stage with navy and white drapes, floral garlands and gold sofas, decorated by Mumtaz Company"
        crumb="Services"
      />

      {/* ---------------------------------------------------------- Overview */}
      <section className="section-y-sm bg-ivory">
        <div className="container-x">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="font-serif text-[clamp(1.45rem,1.2rem+1.3vw,2.4rem)] italic leading-snug text-burgundy">
              &ldquo;Hands that serve are holier than lips that pray.&rdquo;
            </p>
            <p className="mx-auto mt-6 max-w-2xl text-[clamp(0.95rem,0.92rem+0.22vw,1.06rem)] leading-relaxed text-muted">
              We undertake all kind of decoration and catering work in Chicago, Illinois. Our custom designs are
              planned according to your requirement and given special effects to suit the event.
            </p>
            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row sm:flex-wrap">
              <button type="button" onClick={() => scrollToSection("ceremonies")} className="btn btn-outline-dark w-full sm:w-auto">
                Traditional Ceremonies
              </button>
              <button type="button" onClick={() => scrollToSection("decor")} className="btn btn-outline-dark w-full sm:w-auto">
                Décor &amp; Catering
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* -------------------------------------------------------- Ceremonies */}
      <section id="ceremonies" className="section-y bg-ivory">
        <div className="container-x">
          <SectionHeading
            eyebrow="Traditional Ceremonies"
            title="Mayun, Sanchak, Nikah & Walima"
            lede="Each ceremony of a wedding has its own colours, courtesies and rhythm. We decorate all four, from the haldi gathering to the grand reception."
            align="center"
          />

          <div className="mt-14 space-y-20 lg:mt-20 lg:space-y-28">
            {ceremonyServices.map((service, index) => {
              const reversed = index % 2 === 1;
              return (
                <article
                  key={service.slug}
                  id={service.slug}
                  className="grid scroll-mt-28 items-center gap-8 lg:grid-cols-12 lg:gap-14"
                >
                  <Reveal className={cn("lg:col-span-6", reversed && "lg:order-2")}>
                    <div className="relative">
                      <div className="zoom-frame relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/10] lg:aspect-[4/5]">
                        <img
                          src={asset(service.image)}
                          alt={service.imageAlt}
                          width={1500}
                          height={1125}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      {service.illustrative && <IllustrationBadge />}
                    </div>
                  </Reveal>

                  <Reveal delay={0.1} className={cn("lg:col-span-6", reversed && "lg:order-1")}>
                    <p className="eyebrow">
                      {String(index + 1).padStart(2, "0")} · {service.subtitle}
                    </p>
                    <h3 className="display-2 mt-4 text-ink">{service.name}</h3>
                    <p className="lede mt-5">{service.summary}</p>
                    <div className="mt-5 space-y-4">
                      {service.body.map((paragraph) => (
                        <p key={paragraph.slice(0, 24)} className="body-text">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                    <Points items={service.points} />
                    <Link
                      to={`/contact?type=${encodeURIComponent(contactType[service.slug] ?? "")}`}
                      className="btn btn-burgundy mt-8"
                    >
                      {service.cta}
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                  </Reveal>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------- Décor */}
      <section id="decor" className="section-y bg-champagne-light">
        <div className="container-x">
          <SectionHeading
            eyebrow="Décor & Catering"
            title="Complete Event Services"
            lede="Stages, flowers, lighting, draping and catering — planned together so the whole room works as one design."
            align="center"
          />

          <div className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-2 lg:mt-16 lg:gap-x-10 lg:gap-y-16">
            {decorServices.map((service, index) => (
              <Reveal key={service.slug} delay={Math.min(index * 0.07, 0.28)} className="h-full">
                <article id={service.slug} className="flex h-full scroll-mt-28 flex-col">
                  <div className="relative">
                    <div className="zoom-frame relative aspect-[4/3] w-full overflow-hidden">
                      <img
                        src={asset(service.image)}
                        alt={service.imageAlt}
                        width={1500}
                        height={1125}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    {service.illustrative && <IllustrationBadge />}
                  </div>

                  <p className="eyebrow mt-7">{service.subtitle}</p>
                  <h3 className="display-3 mt-3 text-ink">{service.name}</h3>
                  <p className="body-text mt-3">{service.summary}</p>
                  <div className="mt-4 space-y-3">
                    {service.body.map((paragraph) => (
                      <p key={paragraph.slice(0, 24)} className="body-text text-[0.92rem]">
                        {paragraph}
                      </p>
                    ))}
                  </div>
                  <Points items={service.points} />
                  <div className="mt-7 flex-1" />
                  <Link
                    to={`/contact?type=${encodeURIComponent(contactType[service.slug] ?? "")}`}
                    className="link-arrow self-start"
                  >
                    {service.cta}
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>

          {/* Occasions */}
          <Reveal delay={0.1} className="mt-16 border border-line bg-ivory px-6 py-8 sm:px-10 sm:py-10">
            <h3 className="display-3 text-ink">Occasions we decorate</h3>
            <p className="body-text mt-3 max-w-2xl">
              Along with wedding stages, we decorate a range of family and corporate occasions, and cater for
              occasions of any size.
            </p>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {occasions.map((occasion) => (
                <li
                  key={occasion}
                  className="rounded-[2px] border border-line bg-white/70 px-3.5 py-2 text-[0.68rem] font-semibold uppercase tracking-[0.14em] text-ink/75"
                >
                  {occasion}
                </li>
              ))}
            </ul>
            <p className="mt-7 text-[0.74rem] leading-relaxed text-muted/85">{illustrativeNote}</p>
          </Reveal>
        </div>
      </section>

      <CtaBand
        image="images/banners/b-stages.webp"
        imageAlt="White and blush wedding stage with three floral-topped drapes and a cream sofa"
        eyebrow="Let's Begin"
        title="Tell Us About Your Celebration."
        text="Share the ceremony, date and venue, and we will prepare a design and a custom quotation for your occasion."
        buttons={[
          { label: "Request a Custom Quote", to: "/contact", variant: "light", icon: "arrow" },
          { label: company.phones[0].label, href: company.phones[0].href, variant: "outline-light", icon: "phone" },
        ]}
      />
    </>
  );
}
