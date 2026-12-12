import type { Metadata } from "next";
import { htmlLang, locales, ogLocales, site, type Locale } from "@/lib/site";

export function pageMeta(locale: Locale, path: string, title: Metadata["title"], description: string): Metadata {
  const url = `/${locale}${path}`;
  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { ...Object.fromEntries(locales.map((l) => [htmlLang[l], `/${l}${path}`])), "x-default": `/en${path}` },
    },
    openGraph: { type: "website", siteName: site.name, locale: ogLocales[locale], url, title: title as string, description },
    twitter: { card: "summary" },
    robots: { index: true, follow: true },
  };
}
