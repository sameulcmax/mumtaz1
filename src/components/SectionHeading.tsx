import type { ReactNode } from "react";
import { cn } from "@/utils/cn";
import { Reveal } from "./Reveal";

interface SectionHeadingProps {
  eyebrow?: string;
  title: ReactNode;
  lede?: ReactNode;
  align?: "left" | "center";
  light?: boolean;
  className?: string;
  titleClassName?: string;
}

export function SectionHeading({
  eyebrow,
  title,
  lede,
  align = "left",
  light = false,
  className,
  titleClassName,
}: SectionHeadingProps) {
  return (
    <Reveal
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto max-w-3xl text-center",
        className,
      )}
    >
      {eyebrow && (
        <p className={cn("eyebrow", light && "eyebrow--light", align === "center" && "justify-center")}>
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "display-2 mt-4 text-ink",
          light && "text-ivory",
          align === "center" && "mx-auto",
          titleClassName,
        )}
      >
        {title}
      </h2>
      {lede && (
        <p className={cn("lede mt-5", light && "text-ivory/70", align === "center" && "mx-auto")}>{lede}</p>
      )}
    </Reveal>
  );
}
