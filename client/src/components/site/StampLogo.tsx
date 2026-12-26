import { cn } from "@/lib/utils";

interface StampLogoProps {
  size?: "sm" | "lg";
  className?: string;
}

/** Photo 19, the family emblem, presented as a square stamp. */
export function StampLogo({ size = "sm", className }: StampLogoProps) {
  return (
    <span
      className={cn(
        "block border border-gold-soft bg-white p-[3px]",
        size === "lg" ? "h-36 w-36 md:h-52 md:w-52" : "h-11 w-11 md:h-12 md:w-12",
        className,
      )}
    >
      <img
        src="/photos/photo-19.webp"
        alt="Shmatov Family Fund"
        className="h-full w-full object-contain"
        width={size === "lg" ? 208 : 48}
        height={size === "lg" ? 208 : 48}
      />
    </span>
  );
}
