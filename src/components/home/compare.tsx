import type { Dictionary } from "@/i18n/dictionaries";
import { SectionHead } from "@/components/ui/section-head";

/** A real table, because this is a comparison: six rows, two columns, the inverter column carries the ink. */
export function Compare({ dict }: { dict: Dictionary }) {
  const t = dict.compare;
  return (
    <section aria-labelledby="compare-title" className="section-y border-t border-line">
      <div className="page-x">
        <SectionHead id="compare-title" title={t.title} sub={t.sub} />
        <div className="mx-auto mt-14 max-w-[64rem]">
          <table className="w-full border-collapse text-left">
            <caption className="sr-only">{t.title}</caption>
            <thead>
              <tr className="grid grid-cols-2 border-b-2 border-ink sm:table-row">
                <th scope="col" className="type-small w-[28%] py-4 pr-4 font-medium text-muted max-sm:sr-only">{t.rowHead}</th>
                <th scope="col" className="type-h3 py-4 pr-4 sm:w-[36%] sm:px-4">{t.cols[0]}</th>
                <th scope="col" className="type-h3 py-4 pl-4 text-muted sm:w-[36%]">{t.cols[1]}</th>
              </tr>
            </thead>
            <tbody data-stagger>
              {t.rows.map((r) => (
                <tr key={r.label} className="grid grid-cols-2 border-b border-line align-top sm:table-row">
                  <th scope="row" className="col-span-2 pt-5 font-medium sm:py-5 sm:pr-4">{r.label}</th>
                  <td className="py-3 pr-4 sm:px-4 sm:py-5">{r.a}</td>
                  <td className="py-3 pl-4 text-muted sm:py-5">{r.b}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
