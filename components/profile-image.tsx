import Image from "next/image";
import portrait from "@/public/about/profile-image.webp";

export function ProfileImage({
  sizes = "(min-width:1024px) 300px, 60vw",
}: {
  sizes?: string;
}) {
  return (
    <Image
      className="profile-image"
      src={portrait}
      alt="Portrait of Jisu An"
      sizes={sizes}
      loading="eager"
    />
  );
}
