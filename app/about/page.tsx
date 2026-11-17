import type { Metadata } from "next";
import Image from "next/image";
import { profile } from "@/content/profile";
import { Disciplines } from "@/components/disciplines";
import { ContactStatus, EmailButton } from "@/components/contact-provider";
import { ArrowIcon } from "@/components/icons";

export const metadata: Metadata = {
  title: "About",
  description:
    "Jisu An explores the connections between people, technology, brands, and services, drawing on a background in architecture and product design.",
};

export default function About() {
  return (
    <main id="main" className="site-shell about-page">
      <section
        className="about-intro shared-grid"
        aria-labelledby="about-title"
      >
        <div>
          <p className="eyebrow">About</p>
          <h1 id="about-title">
            Jisu An<span className="title-period">.</span>
          </h1>
          <div className="portrait">
            <Image
              src="/about/jisu-an.webp"
              alt="Portrait of Jisu An"
              width={800}
              height={800}
              sizes="(min-width: 1024px) 300px, (min-width: 640px) 40vw, 60vw"
              loading="eager"
            />
          </div>
        </div>
        <div className="about-copy">
          <h2>{profile.introduction}</h2>
          <p className="about-lead">{profile.focus}</p>
          <div className="biography">
            {profile.biography.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <section
            id="contact"
            className="contact-section"
            aria-labelledby="contact-title"
          >
            <h3 id="contact-title" className="small-label">
              Contact
            </h3>
            <div className="contact-address-row">
              <a className="contact-address" href={`mailto:${profile.email}`}>
                {profile.email}
              </a>
              <EmailButton variant="contact" />
            </div>
            <ContactStatus />
            <div className="social-links">
              {profile.social.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.label} (opens in a new tab)`}
                >
                  {item.label}
                  <ArrowIcon className="size-3" />
                </a>
              ))}
            </div>
          </section>
        </div>
      </section>
      <Disciplines />
    </main>
  );
}
