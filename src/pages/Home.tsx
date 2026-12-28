import { motion, type Variants } from "framer-motion";
import { ArrowRight, ArrowUpRight, Flower2, Gem, Landmark, PenLine, Quote, Ruler, Users } from "lucide-react";
import { useCallback, useState } from "react";
import { Link } from "react-router-dom";
import { CtaBand } from "@/components/CtaBand";
import { Lightbox } from "@/components/Lightbox";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { ServiceCard } from "@/components/ServiceCard";
import { company, introText, pillars, services, testimonials } from "@/data/content";
import { categoryLabel, featuredShowcase, photoById } from "@/data/portfolio";
import { asset } from "@/lib/assets";
import { usePageMeta } from "@/lib/seo";

const heroContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.11, delayChildren: 0.22 } },
};
const heroItem: Variants = {
  hidden: { opacity: 0, y: 28 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.22, 0.7, 0.2, 1] } },
};

const pillarIcons = {
  heritage: Landmark,
  styles: Gem,
  personal: PenLine,
  floral: Flower2,
  details: Ruler,
  scale: Users,
} as const;

const introMain = photoById("s019");
const introAccent = photoById("s041");
const showcasePhotos = featuredShowcase;

export default function Home() {
  usePageMeta(
    "Mumtaz Company Inc. — Luxury Wedding & Event Decor | Chicago",
    "Luxury wedding stages, lighting, floral décor and catering in Chicago, from Mumtaz Company Inc. — a 200-year Hyderabad heritage. Mayun, Sanchak, Nikah and Walima setups. Call 630-205-4201.",
  );

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  return (
    <>
      {/* ---------------------------------------------------------------- Hero */}
      <section className="relative isolate flex min-h-[100svh] flex-col justify-end overflow-hidden bg-burgundy-deep sm:min-h-[88svh] lg:min-h-[90svh]">
        <picture>
          <source media="(max-width: 640px)" srcSet={asset("images/banners/hero-mobile.webp")} type="image/webp" />
          <img
            src={asset("images/banners/hero-wide.webp")}
            alt="Bridal swing dressed in gold and fuchsia drapes at a Mumtaz Company wedding stage"
            width={2000}
            height={1500}
            fetchPriority="high"
            decoding="async"
            className="animate-kenburns absolute inset-0 -z-10 h-full w-full object-cover object-[56%_50%] sm:object-center"
          />
        </picture>
        <div className="hero-vignette absolute inset-0 -z-10" aria-hidden="true" />

        <div className="container-x relative pb-12 pt-32 sm:pb-16 lg:pb-24 lg:pt-40">
          <motion.div variants={heroContainer} initial="hidden" animate="show" className="max-w-3xl">
            <motion.p variants={heroItem} className="eyebrow eyebrow--light">
              Luxury Wedding &amp; Event Decor · Chicago
            </motion.p>
            <motion.h1 variants={heroItem} className="display-1 mt-5 text-ivory">
              Where Every Celebration
              <span className="block italic text-gold-soft">Becomes Timeless.</span>
            </motion.h1>
            <motion.p
              variants={heroItem}
              className="mt-6 max-w-xl text-[clamp(0.97rem,0.92rem+0.32vw,1.12rem)] leading-relaxed text-ivory/80"
            >
              From breathtaking wedding stages to exquisite floral arrangements, we bring your most beautiful
              celebrations to life with creativity, tradition and exceptional attention to detail.
            </motion.p>
            <motion.div variants={heroItem} className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Link to="/gallery" className="btn btn-light w-full sm:w-auto">
                Explore Our Work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/contact" className="btn btn-outline-light w-full sm:w-auto">
                Plan Your Event
              </Link>
            </motion.div>
            <motion.p
              variants={heroItem}
              className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.58rem] font-semibold uppercase tracking-[0.24em] text-ivory/55 sm:mt-12 sm:gap-x-6 sm:text-[0.62rem]"
            >
              <span>Karkhana Abbasiya, Hyderabad</span>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold" />
              <span>200 years of craft</span>
              <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gold" />
              <span>Now in the United States</span>
            </motion.p>
          </motion.div>
        </div>
      </section>

      {/* ------------------------------------------------------ Brand introduction */}
      <section className="section-y bg-ivory">
        <div className="container-x grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="order-2 lg:order-1 lg:col-span-6">
            <div className="relative pb-12 pr-10 sm:pb-16 sm:pr-16 lg:pb-20 lg:pr-20">
              <div className="frame-gold zoom-frame relative aspect-[4/5] w-full overflow-hidden">
                <img
                  src={asset(introMain.thumb)}
                  alt={introMain.alt}
                  width={introMain.thumbW}
                  height={introMain.thumbH}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="absolute bottom-0 right-0 w-[46%] max-w-[13rem] border-[6px] border-ivory bg-champagne shadow-[0_30px_60px_-30px_rgba(37,35,33,0.55)] sm:max-w-[15rem] sm:border-[8px]">
                <div className="zoom-frame aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={asset(introAccent.thumb)}
                    alt={introAccent.alt}
                    width={introAccent.thumbW}
                    height={introAccent.thumbH}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
              </div>
            </div>
          </Reveal>

          <div className="order-1 lg:order-2 lg:col-span-6">
            <SectionHeading eyebrow={introText.eyebrow} title={introText.title} />
            <div className="mt-6 space-y-4">
              {introText.paragraphs.map((paragraph, index) => (
                <Reveal key={paragraph.slice(0, 24)} delay={0.08 + index * 0.07}>
                  <p className="body-text">{paragraph}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.25} className="mt-9 grid grid-cols-1 gap-6 border-t border-line pt-7 min-[420px]:grid-cols-3">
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

            <Reveal delay={0.3} className="mt-9">
              <Link to="/about" className="btn btn-outline-dark">
                Discover Our Story
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------- Services */}
      <section className="section-y bg-champagne-light">
        <div className="container-x">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeading
              eyebrow="What We Create"
              title="Services for Every Celebration"
              lede="From the traditional ceremonies of a wedding to complete reception décor and catering, every element is planned around your occasion, your colours and your guests."
              className="lg:max-w-2xl"
            />
            <Reveal delay={0.1} className="flex-none">
              <Link to="/services" className="link-arrow">
                View All Services
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-x-5 gap-y-12 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-x-6 lg:gap-y-8">
            {services.map((service, index) => (
              <ServiceCard key={service.slug} service={service} index={index} stagger={index % 2 === 1} />
            ))}
          </div>

          <Reveal delay={0.1} className="mt-12 max-w-3xl">
            <p className="text-[0.74rem] leading-relaxed text-muted/85">
              Ceremony, floral and catering photographs marked “Illustration” are representative artwork created for
              this website. All other photographs are genuine Mumtaz Company images of our own décor.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ----------------------------------------------------- Featured showcase */}
      <section className="section-y bg-ivory">
        <div className="container-x">
          <SectionHeading
            eyebrow="Selected Work"
            title="Every Detail Tells a Beautiful Story."
            lede="A closer look at the stages, drapes and florals our team designs and installs. Select any photograph to open it in full."
            align="center"
          />

          <div className="mt-12 grid gap-3 sm:gap-4 lg:mt-16 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <button
                type="button"
                onClick={() => setLightboxIndex(0)}
                aria-label={`Open larger photograph: ${showcasePhotos[0].alt}`}
                className="group tile block h-full w-full text-left aspect-[4/3] sm:aspect-[16/10] lg:aspect-auto lg:h-full"
              >
                <img
                  src={asset(showcasePhotos[0].full)}
                  alt={showcasePhotos[0].alt}
                  width={showcasePhotos[0].fullW}
                  height={showcasePhotos[0].fullH}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <span className="tile-caption pointer-events-none block">
                  <span className="block font-serif text-[clamp(1.05rem,1rem+0.5vw,1.45rem)] normal-case tracking-normal text-ivory">
                    {showcasePhotos[0].title}
                  </span>
                  <span className="mt-1 block text-[0.56rem] uppercase tracking-[0.24em] text-gold-soft">
                    {categoryLabel[showcasePhotos[0].category]}
                  </span>
                </span>
              </button>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:col-span-5">
              {showcasePhotos.slice(1).map((photo, index) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => setLightboxIndex(index + 1)}
                  aria-label={`Open larger photograph: ${photo.alt}`}
                  className="group tile block aspect-[4/5] w-full text-left"
                >
                  <img
                    src={asset(photo.thumb)}
                    alt={photo.alt}
                    width={photo.thumbW}
                    height={photo.thumbH}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                  <span className="tile-caption pointer-events-none block">{categoryLabel[photo.category]}</span>
                </button>
              ))}
            </div>
          </div>

          <Reveal delay={0.1} className="mt-10 flex justify-center">
            <Link to="/gallery" className="btn btn-outline-dark">
              Explore Full Gallery
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------------------- Why choose */}
      <section className="section-y bg-champagne">
        <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <SectionHeading
                eyebrow="Why Mumtaz Company"
                title="A Heritage You Can See in Every Detail."
                lede="Two hundred years of craft, carried from Hyderabad to Chicago — and brought to your celebration with personal attention."
              />
              <Reveal delay={0.15} className="mt-8">
                <Link to="/contact" className="btn btn-burgundy">
                  Begin Planning
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Reveal>
            </div>
          </div>

          <ul className="grid gap-x-8 sm:grid-cols-2 lg:col-span-7">
            {pillars.map((pillar, index) => {
              const Icon = pillarIcons[pillar.icon];
              return (
                <Reveal key={pillar.title} delay={Math.min(index * 0.06, 0.3)} className="h-full">
                  <li className="flex h-full flex-col border-t border-ink/12 py-6">
                    <Icon className="h-5 w-5 text-gold-deep" aria-hidden="true" strokeWidth={1.5} />
                    <h3 className="display-4 mt-4 text-ink">{pillar.title}</h3>
                    <p className="body-text mt-2.5 text-[0.92rem] leading-relaxed">{pillar.text}</p>
                  </li>
                </Reveal>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------------- Experience */}
      <section className="relative isolate overflow-hidden bg-burgundy">
        <img
          src={asset("images/banners/experience.webp")}
          alt="Draped wedding stage with a cream chaise and ornate gold chairs at a Mumtaz Company event"
          width={1800}
          height={1070}
          loading="lazy"
          decoding="async"
          className="absolute inset-0 -z-10 h-full w-full object-cover object-center opacity-25"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(47,17,25,0.9),rgba(47,17,25,0.72)_50%,rgba(47,17,25,0.92))]"
        />
        <div className="container-x section-y relative">
          <Reveal className="mx-auto max-w-3xl text-center">
            <p className="eyebrow eyebrow--light justify-center">The Mumtaz Experience</p>
            <h2 className="display-2 mt-5 text-ivory">
              Your Vision. Our Creativity.
              <span className="block italic text-gold-soft">A Celebration to Remember.</span>
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-[clamp(0.97rem,0.93rem+0.25vw,1.08rem)] leading-relaxed text-ivory/75">
              Every celebration deserves a setting as special as the people coming together. Let us help create an
              unforgettable atmosphere for your occasion.
            </p>
            <div className="mt-9 flex justify-center">
              <Link to="/contact" className="btn btn-light w-full sm:w-auto">
                Let&rsquo;s Plan Your Celebration
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ----------------------------------------------------------- Testimonials */}
      <section className="section-y bg-ivory">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <SectionHeading
              eyebrow="Kind Words"
              title="In Their Words"
              lede="The feedback we were glad to receive, in the words it was shared with us."
            />
            <Reveal delay={0.15} className="mt-8">
              <Link to="/testimonials" className="link-arrow">
                Read Our Testimonials
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </Reveal>
          </div>

          <div className="lg:col-span-8">
            {testimonials.map((testimonial) => (
              <Reveal key={testimonial.title} delay={0.1}>
                <figure className="relative h-full border border-line bg-white px-6 py-9 shadow-[0_40px_80px_-60px_rgba(37,35,33,0.55)] sm:px-10 sm:py-12 lg:px-14">
                  <span aria-hidden="true" className="absolute left-0 top-0 h-full w-[3px] bg-gold" />
                  <Quote className="h-8 w-8 text-gold" aria-hidden="true" strokeWidth={1.3} />
                  <p className="mt-6 font-serif text-[clamp(1.15rem,1.05rem+0.6vw,1.5rem)] font-medium uppercase tracking-[0.12em] text-gold-deep">
                    {testimonial.title}
                  </p>
                  <blockquote className="mt-4">
                    <p className="font-serif text-[clamp(1.3rem,1.1rem+1.1vw,2rem)] leading-[1.35] text-ink">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                  </blockquote>
                  <figcaption className="mt-7 border-t border-line pt-5 text-[0.64rem] font-semibold uppercase tracking-[0.22em] leading-relaxed text-muted">
                    {testimonial.attribution}
                    <span className="mt-1 block font-medium tracking-[0.16em] text-muted/70">
                      {testimonial.source}
                    </span>
                  </figcaption>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------------- Final CTA */}
      <CtaBand
        image="images/banners/cta-home.webp"
        imageAlt="Wedding stage with a deep red rose arch and gold seating, decorated by Mumtaz Company"
        eyebrow="Your Celebration Awaits"
        title="Let's Make Your Special Day Extraordinary."
        text="Share your date, venue and the atmosphere you have in mind. We will help you shape a setting that feels entirely your own."
        buttons={[
          { label: "Call Our Team", href: company.phones[0].href, variant: "light", icon: "phone" },
          { label: "Get In Touch", to: "/contact", variant: "outline-light", icon: "arrow" },
        ]}
      />

      <Lightbox photos={showcasePhotos} index={lightboxIndex} onClose={closeLightbox} onNavigate={setLightboxIndex} />
    </>
  );
}
