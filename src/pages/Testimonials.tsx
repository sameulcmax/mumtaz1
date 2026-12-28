import { Quote } from "lucide-react";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { company, testimonials } from "@/data/content";
import { innerBanners } from "@/data/portfolio";
import { usePageMeta } from "@/lib/seo";

export default function Testimonials() {
  usePageMeta(
    "Testimonials — Feedback From Our Families | Mumtaz Company Inc.",
    "Read the feedback Mumtaz Company has received from families we have worked with. Genuine review text, published in its own words, without invented names or ratings.",
  );

  return (
    <>
      <PageHero
        eyebrow="Testimonials"
        title="One Word: Fantastic"
        lede="The feedback we were glad to receive, in the words it was shared with us."
        image={innerBanners.testimonials}
        imageAlt="Wedding stage in blush and violet light with cream tufted sofas and a floral centrepiece, decorated by Mumtaz Company"
        crumb="Testimonials"
      />

      <section className="section-y bg-ivory">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Client Feedback"
              title="In Their Words"
              lede="We publish only the feedback that was genuinely shared with us — in its own words, without invented names, photographs or ratings."
            />
          </div>

          <div className="lg:col-span-8">
            {testimonials.map((testimonial, index) => (
              <Reveal key={testimonial.title} delay={0.08 * index}>
                <figure className="relative h-full border border-line bg-white px-6 py-10 shadow-[0_50px_90px_-70px_rgba(37,35,33,0.6)] sm:px-11 sm:py-14 lg:px-16">
                  <span aria-hidden="true" className="absolute left-0 top-0 h-full w-[3px] bg-gold" />
                  <Quote className="h-10 w-10 text-gold" aria-hidden="true" strokeWidth={1.2} />
                  <p className="mt-7 font-serif text-[clamp(1.2rem,1.05rem+0.7vw,1.7rem)] font-medium uppercase tracking-[0.14em] text-gold-deep">
                    {testimonial.title}
                  </p>
                  <blockquote className="mt-5">
                    <p className="font-serif text-[clamp(1.35rem,1.1rem+1.5vw,2.35rem)] leading-[1.32] text-ink">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                  </blockquote>
                  <figcaption className="mt-9 border-t border-line pt-6 text-[0.64rem] font-semibold uppercase tracking-[0.22em] leading-relaxed text-muted">
                    {testimonial.attribution}
                    <span className="mt-1 block font-medium tracking-[0.16em] text-muted/70">
                      {testimonial.source}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}

            <Reveal delay={0.18} className="mt-8">
              <p className="max-w-2xl text-[0.88rem] leading-relaxed text-muted">
                If your family has celebrated with {company.shortName}, we would be glad to hear how it felt. Your
                words help other families choose with confidence — and help us keep improving every stage we build.
              </p>
            </Reveal>
          </div>
        </div>
      </section>

      <CtaBand
        image="images/banners/cta-home.webp"
        imageAlt="Wedding stage with a deep red rose arch and gold seating, decorated by Mumtaz Company"
        eyebrow="Share Your Experience"
        title="Celebrated With Us? We'd Love to Hear."
        text="Send us a note about your celebration, or call the team to talk about the next one."
        buttons={[
          { label: "Send Us a Note", to: "/contact", variant: "light", icon: "arrow" },
          { label: "Call Our Team", href: company.phones[0].href, variant: "outline-light", icon: "phone" },
        ]}
      />
    </>
  );
}
