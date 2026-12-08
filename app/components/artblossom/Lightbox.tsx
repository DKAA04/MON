"use client";

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from "react";

export type GalleryPhoto = {
  src: string;
  thumb: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

/**
 * Full-screen photo viewer shared by the hang and the dome. A native
 * <dialog>: Escape closes it and focus returns to whatever opened it.
 * Arrow keys move between photos. Given the rectangle of the picture it was
 * opened from, the photo grows out of it.
 */
export function useLightbox(photos: GalleryPhoto[]) {
  const dialog = useRef<HTMLDialogElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const image = useRef<HTMLImageElement>(null);
  const origin = useRef<DOMRect | null>(null);
  const [index, setIndex] = useState<number | null>(null);

  const open = useCallback((i: number, from: HTMLElement | null = null, startRect: DOMRect | null = null) => {
    opener.current = from;
    origin.current = startRect;
    setIndex(i);
    dialog.current?.showModal();
  }, []);

  // Grow the photo out of the rectangle it was opened from.
  useLayoutEffect(() => {
    const from = origin.current;
    const img = image.current;
    origin.current = null;
    if (!from || !img || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const to = img.getBoundingClientRect();
    if (!to.width || !to.height) return;
    img.animate(
      [
        { transformOrigin: "0 0", transform: `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${from.width / to.width}, ${from.height / to.height})` },
        { transformOrigin: "0 0", transform: "none" },
      ],
      { duration: 520, easing: "cubic-bezier(0.22, 1, 0.36, 1)" },
    );
  }, [index]);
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

  const element = (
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
            <img
              ref={image}
              src={current.src}
              alt={current.alt}
              width={current.width}
              height={current.height}
              style={{ backgroundImage: `url(${current.thumb})` }}
            />
            <figcaption>{current.caption}</figcaption>
          </figure>
          <div className="lightbox-nav">
            <button type="button" onClick={() => step(-1)}><span aria-hidden="true">←</span> Previous</button>
            <button type="button" onClick={() => step(1)}>Next <span aria-hidden="true">→</span></button>
          </div>
        </div>
      ) : null}
    </dialog>
  );

  return { open, element };
}
