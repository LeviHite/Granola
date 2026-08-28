import Image from "next/image";
import { townPhoto } from "@/lib/photos";

export default function TownScene({ slug, className = "" }: { slug: string; className?: string }) {
  const photo = townPhoto(slug);
  return (
    <div className={`relative overflow-hidden ${className}`}>
      <Image
        src={photo.src}
        alt={photo.alt}
        fill
        priority
        sizes="(max-width: 420px) 100vw, 420px"
        className="object-cover"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/55 via-ink/10 to-transparent" />
    </div>
  );
}
