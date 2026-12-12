import Link from "next/link";
import { site, type Locale } from "@/lib/site";
import { t } from "@/lib/i18n";
import { ThemeToggle } from "./ThemeToggle";
import { Logo } from "./Logo";

export function Header({ locale }: { locale: Locale }) {
  const d = t(locale);
  const other: Locale = locale === "ko" ? "en" : "ko";
  const nav = [
    { href: `/${locale}/#apps`, label: d.navApps },
    { href: `/${locale}/#web`, label: d.navWeb },
    { href: `/${locale}/#about`, label: d.navAbout },
  ];
  const link = "inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-highlight hover:text-highlight-foreground";
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-2">
        <Link href={`/${locale}/`} className="flex min-h-11 shrink-0 items-center gap-2 rounded-lg text-[17px] font-bold tracking-tight">
          <Logo />
          {site.name}
        </Link>
        <div className="flex items-center gap-0.5">
          <nav aria-label={locale === "ko" ? "주 메뉴" : "Main"} className="hidden items-center gap-0.5 sm:flex">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className={link}>
                {item.label}
              </a>
            ))}
          </nav>
          <Link href={`/${other}/`} hrefLang={other} lang={other} className={`${link} font-semibold`}>
            {d.langSwitch}
          </Link>
          <ThemeToggle label={d.toggleTheme} />
        </div>
      </div>
    </header>
  );
}
