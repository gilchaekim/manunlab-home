import Link from "next/link";
import { site, type Locale } from "@/lib/site";
import { t } from "@/lib/i18n";
import { ThemeToggle } from "./ThemeToggle";
import { Logo } from "./Logo";
import { LanguageMenu } from "./LanguageMenu";

export function Header({ locale }: { locale: Locale }) {
  const d = t(locale);
  const nav = [
    { href: `/${locale}/#apps`, label: d.navApps },
    { href: `/${locale}/#web`, label: d.navWeb },
    { href: `/${locale}/#about`, label: d.navAbout },
  ];
  const link = "inline-flex min-h-11 items-center rounded-full px-3 text-sm font-medium text-muted-foreground transition-colors hover:bg-highlight hover:text-highlight-foreground";
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-2 px-4 py-2">
        <Link href={`/${locale}/`} className="flex min-h-11 shrink-0 items-center gap-2 rounded-lg text-[17px] font-bold tracking-tight">
          <Logo />
          <span className="sr-only min-[420px]:not-sr-only">{site.name}</span>
        </Link>
        <div className="flex items-center gap-0.5">
          <nav aria-label={d.mainNav} className="hidden items-center gap-0.5 md:flex">
            {nav.map((item) => (
              <a key={item.href} href={item.href} className={link}>
                {item.label}
              </a>
            ))}
          </nav>
          <LanguageMenu locale={locale} label={d.language} />
          <ThemeToggle label={d.toggleTheme} />
        </div>
      </div>
    </header>
  );
}
