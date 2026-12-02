import type { Dictionary } from "@/i18n/dictionaries";

/** Product-page style section menu that sticks under the header. Plain anchors, works without JS. */
export function LocalNav({ dict }: { dict: Dictionary }) {
  const t = dict.localNav;
  const items = [
    { href: "#sherbimet", label: t.services },
    { href: "#ln", label: t.ln },
    { href: "#markat", label: dict.nav.products },
    { href: "#dhomat", label: t.rooms },
    { href: "#garancia", label: t.warranty },
    { href: "#vleresimet", label: t.reviews },
    { href: "#oferta", label: t.contact },
  ];
  return (
    <nav aria-label={t.label} className="sticky top-[var(--header-h)] z-30 mt-10 border-y border-line bg-bg">
      <ul className="page-x rail flex gap-1 overflow-x-auto py-2.5">
        {items.map((i) => (
          <li key={i.href} className="shrink-0">
            <a href={i.href} className="block rounded-full px-4 py-2 text-[0.95rem] font-medium text-muted transition-colors hover:bg-surface-2 hover:text-ink">
              {i.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
