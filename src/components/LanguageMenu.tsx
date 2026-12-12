"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { GlobeIcon } from "lucide-react";
import { htmlLang, localeNames, locales, type Locale } from "@/lib/site";

/** JS 없이 동작하는 언어 메뉴(details/summary). 같은 경로의 다른 언어로 보낸다. */
export function LanguageMenu({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname() ?? `/${locale}/`;
  const path = pathname.replace(/^\/[a-z]{2}(-[a-z]{2})?(?=\/|$)/, "") || "/";
  return (
    <details className="group relative">
      <summary className="flex min-h-11 cursor-pointer list-none items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-muted-foreground transition-colors hover:bg-highlight hover:text-highlight-foreground [&::-webkit-details-marker]:hidden">
        <GlobeIcon className="size-[18px]" aria-hidden />
        <span className="sr-only">{label}: </span>
        <span className="hidden sm:inline">{localeNames[locale]}</span>
        <span className="uppercase sm:hidden" aria-hidden>{locale.replace("-", "‑")}</span>
        <span className="sr-only sm:hidden">{localeNames[locale]}</span>
      </summary>
      <ul className="absolute right-0 z-50 mt-1 w-52 rounded-2xl border border-border bg-card p-1.5 shadow-lg">
        {locales.map((l) => (
          <li key={l}>
            <Link
              href={`/${l}${path}`}
              hrefLang={htmlLang[l]}
              lang={htmlLang[l]}
              aria-current={l === locale ? "true" : undefined}
              className="flex min-h-11 items-center rounded-xl px-3 text-sm hover:bg-highlight hover:text-highlight-foreground aria-[current]:font-bold aria-[current]:text-primary"
            >
              {localeNames[l]}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}
