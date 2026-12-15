export const locales = ["ko", "en", "ja", "es", "de", "pt-br", "id", "fr", "vi", "zh-tw"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export const site = {
  name: "Manun Lab",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://manunlab.com").replace(/\/$/, ""),
  // 애드센스 게시자 ID (공개 값, 페이지 HTML에 그대로 나감). 환경변수로 바꿀 수 있다.
  adsenseClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "ca-pub-3658590308750628",
  contactEmail: "contact@manunlab.com",
};

export const localeNames: Record<Locale, string> = {
  ko: "한국어",
  en: "English",
  ja: "日本語",
  es: "Español",
  de: "Deutsch",
  "pt-br": "Português (Brasil)",
  id: "Bahasa Indonesia",
  fr: "Français",
  vi: "Tiếng Việt",
  "zh-tw": "繁體中文",
};

/** html lang / hreflang 값 */
export const htmlLang: Record<Locale, string> = {
  ko: "ko", en: "en", ja: "ja", es: "es", de: "de", "pt-br": "pt-BR", id: "id", fr: "fr", vi: "vi", "zh-tw": "zh-TW",
};

export const ogLocales: Record<Locale, string> = {
  ko: "ko_KR", en: "en_US", ja: "ja_JP", es: "es_ES", de: "de_DE", "pt-br": "pt_BR", id: "id_ID", fr: "fr_FR", vi: "vi_VN", "zh-tw": "zh_TW",
};

/** 다른 사이트(blog는 ko·en만) 링크용: 그 사이트에 없는 언어면 영어로 */
export function siteLocale(target: readonly string[], locale: Locale): string {
  return target.includes(locale) ? locale : "en";
}
