import Image from "next/image";
import type { Dictionary } from "@/i18n/dictionaries";
import { StarIcon } from "@/components/ui/icons";
import { SectionHead } from "@/components/ui/section-head";

/** Three reasons in three equal columns; each stands on its proof (a real photo or a real review). */
export function Why({ dict }: { dict: Dictionary }) {
  const t = dict.why;
  return (
    <section aria-labelledby="why-title" className="section-y border-t border-line">
      <div className="page-x">
        <SectionHead id="why-title" title={t.title} />
        <ul data-stagger className="mt-14 grid gap-x-6 gap-y-12 md:grid-cols-3">
          {t.items.map((item) => (
            <li key={item.title}>
              {item.proof.kind === "photo" ? (
                <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-md)] bg-surface-2">
                  <Image src={item.proof.src!} alt={item.proof.alt!} fill sizes="(min-width: 768px) 33vw, 100vw" className="object-cover" />
                </div>
              ) : (
                <figure className="flex aspect-[4/3] flex-col items-center justify-center rounded-[var(--radius-md)] border border-line px-8 text-center">
                  <span className="flex text-accent" aria-label="5/5">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <StarIcon key={i} className="size-5" />
                    ))}
                  </span>
                  <blockquote lang="sq" className="mt-5 text-[clamp(1.15rem,0.9rem+0.8vw,1.5rem)] leading-snug font-semibold [font-stretch:108%]">“{item.proof.quote}”</blockquote>
                  <figcaption className="type-small mt-4 text-muted">{item.proof.name}</figcaption>
                </figure>
              )}
              <h3 className="type-h3 mt-7 text-center">{item.title}</h3>
              <p className="mx-auto mt-3 max-w-[38ch] text-center text-muted">{item.text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
