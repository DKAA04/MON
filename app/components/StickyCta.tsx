"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

/**
 * A small pill that follows the visitor down the page with the one action
 * that matters most. It appears once the opening screen has scrolled away
 * and steps aside near the end of the page, where the closing calls to
 * action and the footer take over. Not shown on the events pages, which are
 * where it leads. It also hides while an element marked data-cta-twin (the
 * hero's own button) is on screen, so the same action is never shown twice.
 */
export function StickyCta() {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);
  const hidden = pathname.startsWith("/events");

  useEffect(() => {
    if (hidden) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      const vh = window.innerHeight;
      const nearEnd = y + vh > document.documentElement.scrollHeight - 600;
      // Stay out of the way while a page's own "find your next experience" button is on screen.
      const ownButton = Array.from(document.querySelectorAll<HTMLElement>("[data-cta-twin]")).some((el) => {
        if (!el.offsetParent) return false;
        const box = el.getBoundingClientRect();
        return box.bottom > 0 && box.top < vh;
      });
      setVisible(y > vh * 0.6 && !nearEnd && !ownButton);
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, [hidden, pathname]);

  if (hidden) return null;
  return (
    <Link className={`sticky-cta${visible ? " is-visible" : ""}`} href="/events" tabIndex={visible ? undefined : -1} aria-hidden={visible ? undefined : true}>
      <span>Find your next experience</span>
      <span aria-hidden="true">→</span>
    </Link>
  );
}
