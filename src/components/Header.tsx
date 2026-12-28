import { AnimatePresence, motion } from "framer-motion";
import { Menu, Phone, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { company, navItems } from "@/data/content";
import { trapTabKey } from "@/lib/focusTrap";
import { cn } from "@/utils/cn";
import { Logo } from "./Logo";

const EASE = [0.22, 0.7, 0.2, 1] as const;

/**
 * Sticky header. It floats transparently over the photographic hero of every
 * page and settles into warm ivory with a hairline once the page is scrolled.
 * Below the xl breakpoint the primary navigation moves into a slide-out panel.
 */
export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      else trapTabKey(event, panelRef.current);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <>
      <a
        href="#main"
        onClick={(event) => {
          // Hash routing owns the URL hash, so move focus to the content directly.
          event.preventDefault();
          const main = document.getElementById("main");
          main?.focus();
          main?.scrollIntoView({ block: "start" });
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[90] focus:rounded-[2px] focus:bg-ivory focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:uppercase focus:tracking-[0.2em] focus:text-burgundy"
      >
        Skip to content
      </a>

      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow,backdrop-filter] duration-500",
          scrolled
            ? "bg-ivory/95 shadow-[0_1px_0_0_var(--color-line),0_28px_50px_-42px_rgba(37,35,33,0.6)] backdrop-blur-md"
            : "bg-gradient-to-b from-[#12080c]/70 via-[#12080c]/25 to-transparent",
        )}
      >
        <div
          className={cn(
            "container-x flex items-center justify-between gap-3 transition-all duration-500 sm:gap-5",
            scrolled ? "py-2" : "py-3.5 lg:py-5",
          )}
        >
          <Logo imgClassName={cn("transition-all duration-500", scrolled ? "h-7 sm:h-8" : "h-8 sm:h-9")} />

          <nav aria-label="Primary" className="hidden items-center gap-x-4 xl:flex 2xl:gap-x-6">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  cn(
                    scrolled
                      ? isActive
                        ? "text-gold-deep"
                        : "text-ink/80 hover:text-burgundy"
                      : isActive
                        ? "text-gold-soft"
                        : "text-ivory/90 hover:text-white",
                  )
                }
              >
                {({ isActive }) => (
                  <span data-active={isActive} className="nav-link">
                    {item.label}
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 sm:gap-3">
            <Link
              to="/contact"
              className="btn btn-gold hidden min-h-[2.55rem] px-5 text-[0.6rem] tracking-[0.2em] sm:inline-flex"
            >
              Contact Us
            </Link>
            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={open}
              aria-controls="mobile-nav"
              className={cn(
                "inline-flex h-11 w-11 items-center justify-center rounded-[2px] border transition-colors duration-500 xl:hidden",
                scrolled
                  ? "border-line text-ink hover:border-gold hover:bg-champagne"
                  : "border-ivory/35 text-ivory hover:bg-ivory/10",
              )}
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-nav"
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-[70] xl:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <button
              type="button"
              tabIndex={-1}
              aria-hidden="true"
              onClick={() => setOpen(false)}
              className="absolute inset-0 h-full w-full cursor-default bg-burgundy-deep/70 backdrop-blur-[3px]"
            />
            <motion.div
              ref={panelRef}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ duration: 0.5, ease: EASE }}
              className="absolute inset-y-0 right-0 flex w-full max-w-[24rem] flex-col overflow-y-auto bg-burgundy text-ivory shadow-[-50px_0_90px_-40px_rgba(0,0,0,0.85)]"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(184,149,90,0.22),transparent_62%)]"
              />
              <div className="relative flex items-center justify-between gap-4 border-b border-line-dark px-5 py-4 sm:px-6 sm:py-5">
                <Logo onClick={() => setOpen(false)} className="bg-burgundy-deep" imgClassName="h-7 sm:h-8" />
                <button
                  ref={closeRef}
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-[2px] border border-ivory/30 text-ivory transition-colors hover:bg-ivory/10"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <motion.nav
                aria-label="Mobile navigation"
                className="relative flex-1 px-5 py-3 sm:px-6"
                initial="hidden"
                animate="show"
                variants={{ hidden: {}, show: { transition: { staggerChildren: 0.055, delayChildren: 0.12 } } }}
              >
                <ul>
                  {navItems.map((item, index) => (
                    <motion.li
                      key={item.to}
                      variants={{
                        hidden: { opacity: 0, x: 26 },
                        show: { opacity: 1, x: 0, transition: { duration: 0.5, ease: EASE } },
                      }}
                      className="border-b border-line-dark/70 last:border-b-0"
                    >
                      <NavLink
                        to={item.to}
                        end={item.to === "/"}
                        onClick={() => setOpen(false)}
                        className={({ isActive }) =>
                          cn(
                            "flex items-baseline gap-4 py-3 font-serif text-[clamp(1.3rem,5.2vw,1.7rem)] leading-none transition-colors duration-300",
                            isActive ? "text-gold-soft" : "text-ivory hover:text-gold-soft",
                          )
                        }
                      >
                        <span className="font-sans text-[0.56rem] font-semibold tracking-[0.22em] text-gold/70">
                          {String(index + 1).padStart(2, "0")}
                        </span>
                        {item.label}
                      </NavLink>
                    </motion.li>
                  ))}
                </ul>
              </motion.nav>

              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4, duration: 0.5, ease: EASE }}
                className="relative mt-4 space-y-2.5 border-t border-line-dark px-5 py-5 sm:px-6"
              >
                <Link to="/contact" onClick={() => setOpen(false)} className="btn btn-gold w-full">
                  Contact Us
                </Link>
                <a href={company.phones[0].href} className="btn btn-outline-light w-full">
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  {company.phones[0].label}
                </a>
                <p className="pt-1.5 text-center text-[0.68rem] leading-relaxed text-ivory/55">
                  {company.address.line1}, {company.address.line2}
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
