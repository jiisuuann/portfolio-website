"use client";

import Link from "next/link";
import { usePathname, useSearchParams } from "next/navigation";
import { categories, parseCategory } from "@/content/projects";
import { profile } from "@/content/profile";
import { EmailButton } from "./contact-provider";

export function Header({ fallback = false }: { fallback?: boolean }) {
  return (
    <header className="site-header site-shell">
      <Link className="wordmark" href="/" aria-label="JIISUUANN — Home">
        {profile.wordmark}
        <span className="wordmark-dot" aria-hidden="true" />
      </Link>
      {fallback ? (
        <nav className="main-nav" aria-label="Main navigation">
          <Link href="/">
            All work <sup>03</sup>
          </Link>
          <Link href="/?category=strategy">Strategy</Link>
          <Link href="/?category=product">Product</Link>
          <Link href="/?category=brand">Brand</Link>
          <Link href="/about">About</Link>
        </nav>
      ) : (
        <CategoryNavigation />
      )}
      <EmailButton />
    </header>
  );
}

function CategoryNavigation() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const selected = parseCategory(searchParams.get("category") ?? undefined);
  return (
    <nav className="main-nav" aria-label="Main navigation">
      {categories.map((category) => (
        <Link
          key={category}
          href={
            category === "All work"
              ? "/#work"
              : `/?category=${category.toLowerCase()}#work`
          }
          aria-current={
            pathname === "/" && selected === category ? "page" : undefined
          }
        >
          {category}
          {category === "All work" && <sup>03</sup>}
        </Link>
      ))}
      <Link
        href="/about"
        aria-current={pathname === "/about" ? "page" : undefined}
      >
        About
      </Link>
    </nav>
  );
}
