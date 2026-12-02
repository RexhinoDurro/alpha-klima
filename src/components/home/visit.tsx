import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";
import { site } from "@/content/site";
import { PhoneIcon, PinIcon } from "@/components/ui/icons";

/** The real shop front, edge to edge, with the address and the way there. */
export function Visit({ dict }: { dict: Dictionary }) {
  const t = dict.visit;
  return (
    <section aria-labelledby="visit-title" className="relative mx-[var(--frame-gap)] my-[var(--frame-gap)] min-h-[560px] overflow-hidden rounded-[var(--radius-lg)] md:min-h-[640px]">
      <Image src="/photos/shop-front-dusk.webp" alt={dict.gallery.photos[0].alt} fill sizes="100vw" className="object-cover object-[50%_60%]" />
      <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-r from-ink/85 via-ink/45 to-ink/0" />
      <div className="relative flex min-h-[560px] items-end pb-12 text-bg md:min-h-[640px] md:pb-16">
        <div className="page-x">
          <h2 id="visit-title" className="type-h2 max-w-[14ch]">{t.title}</h2>
          <p className="type-lead mt-5 max-w-[40ch] text-bg/85">{t.sub}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href={site.google.mapsUrl} className="btn btn-gold">
              <PinIcon className="size-5" />
              {dict.cta.directions}
            </a>
            <a href={site.contact.phoneHref} className="btn btn-on-media">
              <PhoneIcon className="size-5" />
              {dict.cta.call}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
