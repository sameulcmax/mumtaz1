interface IconProps {
  className?: string;
}

/** Brand marks drawn as simple inline SVG (Lucide does not ship brand icons). */
export function FacebookIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M13.5 21v-7h2.35l.45-3H13.5V9.2c0-.9.3-1.5 1.6-1.5h1.3V5.03c-.35-.05-1.35-.13-2.3-.13-2.3 0-3.8 1.35-3.8 3.85V11H8v3h2.3v7z" />
    </svg>
  );
}

export function LinkedinIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M4.98 3.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.06c.53-1 1.83-2.05 3.77-2.05C20 8.65 21 10.8 21 14.1V21h-4v-6.2c0-1.6-.6-2.7-2-2.7-1.1 0-1.8.75-2.1 1.5-.1.27-.13.64-.13 1V21H9z" />
    </svg>
  );
}

export function XIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M17.4 3h3.1l-6.8 7.8L21.5 21h-5.3l-4.2-6-4.7 6H4.2l7.2-8.3L4 3h5.4l3.9 5.6zM16 19.2h1.6L8.3 4.7H6.6z" />
    </svg>
  );
}

export function YoutubeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={className} fill="currentColor">
      <path d="M21.6 7.2s-.2-1.4-.8-2c-.7-.8-1.6-.8-2-.9C16 4.1 12 4.1 12 4.1s-4 0-6.8.2c-.4.1-1.3.1-2 .9-.6.6-.8 2-.8 2S2 8.8 2 10.4v1.5c0 1.6.2 3.2.2 3.2s.2 1.4.8 2c.7.8 1.7.8 2.1.9 1.6.1 6.9.2 6.9.2s4 0 6.8-.2c.4-.1 1.3-.1 2-.9.6-.6.8-2 .8-2s.2-1.6.2-3.2v-1.5c0-1.6-.2-3.2-.2-3.2zM10 14.6V8.9l5.5 2.9z" />
    </svg>
  );
}

export const socialIconFor: Record<string, (props: IconProps) => React.ReactElement> = {
  facebook: FacebookIcon,
  linkedin: LinkedinIcon,
  x: XIcon,
  youtube: YoutubeIcon,
};
