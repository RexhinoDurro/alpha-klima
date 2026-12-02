import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { localePath, paths } from "@/lib/routes";
import { videos } from "@/content/media";
import { VideoFrame } from "@/components/ui/video-frame";

const clip = { cleaning: videos.cleaning, gas: videos.gas, multisplit: videos.multisplit, commercial: videos.commercial } as const;

/** What we do. Title column left (sticky), each service a row with its own picture or clip. */
export function Services({ locale, dict, showMore = true }: { locale: Locale; dict: Dictionary; showMore?: boolean }) {
  const s = dict.services;
  return (
    <section id="sherbimet" aria-labelledby="services-title" className="section-y">
      <div className="page-x grid grid-cols-12 gap-x-6 gap-y-12">
        <div className="col-span-12 lg:col-span-4">
          <div className="lg:sticky lg:top-[calc(var(--header-h)+2.5rem)]">
            <h2 id="services-title" className="type-h2">{s.title}</h2>
            <p className="type-lead mt-6 text-muted">{s.sub}</p>
            {showMore && (
              <Link href={localePath(locale, paths.services)} className="btn btn-dark mt-8">{s.more}</Link>
            )}
          </div>
        </div>

        <ul className="col-span-12 lg:col-span-7 lg:col-start-6">
          {s.items.map((item) => {
            const video = item.id in clip ? clip[item.id as keyof typeof clip] : null;
            return (
              <li key={item.id} id={item.id} className="grid gap-5 border-t border-line py-8 first:border-t-0 first:pt-0 sm:grid-cols-[minmax(0,15rem)_1fr] sm:gap-8">
                {video ? (
                  <VideoFrame video={video} label={item.alt} pauseLabel={dict.video.pause} playLabel={dict.video.play} className="aspect-[4/3] rounded-[var(--radius-sm)]" />
                ) : (
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-sm)] bg-surface-2">
                    <Image src="/photos/delivery-mitsubishi-boxes.webp" alt={item.alt} fill sizes="15rem" className="object-cover" />
                  </div>
                )}
                <div>
                  <h3 className="type-h3">{item.title}</h3>
                  <p className="mt-3 text-muted">{item.text}</p>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
