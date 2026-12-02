"use client";

import { useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { whatsappLink } from "@/content/site";
import { WhatsAppIcon } from "@/components/ui/icons";

const OPTIONS = [1, 2, 3, 4, 5, 6, 7] as const;

/**
 * "Split or multi?", the way manufacturers explain it: pick the number of rooms,
 * see the system drawn (indoor units on the left, one outdoor unit on the right).
 */
export function Rooms({ dict }: { dict: Dictionary }) {
  const t = dict.rooms;
  const [n, setN] = useState(3);
  const result = n === 1 ? t.single : n > 6 ? t.more : t.multi;
  const shown = Math.min(n, 6);

  return (
    <section id="dhomat" aria-labelledby="rooms-title" className="section-y border-t border-line">
      <div className="page-x grid grid-cols-12 gap-x-6 gap-y-10">
        <div className="col-span-12 lg:col-span-4">
          <h2 id="rooms-title" className="type-h2">{t.title}</h2>
          <p className="type-lead mt-6 text-muted">{t.sub}</p>
        </div>

        <div className="col-span-12 lg:col-span-7 lg:col-start-6">
          <fieldset>
            <legend className="type-label">{t.label}</legend>
            <div className="mt-4 grid grid-cols-7 gap-2">
              {OPTIONS.map((o) => (
                <label key={o} className="cursor-pointer">
                  <input type="radio" name="rooms" value={o} checked={n === o} onChange={() => setN(o)} className="peer sr-only" />
                  <span className="type-num grid h-12 place-items-center rounded-[var(--radius-sm)] border border-line text-lg font-semibold transition-colors peer-checked:border-ink peer-checked:bg-ink peer-checked:text-bg peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-accent hover:border-ink">
                    {o === 7 ? "6+" : o}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div className="mt-8 rounded-[var(--radius-md)] border border-line p-6 md:p-8">
            <svg viewBox="0 0 560 250" className="w-full" role="img" aria-label={`${shown} ${t.indoor}, 1 ${t.outdoor}`}>
              {Array.from({ length: shown }).map((_, i) => {
                const cols = shown > 3 ? 2 : 1;
                const col = cols === 2 ? i % 2 : 0;
                const row = cols === 2 ? Math.floor(i / 2) : i;
                const rows = Math.ceil(shown / cols);
                const x = 10 + col * 170;
                const y = 125 - (rows * 52) / 2 + row * 52 + 6;
                return (
                  <g key={i}>
                    <path d={`M${x + 140} ${y + 14} C ${x + 220} ${y + 14}, 330 125, 400 125`} fill="none" stroke="var(--c-line)" strokeWidth="2" />
                    <rect x={x} y={y} width="140" height="30" rx="8" fill="var(--c-bg)" stroke="var(--c-ink)" strokeWidth="1.5" />
                    <rect x={x + 14} y={y + 20} width="112" height="3" rx="1.5" fill="var(--c-ink)" />
                  </g>
                );
              })}
              <rect x="400" y="80" width="140" height="94" rx="10" fill="var(--c-bg)" stroke="var(--c-ink)" strokeWidth="1.5" />
              <circle cx="448" cy="127" r="30" fill="none" stroke="var(--c-ink)" strokeWidth="1.5" />
              <circle cx="448" cy="127" r="4" fill="var(--c-accent)" />
              <rect x="494" y="100" width="30" height="54" rx="4" fill="none" stroke="var(--c-line)" strokeWidth="1.5" />
            </svg>
            <p className="type-small mt-4 text-muted">
              {shown} {t.indoor}, 1 {t.outdoor}
            </p>
            <h3 className="type-h3 mt-6">{result.title}</h3>
            <p className="mt-2 max-w-[56ch] text-muted">{result.text.replace("{n}", String(n))}</p>
            <a href={whatsappLink(t.ctaText.replace("{n}", n > 6 ? "6+" : String(n)))} className="btn btn-dark mt-6">
              <WhatsAppIcon className="size-5" />
              {t.cta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
