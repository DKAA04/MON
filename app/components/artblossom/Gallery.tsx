"use client";

import { useCallback, useEffect, useRef, useState } from "react";

export type GalleryPhoto = {
  src: string;
  thumb: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

/**
 * Editorial hang of selected photographs. Each picture opens a full-screen
 * viewer (a native <dialog>: Escape closes it and focus returns to the
 * picture). Arrow keys move between photos. Without JavaScript the pictures
 * still display, and each links to its full-size file.
 */
export function Gallery({ photos, label }: { photos: GalleryPhoto[]; label: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const [index, setIndex] = useState<number | null>(null);

  const open = (i: number, event: React.MouseEvent<HTMLAnchorElement>) => {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
    event.preventDefault();
    opener.current = event.currentTarget;
    setIndex(i);
    dialog.current?.showModal();
  };
  const close = useCallback(() => dialog.current?.close(), []);
  const step = useCallback((delta: number) => {
    setIndex((current) => (current === null ? current : (current + delta + photos.length) % photos.length));
  }, [photos.length]);

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    const onClose = () => {
      setIndex(null);
      opener.current?.focus();
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") { event.preventDefault(); step(1); }
      if (event.key === "ArrowLeft") { event.preventDefault(); step(-1); }
    };
    node.addEventListener("close", onClose);
    node.addEventListener("keydown", onKey);
    return () => {
      node.removeEventListener("close", onClose);
      node.removeEventListener("keydown", onKey);
    };
  }, [step]);

  const current = index === null ? null : photos[index];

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

      <dialog
        ref={dialog}
        className="lightbox"
        aria-label="Photo viewer"
        onClick={(event) => { if (event.target === event.currentTarget) close(); }}
      >
        {current ? (
          <div className="lightbox-inner">
            <div className="lightbox-bar">
              <p className="lightbox-count" aria-live="polite">
                {String(index! + 1).padStart(2, "0")} / {String(photos.length).padStart(2, "0")}
              </p>
              <button type="button" className="lightbox-close" onClick={close} autoFocus>
                Close <span aria-hidden="true">×</span>
              </button>
            </div>
            <figure className="lightbox-figure">
              <img src={current.src} alt={current.alt} width={current.width} height={current.height} />
              <figcaption>{current.caption}</figcaption>
            </figure>
            <div className="lightbox-nav">
              <button type="button" onClick={() => step(-1)}><span aria-hidden="true">←</span> Previous</button>
              <button type="button" onClick={() => step(1)}>Next <span aria-hidden="true">→</span></button>
            </div>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
