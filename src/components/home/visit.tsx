import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";
import { site } from "@/content/site";
import { PhoneIcon, PinIcon } from "@/components/ui/icons";

/** The real shop front, full width, with the address and directions on the axis. */
export function Visit({ dict }: { dict: Dictionary }) {
  const t = dict.visit;
  return (
    <section aria-labelledby="visit-title" className="relative mx-[var(--frame-gap)] my-[var(--frame-gap)] overflow-hidden rounded-[var(--radius-lg)]">
      <Image src="/photos/shop-front-dusk.webp" alt={dict.gallery.photos[0].alt} fill sizes="100vw" className="object-cover object-[50%_60%]" />
      <div aria-hidden="true" className="absolute inset-0 bg-ink/55" />
      <div className="on-media relative flex min-h-[560px] items-center justify-center px-5 py-20 text-center text-bg md:min-h-[620px]">
        <div className="max-w-[44rem]">
          <h2 id="visit-title" className="type-h2">{t.title}</h2>
          <p className="type-lead mx-auto mt-5 max-w-[44ch] text-bg/85">{t.sub}</p>
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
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
