"use client";

import { useId, useState } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { whatsappLink } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/icons";

const STEPS = [9000, 12000, 18000, 24000];
const LIMITS = [20, 30, 45, 60];

/**
 * An instrument, not a card grid: slider and sun choice on one side, a large readout and the
 * WhatsApp message it writes for you on the other. Uses the same rule of thumb as the sizing table.
 */
export function Sizer({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.sizer;
  const id = useId();
  const [area, setArea] = useState(24);
  const [sunny, setSunny] = useState(false);

  const base = LIMITS.findIndex((l) => area <= l);
  const tooBig = base === -1 || (sunny && base === STEPS.length - 1);
  const step = tooBig ? -1 : Math.min(base + (sunny ? 1 : 0), STEPS.length - 1);
  const fmt = new Intl.NumberFormat(locale === "sq" ? "de-DE" : "en-GB");
  const message = t.message.replace("{area}", String(area)).replace("{sun}", sunny ? t.sunText : "");

  return (
    <section aria-labelledby={`${id}-title`} className="section-y border-t border-line">
      <div className="page-x">
        <div className="mx-auto max-w-[48rem] text-center">
          <h2 id={`${id}-title`} className="type-h2">{t.title}</h2>
          <p className="type-lead mx-auto mt-5 max-w-[56ch] text-muted">{t.sub}</p>
        </div>

        <div className="mx-auto mt-14 grid max-w-[64rem] overflow-hidden rounded-[var(--radius-lg)] border border-ink lg:grid-cols-2">
          {/* Controls */}
          <div className="flex flex-col gap-10 p-6 sm:p-10">
            <div>
              <div className="flex items-baseline justify-between gap-4">
                <label htmlFor={`${id}-area`} className="type-label">{t.areaLabel}</label>
                <output htmlFor={`${id}-area`} className="type-num text-[2rem] leading-none font-semibold [font-stretch:110%]">
                  {area} <span className="text-base font-medium text-muted">m²</span>
                </output>
              </div>
              <input
                id={`${id}-area`}
                type="range"
                min={10}
                max={80}
                step={1}
                value={area}
                onChange={(e) => setArea(Number(e.target.value))}
                aria-valuetext={`${area} m²`}
                className="mt-5 h-11 w-full cursor-pointer accent-[var(--c-ink)]"
              />
              <div className="type-small flex justify-between text-muted" aria-hidden="true">
                <span>10 m²</span>
                <span>45 m²</span>
                <span>80 m²</span>
              </div>
            </div>

            <fieldset>
              <legend className="type-label">{t.sunLabel}</legend>
              <div className="mt-4 grid grid-cols-2 rounded-full border border-line p-1">
                {t.sunOptions.map((label, i) => (
                  <label
                    key={label}
                    className="flex min-h-11 items-center justify-center rounded-full px-3 text-center text-[0.9375rem] leading-tight font-medium text-muted transition-colors duration-150 has-[:checked]:bg-ink has-[:checked]:text-white has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-accent"
                  >
                    <input type="radio" name={`${id}-sun`} className="sr-only" checked={sunny === (i === 1)} onChange={() => setSunny(i === 1)} />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>
          </div>

          {/* Readout */}
          <div className="flex flex-col border-t border-ink p-6 sm:p-10 lg:border-t-0 lg:border-l">
            <p className="type-label text-muted">{t.resultLabel}</p>
            <p className="mt-3 min-h-[1.1em] text-[clamp(2.5rem,1.6rem+3vw,4rem)] leading-[1.1] font-semibold tracking-[-0.02em] [font-stretch:110%]" aria-live="polite">
              {tooBig ? t.bigRoom : <span className="type-num">{fmt.format(STEPS[step])} BTU</span>}
            </p>
            <p className="mt-3 min-h-[3em] text-muted">{tooBig ? t.bigRoomNote : sunny ? t.bump : " "}</p>

            <div className="mt-6 flex-1">
              <p className="type-small text-muted">{t.previewLabel}</p>
              <p className="mt-2 rounded-[1.25rem] rounded-bl-[0.25rem] bg-surface-2 px-5 py-4 text-[0.9375rem] leading-relaxed">{message}</p>
            </div>
            <a href={whatsappLink(message)} className="btn btn-dark mt-8 self-start">
              <WhatsAppIcon className="size-5" />
              {t.action}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
