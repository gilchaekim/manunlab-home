import Link from "next/link";
export default function NotFound() {
  return (
    <html lang="ko">
      <body style={{ fontFamily: "sans-serif", padding: "2rem" }}>
        <h1>404</h1>
        <p>
          <Link href="/ko/">Manun Lab 홈</Link> · <Link href="/en/">Manun Lab home</Link>
        </p>
      </body>
    </html>
  );
}
