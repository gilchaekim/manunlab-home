/**
 * Google Analytics 4 (gtag.js).
 * - 측정 ID는 페이지 HTML에 그대로 드러나는 공개 값이라 코드에 둔다. 비우면 GA를 아예 넣지 않는다.
 * - blog·korea·tools가 같은 ID를 쓰고, GA 보고서에서 호스트 이름으로 사이트를 나눠 본다.
 * - manunlab.com 주소에서만 동작한다(로컬 개발·미리보기 주소의 방문은 집계하지 않음).
 * - 동의 모드 v2: 유럽 경제 지역·영국·스위스는 기본 거부(쿠키 없이 익명 신호만),
 *   나머지 지역은 기본 허용. 애드센스 승인 후 동의 메시지(CMP)를 켜면 그 선택으로 바뀐다.
 * - gtag.js(약 150KB)는 페이지 load 이후에 불러와 첫 화면 표시를 늦추지 않는다.
 */
export const GA_MEASUREMENT_ID = "G-KJTCR58E0F";

// EEA(EU 27 + 아이슬란드·리히텐슈타인·노르웨이) + 영국 + 스위스
const CONSENT_REGIONS = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT", "LV",
  "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO", "GB", "CH",
];

/** <head>에 넣을 인라인 스크립트. 광고 스크립트보다 먼저 와야 동의 기본값이 광고에도 적용된다. */
export function gaInlineScript(id: string = GA_MEASUREMENT_ID): string {
  if (!/^G-[A-Z0-9]+$/.test(id)) return "";
  const regions = JSON.stringify(CONSENT_REGIONS);
  return `(function(){if(!/(^|\\.)manunlab\\.com$/.test(location.hostname))return;var w=window;w.dataLayer=w.dataLayer||[];function g(){w.dataLayer.push(arguments)}w.gtag=g;g("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"denied",region:${regions}});g("consent","default",{ad_storage:"granted",ad_user_data:"granted",ad_personalization:"granted",analytics_storage:"granted"});g("js",new Date());g("config","${id}");function l(){var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id=${id}";document.head.appendChild(s)}if(document.readyState==="complete")l();else w.addEventListener("load",l)})();`;
}
