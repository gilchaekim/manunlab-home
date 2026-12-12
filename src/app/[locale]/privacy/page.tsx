import type { Metadata } from "next";
import { isLocale, site, type Locale } from "@/lib/site";
import { t } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

const ext = "font-medium text-accent underline underline-offset-2";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = t(locale);
  return pageMeta(locale, "/privacy/", d.privacy, d.pv.intro);
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mt-8">
      <h2 className="text-xl font-bold">{title}</h2>
      <div className="mt-3 space-y-3 leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
}

export default async function Privacy({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const d = t(locale);
  const p = d.pv;
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold">{d.privacy}</h1>
      <p className="mt-2 text-sm text-muted-foreground">{p.date}</p>
      <p className="mt-6 leading-relaxed">{p.intro}</p>
      <Section title={p.collectH}>
        {p.collect.map((c) => (
          <p key={c}>{c}</p>
        ))}
      </Section>
      <Section title={p.statsH}>
        <p>{p.cf}</p>
        <p>
          {p.gaPre}
          <a href="https://tools.google.com/dlpage/gaoptout" className={ext}>
            {p.gaLink}
          </a>
          {p.gaPost}
        </p>
        <p>{p.eea}</p>
      </Section>
      <Section title={p.cookiesH}>
        <p>{p.cookies}</p>
      </Section>
      <Section title={p.contactH}>
        <p>{p.contact}</p>
        <p>
          <a href={`mailto:${site.contactEmail}`} className={ext}>
            {site.contactEmail}
          </a>
        </p>
      </Section>
      <Section title={p.changesH}>
        <p>{p.changes}</p>
      </Section>
    </article>
  );
}
