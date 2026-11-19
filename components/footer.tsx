import { profile } from "@/content/profile";
export function Footer() {
  return (
    <footer className="site-footer site-shell">
      <a href={`mailto:${profile.email}`}>{profile.email}</a>
    </footer>
  );
}
