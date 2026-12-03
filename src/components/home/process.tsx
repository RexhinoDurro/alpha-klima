import type { Dictionary } from "@/i18n/dictionaries";
import { whatsappLink } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/icons";
import { SectionHead } from "@/components/ui/section-head";

/** Four steps in four equal columns on one line: a real sequence, so they are numbered. */
export function Process({ dict }: { dict: Dictionary }) {
  const t = dict.process;
  return (
    <section aria-labelledby="process-title" className="section-y border-t border-line">
      <div className="page-x">
        <SectionHead id="process-title" title={t.title} sub={t.sub} />
        <ol data-stagger className="relative mt-16 grid gap-y-12 md:grid-cols-4 md:gap-x-6">
          <span aria-hidden="true" className="grow-x absolute top-[1.375rem] right-[12.5%] left-[12.5%] hidden h-px bg-ink md:block" />
          {t.steps.map((step, i) => (
            <li key={step.title} className="relative text-center">
              <span className="type-num mx-auto grid size-11 place-items-center rounded-full border border-ink bg-bg text-lg font-semibold">{i + 1}</span>
              <h3 className="mt-6 text-xl font-semibold [font-stretch:110%]">{step.title}</h3>
              <p className="mx-auto mt-3 max-w-[30ch] text-muted">{step.text}</p>
            </li>
          ))}
        </ol>
        <div className="mt-14 flex justify-center">
          <a href={whatsappLink(dict.cta.whatsappText)} className="btn btn-dark">
            <WhatsAppIcon className="size-5" />
            {dict.cta.whatsapp}
          </a>
        </div>
      </div>
    </section>
  );
}
