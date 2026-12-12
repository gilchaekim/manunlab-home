import type { Locale } from "./site";

type Text = Record<Locale, string>;

export type AppEntry = {
  slug: string;
  name: Text;
  summary: Text;
  /** public/apps/<slug>.png 가 있으면 아이콘으로 쓰고, 없으면 tone 색의 글자 배지 */
  icon?: string;
  tone: "violet" | "peach" | "mint" | "sky" | "rose" | "lemon";
  /** 스토어 링크. 없으면 "준비 중" */
  playStore?: string;
  appStore?: string;
};

/** 앱 설명은 C:\work\my-business-app\docs\*-feature-spec.md 기준. 출시 상태가 바뀌면 링크만 넣는다. */
export const apps: AppEntry[] = [
  {
    slug: "calculator",
    name: { ko: "생활 계산기", en: "Life Calculator" },
    summary: {
      ko: "기본·공학 계산기, 단위 변환, 생활 계산 도구 50개를 한 앱에 모았어요. 회원가입 없이 휴대폰 안에서 계산합니다.",
      en: "A basic and scientific calculator, unit converter and 50 everyday calculators in one app. No sign-up, everything runs on your phone.",
    },
    icon: "/apps/calculator.png",
    tone: "violet",
    playStore: "https://play.google.com/store/apps/details?id=com.leokim7783.lifecalculator",
  },
  {
    slug: "manun",
    name: { ko: "만운", en: "Manwoon" },
    summary: {
      ko: "사주·타로·관상 등 31가지 운세를 한 앱에서 봅니다. 풀이는 AI 없이 정해진 규칙으로 만듭니다.",
      en: "31 kinds of fortune reading, from Saju (Four Pillars) to tarot and face reading. Readings come from fixed rules, not AI.",
    },
    icon: "/apps/manun.png",
    tone: "peach",
  },
  {
    slug: "when-was-it",
    name: { ko: "언제더라", en: "When Was It" },
    summary: {
      ko: "\u201C마지막으로 언제 했더라?\u201D 한 번 눌러 기록하면 며칠 지났는지와 다음 차례를 알려 줘요.",
      en: "\u201CWhen did I last do that?\u201D Log it with one tap and see how many days have passed and when it\u2019s due next.",
    },
    icon: "/apps/when-was-it.png",
    tone: "mint",
  },
  {
    slug: "pdf-desk",
    name: { ko: "PDF 데스크", en: "PDF Desk" },
    summary: {
      ko: "PDF를 보고, 고치고, 스캔해서 만듭니다. 처리는 모두 휴대폰 안에서 하고 원본은 그대로 둬요.",
      en: "View, edit and scan PDFs. All processing stays on your phone and your original file is never changed.",
    },
    tone: "sky",
  },
  {
    slug: "photo-box",
    name: { ko: "사진정리함", en: "Photo Box" },
    summary: {
      ko: "사진을 정리하고, 위치·날짜 같은 개인정보를 지우고, 용량을 줄여요. 사진은 밖으로 보내지 않습니다.",
      en: "Sort photos, strip location and other personal data, and shrink file sizes. Your photos never leave the phone.",
    },
    tone: "rose",
  },
  {
    slug: "diary",
    name: { ko: "다이어리", en: "Diary" },
    summary: {
      ko: "필요한 기능만 켜서 쓰는 개인 다이어리. 계정 없이 기기에만 저장합니다.",
      en: "A personal diary where you switch on only the parts you need. No account, stored on your device.",
    },
    tone: "lemon",
  },
];

export type WebEntry = { slug: string; url: string; name: Text; summary: Text; icon: "book" | "calculator" | "map" };

export const webServices: WebEntry[] = [
  {
    slug: "blog",
    url: "https://blog.manunlab.com",
    name: { ko: "블로그", en: "Blog" },
    summary: {
      ko: "앱과 웹을 만들며 겪은 개발 이야기, 실용 팁, 책 메모를 한국어와 영어로 씁니다.",
      en: "Notes from building apps and websites, practical dev tips and book notes, in Korean and English.",
    },
    icon: "book",
  },
  {
    slug: "tools",
    url: "https://tools.manunlab.com",
    name: { ko: "생활 도구", en: "Everyday Tools" },
    summary: {
      ko: "계산기와 PDF·이미지 도구를 브라우저에서 바로 씁니다. 파일은 서버로 보내지 않아요. 10개 언어.",
      en: "Calculators and PDF and image tools that run in your browser. Files are never uploaded. 10 languages.",
    },
    icon: "calculator",
  },
  {
    slug: "korea",
    url: "https://korea.manunlab.com",
    name: { ko: "Korea Days", en: "Korea Days" },
    summary: {
      ko: "한국을 여행하는 외국인을 위한 관광지·축제·지하철·한식 안내. 한국관광공사 공공데이터를 씁니다.",
      en: "Places, festivals, subway guides and Korean food for visitors to Korea, built on Korea Tourism Organization open data.",
    },
    icon: "map",
  },
];
