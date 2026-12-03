import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { Dictionary } from "@/i18n/dictionaries";
import { videos, type VideoKey } from "@/content/media";
import { VideoFrame } from "@/components/ui/video-frame";
import { Nameplate, type PlateItem } from "@/components/ui/nameplate";

type Crumb = { label: string; href?: string };

/**
 * Inner-page opening, one family with the home hero: a framed band of video or photo,
 * the headline set low on a dark gradient for contrast, and the nameplate overlapping
 * the band's lower edge with the facts this page answers first.
 */
export function PageHero({
  dict,
  title,
  sub,
  crumbs,
  media,
  plate,
  children,
}: {
  dict: Dictionary;
  title: string;
  sub: string;
  crumbs: Crumb[];
  media: { video?: VideoKey | null; photo?: string; alt: string; position?: string };
  plate: PlateItem[];
  children?: ReactNode;
}) {
  return (
    <section aria-labelledby="page-title" className="pb-12 sm:pb-16">
      <div className="hero-frame relative mx-[var(--frame-gap)] mt-[var(--frame-gap)] h-[clamp(560px,82svh,780px)] overflow-hidden rounded-[var(--radius-lg)] bg-ink">
        {media.video ? (
          <VideoFrame video={videos[media.video]} label={media.alt} pauseLabel={dict.video.pause} playLabel={dict.video.play} priority controlsTop className="absolute inset-0" />
        ) : media.photo ? (
          <Image src={media.photo} alt={media.alt} fill priority sizes="100vw" className="object-cover" style={{ objectPosition: media.position ?? "center" }} />
        ) : null}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgb(14_15_17/0.88)_0%,rgb(14_15_17/0.55)_45%,rgb(14_15_17/0.15)_100%)]" />

        <div className="on-media absolute inset-x-0 bottom-0 px-5 pb-24 text-center text-white sm:pb-32">
          <nav aria-label="Breadcrumb" className="type-small text-white/80">
            <ol className="flex flex-wrap items-center justify-center gap-x-1">
              {crumbs.map((c, i) => (
                <li key={c.label} className="flex items-center gap-x-1">
                  {i > 0 ? <span aria-hidden="true">/</span> : null}
                  {c.href ? (
                    <Link href={c.href} className="inline-flex min-h-11 items-center px-1 hover:text-white hover:underline">{c.label}</Link>
                  ) : (
                    <span aria-current="page" className="px-1 text-white">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
          <h1 id="page-title" className="mx-auto mt-3 max-w-[20ch] text-[clamp(2.25rem,1.1rem+4vw,5rem)] leading-[1.06] font-semibold tracking-[-0.02em] [font-stretch:112%] text-balance">
            {title}
          </h1>
          <p className="type-lead mx-auto mt-5 max-w-[52ch] text-white/85">{sub}</p>
          {children ? <div className="hero-actions mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">{children}</div> : null}
        </div>
      </div>
      <Nameplate items={plate} label={dict.hero.plate.label} className="-mt-16 sm:-mt-20" />
    </section>
  );
}
