import Link from "next/link";
export default function NotFound() {
  return (
    <main id="main" className="site-shell not-found">
      <h1>404</h1>
      <Link href="/">Home</Link>
    </main>
  );
}
