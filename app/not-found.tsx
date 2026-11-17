import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="site-shell not-found">
      <p className="eyebrow">404 / Page not found</p>
      <h1>Let’s find your way back.</h1>
      <Link className="text-link" href="/">
        View selected work <span aria-hidden="true">↗</span>
      </Link>
    </main>
  );
}
