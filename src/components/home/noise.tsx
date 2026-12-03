import type { Dictionary } from "@/i18n/dictionaries";
import { SectionHead } from "@/components/ui/section-head";

const MAX = 70;
const LINE = "17rem";
const pct = (v: number) => `${(v / MAX) * 100}%`;

/**
 * A decibel ruler. Desktop: one horizontal scale, product readings flagged above the line,
 * everyday sounds below. Phone: the same values as a sorted list with proportional bars.
 */
export function Noise({ dict }: { dict: Dictionary }) {
  const t = dict.noise;
  const all = [...t.marks.map((m) => ({ ...m, kind: "unit" as const })), ...t.refs.map((r) => ({ ...r, kind: "ref" as const }))].sort((a, b) => a.value - b.value);
  return (
    <section aria-labelledby="noise-title" className="section-y border-t border-line">
      <div className="page-x">
        <SectionHead id="noise-title" title={t.title} sub={t.sub} />

        {/* Desktop ruler */}
        <figure data-stagger className="relative mx-auto mt-16 hidden h-[29rem] max-w-[72rem] lg:block" aria-hidden="true">
          {t.marks.map((m, i) => (
            <div key={m.value} className="absolute flex items-start" style={{ left: pct(m.value), top: `calc(${LINE} - ${i === 1 ? "12rem" : "6rem"})`, height: i === 1 ? "12rem" : "6rem" }}>
              <span className="h-full w-px bg-accent-ink" />
              <span className="-mt-1 pl-3">
                <span className="type-num block text-[2rem] leading-none font-semibold text-accent-ink [font-stretch:110%]">{m.value}</span>
                <span className="mt-1 block w-[11rem] text-[0.9375rem] leading-snug">{m.label}</span>
              </span>
            </div>
          ))}
          <div className="absolute inset-x-0 h-px bg-ink" style={{ top: LINE }} />
          {Array.from({ length: MAX / 10 + 1 }, (_, i) => i * 10).map((v) => (
            <span key={v} className="type-small type-num absolute -translate-x-1/2 pt-2 text-muted" style={{ left: pct(v), top: LINE }}>
              <span className="absolute -top-1 left-1/2 h-2 w-px bg-ink" />
              {v}
            </span>
          ))}
          {t.refs.map((r, i) => (
            <div key={r.value} className="absolute flex items-end" style={{ left: pct(r.value), top: LINE, height: i % 2 ? "8.5rem" : "5rem" }}>
              <span className="h-full w-px bg-line" />
              <span className="pl-3">
                <span className="type-num block text-xl leading-none font-medium text-muted">{r.value}</span>
                <span className="mt-1 block w-[9rem] text-[0.9375rem] leading-snug text-muted">{r.label}</span>
              </span>
            </div>
          ))}
        </figure>

        {/* Readable list for every screen; the visual ruler above is hidden from assistive tech */}
        <ol data-stagger className="mx-auto mt-12 max-w-[40rem] lg:sr-only">
          {all.map((x) => (
            <li key={`${x.kind}-${x.value}`} className="border-t border-line py-4">
              <div className="flex items-baseline gap-4">
                <span className={`type-num w-12 shrink-0 text-2xl font-semibold ${x.kind === "unit" ? "text-accent-ink" : "text-muted"}`}>{x.value}</span>
                <span className={x.kind === "unit" ? "" : "text-muted"}>{x.label}</span>
              </div>
              <span className={`grow-x mt-3 block h-1.5 rounded-full ${x.kind === "unit" ? "bg-accent" : "bg-line"}`} style={{ width: pct(x.value) }} aria-hidden="true" />
            </li>
          ))}
        </ol>

        <p className="type-small mx-auto mt-8 max-w-[60ch] text-center text-muted">
          {t.unit}. {t.source}
        </p>
      </div>
    </section>
  );
}
