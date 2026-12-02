import type { Dictionary } from "@/i18n/dictionaries";
import { sizing } from "@/content/products";
import { site } from "@/content/site";
import { PhoneIcon } from "@/components/ui/icons";

/** Rough room-size guide, clearly marked as approximate. */
export function Sizing({ dict }: { dict: Dictionary }) {
  const t = dict.pages.products;
  return (
    <section aria-labelledby="sizing-title" className="section-y border-t border-line">
      <div className="page-x grid grid-cols-12 gap-x-6 gap-y-12">
        <div className="col-span-12 lg:col-span-4">
          <h2 id="sizing-title" className="type-h2">{t.sizingTitle}</h2>
          <p className="type-lead mt-6 text-muted">{t.sizingSub}</p>
          <a href={site.contact.phoneHref} className="btn btn-gold mt-8">
            <PhoneIcon className="size-5" />
            {dict.cta.call}
          </a>
        </div>
        <table className="col-span-12 w-full text-left lg:col-span-7 lg:col-start-6">
          <thead>
            <tr className="type-small text-muted">
              <th scope="col" className="pb-3 font-medium">{t.area}</th>
              <th scope="col" className="pb-3 font-medium">{t.power}</th>
            </tr>
          </thead>
          <tbody>
            {sizing.map((r) => (
              <tr key={r.btu} className="border-t border-line">
                <td className="type-num py-5 text-xl">{r.area}</td>
                <td className="type-num py-5 text-xl font-bold [font-stretch:110%]">{r.btu}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
