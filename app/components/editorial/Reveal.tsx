"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Restrained scroll reveal for elements marked `data-reveal`.
 * Content is visible by default: only elements still below the fold are hidden,
 * and only when JavaScript runs and the visitor allows motion.
 */
export function RevealController() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        let order = 0;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).style.setProperty("--reveal-delay", `${Math.min(order++, 3) * 70}ms`);
          entry.target.classList.remove("reveal-pending");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 },
    );

    for (const element of document.querySelectorAll("[data-reveal]")) {
      if (element.getBoundingClientRect().top < window.innerHeight) continue;
      element.classList.add("reveal-pending");
      observer.observe(element);
    }

    const showAll = () => {
      for (const element of document.querySelectorAll(".reveal-pending")) {
        element.classList.remove("reveal-pending");
      }
    };
    window.addEventListener("beforeprint", showAll);

    return () => {
      observer.disconnect();
      window.removeEventListener("beforeprint", showAll);
      showAll();
    };
  }, [pathname]);

  return null;
}
