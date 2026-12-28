import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Resets the scroll position on page changes and supports deep links such as
 * /services?s=nikah, which scroll to the matching section once it has rendered.
 */
export function ScrollToTop() {
  const { pathname, search } = useLocation();

  useEffect(() => {
    const target = new URLSearchParams(search).get("s");
    if (!target) {
      window.scrollTo(0, 0);
      return;
    }

    const timer = window.setTimeout(() => {
      const element = document.getElementById(target);
      if (!element) {
        window.scrollTo(0, 0);
        return;
      }
      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const top = element.getBoundingClientRect().top + window.scrollY - 104;
      window.scrollTo({ top, behavior: prefersReduced ? "auto" : "smooth" });
    }, 420);

    return () => window.clearTimeout(timer);
  }, [pathname, search]);

  return null;
}
