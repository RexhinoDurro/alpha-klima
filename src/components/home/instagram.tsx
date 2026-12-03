import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";
import { site } from "@/content/site";
import { SectionHead } from "@/components/ui/section-head";
import { InstagramIcon } from "@/components/ui/icons";

/** Three square photos (the Instagram grid shape) and one link out. */
export function Instagram({ dict }: { dict: Dictionary }) {
  const t = dict.instagram;
  const href = site.socials.find((s) => s.id === "instagram")?.href ?? "#";
  return (
    <section aria-labelledby="instagram-title" className="section-y border-t border-line">
      <div className="page-x">
        <SectionHead id="instagram-title" title={t.title} sub={t.sub} />
        <ul data-stagger className="mt-14 grid grid-cols-3 gap-3 sm:gap-6">
          {t.photos.map((p) => (
            <li key={p.src} className="relative aspect-square overflow-hidden rounded-[var(--radius-md)] bg-surface-2">
              <Image src={p.src} alt={p.alt} fill sizes="33vw" className="object-cover" />
            </li>
          ))}
        </ul>
        <div className="mt-10 flex justify-center">
          <a href={href} className="btn btn-line">
            <InstagramIcon className="size-5" />
            {t.action} {t.handle}
          </a>
        </div>
      </div>
    </section>
  );
}
