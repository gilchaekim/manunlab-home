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

/**
 * 누른 버튼·링크를 ui_click 이벤트로 보낸다(페이지 이동·이탈 흐름은 GA의 page_view로 이어 본다).
 * - click_type(link/button), click_text(버튼 글자, 숫자는 #로 가림, 40자까지), click_area(header/nav/main/aside/footer),
 *   link_path(사이트 안 링크의 경로) 또는 link_domain(바깥 링크의 도메인)만 보낸다.
 * - 이메일·파일 이름·주소처럼 보이는 글자는 비운다. 입력칸 값은 보내지 않는다.
 * - 숫자 키패드처럼 누른 순서로 입력값을 알 수 있는 곳은 data-no-track으로 뺀다.
 */
const CLICK_SCRIPT = String.raw`document.addEventListener("click",function(e){try{var t=e.target,el=t&&t.closest?t.closest("a[href],button,[role=button],summary"):null;if(!el||el.closest("[data-no-track]"))return;var x=(el.getAttribute("aria-label")||el.textContent||"").replace(/\s+/g," ").trim();x=/[@.]\w|\/\//.test(x)?"":x.replace(/\d/g,"#").slice(0,40);var p={click_type:el.tagName==="A"?"link":"button",click_text:x,click_area:el.closest("header")?"header":el.closest("footer")?"footer":el.closest("nav")?"nav":el.closest("aside")?"aside":"main"};if(el.tagName==="A"){var u=new URL(el.href,location.href);if(u.host===location.host)p.link_path=u.pathname;else p.link_domain=u.hostname}g("event","ui_click",p)}catch(_){}},true);`;

/** <head>에 넣을 인라인 스크립트. 광고 스크립트보다 먼저 와야 동의 기본값이 광고에도 적용된다. */
export function gaInlineScript(id: string = GA_MEASUREMENT_ID): string {
  if (!/^G-[A-Z0-9]+$/.test(id)) return "";
  const regions = JSON.stringify(CONSENT_REGIONS);
  return `(function(){if(!/(^|\\.)manunlab\\.com$/.test(location.hostname))return;var w=window;w.dataLayer=w.dataLayer||[];function g(){w.dataLayer.push(arguments)}w.gtag=g;g("consent","default",{ad_storage:"denied",ad_user_data:"denied",ad_personalization:"denied",analytics_storage:"denied",region:${regions}});g("consent","default",{ad_storage:"granted",ad_user_data:"granted",ad_personalization:"granted",analytics_storage:"granted"});g("js",new Date());g("config","${id}");${CLICK_SCRIPT}function l(){var s=document.createElement("script");s.async=true;s.src="https://www.googletagmanager.com/gtag/js?id=${id}";document.head.appendChild(s)}if(document.readyState==="complete")l();else w.addEventListener("load",l)})();`;
}
