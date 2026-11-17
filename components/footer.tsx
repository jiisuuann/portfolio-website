import Link from "next/link";
import { profile } from "@/content/profile";
import { ArrowIcon } from "./icons";
import { CustomCursor } from "./custom-cursor";

export function Footer() {
  return (
    <footer className="site-footer site-shell">
      <div className="footer-top">
        <Link href="/about#contact" className="footer-contact">
          Let’s connect.
          <ArrowIcon className="size-6" />
        </Link>
        <a className="footer-email" href={`mailto:${profile.email}`}>
          {profile.email}
        </a>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Jisu An</span>
        <span className="footer-note">Research, strategy & design</span>
        <CustomCursor />
      </div>
    </footer>
  );
}
