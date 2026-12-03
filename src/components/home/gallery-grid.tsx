"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ChevronIcon, CloseIcon } from "@/components/ui/icons";

type Photo = { src: string; caption: string };
type Labels = { open: string; close: string; prev: string; next: string; of: string };

/**
 * The shop's photos in an equal 3-column grid; any photo opens full size in a native modal
 * dialog (focus moves in, Escape closes, focus returns to the photo that opened it).
 * Arrow keys step through the set.
 */
export function GalleryGrid({ photos, labels }: { photos: Photo[]; labels: Labels }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLButtonElement | null>(null);
  const [index, setIndex] = useState(0);
  const step = (d: number) => setIndex((i) => (i + d + photos.length) % photos.length);

  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onClose = () => opener.current?.focus();
    el.addEventListener("close", onClose);
    return () => el.removeEventListener("close", onClose);
  }, []);

  const open = (i: number, btn: HTMLButtonElement) => {
    opener.current = btn;
    setIndex(i);
    dialog.current?.showModal();
  };
  const p = photos[index];

  return (
    <>
      <ul data-stagger className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {photos.map((ph, i) => (
          <li key={ph.src}>
            <figure>
              <button
                type="button"
                onClick={(e) => open(i, e.currentTarget)}
                aria-label={`${labels.open}: ${ph.caption}`}
                className="group relative block aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-md)] bg-surface-2"
              >
                <Image src={ph.src} alt="" fill sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw" className="object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]" />
              </button>
              <figcaption className="type-small mt-3 text-center text-muted">{ph.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        aria-label={p.caption}
        onKeyDown={(e) => {
          if (e.key === "ArrowRight") step(1);
          if (e.key === "ArrowLeft") step(-1);
        }}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="viewer"
      >
        <div className="viewer-stage pointer-events-none flex h-full flex-col items-center justify-center gap-4 p-4 sm:p-10">
          <div className="pointer-events-auto relative aspect-[4/3] max-h-[76vh] w-full max-w-[min(92vw,calc(76vh*4/3))]">
            <Image key={p.src} src={p.src} alt={p.caption} fill sizes="92vw" loading="eager" className="swap-in rounded-[var(--radius-md)] object-contain" />
          </div>
          <p className="pointer-events-auto text-center text-white">
            {p.caption} <span className="text-white/70">({index + 1} {labels.of} {photos.length})</span>
          </p>
          <div className="pointer-events-auto flex items-center gap-3">
            <button type="button" onClick={() => step(-1)} className="grid size-12 place-items-center rounded-full bg-white text-ink transition-transform duration-150 active:scale-95">
              <ChevronIcon dir="left" className="size-5" />
              <span className="sr-only">{labels.prev}</span>
            </button>
            <button type="button" onClick={() => dialog.current?.close()} className="grid size-12 place-items-center rounded-full border border-white/60 text-white transition-transform duration-150 active:scale-95" autoFocus>
              <CloseIcon className="size-5" />
              <span className="sr-only">{labels.close}</span>
            </button>
            <button type="button" onClick={() => step(1)} className="grid size-12 place-items-center rounded-full bg-white text-ink transition-transform duration-150 active:scale-95">
              <ChevronIcon className="size-5" />
              <span className="sr-only">{labels.next}</span>
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
