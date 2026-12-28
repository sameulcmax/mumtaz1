import { ArrowUpRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { company, priceDisclaimer, priceNotes, processSteps } from "@/data/content";
import { innerBanners } from "@/data/portfolio";
import { usePageMeta } from "@/lib/seo";
import { cn } from "@/utils/cn";

const quoteFactors = [
  "Stage size, layout and design",
  "Natural or artificial florals",
  "Draping, backdrops and lighting",
  "Seating, sofas and ethnic furniture",
  "Venue, installation and timings",
  "Guest count and catering",
];

export default function Packages() {
  usePageMeta(
    "Prices & Packages — Backdrop from $350, Setup from $550 | Mumtaz Company",
    "Mumtaz Company pricing: backdrop starts from $350 and above, setup starts from $550 and above. Every stage is customised — request a custom quote for your celebration in Chicago.",
  );

  return (
    <>
      <PageHero
        eyebrow="Prices & Packages"
        title="Custom Celebrations, Clear Starting Points"
        lede="Backdrop starts from $350 and above. Setup starts from $550 and above. Every stage is customised, so the final quotation is prepared around your celebration."
        image={innerBanners.packages}
        imageAlt="Wedding stage with a cream floral lattice backdrop and gold seating, decorated by Mumtaz Company"
        crumb="Packages"
      />

      {/* ------------------------------------------------------------ Starting prices */}
      <section className="section-y bg-ivory">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our Prices"
            title="Where Our Pricing Begins"
            lede="Two starting points from our original prices page. Anything beyond them is designed and quoted around your venue, your colours and your guest list."
            align="center"
          />

          <div className="mx-auto mt-12 grid max-w-4xl gap-6 sm:grid-cols-2 lg:mt-16 lg:gap-8">
            {priceNotes.map((note, index) => (
              <Reveal key={note.name} delay={index * 0.08} className="h-full">
                <article
                  className={cn(
                    "flex h-full flex-col border bg-white p-7 sm:p-9",
                    index === 1
                      ? "border-gold shadow-[0_50px_90px_-70px_rgba(37,35,33,0.6)]"
                      : "border-line shadow-[0_50px_90px_-80px_rgba(37,35,33,0.5)]",
                  )}
                >
                  <p className="eyebrow eyebrow--plain">{note.name}</p>
                  <p className="mt-6 font-serif leading-none text-burgundy">
                    <span className="mr-2 align-super font-sans text-[0.6rem] font-bold uppercase tracking-[0.24em] text-gold-deep">
                      from
                    </span>
                    <span className="text-[clamp(3rem,2.3rem+2.8vw,4.4rem)]">{note.price}</span>
                  </p>
                  <p className="mt-3 text-[0.64rem] font-semibold uppercase tracking-[0.2em] text-muted">
                    {note.priceNote}
                  </p>
                  <p className="body-text mt-5 flex-1">{note.text}</p>
                  <Link to="/contact" className="link-arrow mt-7 self-start">
                    Request a Custom Quote
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.16} className="mx-auto mt-10 max-w-4xl">
            <p className="border-l-2 border-gold bg-champagne-light px-5 py-5 text-[0.86rem] leading-relaxed text-muted sm:px-7 sm:py-6">
              {priceDisclaimer}
            </p>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------ Quote factors */}
      <section className="section-y-sm bg-champagne">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow="Tailored Proposals"
              title="What Shapes Your Quote"
              lede="Because each celebration is designed from the ground up, no two quotations are identical. These are the details we will talk through with you."
            />
          </div>
          <Reveal delay={0.1} className="lg:col-span-7">
            <ul className="grid gap-x-8 gap-y-0 sm:grid-cols-2">
              {quoteFactors.map((factor) => (
                <li
                  key={factor}
                  className="flex items-start gap-3 border-b border-ink/10 py-4 text-[0.95rem] leading-snug text-ink/80"
                >
                  <Check className="mt-1 h-4 w-4 flex-none text-gold-deep" aria-hidden="true" strokeWidth={2} />
                  {factor}
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Process */}
      <section className="section-y bg-ivory">
        <div className="container-x">
          <SectionHeading
            eyebrow="How It Works"
            title="From First Conversation to Your Celebration"
            align="center"
          />
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {processSteps.map((step, index) => (
              <Reveal key={step.step} delay={Math.min(index * 0.08, 0.32)} className="h-full">
                <li className="flex h-full flex-col border-t border-gold/60 pt-6">
                  <span className="font-serif text-[clamp(2.4rem,2rem+1.4vw,3.2rem)] leading-none text-gold/80">
                    {step.step}
                  </span>
                  <h3 className="display-4 mt-4 text-ink">{step.title}</h3>
                  <p className="body-text mt-2.5 text-[0.92rem] leading-relaxed">{step.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <CtaBand
        image="images/banners/b-about2.webp"
        imageAlt="Pink and ivory wedding stage with a tufted sofa, ornate chairs and two floral urns"
        eyebrow="Pricing"
        title="Request a Custom Quote for Your Celebration."
        text="Send us your ceremony, date, venue and guest count, and we will prepare a tailored proposal and quotation."
        buttons={[
          { label: "Request a Custom Quote", to: "/contact", variant: "light", icon: "arrow" },
          { label: `Call ${company.phones[0].label}`, href: company.phones[0].href, variant: "outline-light", icon: "phone" },
        ]}
      />
    </>
  );
}
