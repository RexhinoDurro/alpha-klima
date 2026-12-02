import type { Dictionary } from "@/i18n/dictionaries";
import { site, whatsappLink } from "@/content/site";
import { videos } from "@/content/media";
import { PhoneIcon, StarIcon, WhatsAppIcon } from "@/components/ui/icons";
import { VideoFrame } from "@/components/ui/video-frame";

/**
 * First screen, on the vertical axis: proof line, what we do, one sentence,
 * two actions. The video plays behind with a pause control; nothing in the
 * headline area animates (NN/g homepage guidance).
 */
export function Hero({ dict }: { dict: Dictionary }) {
  const t = dict.hero;
  return (
    <section
      aria-labelledby="hero-title"
      className="relative mx-[var(--frame-gap)] mt-[var(--frame-gap)] h-[min(calc(100svh-var(--header-h)-2*var(--frame-gap)),860px)] min-h-[560px] overflow-hidden rounded-[var(--radius-lg)]"
    >
      <VideoFrame video={videos.hero} label={t.videoLabel} pauseLabel={dict.video.pause} playLabel={dict.video.play} priority className="absolute inset-0" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-ink/50" />
      <div className="on-media pointer-events-none absolute inset-0 flex items-center justify-center px-5 pb-[var(--tabbar-h)] text-center text-bg sm:pb-0">
        <div className="mx-auto max-w-[60rem]">
          <a href={site.google.reviewsUrl} className="pointer-events-auto inline-flex items-center gap-2 text-sm font-medium text-bg/90 hover:text-bg">
            <span className="flex text-accent" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <StarIcon key={i} className="size-4" />
              ))}
            </span>
            {t.rating}
          </a>
          <h1 id="hero-title" className="mx-auto mt-6 max-w-[16ch] text-[clamp(2.25rem,1.1rem+4.2vw,4.75rem)] leading-[1.1] font-semibold tracking-[-0.045em] [font-stretch:118%] text-balance">
            {t.title}
          </h1>
          <p className="mx-auto mt-6 hidden max-w-[52ch] text-lg text-bg/85 sm:block">{t.sub}</p>
          <div className="pointer-events-auto mt-9 hidden justify-center gap-3 sm:flex">
            <a href={site.contact.phoneHref} className="btn btn-gold">
              <PhoneIcon className="size-5" />
              {dict.cta.call}
            </a>
            <a href={whatsappLink(dict.cta.whatsappText)} className="btn btn-on-media">
              <WhatsAppIcon className="size-5" />
              {dict.cta.whatsapp}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
