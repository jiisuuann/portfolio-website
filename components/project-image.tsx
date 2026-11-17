import Image from "next/image";
import assets from "@/content/assets.json";
import type { ProjectImage as ProjectImageData } from "@/content/projects";

export function ProjectImage({
  slug,
  image,
  priority = false,
}: {
  slug: string;
  image: ProjectImageData;
  priority?: boolean;
}) {
  const src = `/projects/${slug}/${image.name}.webp`;
  const asset = assets.find((item) => item.path === src);
  if (!asset) throw new Error(`Missing published image: ${src}`);
  return (
    <figure className={`case-image case-image--${image.name}`}>
      <div className="case-image-frame">
        <Image
          src={src}
          alt={image.alt}
          width={asset.width}
          height={asset.height}
          sizes="(min-width: 1600px) 1504px, 94vw"
          loading={priority ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : "auto"}
        />
      </div>
      <figcaption>{image.caption}</figcaption>
    </figure>
  );
}
