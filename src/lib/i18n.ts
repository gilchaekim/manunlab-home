import type { Locale } from "./site";

const ko = {
  title: "Manun Lab · 생활에 쓰는 작은 앱과 웹",
  description: "Manun Lab은 생활 계산기, 만운, 언제더라 같은 모바일 앱과 블로그·생활 도구·Korea Days 웹 서비스를 만드는 1인 개발 스튜디오입니다.",
  heroKicker: "1인 개발 스튜디오",
  heroTitle: "생활에 쓰는 작은 앱과 웹을 만듭니다",
  heroBody: "계산하고, 기록하고, 정리하는 일을 조금 덜 번거롭게. 대부분의 앱은 회원가입 없이 휴대폰 안에서 동작합니다.",
  heroApps: "앱 보기",
  heroContact: "문의하기",
  navApps: "앱",
  navWeb: "웹 서비스",
  navAbout: "소개",
  appsTitle: "앱",
  appsBody: "지금은 Android 앱으로 내고 있어요.",
  webTitle: "웹 서비스",
  webBody: "설치 없이 브라우저에서 쓰는 서비스입니다.",
  googlePlay: "Google Play에서 받기",
  comingSoon: "준비 중",
  open: "열기",
  aboutTitle: "Manun Lab",
  aboutBody:
    "Manun Lab은 혼자 기획하고 만드는 작은 스튜디오입니다. 쓰는 사람의 데이터는 되도록 서버로 보내지 않고 기기 안에 둡니다.",
  contactTitle: "문의",
  contactBody: "앱 오류, 제휴, 개인정보 관련 문의는 메일로 보내 주세요.",
  privacy: "개인정보처리방침",
  toggleTheme: "다크 모드 전환",
  langSwitch: "English",
  skip: "본문으로 건너뛰기",
  footerSites: "사이트",
};

const en: typeof ko = {
  title: "Manun Lab · Small apps and web tools for everyday life",
  description: "Manun Lab is a one-person studio making mobile apps such as Life Calculator, Manwoon and When Was It, plus the Blog, Everyday Tools and Korea Days websites.",
  heroKicker: "One-person studio",
  heroTitle: "Small apps and web tools for everyday life",
  heroBody: "Making calculating, logging and tidying up a little less tedious. Most of our apps work on your phone with no sign-up.",
  heroApps: "See apps",
  heroContact: "Contact",
  navApps: "Apps",
  navWeb: "Web",
  navAbout: "About",
  appsTitle: "Apps",
  appsBody: "Our apps are on Android for now.",
  webTitle: "Web services",
  webBody: "Use them right in your browser, nothing to install.",
  googlePlay: "Get it on Google Play",
  comingSoon: "Coming soon",
  open: "Open",
  aboutTitle: "Manun Lab",
  aboutBody:
    "Manun Lab is a small studio run by one developer. Wherever possible, your data stays on your device instead of our servers.",
  contactTitle: "Contact",
  contactBody: "For app issues, partnerships or privacy questions, send us an email.",
  privacy: "Privacy Policy",
  toggleTheme: "Toggle dark mode",
  langSwitch: "한국어",
  skip: "Skip to content",
  footerSites: "Sites",
};

export function t(locale: Locale) {
  return locale === "ko" ? ko : en;
}
