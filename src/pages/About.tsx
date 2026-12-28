import { ArrowRight, ArrowUpRight, Gem, HandHeart, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import { CtaBand } from "@/components/CtaBand";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { company, introText } from "@/data/content";
import { innerBanners, photoById } from "@/data/portfolio";
import { asset } from "@/lib/assets";
import { usePageMeta } from "@/lib/seo";

const heritageImage = photoById("g057");
const swingImage = photoById("g056");

const timeline = [
  {
    era: "200 years ago",
    title: "Karkhana Abbasiya",
    text: "Mumtaz Company Inc. was founded 200 years ago by the name “Karkhana Abbasiya” in the old city of Hyderabad, India.",
  },
  {
    era: "70-year legacy",
    title: "Shalimar Furniture",
    text: "The chain continued by the name Shalimar Furniture, which is a 70-year-old company — a legacy of craft and furniture that still shapes our stages today.",
  },
  {
    era: "The United States",
    title: "A heritage shared",
    text: "Now we are in the US to spread our cultural heritage, bringing the colours, ceremonies and courtesies of Hyderabad to celebrations in Chicago.",
  },
  {
    era: "Today",
    title: "Mumtaz Company Inc.",
    text: "We are specialists in complete marriage and party decorations. Our work is unique and makes a memorable place in all hearts, leaving our ancestral insignia.",
  },
];

const principles = [
  {
    icon: Sparkles,
    title: "Tradition",
    text: "Every ceremony is treated with the respect and ritual it deserves — Mayun, Sanchak, Nikah and Walima, decorated in the way your family celebrates them.",
  },
  {
    icon: Gem,
    title: "Craft",
    text: "Stages are designed in-house, with due care given to lighting, movement and flow — including 3-D models of the venue so you can picture the day.",
  },
  {
    icon: HandHeart,
    title: "Hospitality",
    text: "The same care carries into the kitchen and the reception, with catering for occasions of any size and a welcome for every guest.",
  },
];

export default function About() {
  usePageMeta(
    "About Mumtaz Company Inc. — 200 Years of Celebration Heritage",
    "From Karkhana Abbasiya in the old city of Hyderabad, through the Shalimar Furniture legacy, to Chicago: the story of Mumtaz Company Inc., specialists in complete marriage and party decorations.",
  );

  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="Two Centuries of Celebration"
        lede="A family craft that began in the old city of Hyderabad, carried through the Shalimar Furniture legacy, and now brought to celebrations across Chicago."
        image={innerBanners.about}
        imageAlt="Wedding stage with gold and peach drapes, a cream sofa and floral urns, decorated by Mumtaz Company"
        crumb="About Us"
      />

      {/* ------------------------------------------------------------- Our story */}
      <section className="section-y bg-ivory">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="Who We Are" title={introText.title} />
            <div className="mt-7 space-y-4">
              {introText.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 20)} delay={0.06 + index * 0.06}>
                  <p className="body-text">{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.22} className="mt-9 grid grid-cols-1 gap-6 border-t border-line pt-7 min-[420px]:grid-cols-3">
              {introText.milestones.map((milestone) => (
                <div key={milestone.label}>
                  <p className="font-serif text-[clamp(1.9rem,1.6rem+1vw,2.5rem)] leading-none text-burgundy">
                    {milestone.value}
                  </p>
                  <p className="mt-2 text-[0.62rem] font-semibold uppercase tracking-[0.18em] leading-relaxed text-muted">
                    {milestone.label}
                  </p>
                </div>
              ))}
            </Reveal>

            <Reveal delay={0.28} className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Link to="/services" className="btn btn-burgundy">
                Explore Our Services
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
                src={asset(heritageImage.thumb)}
                alt={heritageImage.alt}
                width={heritageImage.thumbW}
                height={heritageImage.thumbH}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <p className="mt-6 text-[0.7rem] uppercase tracking-[0.2em] leading-relaxed text-muted">
              A Mumtaz Company wedding stage — three floral-topped drapes, a cream sofa and sprays of roses.
            </p>
          </Reveal>
        </div>
      </section>

      {/* -------------------------------------------------------------- Timeline */}
      <section className="section-y bg-champagne">
        <div className="container-x">
          <SectionHeading
            eyebrow="Our Journey"
            title="From Karkhana Abbasiya to Chicago"
            lede="A single unbroken chain of craftsmanship, passed down from one generation to the next."
            align="center"
          />
          <ol className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
            {timeline.map((entry, index) => (
              <Reveal key={entry.era} delay={Math.min(index * 0.08, 0.32)} className="h-full">
                <li className="flex h-full flex-col border-t border-gold/60 pt-6">
                  <p className="text-[0.62rem] font-bold uppercase tracking-[0.26em] text-gold-deep">{entry.era}</p>
                  <h3 className="display-3 mt-4 text-ink">{entry.title}</h3>
                  <p className="body-text mt-3 text-[0.92rem] leading-relaxed">{entry.text}</p>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ------------------------------------------------------------ Philosophy */}
      <section className="relative isolate overflow-hidden bg-burgundy">
        <img
          src={asset(swingImage.full)}
          alt={swingImage.alt}
          width={swingImage.fullW}
          height={swingImage.fullH}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-center opacity-20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(47,17,25,0.92),rgba(47,17,25,0.78)_50%,rgba(47,17,25,0.94))]"
        />
        <div className="container-x section-y relative">
          <Reveal className="mx-auto max-w-4xl text-center">
            <p className="eyebrow eyebrow--light justify-center">Our Philosophy</p>
            <blockquote className="mt-6">
              <p className="display-2 text-ivory">
                &ldquo;Our work is unique and makes a memorable place in all hearts, leaving our{" "}
                <span className="italic text-gold-soft">ancestral insignia</span>.&rdquo;
              </p>
            </blockquote>
            <p className="mt-6 text-[0.64rem] font-semibold uppercase tracking-[0.26em] text-ivory/55">
              Mumtaz Company Inc.
            </p>
            <p className="mx-auto mt-7 max-w-2xl text-[clamp(0.95rem,0.92rem+0.22vw,1.06rem)] leading-relaxed text-ivory/75">
              We believe a celebration should feel like yours — its colours, its ceremonies, its people. Our part is
              to build the setting that holds all of it, with creativity, tradition and exceptional attention to
              detail.
            </p>
          </Reveal>
        </div>
      </section>

      {/* -------------------------------------------------------------- Principles */}
      <section className="section-y bg-ivory">
        <div className="container-x">
          <SectionHeading
            eyebrow="What Guides Us"
            title="Three Things We Bring to Every Celebration"
            align="center"
          />
          <div className="mt-12 grid gap-8 md:grid-cols-3 lg:mt-16 lg:gap-12">
            {principles.map((principle, index) => {
              const Icon = principle.icon;
              return (
                <Reveal key={principle.title} delay={Math.min(index * 0.1, 0.3)} className="h-full">
                  <article className="flex h-full flex-col border-t border-line pt-7">
                    <Icon className="h-5 w-5 text-gold-deep" aria-hidden="true" strokeWidth={1.5} />
                    <h3 className="display-3 mt-5 text-ink">{principle.title}</h3>
                    <p className="body-text mt-3">{principle.text}</p>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <Reveal delay={0.15} className="mt-14 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line pt-7">
            <p className="text-[0.64rem] font-bold uppercase tracking-[0.24em] text-muted">Where we are</p>
            <p className="font-serif text-[clamp(1.15rem,1.05rem+0.5vw,1.5rem)] text-ink">
              {company.address.line1}, {company.address.line2}
            </p>
            <Link to="/contact" className="link-arrow">
              Contact Us
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      <CtaBand
        image="images/banners/cta-home.webp"
        imageAlt="Wedding stage with a deep red rose arch and gold seating, decorated by Mumtaz Company"
        eyebrow="Meet Us"
        title="Let's Talk About Your Celebration."
        text="Visits to our Chicago studio are by appointment. Call, email, or send us the details of your event and we will take it from there."
        buttons={[
          { label: "Call Our Team", href: company.phones[0].href, variant: "light", icon: "phone" },
          { label: "Get In Touch", to: "/contact", variant: "outline-light", icon: "arrow" },
        ]}
      />
    </>
  );
}
