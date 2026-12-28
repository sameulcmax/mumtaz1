import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { usePageMeta } from "@/lib/seo";

export default function NotFound() {
  usePageMeta("Page Not Found | Mumtaz Company Inc.", "The page you were looking for could not be found.");

  return (
    <section className="relative flex min-h-[82svh] items-center justify-center bg-burgundy-deep px-5 pb-20 pt-36 text-center text-ivory">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(184,149,90,0.18),transparent_62%)]"
      />
      <div className="relative mx-auto max-w-xl">
        <p className="eyebrow eyebrow--light justify-center">404</p>
        <h1 className="display-2 mt-5 text-ivory">This page has stepped away.</h1>
        <p className="mt-5 text-[0.98rem] leading-relaxed text-ivory/70">
          The page you were looking for could not be found. Let us take you back to the celebration.
        </p>
        <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
          <Link to="/" className="btn btn-light">
            Return Home
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <Link to="/gallery" className="btn btn-outline-light">
            View the Gallery
          </Link>
        </div>
      </div>
    </section>
  );
}
