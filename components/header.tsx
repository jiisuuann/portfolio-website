"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { navigation } from "@/content/site";
import { profile } from "@/content/profile";
import { EmailButton } from "./contact-provider";
export function Header() {
  const pathname = usePathname();
  return (
    <header className="site-header site-shell">
      <Link className="wordmark" href="/" aria-label="JIISUUANN — Home">
        {profile.wordmark}
      </Link>
      <nav className="main-nav" aria-label="Main navigation">
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            aria-current={
              (
                item.href === "/work" || item.href === "/projects"
                  ? pathname === item.href || pathname.startsWith(`${item.href}/`)
                  : pathname === item.href
              )
                ? "page"
                : undefined
            }
          >
            {item.label}
          </Link>
        ))}
      </nav>
      <EmailButton />
    </header>
  );
}
