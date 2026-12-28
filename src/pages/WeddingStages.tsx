import { ArrowRight, Check } from "lucide-react";
import { Link } from "react-router-dom";
import { CtaBand } from "@/components/CtaBand";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { company, furnitureList, stageIntro } from "@/data/content";
import { innerBanners, photoById, photos } from "@/data/portfolio";
import { asset } from "@/lib/assets";
import { usePageMeta } from "@/lib/seo";

const introPhoto = photoById("g022");
const calloutPhoto = photoById("g056");
const stagePhotos = photos.filter((photo) => photo.category === "stages");
const selectedStages = stagePhotos.slice(0, 21);

function CheckList({ items }: { items: string[] }) {
  return (
    <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-0 min-[420px]:grid-cols-2">
      {items.map((item) => (
        <li
          key={item}
          className="flex items-start gap-2.5 border-b border-ink/10 py-2.5 text-[0.86rem] leading-snug text-ink/80 last:border-b-0"
        >
          <Check className="mt-0.5 h-3.5 w-3.5 flex-none text-gold-deep" aria-hidden="true" strokeWidth={2} />
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function WeddingStages() {
  usePageMeta(
    "Wedding Stages — Custom Stage Decoration Designed In-House | Mumtaz Company",
    "Traditional South Asian wedding stages, luxury bridal seating, floral stage decoration and customised backdrops, designed and installed in-house by Mumtaz Company in Chicago.",
  );

  return (
    <>
      <PageHero
        eyebrow="Wedding Stages"
        title="The Stage Is the Heart of the Celebration"
        lede="Traditional South Asian wedding stages, luxury bridal seating and reception backdrops — each one customised for the couple and built by our own team."
        image={innerBanners.weddingStages}
        imageAlt="White and blush wedding stage with three floral-topped drapes and a cream sofa, decorated by Mumtaz Company"
        crumb="Wedding Stages"
      />

      {/* ------------------------------------------------------------- Introduction */}
      <section className="section-y bg-ivory">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow={stageIntro.eyebrow} title={stageIntro.title} />
            <div className="mt-7 space-y-4">
              {stageIntro.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 24)} delay={0.06 + index * 0.06}>
                  <p className="body-text">{paragraph}</p>
                </Reveal>
              ))}
            </div>
            <Reveal delay={0.24} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                to={`/contact?type=${encodeURIComponent("Wedding stage decoration")}`}
                className="btn btn-burgundy"
              >
                Design My Stage
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/gallery" className="btn btn-outline-dark">
                View the Gallery
              </Link>
            </Reveal>
          </div>

          <Reveal className="lg:col-span-5">
            <div className="frame-gold zoom-frame relative aspect-[4/5] w-full overflow-hidden">
              <img
                src={asset(introPhoto.thumb)}
                alt={introPhoto.alt}
                width={introPhoto.thumbW}
                height={introPhoto.thumbH}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-6 text-[0.7rem] uppercase tracking-[0.2em] leading-relaxed text-muted">
              Deep red rose arch with gold seating — a signature Mumtaz Company wedding stage.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------- Stage elements */}
      <section className="section-y bg-champagne">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <p className="eyebrow">Stage Elements</p>
            <h2 className="display-3 mt-4 text-ink">What goes into a stage</h2>
            <p className="body-text mt-4 max-w-lg">
              A wedding stage is layered from many elements. We compose them with care for lighting, movement and
              flow so the finished stage reads beautifully from every seat in the room.
            </p>
            <CheckList items={stageIntro.elements} />
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-6">
            <p className="eyebrow">Furniture &amp; Props</p>
            <h2 className="display-3 mt-4 text-ink">Our ethnic furniture</h2>
            <p className="body-text mt-4 max-w-lg">
              We use special antique and modern furniture, including our own ethnically designed pieces:
            </p>
            <CheckList items={furnitureList} />
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------- 3-D preview */}
      <section className="relative isolate overflow-hidden bg-burgundy">
        <img
          src={asset(calloutPhoto.full)}
          alt={calloutPhoto.alt}
          width={calloutPhoto.fullW}
          height={calloutPhoto.fullH}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-center opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(47,17,25,0.95),rgba(47,17,25,0.8)_55%,rgba(47,17,25,0.6))]"
        />
        <div className="container-x section-y-sm relative">
          <Reveal className="max-w-3xl">
            <p className="eyebrow eyebrow--light">Before We Build</p>
            <h2 className="display-2 mt-4 text-ivory">See your stage before the wedding day.</h2>
            <p className="mt-6 max-w-2xl text-[clamp(0.95rem,0.92rem+0.25vw,1.07rem)] leading-relaxed text-ivory/75">
              {stageIntro.paragraphs[2]}
            </p>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link
                to={`/contact?type=${encodeURIComponent("Wedding stage decoration")}`}
                className="btn btn-light w-full sm:w-auto"
              >
                Design My Stage
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <a href={company.phones[0].href} className="btn btn-outline-light w-full sm:w-auto">
                Speak to Our Team · {company.phones[0].label}
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------- Stage gallery */}
      <section className="section-y bg-ivory">
        <div className="container-x">
          <SectionHeading
            eyebrow="Selected Stages"
            title="A Look at Our Wedding Stages"
            lede="Genuine Mumtaz Company photographs — from traditional South Asian wedding stages to contemporary reception backdrops. Select any photograph to view it in full."
            align="center"
          />
          <div className="mt-12 lg:mt-16">
            <GalleryGrid photos={selectedStages} />
          </div>
          <Reveal delay={0.1} className="mt-10 flex justify-center">
            <Link to="/gallery" className="btn btn-outline-dark">
              Explore Full Gallery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand
        image="images/banners/hero-wide.webp"
        imageAlt="Bridal swing dressed in gold and fuchsia drapes at a Mumtaz Company wedding stage"
        eyebrow="Your Stage Awaits"
        title="Let's Design a Stage Around Your Celebration."
        text="Tell us about your ceremony, venue and the colours you love. We will prepare a custom stage design and quotation for your day."
        buttons={[
          { label: "Plan Your Stage", to: "/contact", variant: "light", icon: "arrow" },
          { label: "Call Our Team", href: company.phones[0].href, variant: "outline-light", icon: "phone" },
        ]}
      />
    </>
  );
}
