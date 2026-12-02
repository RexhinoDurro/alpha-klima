import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { services } from "@/content/services";

/**
 * The five services as cards on their own photos, each opening its page.
 * Uneven grid: the main service is the large card.
 */
export function ServiceCards({ locale, dict, withHeading = true }: { locale: Locale; dict: Dictionary; withHeading?: boolean }) {
  const s = dict.services;
  const span = ["lg:col-span-7 lg:row-span-2", "lg:col-span-5", "lg:col-span-5", "lg:col-span-6", "lg:col-span-6"];
  return (
    <section id="sherbimet" aria-labelledby={withHeading ? "services-title" : undefined} aria-label={withHeading ? undefined : s.title} className="section-y border-t border-line">
      <div className="page-x">
        {withHeading && (
          <div className="grid grid-cols-12 gap-x-6 gap-y-6">
            <h2 id="services-title" className="type-h2 col-span-12 lg:col-span-7">{s.title}</h2>
            <p className="type-lead col-span-12 text-muted lg:col-span-4 lg:col-start-9 lg:self-end">{s.sub}</p>
          </div>
        )}
        <ul className={`grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12 ${withHeading ? "mt-12" : ""}`}>
          {services.map((svc, i) => (
            <li key={svc.slug} className={`${span[i]} ${i === 0 ? "sm:col-span-2" : ""}`}>
              <Link href={localePath(locale, paths.service(svc.slug))} className="group flex h-full flex-col">
                <div className={`relative overflow-hidden rounded-[var(--radius-md)] bg-surface-2 ${i === 0 ? "aspect-[4/3] lg:aspect-auto lg:flex-1" : "aspect-[16/10]"}`}>
                  <Image
                    src={svc.photo}
                    alt={svc.photoAlt[locale]}
                    fill
                    sizes={i === 0 ? "(min-width: 1024px) 56vw, 100vw" : "(min-width: 1024px) 42vw, (min-width: 640px) 50vw, 100vw"}
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <div className="flex items-start justify-between gap-6 pt-5">
                  <div>
                    <h3 className="type-h3 group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">{svc.title[locale]}</h3>
                    <p className="mt-2 max-w-[48ch] text-muted">{svc.short[locale]}</p>
                  </div>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
