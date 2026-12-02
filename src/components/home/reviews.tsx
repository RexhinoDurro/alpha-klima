import type { Dictionary } from "@/i18n/dictionaries";
import { site } from "@/content/site";
import { reviews } from "@/content/reviews";
import { StarIcon } from "@/components/ui/icons";

/** Real Google reviews, quoted as written, with a link to all of them. */
export function Reviews({ dict }: { dict: Dictionary }) {
  const t = dict.reviews;
  return (
    <section id="vleresimet" aria-labelledby="reviews-title" className="section-y border-t border-line">
      <div className="page-x grid grid-cols-12 gap-x-6 gap-y-12">
        <div className="col-span-12 lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
            <h2 id="reviews-title" className="type-h2">{t.title}</h2>
            <p className="mt-6 flex items-center gap-3">
              <span className="type-h2 type-num">{site.google.rating}</span>
              <span className="flex text-accent" aria-hidden="true">
                {[0, 1, 2, 3, 4].map((i) => (
                  <StarIcon key={i} className="size-5" />
                ))}
              </span>
            </p>
            <p className="mt-2 text-muted">{t.sub}</p>
            <a href={site.google.reviewsUrl} className="btn btn-line mt-8">{t.all}</a>
          </div>
        </div>

        <ul className="col-span-12 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:col-span-7 lg:col-start-6">
          {reviews.map((r) => (
            <li key={r.name} className="flex flex-col border-t border-line pt-6">
              <span className="flex text-accent" aria-label="5/5">
                {[0, 1, 2, 3, 4].map((i) => (
                  <StarIcon key={i} className="size-4" />
                ))}
              </span>
              <blockquote lang={r.lang} className="mt-4 flex-1 text-[1.02rem] leading-relaxed">
                “{r.text}”
              </blockquote>
              <p className="type-small mt-5 text-muted">
                <span className="font-semibold text-ink">{r.name}</span>, {t.source}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
