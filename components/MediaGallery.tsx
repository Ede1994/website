import Image from "next/image";
import type { Media } from "@/data/content";

export default function MediaGallery({ media }: { media: readonly Media[] }) {
  if (!media.length) return null;
  return (
    <section className="media-gallery" aria-label="Event photos and videos">
      {media.map((item) => (
        <figure key={item.src}>
          {item.kind === "image" ? (
            <a href={item.src} target="_blank" rel="noopener noreferrer" aria-label={`Open image: ${item.alt}`}>
              <Image src={item.src} alt={item.alt} width={item.width} height={item.height} sizes="(max-width: 768px) 100vw, 800px" />
            </a>
          ) : (
            <video controls playsInline preload="none" poster={item.poster} aria-label={item.caption}>
              <source src={item.src} />
              <track kind="captions" src={item.captions} srcLang="en" label="English" default />
              Your browser does not support video playback. <a href={item.src}>Download video</a>.
            </video>
          )}
          <figcaption>{item.caption}{item.credit && <span> · {item.credit}</span>}</figcaption>
        </figure>
      ))}
    </section>
  );
}
