"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { Spark } from "../editorial";

/**
 * Active hero: the letters of "Find your spark" lie tumbled at the bottom of
 * the screen under a large spark and fly up into place as the visitor scrolls.
 *
 * The stage is sticky inside a taller block, so scrolling drives the
 * animation before the page moves on. All motion is one CSS variable, --q
 * (1 = scattered, 0 = assembled); each letter derives its own offset, turn
 * and start time from it in CSS. Reduced motion or no JavaScript: the title
 * is simply assembled and the block is normal height.
 */

const LINES = [
  { text: "Find your", tone: "plain" },
  { text: "spark", tone: "spark" },
];

// Seeded random, so the server and the browser scatter the letters identically.
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function SparkScatter({ kicker, children }: { kicker: ReactNode; children: ReactNode }) {
  const block = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrap = block.current;
    const sticky = stage.current;
    if (!wrap || !sticky || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const box = wrap.getBoundingClientRect();
      const travel = Math.max(1, box.height - sticky.offsetHeight);
      const progress = Math.min(1, Math.max(0, -box.top / travel));
      // Fully assembled by 70% of the way; ease out so the letters settle softly.
      const t = Math.min(1, progress / 0.7);
      const eased = 1 - Math.pow(1 - t, 3);
      sticky.style.setProperty("--q", (1 - eased).toFixed(4));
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
  }, []);

  const random = seeded(7);
  const between = (a: number, b: number) => a + random() * (b - a);

  return (
    <div className="scatter-block" ref={block} data-show="active">
      <div className="scatter-stage" ref={stage}>
        <p className="kicker scatter-kicker">{kicker}</p>
        <Spark className="scatter-spark" />
        <h1 className="scatter-title">
          <span className="sr-only">Find your spark</span>
          {LINES.map((line, l) => {
            const letters = [...line.text];
            const middle = (letters.length - 1) / 2;
            return (
              <span className={`scatter-line is-${line.tone}`} key={l} aria-hidden="true">
                {letters.map((char, i) => {
                  if (char === " ") return <span className="scatter-space" key={i}> </span>;
                  // Fall towards a pile at the bottom centre, tumbled and overlapping.
                  const style = {
                    "--dx": `${((middle - i) * 0.42 + between(-0.35, 0.35)).toFixed(2)}em`,
                    "--dy": `${(l === 0 ? between(0.85, 1.15) : between(0.1, 0.35)).toFixed(2)}em`,
                    "--rot": `${between(-75, 75).toFixed(0)}deg`,
                    "--d": between(0, 0.45).toFixed(2),
                  } as React.CSSProperties;
                  return <span className="scatter-letter" style={style} key={i}>{char}</span>;
                })}
              </span>
            );
          })}
        </h1>
        {children}
      </div>
      <noscript><style>{`.scatter-stage{--q:0!important}`}</style></noscript>
    </div>
  );
}
