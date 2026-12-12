import { site } from "@/lib/site";

export const dynamic = "force-static";

/** 애드센스 승인 후 NEXT_PUBLIC_ADSENSE_CLIENT(ca-pub-…)를 설정하면 자동으로 채워진다. */
export function GET() {
  const pub = site.adsenseClient.replace(/^ca-/, "");
  const head = pub ? `google.com, ${pub}, DIRECT, f08c47fec0942fa0\n` : "# AdSense publisher ID not configured yet\n";
  // 루트 ads.txt가 하위 도메인 사이트의 ads.txt도 보라고 알려 준다 (IAB ads.txt 1.1 subdomain=)
  const body = head + ["blog", "tools", "korea"].map((s) => `subdomain=${s}.manunlab.com\n`).join("");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
