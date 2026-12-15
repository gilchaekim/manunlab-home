import Link from "next/link";
import { htmlLang, localeNames, locales, site } from "@/lib/site";

// 루트(/)는 브라우저 언어에 맞는 언어 홈으로 보낸다. 맞는 언어가 없으면 영어.
const redirectScript = `(function(){var L=${JSON.stringify(locales)};var p=(navigator.languages&&navigator.languages.length?navigator.languages:[navigator.language||""]);for(var i=0;i<p.length;i++){var l=String(p[i]).toLowerCase();if(/^zh-(tw|hk|mo|hant)/.test(l)){location.replace("/zh-tw/");return}if(/^pt/.test(l)){location.replace("/pt-br/");return}var b=l.split("-")[0];if(L.indexOf(b)>=0&&b!=="zh"&&b!=="pt"){location.replace("/"+b+"/");return}}location.replace("/en/")})()`;

export default function RootPage() {
  return (
    <html lang="en">
      <head>
        <title>{site.name}</title>
        <meta name="description" content="Manun Lab: small apps and web tools for everyday life · 생활에 쓰는 작은 앱과 웹" />
        <link rel="canonical" href={`${site.url}/en/`} />
        {locales.map((l) => (
          <link key={l} rel="alternate" hrefLang={htmlLang[l]} href={`${site.url}/${l}/`} />
        ))}
        <link rel="alternate" hrefLang="x-default" href={`${site.url}/en/`} />
        {site.adsenseClient && <meta name="google-adsense-account" content={site.adsenseClient} />}
        {site.adsenseClient && (
          <script async src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${site.adsenseClient}`} crossOrigin="anonymous" />
        )}
        <script dangerouslySetInnerHTML={{ __html: redirectScript }} />
        <noscript>
          <meta httpEquiv="refresh" content="0; url=/en/" />
        </noscript>
      </head>
      <body style={{ fontFamily: "sans-serif", padding: "2rem", lineHeight: 2 }}>
        {locales.map((l, i) => (
          <span key={l}>
            {i > 0 && " · "}
            <Link href={`/${l}/`} hrefLang={htmlLang[l]}>
              {localeNames[l]}
            </Link>
          </span>
        ))}
      </body>
    </html>
  );
}
