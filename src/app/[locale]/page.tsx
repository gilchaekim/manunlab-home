import type { Metadata } from "next";
import { ArrowUpRightIcon, BookOpenIcon, CalculatorIcon, MailIcon, MapPinIcon } from "lucide-react";
import { isLocale, site, type Locale } from "@/lib/site";
import { t } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";
import { apps, webHref, webServices, type AppEntry } from "@/lib/catalog";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = t(locale);
  return pageMeta(locale, "/", { absolute: d.title }, d.description);
}

const webIcons = { book: BookOpenIcon, calculator: CalculatorIcon, map: MapPinIcon };

function AppCard({ app, locale }: { app: AppEntry; locale: Locale }) {
  const d = t(locale);
  return (
    <li className={`tone-${app.tone} flex flex-col rounded-3xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md`}>
      <div className="flex items-center gap-3">
        {app.icon ? (
          // 정적 export라 next/image 최적화가 없어 img를 그대로 쓴다
          // eslint-disable-next-line @next/next/no-img-element
          <img src={app.icon} alt="" width={56} height={56} className="size-14 rounded-2xl shadow-sm" />
        ) : (
          <span aria-hidden className="flex size-14 items-center justify-center rounded-2xl bg-[var(--tone-bg)] text-xl font-bold text-[var(--tone-fg)]">
            {app.name[locale].slice(0, 1)}
          </span>
        )}
        <div>
          <h3 className="text-lg font-bold">{app.name[locale]}</h3>
          {!app.playStore && (
            <span className="mt-0.5 inline-block rounded-full bg-[var(--tone-bg)] px-2.5 py-0.5 text-xs font-semibold text-[var(--tone-fg)]">{d.comingSoon}</span>
          )}
        </div>
      </div>
      <p className="mt-4 flex-1 text-[15px] leading-relaxed text-muted-foreground">{app.summary[locale]}</p>
      {app.playStore && (
        <a
          href={app.playStore}
          className="mt-5 inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full bg-[var(--tone-bg)] px-4 text-sm font-semibold text-[var(--tone-fg)] transition-opacity hover:opacity-85"
        >
          {d.googlePlay}
          <span className="sr-only"> ({app.name[locale]})</span>
          <ArrowUpRightIcon className="size-4" aria-hidden />
        </a>
      )}
    </li>
  );
}

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const d = t(locale);
  return (
    <>
      <section className="relative overflow-hidden">
        <div aria-hidden className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-[#fadccf] opacity-60 blur-3xl dark:opacity-15" />
        <div aria-hidden className="pointer-events-none absolute top-40 -left-24 size-80 rounded-full bg-[#d9d2fb] opacity-70 blur-3xl dark:opacity-15" />
        <div className="relative mx-auto max-w-6xl px-4 pt-16 pb-14 sm:pt-24 sm:pb-20">
          <p className="inline-flex rounded-full bg-highlight px-3 py-1 text-sm font-semibold text-highlight-foreground">{d.heroKicker}</p>
          <h1 className="mt-5 max-w-3xl text-4xl leading-tight font-extrabold tracking-tight sm:text-5xl">{d.heroTitle}</h1>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">{d.heroBody}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#apps" className="inline-flex min-h-12 items-center rounded-full bg-primary px-6 font-semibold text-primary-foreground shadow-md shadow-primary/25 hover:opacity-90">
              {d.heroApps}
            </a>
            <a href="#contact" className="inline-flex min-h-12 items-center rounded-full border border-border bg-card px-6 font-semibold hover:bg-highlight">
              {d.heroContact}
            </a>
          </div>
        </div>
      </section>

      <section id="apps" aria-labelledby="apps-title" className="mx-auto max-w-6xl px-4 py-12">
        <h2 id="apps-title" className="text-2xl font-bold sm:text-3xl">{d.appsTitle}</h2>
        <p className="mt-2 text-muted-foreground">{d.appsBody}</p>
        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {apps.map((app) => (
            <AppCard key={app.slug} app={app} locale={locale} />
          ))}
        </ul>
      </section>

      <section id="web" aria-labelledby="web-title" className="mx-auto max-w-6xl px-4 py-12">
        <h2 id="web-title" className="text-2xl font-bold sm:text-3xl">{d.webTitle}</h2>
        <p className="mt-2 text-muted-foreground">{d.webBody}</p>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          {webServices.map((w) => {
            const Icon = webIcons[w.icon];
            return (
              <li key={w.slug}>
                <a href={webHref(w, locale)} className="group flex h-full flex-col rounded-3xl border border-border bg-card p-5 shadow-sm transition-shadow hover:shadow-md">
                  <span className="flex items-center justify-between">
                    <span className="flex size-11 items-center justify-center rounded-2xl bg-highlight text-highlight-foreground">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <ArrowUpRightIcon className="size-5 text-muted-foreground transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
                  </span>
                  <span className="mt-4 text-lg font-bold">{w.name[locale]}</span>
                  <span className="text-sm text-muted-foreground">{w.url.replace("https://", "")}</span>
                  <span className="mt-3 text-[15px] leading-relaxed text-muted-foreground">{w.summary[locale]}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <section id="about" aria-labelledby="about-title" className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl bg-highlight p-7 text-highlight-foreground">
            <h2 id="about-title" className="text-2xl font-bold">{d.aboutTitle}</h2>
            <p className="mt-3 leading-relaxed">{d.aboutBody}</p>
          </div>
          <div id="contact" className="rounded-3xl bg-secondary p-7 text-secondary-foreground">
            <h2 className="text-2xl font-bold">{d.contactTitle}</h2>
            <p className="mt-3 leading-relaxed">{d.contactBody}</p>
            <a href={`mailto:${site.contactEmail}`} className="mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-card px-5 font-semibold text-foreground shadow-sm hover:opacity-90">
              <MailIcon className="size-4" aria-hidden />
              {site.contactEmail}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
