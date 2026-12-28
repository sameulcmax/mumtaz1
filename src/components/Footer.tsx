import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { company, navItems, services } from "@/data/content";
import { Logo } from "./Logo";
import { socialIconFor } from "./SocialIcons";

const headingClass = "font-sans text-[0.6rem] font-bold uppercase tracking-[0.28em] text-gold-soft";
const linkClass = "text-[0.86rem] leading-relaxed text-ivory/65 transition-colors duration-300 hover:text-gold-soft";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-burgundy-deep text-ivory">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_left,rgba(184,149,90,0.17),transparent_58%)]"
      />
      <div className="container-x relative">
        <div className="grid gap-x-8 gap-y-10 border-b border-line-dark py-14 sm:grid-cols-2 lg:grid-cols-12 lg:py-16">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-4">
            <Logo className="bg-burgundy" />
            <p className="mt-6 max-w-sm text-[0.88rem] leading-relaxed text-ivory/65">
              Specialists in complete marriage and party decorations — wedding stages, lighting, floral décor and
              catering — carrying forward a heritage that began 200 years ago in the old city of Hyderabad.
            </p>
            <ul className="mt-7 flex flex-wrap items-center gap-2.5" aria-label={`${company.name} on social media`}>
              {company.socials.map((social) => {
                const Icon = socialIconFor[social.id];
                return (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${company.name} on ${social.label}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-[2px] border border-ivory/20 text-ivory/75 transition-colors duration-300 hover:border-gold hover:bg-gold/15 hover:text-gold-soft"
                    >
                      <Icon className="h-[1.05rem] w-[1.05rem]" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Explore */}
          <nav aria-label="Footer navigation" className="lg:col-span-2">
            <h2 className={headingClass}>Explore</h2>
            <ul className="mt-5 space-y-2.5">
              {navItems.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className={linkClass}>
                    {item.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/contact" className={linkClass}>
                  Contact Us
                </Link>
              </li>
            </ul>
          </nav>

          {/* Services */}
          <nav aria-label="Footer services" className="lg:col-span-3">
            <h2 className={headingClass}>Services</h2>
            <ul className="mt-5 grid grid-cols-1 gap-x-6 gap-y-2.5 min-[420px]:grid-cols-2 lg:grid-cols-1">
              {services.map((service) => (
                <li key={service.slug}>
                  <Link to={`/services?s=${service.slug}`} className={linkClass}>
                    {service.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className={headingClass}>Visit &amp; Contact</h2>
            <ul className="mt-5 space-y-4 text-[0.86rem] leading-relaxed text-ivory/65">
              <li className="flex gap-3">
                <Phone className="mt-0.5 h-4 w-4 flex-none text-gold" aria-hidden="true" />
                <span className="space-y-1">
                  {company.phones.map((phone) => (
                    <a key={phone.href} href={phone.href} className="block transition-colors hover:text-gold-soft">
                      {phone.label}
                    </a>
                  ))}
                </span>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 h-4 w-4 flex-none text-gold" aria-hidden="true" />
                <a href={`mailto:${company.email}`} className="break-all transition-colors hover:text-gold-soft">
                  {company.email}
                </a>
              </li>
              <li className="flex gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-none text-gold" aria-hidden="true" />
                <address className="not-italic">
                  {company.address.line1},
                  <br />
                  {company.address.line2}
                </address>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 h-4 w-4 flex-none text-gold" aria-hidden="true" />
                <span>{company.appointmentNote}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 py-6 text-[0.7rem] leading-relaxed text-ivory/45 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {company.name}. All rights reserved.
          </p>
          <p className="sm:text-right">
            Karkhana Abbasiya heritage · Shalimar Furniture legacy · {company.city}
          </p>
        </div>
      </div>
    </footer>
  );
}
