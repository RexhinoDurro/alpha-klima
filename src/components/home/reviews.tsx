import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { site } from "@/content/site";
import { reviews, type Review } from "@/content/reviews";
import { StarIcon } from "@/components/ui/icons";
import { SectionHead } from "@/components/ui/section-head";

export function Stars({ size = "size-4" }: { size?: string }) {
  return (
    <span className="flex text-accent" aria-label="5/5">
      {[0, 1, 2, 3, 4].map((i) => (
        <StarIcon key={i} className={size} />
      ))}
    </span>
  );
}

export function ReviewCard({ r, source }: { r: Review; source: string }) {
  return (
    <li className="flex flex-col rounded-[var(--radius-md)] border border-line p-7">
      <Stars />
      <blockquote lang={r.lang} className="mt-5 flex-1 text-[1.05rem] leading-relaxed">“{r.text}”</blockquote>
      <p className="type-small mt-6 border-t border-line pt-4 text-muted">
        <span className="font-semibold text-ink">{r.name}</span>, {source}
      </p>
    </li>
  );
}

/** The rating on the axis, three equal review cards, the way to all of them. */
export function Reviews({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.reviews;
  const picked = ["Grejdi A.", "saviola B.", "Ersi P."].map((n) => reviews.find((r) => r.name === n)!).filter(Boolean);
  return (
    <section id="vleresimet" aria-labelledby="reviews-title" className="section-y border-t border-line">
      <div className="page-x">
        <SectionHead id="reviews-title" title={t.title}>
          <div className="mt-8 flex flex-col items-center">
            <span className="text-[clamp(3rem,2rem+3vw,4.5rem)] leading-none font-semibold tracking-[-0.02em] [font-stretch:118%] type-num">{site.google.rating}</span>
            <span className="mt-3"><Stars size="size-5" /></span>
            <p className="type-small mt-2 text-muted">{t.sub}</p>
          </div>
        </SectionHead>
        <ul data-stagger className="mt-14 grid gap-6 md:grid-cols-3">
          {picked.map((r) => (
            <ReviewCard key={r.name} r={r} source={t.source} />
          ))}
        </ul>
        <div className="mt-12 flex justify-center">
          <Link href={localePath(locale, paths.reviews)} className="btn btn-line">{t.more}</Link>
        </div>
      </div>
    </section>
  );
}
