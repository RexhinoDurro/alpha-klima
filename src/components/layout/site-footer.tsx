import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { site, whatsappLink } from "@/content/site";
import { Logo } from "@/components/ui/logo";
import { FacebookIcon, InstagramIcon } from "@/components/ui/icons";

export function SiteFooter({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-line">
      <div className="page-x grid gap-x-6 gap-y-10 py-16 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo tone="dark" className="h-11 w-auto" />
          <p className="mt-6 max-w-sm text-muted">{dict.footer.tagline}</p>
        </div>
        <div>
          <h2 className="type-label">{dict.contact.details}</h2>
          <ul className="mt-4 space-y-2 text-muted">
            <li><a href={site.contact.phoneHref} className="inline-flex min-h-11 items-center hover:text-ink lg:min-h-0">{site.contact.phoneDisplay}</a></li>
            <li><a href={whatsappLink(dict.cta.whatsappText)} className="inline-flex min-h-11 items-center hover:text-ink lg:min-h-0">WhatsApp</a></li>
            <li><a href={site.google.mapsUrl} className="inline-flex min-h-11 items-center hover:text-ink lg:min-h-0">{site.address.street}, {site.address.city}</a></li>
          </ul>
        </div>
        <div>
          <h2 className="type-label">{dict.contact.follow}</h2>
          <ul className="mt-4 flex gap-2">
            {site.socials.map((s) => (
              <li key={s.id}>
                <a href={s.href} aria-label={s.label} className="grid size-11 place-items-center rounded-full border border-line transition-colors hover:border-ink">
                  {s.id === "instagram" ? <InstagramIcon className="size-5" /> : <FacebookIcon className="size-5" />}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="type-label">{dict.nav.menu}</h2>
          <ul className="mt-4 space-y-2 text-muted">
            <li><Link href={localePath(locale, paths.services)} className="inline-flex min-h-11 items-center hover:text-ink lg:min-h-0">{dict.nav.services}</Link></li>
            <li><Link href={localePath(locale, paths.products)} className="inline-flex min-h-11 items-center hover:text-ink lg:min-h-0">{dict.nav.products}</Link></li>
            <li><Link href={localePath(locale, paths.about)} className="inline-flex min-h-11 items-center hover:text-ink lg:min-h-0">{dict.nav.about}</Link></li>
            <li><Link href={localePath(locale, paths.reviews)} className="inline-flex min-h-11 items-center hover:text-ink lg:min-h-0">{dict.nav.reviews}</Link></li>
            <li><Link href={localePath(locale, paths.contact)} className="inline-flex min-h-11 items-center hover:text-ink lg:min-h-0">{dict.nav.contact}</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-line">
        <div className="page-x type-small flex flex-col gap-2 py-5 text-muted sm:flex-row sm:justify-between">
          <p>© {year} {site.name}. {dict.footer.rights}{site.registration ? ` NIPT ${site.registration}` : ""}</p>
          <p className="sm:text-center">{dict.footer.note}</p>
          <Link href={localePath(locale, paths.privacy)} className="inline-flex min-h-11 items-center hover:text-ink lg:min-h-0">{dict.footer.privacy}</Link>
        </div>
      </div>
    </footer>
  );
}
