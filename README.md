# Manun Lab 회사 소개 사이트 (manunlab.com)

Next.js 정적 export + Tailwind 4. Cloudflare Pages에 `npm run build` → `out/`로 배포.

- 앱·웹 서비스 목록: `src/lib/catalog.ts` (스토어 링크를 넣으면 "준비 중"이 "Google Play에서 받기"로 바뀜)
- 문구: `src/lib/i18n.ts` (ko, en)
- `ads.txt`: `NEXT_PUBLIC_ADSENSE_CLIENT` 설정 시 채워지고, 하위 도메인(blog·tools·korea)을 `subdomain=`으로 알림
- 점검: `npm run lint && npm run check && npm run build && npm run a11y`
