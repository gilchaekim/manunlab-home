import Link from "next/link";
import { site, type Locale } from "@/lib/site";
import { t } from "@/lib/i18n";
import { webHref, webServices } from "@/lib/catalog";
import { Logo } from "./Logo";

export function Footer({ locale }: { locale: Locale }) {
  const d = t(locale);
  const link = "inline-flex min-h-11 items-center hover:text-foreground";
  return (
    <footer className="border-t border-border bg-gradient-to-b from-transparent to-highlight/70">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2">
          <Logo />
          <span>© {new Date().getFullYear()} {site.name}</span>
        </div>
        <div className="flex flex-wrap gap-x-4">
          {webServices.map((w) => (
            <a key={w.slug} href={webHref(w, locale)} className={link}>
              {w.name[locale]}
            </a>
          ))}
          <a href={`mailto:${site.contactEmail}`} className={link}>
            {d.contactTitle}
          </a>
          <Link href={`/${locale}/privacy/`} className={link}>
            {d.privacy}
          </Link>
        </div>
      </div>
    </footer>
  );
}
