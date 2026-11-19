import { ProfileImage } from "./profile-image";
import { profile } from "@/content/profile";

export function ProfileIntroduction() {
  return (
      <section
        className="about-intro shared-grid"
        aria-labelledby="about-title"
      >
        <div>
          <h1 id="about-title">{profile.name}</h1>
          <div className="portrait">
            <ProfileImage />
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
        </div>
      </section>
  );
}
