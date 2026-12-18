import type { Metadata } from "next";
import { ProfileIntroduction } from "@/components/profile-introduction";
import { profile } from "@/content/profile";
import { education } from "@/content/education";
import { experience } from "@/content/experience";
import { leadership } from "@/content/leadership";
import { publicResume } from "@/content/site";
import { ProfileTable } from "@/components/profile-table";
import { ContactStatus, EmailButton } from "@/components/contact-provider";
export const metadata: Metadata = {
  title: "About",
  description: profile.introduction,
};
export default function About() {
  return (
    <main id="main" className="site-shell about-page">
      <ProfileIntroduction />
      <ProfileTable title="Education" entries={education} />
      <ProfileTable title="Work Experience" entries={experience} />
      <ProfileTable title="Leadership" entries={leadership} />
      {publicResume && (
        <section className="resume-section" aria-labelledby="resume-title">
          <h2 id="resume-title">Resume</h2>
          <a
            href={publicResume.href}
            target="_blank"
            rel="noopener noreferrer"
            download
          >
            Resume
          </a>
        </section>
      )}
      <section
        id="contact"
        className="contact-section"
        aria-labelledby="contact-title"
      >
        <h2 id="contact-title">Contact</h2>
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
            >
              {item.label}
            </a>
          ))}
        </div>
      </section>
    </main>
  );
}
