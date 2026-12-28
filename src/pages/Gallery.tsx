import { CtaBand } from "@/components/CtaBand";
import { GalleryGrid } from "@/components/GalleryGrid";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { company } from "@/data/content";
import { innerBanners, photos } from "@/data/portfolio";
import { usePageMeta } from "@/lib/seo";

export default function Gallery() {
  usePageMeta(
    "Gallery — Wedding Stages, Lighting & Décor Portfolio | Mumtaz Company",
    "Browse genuine Mumtaz Company photographs of wedding stages, lighting and drapery, aisles and entrances, and reception settings in Chicago. Filter by category and open any image full-screen.",
  );

  return (
    <>
      <PageHero
        eyebrow="Gallery"
        title="A Gallery of Celebrations"
        lede="Genuine Mumtaz Company photographs of wedding stages, lighting and drapery, aisles and entrances, and reception settings."
        image={innerBanners.gallery}
        imageAlt="White and gold wedding stage with floral swags and a gold sofa set, decorated by Mumtaz Company"
        crumb="Gallery"
      />

      <section className="section-y bg-ivory">
        <div className="container-x">
          <Reveal className="mb-8 flex flex-col gap-3 sm:mb-10 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow">Portfolio</p>
              <h2 className="display-3 mt-3 text-ink">Our Complete Collection</h2>
            </div>
            <p className="text-[0.68rem] font-semibold uppercase tracking-[0.2em] text-muted">
              {photos.length} genuine photographs · 4 categories
            </p>
          </Reveal>

          <GalleryGrid
            photos={photos}
            filterable
            columnsClassName="columns-1 min-[480px]:columns-2 lg:columns-3 2xl:columns-4"
          />

          <Reveal delay={0.1} className="mt-10 max-w-3xl border-t border-line pt-6">
            <p className="text-[0.76rem] leading-relaxed text-muted/90">
              Every photograph in this gallery is a genuine Mumtaz Company image taken from our own portfolio; some
              carry the original <span className="text-ink/70">www.mumtazco.com</span> watermark. Select any
              photograph to open it full-screen, then use the arrow keys to move through the collection.
            </p>
          </Reveal>
        </div>
      </section>

      <CtaBand
        image="images/banners/cta-home.webp"
        imageAlt="Wedding stage with a deep red rose arch and gold seating, decorated by Mumtaz Company"
        eyebrow="Your Celebration"
        title="Have a Stage in Mind?"
        text="Tell us which photographs caught your eye and how you would like your own celebration to feel. We will take it from there."
        buttons={[
          { label: "Plan Your Event", to: "/contact", variant: "light", icon: "arrow" },
          { label: "Call Our Team", href: company.phones[0].href, variant: "outline-light", icon: "phone" },
        ]}
      />
    </>
  );
}
