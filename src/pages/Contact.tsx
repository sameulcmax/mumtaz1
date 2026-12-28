import { ArrowUpRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import { InquiryForm } from "@/components/InquiryForm";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { company } from "@/data/content";
import { innerBanners } from "@/data/portfolio";
import { usePageMeta } from "@/lib/seo";

export default function Contact() {
  usePageMeta(
    "Contact Mumtaz Company Inc. — Chicago Wedding & Event Decor",
    "Call 630-205-4201 or 630-689-3610, email mumtazcompany@yahoo.com, or send an inquiry about your wedding stage, lighting, floral décor or catering. 2301 West Devon Avenue, Chicago, Illinois 60659. Visits by appointment.",
  );

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's Begin Your Celebration"
        lede="Call, email or send us a note about your event. Visits to our Chicago studio are by appointment."
        image={innerBanners.contact}
        imageAlt="Wedding stage with lilac drapes, crystal strands and a gold sofa set with floral urns, decorated by Mumtaz Company"
        crumb="Contact Us"
      />

      <section className="section-y bg-ivory">
        <div className="container-x grid gap-10 lg:grid-cols-12 lg:gap-14">
          {/* ------------------------------------------------------------ Details */}
          <div className="lg:col-span-5">
            <Reveal>
              <p className="eyebrow">Reach Us</p>
              <h2 className="display-2 mt-4 text-ink">We Would Be Glad to Help</h2>
              <p className="lede mt-5">
                Whether you are planning a Mayun, a Walima or a full wedding weekend, tell us what you have in mind
                and we will guide you from there.
              </p>
            </Reveal>

            <Reveal delay={0.08} className="mt-8 flex flex-col gap-3 min-[420px]:flex-row">
              <a href={company.phones[0].href} className="btn btn-burgundy flex-1">
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Now
              </a>
              <a href={`mailto:${company.email}`} className="btn btn-outline-dark flex-1">
                <Mail className="h-4 w-4" aria-hidden="true" />
                Email Us
              </a>
            </Reveal>

            <Reveal delay={0.14} className="mt-9 grid gap-x-8 gap-y-7 border-t border-line pt-8 sm:grid-cols-2">
              <div>
                <p className="eyebrow eyebrow--plain">Phone</p>
                <ul className="mt-3 space-y-1.5">
                  {company.phones.map((phone) => (
                    <li key={phone.href}>
                      <a
                        href={phone.href}
                        className="font-serif text-[1.2rem] leading-snug text-ink transition-colors hover:text-gold-deep"
                      >
                        {phone.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="eyebrow eyebrow--plain">Email</p>
                <a
                  href={`mailto:${company.email}`}
                  className="mt-3 block break-all font-serif text-[1.2rem] leading-snug text-ink transition-colors hover:text-gold-deep"
                >
                  {company.email}
                </a>
              </div>

              <div>
                <p className="eyebrow eyebrow--plain">Studio</p>
                <address className="mt-3 font-serif text-[1.2rem] not-italic leading-snug text-ink">
                  {company.address.line1},
                  <br />
                  {company.address.line2}
                </address>
                <a
                  href={company.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link-arrow mt-4"
                >
                  Get Directions
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </div>

              <div>
                <p className="eyebrow eyebrow--plain">Visiting</p>
                <p className="mt-3 flex items-start gap-2.5 text-[0.93rem] leading-relaxed text-muted">
                  <Clock className="mt-1 h-4 w-4 flex-none text-gold-deep" aria-hidden="true" />
                  <span>{company.appointmentNote} — please call or email ahead.</span>
                </p>
                <p className="mt-3 flex items-start gap-2.5 text-[0.93rem] leading-relaxed text-muted">
                  <MapPin className="mt-1 h-4 w-4 flex-none text-gold-deep" aria-hidden="true" />
                  <span>We undertake decoration and catering work in Chicago, Illinois.</span>
                </p>
              </div>
            </Reveal>
          </div>

          {/* --------------------------------------------------------------- Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <InquiryForm />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ------------------------------------------------------------------ Map */}
      <section className="bg-ivory pb-16 sm:pb-20 lg:pb-24">
        <div className="container-x">
          <Reveal className="overflow-hidden border border-line bg-champagne-light">
            <div className="flex flex-col gap-4 border-b border-line px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
              <div>
                <p className="eyebrow eyebrow--plain">Find Us</p>
                <p className="mt-2 font-serif text-[1.25rem] leading-snug text-ink">{company.address.full}</p>
              </div>
              <a
                href={company.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-dark w-full sm:w-auto"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Get Directions
              </a>
            </div>
            <iframe
              title={`Google Map showing ${company.name} at ${company.address.full}`}
              src={company.mapsEmbed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
              className="h-[20rem] w-full border-0 sm:h-[24rem] lg:h-[28rem]"
            />
          </Reveal>
        </div>
      </section>
    </>
  );
}
