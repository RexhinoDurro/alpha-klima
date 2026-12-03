"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { unitTypes } from "@/content/products";
import { SectionHead } from "@/components/ui/section-head";

/* Technical sketches in the same line language as the page frame. Ink for the building, gold for the unit and its air. */
const ROOM = <path d="M40 40V260H440M40 40H440" />;
const sketches: React.ReactNode[] = [
  // Wall-mounted
  <g key="wall">{ROOM}<rect x="56" y="70" width="150" height="34" rx="8" className="unit" /><path d="M80 116c10 40 40 70 90 86" className="air" /><path d="M120 116c14 34 46 58 98 70" className="air" /><path d="M160 116c18 26 52 44 104 52" className="air" /></g>,
  // Floor-standing
  <g key="floor">{ROOM}<rect x="56" y="196" width="132" height="64" rx="6" className="unit" /><path d="M80 184c6-40 34-74 80-92" className="air" /><path d="M120 184c10-36 40-62 92-76" className="air" /><path d="M160 184c14-28 46-48 100-56" className="air" /></g>,
  // Column
  <g key="column">{ROOM}<rect x="56" y="86" width="48" height="174" rx="8" className="unit" /><path d="M116 120h120" className="air" /><path d="M116 150h150" className="air" /><path d="M116 180h120" className="air" /></g>,
  // Cassette
  <g key="cassette">{ROOM}<rect x="180" y="40" width="120" height="16" className="unit" /><path d="M184 64c-20 30-50 52-96 66" className="air" /><path d="M296 64c20 30 50 52 96 66" className="air" /><path d="M222 64c-6 40-16 70-34 96" className="air" /><path d="M258 64c6 40 16 70 34 96" className="air" /></g>,
  // Chiller
  <g key="chiller"><path d="M60 260H420M90 260V110H330V260M90 180H330" /><rect x="120" y="70" width="180" height="40" rx="4" className="unit" /><circle cx="170" cy="90" r="12" className="unit" /><circle cx="250" cy="90" r="12" className="unit" /><path d="M300 90H360V220H330" className="air" /><path d="M360 150H330" className="air" /><rect x="110" y="140" width="60" height="18" rx="4" className="unit" /><rect x="110" y="214" width="60" height="18" rx="4" className="unit" /></g>,
  // VRF
  <g key="vrf"><path d="M60 260H420M90 260V60H330V260M90 127H330M90 194H330" /><rect x="350" y="40" width="70" height="56" rx="4" className="unit" /><circle cx="385" cy="68" r="16" className="unit" /><path d="M350 68H310V236" className="air" /><path d="M310 92H252" className="air" /><path d="M310 159H252" className="air" /><path d="M310 226H252" className="air" /><rect x="132" y="82" width="120" height="20" rx="5" className="unit" /><rect x="132" y="149" width="120" height="20" rx="5" className="unit" /><rect x="132" y="216" width="120" height="20" rx="5" className="unit" /></g>,
];

/**
 * Six systems as a tab selector: pick a type, see where it goes and how the air moves.
 * Arrow keys, Home and End move between tabs (WAI-ARIA tabs pattern, automatic activation).
 */
export function UnitTypes({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const t = dict.pages.products;
  const [active, setActive] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const u = unitTypes[active];

  const onKey = (e: KeyboardEvent) => {
    const last = unitTypes.length - 1;
    const next = e.key === "ArrowRight" ? (active === last ? 0 : active + 1) : e.key === "ArrowLeft" ? (active === 0 ? last : active - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : null;
    if (next === null) return;
    e.preventDefault();
    setActive(next);
    tabs.current[next]?.focus();
  };

  return (
    <section aria-labelledby="types-title" className="section-y border-t border-line">
      <div className="page-x">
        <SectionHead id="types-title" title={t.typesTitle} sub={t.typesSub} />

        <div className="mx-auto mt-14 max-w-[64rem]">
          <div role="tablist" aria-label={dict.types.label} onKeyDown={onKey} className="grid grid-cols-3 gap-1 rounded-[var(--radius-md)] border border-line p-1 sm:grid-cols-6">
            {unitTypes.map((x, i) => (
              <button
                key={x.name.en}
                ref={(el) => { tabs.current[i] = el; }}
                role="tab"
                id={`type-tab-${i}`}
                aria-selected={i === active}
                aria-controls="type-panel"
                tabIndex={i === active ? 0 : -1}
                onClick={() => setActive(i)}
                className="min-h-11 rounded-[calc(var(--radius-md)-4px)] px-2 text-[0.9375rem] font-medium text-muted transition-colors duration-150 hover:text-ink aria-selected:bg-ink aria-selected:text-white"
              >
                {x.name[locale]}
              </button>
            ))}
          </div>

          <div
            id="type-panel"
            role="tabpanel"
            aria-labelledby={`type-tab-${active}`}
            className="mt-4 grid overflow-hidden rounded-[var(--radius-md)] border border-ink lg:grid-cols-2"
          >
            <figure key={`s-${active}`} className="swap-in flex items-center justify-center border-b border-ink p-6 lg:border-b-0 lg:border-r">
              <svg viewBox="0 0 480 300" role="img" aria-label={`${u.name[locale]}. ${dict.types.drawing}`} className="sketch h-auto w-full max-w-[30rem]">
                <defs>
                  <marker id="arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
                    <path d="M0 0L10 5L0 10z" fill="var(--c-accent-ink)" />
                  </marker>
                </defs>
                {sketches[active]}
              </svg>
            </figure>
            <div key={`t-${active}`} className="swap-in flex flex-col justify-center p-8 text-center sm:p-12">
              <h3 className="type-h2">{u.name[locale]}</h3>
              <p className="type-lead mx-auto mt-5 max-w-[34ch] text-muted">{u.text[locale]}</p>
              <p className="mx-auto mt-8 border-t border-line pt-5">
                <span className="text-muted">{t.forLabel}: </span>
                {u.for[locale]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
