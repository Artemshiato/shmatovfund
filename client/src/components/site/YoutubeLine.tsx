import { YOUTUBE_URL } from "@/i18n/links";
import { cn } from "@/lib/utils";

/** The only external link besides Book One: Marina Shmatova's YouTube channel. */
export function YoutubeLine({ label, className }: { label: string; className?: string }) {
  return (
    <a
      href={YOUTUBE_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={cn("text-link font-serif text-lg italic text-forest", className)}
    >
      {label}
    </a>
  );
}
