import Link from "next/link";

export default function NotFound() {
  return (
    <html lang="en">
      <body style={{ fontFamily: "sans-serif", padding: "2rem" }}>
        <h1>404</h1>
        <p>
          <Link href="/en/">Manun Lab home</Link> · <Link href="/ko/">Manun Lab 홈</Link>
        </p>
      </body>
    </html>
  );
}
