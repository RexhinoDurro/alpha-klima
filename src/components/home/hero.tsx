import type { Dictionary } from "@/i18n/dictionaries";
import { site, whatsappLink } from "@/content/site";
import { videos } from "@/content/media";
import { PhoneIcon, WhatsAppIcon } from "@/components/ui/icons";
import { VideoFrame } from "@/components/ui/video-frame";
import { Nameplate } from "@/components/ui/nameplate";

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

      <Nameplate items={t.plate.items.map((it, i) => (i === 2 ? { ...it, href: site.google.reviewsUrl } : it))} label={t.plate.label} className="-mt-14 sm:-mt-20" />
    </section>
  );
}
