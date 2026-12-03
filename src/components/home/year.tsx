import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { SectionHead } from "@/components/ui/section-head";

const TONE: Record<string, string> = { ink: "bg-ink", muted: "bg-[#85888e]", accent: "bg-accent" };

/** A twelve-month calendar strip: cooling, heating, and the cleaning windows between them. */
export function Year({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.year;
  return (
    <section aria-labelledby="year-title" className="section-y border-t border-line">
      <div className="page-x">
        <SectionHead id="year-title" title={t.title} sub={t.sub} />
        <div className="mx-auto mt-14 max-w-[64rem]">
          <div className="grid grid-cols-12 border-b border-ink pb-3 md:ml-[13rem]" aria-hidden="true">
            {t.months.map((m, i) => (
              <span key={m} className="type-small text-center text-muted">
                <span className="hidden sm:inline">{m}</span>
                <span className="sm:hidden">{t.initials[i]}</span>
              </span>
            ))}
          </div>
          <ul data-stagger>
            {t.rows.map((row) => {
              const on = (m: number) => row.months.includes(m);
              return (
                <li key={row.label} className="border-b border-line py-5 md:flex md:items-center">
                  <p className="mb-3 font-medium md:mb-0 md:w-[13rem] md:shrink-0 md:pr-4">
                    {row.label}
                    <span className="sr-only">: {row.months.map((m) => t.months[m - 1]).join(", ")}</span>
                  </p>
                  <div className="grid flex-1 grid-cols-12" aria-hidden="true">
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((m) => (
                      <span key={m} className="flex h-8 items-center">
                        {on(m) ? (
                          <span
                            className={`grow-x h-3 w-full ${TONE[row.tone]} ${!on(m - 1) ? "ml-1 rounded-l-full" : ""} ${!on(m + 1) ? "mr-1 rounded-r-full" : ""}`}
                          />
                        ) : (
                          <span className="mx-auto h-1 w-1 rounded-full bg-line" />
                        )}
                      </span>
                    ))}
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="mt-8 flex flex-col items-center gap-6 text-center">
            <p className="type-small text-muted">{t.note}</p>
            <Link href={localePath(locale, paths.service("pastrim"))} className="btn btn-line">{t.action}</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
