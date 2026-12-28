import { ArrowRight, Check, Flower2, Frame, Layers, Lightbulb, Sun, Users } from "lucide-react";
import { Link } from "react-router-dom";
import { CtaBand } from "@/components/CtaBand";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { company, lightingIntro } from "@/data/content";
import { innerBanners, photoById, photos } from "@/data/portfolio";
import { asset } from "@/lib/assets";
import { usePageMeta } from "@/lib/seo";

const capabilityIcons = {
  light: Lightbulb,
  ambient: Sun,
  installation: Layers,
  floral: Flower2,
  draping: Frame,
  scale: Users,
} as const;

const accentPhoto = photoById("s172");
const lightingPhotos = photos.filter((photo) => photo.category === "lighting");
const drapingOptions = ["Intelligent colour lighting", "Starcloth draping", "Ceiling draping", "Feature and wash lighting"];

export default function LightingDecor() {
  usePageMeta(
    "Lighting & Décor — Intelligent Lighting and Draping | Mumtaz Company",
    "Intelligent lighting configured to your colours, plus starcloth and ceiling draping, decorative installations and floral styling by Mumtaz Company in Chicago.",
  );

  return (
    <>
      <PageHero
        eyebrow="Lighting & Décor"
        title={lightingIntro.title}
        lede="Colour-tailored lighting and professional draping that transform the look and feel of your venue."
        image={innerBanners.lighting}
        imageAlt="Wedding stage with fuchsia and teal swags around a tiered gold sofa set, lit by Mumtaz Company"
        crumb="Lighting & Decor"
      />

      {/* ---------------------------------------------------------------- Overview */}
      <section className="section-y bg-ivory">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="How We Light a Room" title="Light, Colour and Drape" />
            <div className="mt-7 space-y-4">
              {lightingIntro.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 24)} delay={0.06 + index * 0.06}>
                  <p className="body-text">{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.24} className="mt-8">
              <ul className="flex flex-wrap gap-x-6 gap-y-2.5">
                {drapingOptions.map((option) => (
                  <li
                    key={option}
                    className="flex items-center gap-2 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-ink/75"
                  >
                    <Check className="h-3.5 w-3.5 flex-none text-gold-deep" aria-hidden="true" strokeWidth={2} />
                    {option}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.3} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link
                to={`/contact?type=${encodeURIComponent("Lighting & draping")}`}
                className="btn btn-burgundy"
              >
                Discuss Lighting &amp; Drapes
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
                src={asset(accentPhoto.thumb)}
                alt={accentPhoto.alt}
                width={accentPhoto.thumbW}
                height={accentPhoto.thumbH}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-6 text-[0.7rem] uppercase tracking-[0.2em] leading-relaxed text-muted">
              Violet light across white drapes with crystal strands and a chaise sofa.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------------ Capabilities */}
      <section className="section-y bg-champagne-light">
        <div className="container-x">
          <SectionHeading
            eyebrow="What We Do"
            title="Lighting, Draping and Décor — Together"
            lede="Our event production team plans lighting and draping as part of the whole design, positioned safely and securely across your venue."
            align="center"
          />

          <ul className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
            {lightingIntro.capabilities.map((capability, index) => {
              const Icon = capabilityIcons[capability.icon as keyof typeof capabilityIcons];
              return (
                <Reveal key={capability.title} delay={Math.min(index * 0.06, 0.3)} className="h-full">
                  <li className="flex h-full flex-col border-t border-ink/12 pt-6">
                    <Icon className="h-5 w-5 text-gold-deep" aria-hidden="true" strokeWidth={1.5} />
                    <h3 className="display-4 mt-4 text-ink">{capability.title}</h3>
                    <p className="body-text mt-2.5 text-[0.92rem] leading-relaxed">{capability.text}</p>
                  </li>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ---------------------------------------------------------------- Gallery */}
      <section className="section-y bg-ivory">
        <div className="container-x">
          <SectionHeading
            eyebrow="Lighting & Drapery Gallery"
            title="Light in the Room"
            lede="Genuine Mumtaz Company photographs of lit stages, draped entrances, aisles and reception settings. Select any photograph to view it in full."
            align="center"
          />
          <div className="mt-12 lg:mt-16">
            <GalleryGrid photos={lightingPhotos} />
          </div>
          <Reveal delay={0.1} className="mt-10 flex justify-center">
            <Link to="/gallery" className="btn btn-outline-dark">
              Explore the Full Gallery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand
        image="images/banners/experience.webp"
        imageAlt="Draped wedding stage with a cream chaise and ornate gold chairs at a Mumtaz Company event"
        eyebrow="Set the Mood"
        title="Let's Set the Mood for Your Celebration."
        text="Tell us about your venue and the atmosphere you have in mind. We will suggest lighting and draping that suit the room and the occasion."
        buttons={[
          { label: "Discuss Lighting & Draping", to: `/contact?type=${encodeURIComponent("Lighting & draping")}`, variant: "light", icon: "arrow" },
          { label: "Call Our Team", href: company.phones[0].href, variant: "outline-light", icon: "phone" },
        ]}
      />
    </>
  );
}
