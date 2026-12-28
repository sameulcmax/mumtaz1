import { ArrowRight, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import { asset } from "@/lib/assets";
import { cn } from "@/utils/cn";
import { Reveal } from "./Reveal";

export interface CtaButton {
  label: string;
  to?: string;
  href?: string;
  variant?: "light" | "outline-light";
  icon?: "phone" | "arrow";
}

interface CtaBandProps {
  image: string;
  imageAlt: string;
  eyebrow?: string;
  title: string;
  text?: string;
  buttons: CtaButton[];
}

/** Photographic conversion band reused at the end of several pages. */
export function CtaBand({
  image,
  imageAlt,
  eyebrow = "Begin the Conversation",
  title,
  text,
  buttons,
}: CtaBandProps) {
  return (
    <section className="relative isolate overflow-hidden bg-burgundy-deep">
      <img
        src={asset(image)}
        alt={imageAlt}
        width={1700}
        height={1275}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 h-full w-full object-cover object-center"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,rgba(16,6,10,0.93)_0%,rgba(16,6,10,0.78)_45%,rgba(16,6,10,0.5)_100%)]"
      />
      <div className="container-x section-y-sm relative">
        <Reveal className="max-w-2xl">
          <p className="eyebrow eyebrow--light">{eyebrow}</p>
          <h2 className="display-2 mt-4 text-ivory">{title}</h2>
          {text && <p className="mt-5 max-w-xl text-[0.98rem] leading-relaxed text-ivory/75">{text}</p>}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {buttons.map((button) => {
              const classes = cn("btn w-full sm:w-auto", button.variant === "outline-light" ? "btn-outline-light" : "btn-light");
              const icon =
                button.icon === "phone" ? (
                  <Phone className="h-4 w-4" aria-hidden="true" />
                ) : button.icon === "arrow" ? (
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                ) : null;

              return button.to ? (
                <Link key={button.label} to={button.to} className={classes}>
                  {button.label}
                  {icon}
                </Link>
              ) : (
                <a key={button.label} href={button.href} className={classes}>
                  {button.label}
                  {icon}
                </a>
              );
            })}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
