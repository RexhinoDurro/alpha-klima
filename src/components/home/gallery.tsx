import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { realPhotos } from "@/content/media";
import { SectionHead } from "@/components/ui/section-head";
import { GalleryGrid } from "./gallery-grid";

/** The shop's own photos, all 4:3, three equal columns; each opens full size. */
export function Gallery({ locale, dict, count = 6, link = true }: { locale: Locale; dict: Dictionary; count?: number; link?: boolean }) {
  return (
    <section aria-labelledby="gallery-title" className="section-y border-t border-line">
      <div className="page-x">
        <SectionHead id="gallery-title" title={dict.rail.title} sub={dict.rail.sub} />
        <GalleryGrid photos={realPhotos.slice(0, count).map((p) => ({ src: p.src, caption: p.caption[locale] }))} labels={dict.viewer} />
        {link && (
          <div className="mt-12 flex justify-center">
            <Link href={localePath(locale, paths.about)} className="btn btn-line">{dict.nav.about}</Link>
          </div>
        )}
      </div>
    </section>
  );
}
