import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";
import { brands } from "@/content/brands";
import { MarqueeToggle } from "./marquee-toggle";

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="flex shrink-0 items-center" aria-hidden={hidden || undefined}>
      {[...brands, ...brands].map((b, i) => (
        <li key={`${b.name}-${i}`} className="flex shrink-0 items-baseline gap-4 px-8 md:px-12">
          {b.logo ? (
            <Image src={b.logo} alt={hidden ? "" : b.name} width={180} height={48} className="h-9 w-auto md:h-11" />
          ) : (
            <span className="text-[clamp(1.75rem,1.2rem+2vw,3rem)] leading-none font-semibold tracking-[-0.02em] whitespace-nowrap [font-stretch:118%]">
              {b.name}
            </span>
          )}
          <span className="type-small whitespace-nowrap text-muted">{b.models.join(", ")}</span>
        </li>
      ))}
    </ul>
  );
}

/** Endless strip of the brands in the showroom. Pauses on hover, focus or the pause button; static for reduced motion. */
export function BrandStrip({ dict }: { dict: Dictionary }) {
  return (
    <section aria-label={dict.strip.label} className="marquee relative overflow-hidden border-y border-line py-8 md:py-10">
      <div className="marquee-track flex w-max">
        <Row />
        <Row hidden />
      </div>
      <MarqueeToggle pauseLabel={dict.nav.pauseBrands} playLabel={dict.nav.playBrands} />
    </section>
  );
}
