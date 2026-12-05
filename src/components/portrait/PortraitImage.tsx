import Image from "next/image";
import { hero } from "@/content/hero";

/**
 * The hero portrait with the Director's Cut / main treatment, unchanged:
 * full colour, `saturate(.92) contrast(1.04) brightness(1.04)` only, face-lift + amber floor glow
 * (screen), film grain (overlay). Styles in src/styles/portrait.css. The parent sizes and clips it.
 */
export function PortraitImage({ sizes, className = "" }: { sizes: string; className?: string }) {
  return (
    <div className={`pt ${className}`}>
      <Image
        className="pt-photo"
        src={hero.portrait.webp}
        width={hero.portrait.width}
        height={hero.portrait.height}
        alt={hero.portrait.alt}
        sizes={sizes}
        preload
      />
      <div className="pt-glow" aria-hidden="true" />
      <div className="pt-grain" aria-hidden="true" />
    </div>
  );
}
