"use client";

import { useEffect, useRef } from "react";
import { Spark } from "../editorial";

/**
 * The opening strip: the MON logo, taken apart.
 *
 * When the page opens, the spark hovers large over a tumbled pile of letters,
 * like a bird over its nest, and the letters are faded: numb. As the visitor
 * scrolls, the letters lift out of the pile one after another, regain their
 * colour and settle into the logo (M ✦ N | Mind Over Numb), and the spark
 * comes down into its place between the M and the N. Then "Get your spark
 * back" appears and the page moves on.
 *
 * The stage is sticky inside a taller block, so scrolling drives the
 * animation, eased so it always flows. Everything follows one CSS variable,
 * --q (1 = taken apart, 0 = assembled). Once the logo is whole, the next
 * section slides up over the stage and the logo bends back (--b), like a
 * carousel turning to its next card. Where each piece falls is measured from the assembled logo,
 * so the pile sits in the same place on every screen. Reduced motion or no
 * JavaScript: the logo is simply assembled.
 */

const NAME = ["Mind Over", "Numb"];

// Seeded random, so the pile is the same on every visit.
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function LogoScatter() {
  const block = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = block.current;
    const sticky = stage.current;
    if (!wrap || !sticky) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      sticky.classList.add("is-ready");
      return;
    }
    const pieces = Array.from(sticky.querySelectorAll<HTMLElement>("[data-piece]"));
    let frame = 0;

    // Two motions:
    //  --q, the assembly: follows the scroll, but eased towards it every frame,
    //    so a jump of the scroll wheel plays out as one smooth movement
    //    instead of a cut from one position to the next.
    //  --b, the bend: as the next section slides up over the stage, the logo
    //    tilts back, shrinks and fades, like a card turning away on a carousel.
    const ASSEMBLE = 1.3; // viewport heights of scrolling to assemble the logo
    let target = 1;
    let current = 1;
    const read = () => {
      const vh = window.innerHeight;
      const box = wrap.getBoundingClientRect();
      const t = Math.min(1, Math.max(0, -box.top / (vh * ASSEMBLE)));
      target = Math.pow(1 - t, 3); // 1 = taken apart, 0 = assembled; eases out
      const next = wrap.closest("section")?.nextElementSibling as HTMLElement | null;
      const top = parseFloat(getComputedStyle(sticky).top) || 0;
      let bend = 0;
      if (next) bend = Math.min(1, Math.max(0, 1 - (next.getBoundingClientRect().top - top) / (vh - top)));
      sticky.style.setProperty("--b", bend.toFixed(4));
    };
    const tick = () => {
      frame = 0;
      current += (target - current) * 0.075;
      if (Math.abs(target - current) < 0.0005) current = target;
      sticky.style.setProperty("--q", current.toFixed(4));
      if (current !== target) frame = requestAnimationFrame(tick);
    };
    const update = () => {
      read();
      if (!frame) frame = requestAnimationFrame(tick);
    };

    // Measure the assembled logo, then send every piece to its place in the pile.
    const scatter = () => {
      const random = seeded(11);
      const between = (a: number, b: number) => a + random() * (b - a);
      sticky.style.setProperty("--q", "0");
      sticky.style.setProperty("--b", "0");
      const s = sticky.getBoundingClientRect();
      const floor = s.height * 0.86;
      const spread = Math.min(s.width * 0.38, 420);
      let side = -1;
      const boxes = pieces.map((el) => el.getBoundingClientRect());
      const smallest = Math.min(...boxes.map((b) => b.height));
      pieces.forEach((el, i) => {
        const r = boxes[i];
        const x = r.left - s.left + r.width / 2;
        const y = r.top - s.top + r.height / 2;
        let tx: number, ty: number, rot: number, scale = 1, delay: number;
        if (el.dataset.piece === "spark") {
          // The spark hovers high above the pile, large and turned.
          const want = Math.min(s.width * 0.3, s.height * 0.32, 260);
          scale = Math.max(1, want / r.height);
          tx = s.width / 2;
          ty = s.height * 0.3;
          rot = -30;
          delay = 0.35;
        } else if (r.height > smallest * 1.8) {
          // The big M and N fall to either side, so they don't bury the small letters.
          side = -side;
          tx = s.width / 2 + side * between(0.45, 0.8) * spread;
          ty = floor - r.height * 0.25;
          rot = side * between(55, 100);
          delay = between(0.1, 0.3);
        } else {
          tx = s.width / 2 + between(-1, 1) * spread * (0.4 + random() * 0.6);
          ty = floor - between(0, Math.min(s.height * 0.12, 90)) - r.height * 0.2;
          rot = between(-85, 85);
          delay = between(0, 0.4);
        }
        el.style.setProperty("--dx", `${(tx - x).toFixed(1)}px`);
        el.style.setProperty("--dy", `${(ty - y).toFixed(1)}px`);
        el.style.setProperty("--rot", `${rot.toFixed(0)}deg`);
        el.style.setProperty("--s", scale.toFixed(3));
        el.style.setProperty("--d", delay.toFixed(2));
      });
      read();
      if (!sticky.classList.contains("is-ready")) current = target; // start where the page is, without gliding in
      sticky.style.setProperty("--q", current.toFixed(4));
      sticky.classList.add("is-ready");
    };

    const schedule = update;
    let resizeFrame = 0;
    const onResize = () => {
      cancelAnimationFrame(resizeFrame);
      resizeFrame = requestAnimationFrame(scatter);
    };
    // Wait for the fonts, so the logo is measured in its real typeface.
    let cancelled = false;
    document.fonts.ready.then(() => { if (!cancelled) scatter(); });
    scatter();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
      cancelAnimationFrame(resizeFrame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <section className="logo-scatter" aria-label="Mind Over Numb">
      <div className="logo-scatter-block" ref={block}>
        <div className="logo-scatter-stage" ref={stage}>
          <p className="sr-only">Mind Over Numb. Get your spark back.</p>
          <div className="ls-bend">
          <div className="ls-logo" aria-hidden="true">
            <div className="ls-mark">
              <span className="ls-piece" data-piece="letter">M</span>
              <span className="ls-piece ls-spark" data-piece="spark"><Spark /></span>
              <span className="ls-piece" data-piece="letter">N</span>
            </div>
            <span className="ls-divider" />
            <div className="ls-name">
              {NAME.map((line) => (
                <span className="ls-name-line" key={line}>
                  {[...line].map((char, i) =>
                    char === " "
                      ? <span className="ls-space" key={i}> </span>
                      : <span className="ls-piece" data-piece="letter" key={i}>{char}</span>,
                  )}
                </span>
              ))}
              <span className="ls-tagline">Get your spark back</span>
            </div>
          </div>
          </div>
          <p className="ls-cue" aria-hidden="true">Scroll <span>↓</span></p>
        </div>
      </div>
      <noscript><style>{`.logo-scatter-stage .ls-logo{visibility:visible!important}`}</style></noscript>
    </section>
  );
}
