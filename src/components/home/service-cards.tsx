import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { services } from "@/content/services";
import { SectionHead } from "@/components/ui/section-head";

/** The five services as equal cards; the second row is centered so the grid stays symmetric. */
export function ServiceCards({ locale, dict, withHeading = true }: { locale: Locale; dict: Dictionary; withHeading?: boolean }) {
  const s = dict.services;
  return (
    <section id="sherbimet" aria-labelledby={withHeading ? "services-title" : undefined} aria-label={withHeading ? undefined : s.title} className="section-y border-t border-line">
      <div className="page-x">
        {withHeading && <SectionHead id="services-title" title={s.title} sub={s.sub} />}
        <ul data-stagger className={`flex flex-wrap justify-center gap-6 ${withHeading ? "mt-14" : ""}`}>
          {services.map((svc) => (
            <li key={svc.slug} className="flex w-full sm:w-[calc(50%-0.75rem)] lg:w-[calc(33.333%-1rem)]">
              <Link href={localePath(locale, paths.service(svc.slug))} className="group flex w-full flex-col rounded-[var(--radius-md)] border border-line p-3 transition-colors hover:border-ink">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[calc(var(--radius-md)-6px)] bg-surface-2">
                  <Image src={svc.photo} alt={svc.photoAlt[locale]} fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]" />
                </div>
                <div className="flex flex-1 flex-col px-3 pt-6 pb-4">
                  <h3 className="type-h3">{svc.title[locale]}</h3>
                  <p className="mt-3 flex-1 text-muted">{svc.short[locale]}</p>
                  <span className="mt-6 font-semibold underline decoration-1 underline-offset-[6px] group-hover:decoration-2">{dict.pages.service.see}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
