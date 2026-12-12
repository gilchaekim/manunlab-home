export const locales = ["ko", "en"] as const;
export type Locale = (typeof locales)[number];

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export const site = {
  name: "Manun Lab",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://manunlab.com").replace(/\/$/, ""),
  adsenseClient: process.env.NEXT_PUBLIC_ADSENSE_CLIENT ?? "", // 예: ca-pub-1234567890123456
  contactEmail: "contact@manunlab.com",
};

export const ogLocales: Record<Locale, string> = { ko: "ko_KR", en: "en_US" };
