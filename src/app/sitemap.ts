import type { MetadataRoute } from "next";
import { locales, localeTags } from "@/i18n/config";
import { paths } from "@/lib/routes";
import { serviceSlugs } from "@/content/services";
import { absoluteUrl } from "@/content/site";

const pages: { path: string; priority: number }[] = [
  { path: paths.home, priority: 1 },
  { path: paths.services, priority: 0.9 },
  ...serviceSlugs.map((slug) => ({ path: paths.service(slug), priority: 0.8 })),
  { path: paths.products, priority: 0.8 },
  { path: paths.about, priority: 0.6 },
  { path: paths.reviews, priority: 0.6 },
  { path: paths.contact, priority: 0.8 },
  { path: paths.privacy, priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap(({ path, priority }) =>
    locales.map((locale) => ({
      url: absoluteUrl(`/${locale}${path}`),
      changeFrequency: "monthly" as const,
      priority,
      alternates: {
        languages: Object.fromEntries(locales.map((code) => [localeTags[code].html, absoluteUrl(`/${code}${path}`)])),
      },
    })),
  );
}
