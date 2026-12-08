"use client";

import { useLightbox, type GalleryPhoto } from "./Lightbox";

export type { GalleryPhoto };

/**
 * Editorial hang of selected photographs. Each picture opens a full-screen
 * viewer. Without JavaScript the pictures still display, and each links to
 * its full-size file.
 */
export function Gallery({ photos, label }: { photos: GalleryPhoto[]; label: string }) {
  const lightbox = useLightbox(photos);

  const open = (i: number, event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    lightbox.open(i, event.currentTarget);
  };

  return (
    <>
      <ol className="wrap grid hang" aria-label={label}>
        {photos.map((photo, i) => (
          <li className="hang-work" key={photo.src} data-reveal>
            <figure>
              <a href={photo.src} onClick={(event) => open(i, event)} aria-label={`${photo.caption}. Open larger view`}>
                <img
                  src={photo.thumb}
                  srcSet={`${photo.thumb} 800w, ${photo.src} 1600w`}
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading={i < 2 ? "eager" : "lazy"}
                  decoding="async"
                />
              </a>
              <figcaption><span>{String(i + 1).padStart(2, "0")}</span>{photo.caption}</figcaption>
            </figure>
          </li>
        ))}
      </ol>
      {lightbox.element}
    </>
  );
}
