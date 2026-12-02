import type { Dictionary } from "@/i18n/dictionaries";

/**
 * Four facts set very large: the page's one moment of exaggerated scale.
 * Hierarchy comes from size alone (weight stays 600); hairlines divide the columns.
 */
export function Facts({ dict }: { dict: Dictionary }) {
  const t = dict.facts;
  return (
    <section aria-labelledby="facts-title" className="section-y-sm border-y border-line">
      <h2 id="facts-title" className="sr-only">{t.title}</h2>
      <ul className="page-x grid grid-cols-2 lg:grid-cols-4">
        {t.items.map((f, i) => (
          <li
            key={f.label}
            className={`flex flex-col items-center px-4 py-8 text-center ${i % 2 ? "border-l border-line" : ""} ${i > 1 ? "border-t border-line lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}
          >
            <p className="type-num flex items-baseline gap-1.5">
              <span className="text-[clamp(3.5rem,2rem+5vw,7rem)] leading-[1.05] font-semibold tracking-[-0.02em] [font-stretch:112%]">{f.value}</span>
              {f.unit ? <span className="text-[clamp(1rem,0.8rem+0.6vw,1.375rem)] font-medium text-accent-ink">{f.unit}</span> : null}
            </p>
            <p className="mt-3 max-w-[18ch] text-muted">{f.label}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
