import Link from "next/link";
import { site } from "@/lib/site";

// 루트(/)는 브라우저 언어에 따라 /ko/ 또는 /en/ 으로 보낸다.
const redirectScript = `(function(){var l=(navigator.languages&&navigator.languages[0])||navigator.language||"";location.replace(/^ko/i.test(l)?"/ko/":"/en/")})()`;

export default function RootPage() {
  return (
    <html lang="ko">
      <head>
        <title>{site.name}</title>
        <meta name="description" content="Manun Lab: 생활에 쓰는 작은 앱과 웹 · Small apps and web tools for everyday life" />
        <link rel="canonical" href={`${site.url}/ko/`} />
        <link rel="alternate" hrefLang="ko" href={`${site.url}/ko/`} />
        <link rel="alternate" hrefLang="en" href={`${site.url}/en/`} />
        <link rel="alternate" hrefLang="x-default" href={`${site.url}/ko/`} />
        <script dangerouslySetInnerHTML={{ __html: redirectScript }} />
        <noscript>
          <meta httpEquiv="refresh" content="0; url=/ko/" />
        </noscript>
      </head>
      <body style={{ fontFamily: "sans-serif", padding: "2rem" }}>
        <Link href="/ko/">한국어</Link> · <Link href="/en/">English</Link>
      </body>
    </html>
  );
}
