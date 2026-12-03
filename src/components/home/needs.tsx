import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { SectionHead } from "@/components/ui/section-head";

export function hrefFor(locale: Locale, key: string) {
  if (key.startsWith("service:")) return localePath(locale, paths.service(key.slice(8)));
  return localePath(locale, key === "products" ? paths.products : paths.services);
}

/** Three doors by situation, equal width, each opening the page that answers it. */
export function Needs({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.needs;
  return (
    <section aria-labelledby="needs-title" className="section-y">
      <div className="page-x">
        <SectionHead id="needs-title" title={t.title} sub={t.sub} />
        <ul data-stagger className="mt-14 grid gap-6 md:grid-cols-3">
          {t.items.map((item) => (
            <li key={item.title} className="flex">
              <Link href={hrefFor(locale, item.href)} className="group flex w-full flex-col rounded-[var(--radius-md)] border border-line p-3 transition-colors hover:border-ink">
                <div className="relative aspect-[4/3] overflow-hidden rounded-[calc(var(--radius-md)-6px)] bg-surface-2">
                  <Image src={item.photo} alt={item.alt} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]" />
                </div>
                <div className="flex flex-1 flex-col px-3 pt-6 pb-4">
                  <h3 className="type-h3">{item.title}</h3>
                  <p className="mt-3 flex-1 text-muted">{item.text}</p>
                  <span className="mt-6 font-semibold underline decoration-1 underline-offset-[6px] group-hover:decoration-2">{item.action}</span>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
