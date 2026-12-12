import type { MetadataRoute } from "next";
import { htmlLang, locales, site } from "@/lib/site";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return locales.flatMap((locale) =>
    ["/", "/privacy/"].map((path) => ({
      url: `${site.url}/${locale}${path}`,
      alternates: { languages: Object.fromEntries(locales.map((l) => [htmlLang[l], `${site.url}/${l}${path}`])) },
    })),
  );
}
