import type { GeoGroup } from "@/i18n";
import { cn } from "@/lib/utils";

interface GeoProps {
  groups: GeoGroup[];
  tone?: "ink" | "ivory";
  className?: string;
}

/** The full geography, grouped by region in the order given by the brief. */
export function Geo({ groups, tone = "ink", className }: GeoProps) {
  const ivory = tone === "ivory";
  return (
    <dl
      className={cn(
        "grid grid-cols-2 gap-x-6 gap-y-3 text-[12.5px] leading-relaxed sm:gap-x-10 lg:grid-cols-4",
        className,
      )}
    >
      {groups.map(group => (
        <div key={group.region} className="min-w-0">
          <dt
            className={cn(
              "label !text-[10px] !tracking-[0.2em]",
              ivory ? "text-ivory/55" : "text-stone/90",
            )}
          >
            {group.region}
          </dt>
          <dd className={cn("mt-1", ivory ? "text-ivory/85" : "text-ink/80")}>{group.places}</dd>
        </div>
      ))}
    </dl>
  );
}
