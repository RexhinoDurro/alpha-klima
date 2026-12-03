import type { Dictionary } from "@/i18n/dictionaries";
import { site, whatsappLink } from "@/content/site";
import { videos } from "@/content/media";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { VideoFrame } from "@/components/ui/video-frame";

/**
 * First screen on the vertical axis. The promise is set on white, where it reads at any size,
 * the clip sits in a frame below it, and a nameplate (the rating plate every unit carries)
 * overlaps the frame's lower edge with the four facts people ask first. Nothing animates
 * except the clip, which has a pause control.
 */
export function Hero({ dict }: { dict: Dictionary }) {
  const t = dict.hero;
  return (
    <section aria-labelledby="hero-title" className="pt-10 pb-12 sm:pt-14 sm:pb-16 lg:pt-16">
      <div className="page-x text-center">
        <h1 id="hero-title" className="mx-auto max-w-[22ch] text-[clamp(2.25rem,1.2rem+3.6vw,4.75rem)] leading-[1.08] font-semibold tracking-[-0.02em] [font-stretch:112%] text-balance">
          {t.title}
        </h1>
        <p className="type-lead mx-auto mt-5 max-w-[48ch] text-muted">{t.sub}</p>
        <div className="hero-actions mt-9 hidden justify-center gap-3 sm:flex">
          <a href={site.contact.phoneHref} className="btn btn-gold">
            <PhoneIcon className="size-5" />
            {dict.cta.call}
          </a>
          <a href={whatsappLink(dict.cta.whatsappText)} className="btn btn-line">
            <WhatsAppIcon className="size-5" />
            {dict.cta.whatsapp}
          </a>
        </div>
      </div>

      <div className="hero-frame mx-[var(--frame-gap)] mt-12 sm:mt-14">
        <VideoFrame
          video={videos.hero}
          label={t.videoLabel}
          pauseLabel={dict.video.pause}
          playLabel={dict.video.play}
          priority
          controlsTop
          className="aspect-[4/3] rounded-[var(--radius-lg)] sm:aspect-[16/8] lg:aspect-[16/6]"
        />
      </div>

      {/* Nameplate */}
      <div className="hero-plate page-x relative z-10 -mt-14 sm:-mt-20">
        <div className="relative mx-auto max-w-[60rem] rounded-[var(--radius-sm)] border border-ink bg-bg shadow-float">
          {[ "top-2.5 left-2.5", "top-2.5 right-2.5", "bottom-2.5 left-2.5", "bottom-2.5 right-2.5" ].map((pos) => (
            <span key={pos} aria-hidden="true" className={`absolute ${pos} size-1.5 rounded-full border border-muted`} />
          ))}
          <h2 className="sr-only">{t.plate.label}</h2>
          <dl className="grid grid-cols-2 sm:grid-cols-4">
            {t.plate.items.map((it, i) => (
              <div
                key={it.k}
                className={`flex flex-col items-center px-4 py-6 text-center sm:py-8 ${i % 2 ? "border-l" : ""} ${i > 1 ? "border-t sm:border-t-0" : ""} ${i === 2 ? "sm:border-l" : ""} border-line`}
              >
                <dt className="type-small text-muted">{it.k}</dt>
                <dd className="type-num mt-2 text-[clamp(1.5rem,1.1rem+1.3vw,2.25rem)] leading-[1.1] font-semibold [font-stretch:110%]">{it.v}</dd>
                <dd className="type-small mt-1 text-muted">
                  {i === 2 ? (
                    <a href={site.google.reviewsUrl} className="inline-flex min-h-11 items-center underline decoration-1 underline-offset-4 hover:text-ink">{it.note}</a>
                  ) : (
                    it.note
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
