import { Link } from "react-router-dom";
import { asset } from "@/lib/assets";
import { cn } from "@/utils/cn";

interface LogoProps {
  className?: string;
  imgClassName?: string;
  onClick?: () => void;
}

/**
 * The company's original logo (images/logo.png from mumtazco.com), shown
 * unmodified. The artwork has white lettering, so it always sits on the deep
 * burgundy plate — the same treatment in the header, menu and footer.
 */
export function Logo({ className, imgClassName, onClick }: LogoProps) {
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label="Mumtaz Company Inc. — home"
      className={cn(
        "inline-flex shrink-0 items-center rounded-[3px] bg-burgundy px-2.5 py-1.5 transition-colors duration-500",
        "shadow-[inset_0_0_0_1px_rgba(184,149,90,0.55),0_14px_28px_-22px_rgba(0,0,0,0.9)] hover:bg-burgundy-deep",
        className,
      )}
    >
      <img
        src={asset("images/logo.png")}
        alt="Mumtaz Company Inc."
        width={322}
        height={90}
        className={cn("h-8 w-auto sm:h-9", imgClassName)}
      />
    </Link>
  );
}
