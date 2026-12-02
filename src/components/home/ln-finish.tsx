"use client";

import Image from "next/image";
import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { whatsappLink } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/icons";

/** Finish picker, as on manufacturer product pages, with Alpha Klima's own showroom photos. */
export function LnFinish({ dict }: { dict: Dictionary }) {
  const t = dict.ln;
  const [active, setActive] = useState(t.colors[0].id);
  const current = t.colors.find((c) => c.id === active) ?? t.colors[0];

  return (
    <section id="ln" aria-labelledby="ln-title" className="section-y border-t border-line">
      <div className="page-x grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 lg:col-span-4">
          <h2 id="ln-title" className="type-h2">{t.title}</h2>
          <p className="type-lead mt-6 text-muted">{t.sub}</p>

          <fieldset className="mt-10">
            <legend className="type-label">{t.pick}: <span className="font-normal text-muted">{current.name}</span></legend>
            <div className="mt-4 flex gap-3">
              {t.colors.map((c) => (
                <label key={c.id} className="cursor-pointer">
                  <input
                    type="radio"
                    name="ln-finish"
                    value={c.id}
                    checked={active === c.id}
                    onChange={() => setActive(c.id)}
                    className="peer sr-only"
                  />
                  <span
                    className="block size-12 rounded-full border border-line ring-offset-2 ring-offset-bg transition-shadow peer-checked:ring-2 peer-checked:ring-ink peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-accent"
                    style={c.swatch ? { background: c.swatch } : { background: "linear-gradient(90deg, #8c0f2e 50%, #ecebe6 50%)" }}
                  />
                  <span className="sr-only">{c.name}</span>
                </label>
              ))}
            </div>
          </fieldset>

          <a href={whatsappLink(`${t.askText} ${current.name}.`)} className="btn btn-dark mt-10">
            <WhatsAppIcon className="size-5" />
            {t.ask}
          </a>
        </div>

        <div className="reveal relative col-span-12 aspect-[4/5] overflow-hidden rounded-[var(--radius-md)] bg-surface-2 sm:aspect-[4/3] lg:col-span-7 lg:col-start-6">
          {t.colors.map((c) => (
            <Image
              key={c.id}
              src={c.photo}
              alt={c.alt}
              fill
              sizes="(min-width: 1024px) 55vw, 100vw"
              aria-hidden={c.id !== active}
              className={`object-cover transition-opacity duration-500 ease-out ${c.id === active ? "opacity-100" : "opacity-0"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
