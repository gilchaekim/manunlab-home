import type { Metadata } from "next";
import { isLocale, site, type Locale } from "@/lib/site";
import { t } from "@/lib/i18n";
import { pageMeta } from "@/lib/seo";

type Section = { h: string; p: React.ReactNode[] };

const ext = "font-medium text-accent underline underline-offset-2";

function content(locale: Locale): { intro: string; date: string; sections: Section[] } {
  const mail = (
    <a href={`mailto:${site.contactEmail}`} className={ext}>
      {site.contactEmail}
    </a>
  );
  if (locale === "ko")
    return {
      date: "시행일: 2026년 12월 12일",
      intro: "Manun Lab 소개 사이트(manunlab.com)는 방문자의 개인정보를 아래와 같이 처리합니다. 각 앱과 블로그·생활 도구·Korea Days는 따로 개인정보처리방침을 둡니다.",
      sections: [
        { h: "수집하는 정보", p: ["이 사이트에는 회원가입이나 입력 양식이 없고, 방문자가 직접 입력하는 개인정보를 받지 않습니다.", "사이트는 Cloudflare에서 호스팅합니다. 접속할 때 IP 주소와 브라우저 정보가 보안과 전송을 위해 Cloudflare에서 처리될 수 있습니다."] },
        {
          h: "방문 통계",
          p: [
            "Cloudflare Web Analytics: 쿠키를 쓰지 않고 페이지별 방문 수 같은 합계만 봅니다.",
            <>
              Google Analytics 4: 본 페이지, 머문 시간, 들어온 경로, 대략적인 지역, 기기와 브라우저 종류를 쿠키(<code>_ga</code>, <code>_ga_*</code>)로 수집합니다. Google 서버(국외 포함)에서 처리되고 최대 14개월 보관합니다. 원하지 않으면{" "}
              <a href="https://tools.google.com/dlpage/gaoptout" className={ext}>
                Google 애널리틱스 차단 부가기능
              </a>
              을 쓰거나 브라우저에서 쿠키를 거부하면 됩니다.
            </>,
            "유럽 경제 지역, 영국, 스위스 방문자에게는 동의 전까지 통계 쿠키를 저장하지 않습니다.",
          ],
        },
        { h: "쿠키와 저장소", p: ["통계 쿠키 외에는 쿠키를 쓰지 않습니다. 다크 모드 설정은 브라우저 저장소(localStorage)에 저장됩니다."] },
        { h: "문의", p: [<>개인정보 관련 문의는 {mail}로 보내 주세요.</>] },
        { h: "변경", p: ["이 방침이 바뀌면 이 페이지에 공지합니다."] },
      ],
    };
  return {
    date: "Effective: December 12, 2026",
    intro: "This policy covers the Manun Lab company site (manunlab.com). Each app, as well as the Blog, Everyday Tools and Korea Days, has its own privacy policy.",
    sections: [
      { h: "Information we collect", p: ["This site has no accounts or forms and does not ask you for personal information.", "The site is hosted on Cloudflare. Your IP address and browser details may be processed by Cloudflare for security and delivery."] },
      {
        h: "Visitor statistics",
        p: [
          "Cloudflare Web Analytics: cookie-free, aggregate page counts only.",
          <>
            Google Analytics 4: collects pages viewed, time on page, referrer, approximate location, and device and browser type using cookies (<code>_ga</code>, <code>_ga_*</code>). Data is processed on Google servers (including outside Korea) and kept for up to 14 months. To opt out, install the{" "}
            <a href="https://tools.google.com/dlpage/gaoptout" className={ext}>
              Google Analytics opt-out add-on
            </a>{" "}
            or block cookies in your browser.
          </>,
          "Visitors from the EEA, the UK and Switzerland get no analytics cookies until they consent.",
        ],
      },
      { h: "Cookies and storage", p: ["Apart from analytics cookies we use none. Your dark mode choice is saved in browser storage (localStorage)."] },
      { h: "Contact", p: [<>Send privacy questions to {mail}.</>] },
      { h: "Changes", p: ["We will post any changes to this policy on this page."] },
    ],
  };
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const d = t(locale);
  return pageMeta(locale, "/privacy/", d.privacy, content(locale).intro);
}

export default async function Privacy({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  const locale = raw as Locale;
  const c = content(locale);
  return (
    <article className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="text-3xl font-bold">{t(locale).privacy}</h1>
      <p className="mt-2 text-sm text-muted-foreground">{c.date}</p>
      <p className="mt-6 leading-relaxed">{c.intro}</p>
      {c.sections.map((s) => (
        <section key={s.h} className="mt-8">
          <h2 className="text-xl font-bold">{s.h}</h2>
          {s.p.map((p, i) => (
            <p key={i} className="mt-3 leading-relaxed text-muted-foreground">
              {p}
            </p>
          ))}
        </section>
      ))}
    </article>
  );
}
