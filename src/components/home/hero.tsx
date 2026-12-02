import type { Dictionary } from "@/i18n/dictionaries";
import { site, whatsappLink } from "@/content/site";
import { videos } from "@/content/media";
import { PhoneIcon, StarIcon, WhatsAppIcon } from "@/components/ui/icons";
import { VideoFrame } from "@/components/ui/video-frame";

/**
 * The one bold moment, the way product brands open: a cooled room playing
 * edge to edge, the promise set on it, the phone one tap away. The lead and
 * the proof follow on white.
 */
export function Hero({ dict }: { dict: Dictionary }) {
  const t = dict.hero;
  return (
    <>
      <section
        aria-labelledby="hero-title"
        className="hero-frame relative mx-[var(--frame-gap)] mt-[var(--frame-gap)] h-[min(calc(100svh-var(--header-h)-2*var(--frame-gap)),880px)] min-h-[560px] overflow-hidden rounded-[var(--radius-lg)]"
      >
        <VideoFrame
          video={videos.hero}
          label={t.videoLabel}
          pauseLabel={dict.video.pause}
          playLabel={dict.video.play}
          priority
          className="absolute inset-0"
        />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/25 to-ink/5" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 pb-[calc(var(--tabbar-h)+0.75rem)] text-bg sm:pb-10 md:pb-14">
          <div className="page-x">
            <h1 id="hero-title" className="hero-rise type-h1 max-w-[17ch] max-sm:text-[2.125rem] max-sm:leading-[1]">
              {t.title}
            </h1>
            <div className="hero-rise-2 pointer-events-auto mt-8 hidden gap-3 sm:flex">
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

      <section aria-label={t.rating} className="pt-10 pb-4 md:pt-14">
        <div className="page-x grid grid-cols-12 gap-x-6 gap-y-6">
          <p className="type-lead col-span-12 max-w-[46ch] lg:col-span-7">{t.sub}</p>
          <ul className="col-span-12 grid gap-3 self-end lg:col-span-4 lg:col-start-9">
            <li>
              <a href={site.google.reviewsUrl} className="inline-flex items-center gap-2 font-semibold hover:underline">
                <span className="flex text-accent" aria-hidden="true">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <StarIcon key={i} className="size-4" />
                  ))}
                </span>
                {t.rating}
              </a>
            </li>
            {t.proof.map((p) => (
              <li key={p} className="border-t border-line pt-3 text-muted">{p}</li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
