"use client";

import Image from "next/image";
import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { whatsappLink } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/icons";
import { SectionHead } from "@/components/ui/section-head";

/** Finish picker on the vertical axis: title, one wide photo, the swatches and one action. */
export function LnFinish({ dict }: { dict: Dictionary }) {
  const t = dict.ln;
  const [active, setActive] = useState(t.colors[0].id);
  const current = t.colors.find((c) => c.id === active) ?? t.colors[0];

  return (
    <section id="ln" aria-labelledby="ln-title" className="section-y border-t border-line">
      <div className="page-x">
        <SectionHead id="ln-title" title={t.title} sub={t.sub} />
        <div className="relative mx-auto mt-14 aspect-[4/3] max-w-[64rem] overflow-hidden rounded-[var(--radius-md)] bg-surface-2 sm:aspect-[16/9]">
          {t.colors.map((c) => (
            <Image
              key={c.id}
              src={c.photo}
              alt={c.alt}
              fill
              sizes="(min-width: 1024px) 64rem, 100vw"
              aria-hidden={c.id !== active}
              className={`object-cover transition-opacity duration-300 ease-out ${c.id === active ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </div>
        <fieldset className="mt-8 text-center">
          <legend className="type-label mx-auto">{t.pick}: <span className="font-normal text-muted">{current.name}</span></legend>
          <div className="mt-4 flex justify-center gap-4">
            {t.colors.map((c) => (
              <label key={c.id} className="cursor-pointer">
                <input type="radio" name="ln-finish" value={c.id} checked={active === c.id} onChange={() => setActive(c.id)} className="peer sr-only" />
                <span
                  className="block size-12 rounded-full border border-line ring-offset-2 ring-offset-bg transition-shadow duration-200 peer-checked:ring-2 peer-checked:ring-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-accent"
                  style={c.swatch ? { background: c.swatch } : { background: "linear-gradient(90deg, #8c0f2e 50%, #ecebe6 50%)" }}
                />
                <span className="sr-only">{c.name}</span>
              </label>
            ))}
          </div>
        </fieldset>
        <div className="mt-10 flex justify-center">
          <a href={whatsappLink(`${t.askText} ${current.name}.`)} className="btn btn-dark">
            <WhatsAppIcon className="size-5" />
            {t.ask}
          </a>
        </div>
      </div>
    </section>
  );
}
