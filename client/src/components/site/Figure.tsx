import type { PhotoId } from "@/i18n";
import { PHOTOS, PHOTO_NUMBERS } from "@/i18n/photos";
import { cn } from "@/lib/utils";

interface FigureProps {
  photo: PhotoId;
  /** Place, year, subject. Omitted when the brief gives no caption facts. */
  caption?: string;
  /** "flow": image keeps its own proportions; "box": image fitted inside a fixed box. */
  mode?: "flow" | "box";
  className?: string;
  frameClassName?: string;
  imgClassName?: string;
  captionClassName?: string;
  eager?: boolean;
}

/**
 * A photograph from the brief's numbered list, or a quiet numbered frame when
 * the photograph was not supplied. Another image is never substituted.
 */
export function Figure({
  photo,
  caption,
  mode = "flow",
  className,
  frameClassName,
  imgClassName,
  captionClassName,
  eager,
}: FigureProps) {
  const src = PHOTOS[photo];
  const box = mode === "box";

  return (
    <figure className={cn("flex min-w-0 flex-col", className)}>
      {src ? (
        box ? (
          <div className={cn("flex w-full items-center justify-center", frameClassName)}>
            <img
              src={src}
              alt={caption ?? ""}
              loading={eager ? "eager" : "lazy"}
              decoding="async"
              className={cn("h-full w-auto max-w-full object-contain", imgClassName)}
            />
          </div>
        ) : (
          <img
            src={src}
            alt={caption ?? ""}
            loading={eager ? "eager" : "lazy"}
            decoding="async"
            className={cn("block h-auto w-full", imgClassName)}
          />
        )
      ) : (
        <div
          role="img"
          aria-label={caption}
          className={cn(
            "quiet-frame flex items-center justify-center",
            box ? "w-full" : "aspect-[4/5] w-full",
            frameClassName,
          )}
        >
          <span className="select-none font-serif text-7xl font-light leading-none text-gold md:text-8xl">
            {PHOTO_NUMBERS[photo]}
          </span>
        </div>
      )}
      {caption ? (
        <figcaption className={cn("caption mt-3 max-w-xl", captionClassName)}>{caption}</figcaption>
      ) : null}
    </figure>
  );
}
