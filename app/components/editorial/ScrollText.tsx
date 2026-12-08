"use client";

import { Fragment, useEffect, useRef } from "react";

/**
 * A sentence that reveals itself as you read: words start faint and turn
 * solid one by one as the paragraph scrolls up the screen. Calm only; in
 * Active, and with reduced motion or no JavaScript, it is plain text.
 *
 * Wrap key words in *asterisks* to give them the accent colour (Calm only).
 */
export function ScrollText({ text, className = "" }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>(".scroll-word"));
    let lit = -1;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // Starts when the paragraph's top reaches 85% down the screen, complete when its bottom reaches 70%.
      const start = vh * 0.85;
      const end = vh * 0.7 - box.height;
      const progress = Math.min(1, Math.max(0, (start - box.top) / (start - end)));
      const count = Math.round(progress * words.length);
      if (count === lit) return;
      words.forEach((word, i) => word.classList.toggle("is-lit", i < count));
      lit = count;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    el.classList.add("scroll-text-on");
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      el.classList.remove("scroll-text-on");
    };
  }, [text]);

  const words = text.split(/\s+/);
  return (
    <p ref={ref} className={`scroll-text ${className}`}>
      {words.map((word, i) => {
        const key = /^\*.*\*[.,;:!?]?$/.test(word);
        const clean = key ? word.replace(/\*/g, "") : word;
        return (
          <Fragment key={i}>
            <span className={`scroll-word${key ? " scroll-key" : ""}`}>{clean}</span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        );
      })}
    </p>
  );
}
