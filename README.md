# Manun Lab 회사 소개 사이트 (manunlab.com)

Next.js 정적 export + Tailwind 4. Cloudflare Pages에 `npm run build` → `out/`로 배포.

- 앱·웹 서비스 목록: `src/lib/catalog.ts` (스토어 링크를 넣으면 "준비 중"이 "Google Play에서 받기"로 바뀜)
- 문구: `src/lib/i18n.ts` (10개 언어: ko, en, ja, es, de, pt-br, id, fr, vi, zh-tw. 간체 중국어는 넣지 않음)
- `ads.txt`: 애드센스 게시자 ID(`src/lib/site.ts`의 `adsenseClient`)로 채워지고, 하위 도메인(blog·tools·korea)을 `subdomain=`으로 알림
- 점검: `npm run lint && npm run check && npm run build && npm run a11y`

## MCP Registry 도메인 증명

`public/.well-known/mcp-registry-auth`는 공식 MCP Registry가 `com.manunlab/*` 이름(tools·korea MCP 서버)을 이 도메인 소유자가 올리는지 확인하는 공개키 파일이다. 리다이렉트 없이 200으로, 봇 차단 없이 응답해야 한다. 키를 바꾸면 이 파일도 같이 바꾼다.

## 앱 약관·처리방침 사본 (`public/policies/`)

`public/policies/manun/`은 만운 앱의 이용약관·처리방침 등을 `www.manunlab.com/policies/manun/`에서도 열리게 한 사본이다. 구글 로그인 브랜딩 확인은 처리방침이 서치 콘솔에서 소유 확인된 도메인(manunlab.com)에 있어야 해서 둔다. 원본은 `gilchaekim/app-policies`의 `manun/`이고, 원본을 고치면 이 폴더에도 같은 파일을 그대로 복사한다.
