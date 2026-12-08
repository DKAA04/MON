"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useLightbox, type GalleryPhoto } from "./Lightbox";

/**
 * A wall of photographs that curves all the way round the visitor, like the
 * inside of a cylinder. Photos keep their own shape, sit at different sizes
 * and depths, and float gently.
 *
 * - Drag in any direction (mouse, touch or pen): sideways turns the wall,
 *   up and down slides it. It follows the finger, glides on after release and
 *   slows down by itself. Nothing snaps or locks.
 * - Left alone, the wall turns slowly.
 * - Tap a photo: it grows from where it is into the photo viewer.
 * - Keyboard and screen readers: the wall is a focusable group. Arrow keys
 *   glide it, Enter opens the photo nearest the centre, and each time it comes
 *   to rest the photo nearest the centre is announced with its description.
 * - Reduced motion: no drift, no gliding, no floating.
 *
 * Pure CSS 3D. The stage's `perspective` (--p) is the camera distance to the
 * nearest part of the wall. The camera stands a little behind the cylinder's
 * axis, so photos at different depths move at slightly different speeds.
 * Every size is a multiple of --p, so the wall scales with the screen.
 */

const RADIUS = 0.85; // wall radius, × --p
const BEHIND = 0.15; // how far the camera stands behind the axis, × --p
const ROWS = 4;
const ROW_GAP = 0.44; // vertical distance between rows, × --p
const FRICTION = 0.95; // per frame while gliding
const DRIFT = 0.0006; // idle turn, radians per frame
const IDLE_MS = 2500; // pause after the visitor lets go before drifting again

type Item = {
  photo: number;
  angle: number; // around the wall, radians
  y: number; // × --p, positive is down
  depth: number; // distance from the axis, × --p
  w: number; // × --p
  h: number; // × --p
  float: number; // floating amplitude, px
  duration: number; // floating period, s
  delay: number; // s
};

// Small seeded random generator, so the server and the browser lay the wall out identically.
function seeded(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function layout(photos: GalleryPhoto[]): Item[] {
  const random = seeded(2026);
  const between = (a: number, b: number) => a + random() * (b - a);
  // Shuffle once, so neighbours on the wall are varied.
  const order = photos.map((_, i) => i);
  for (let i = order.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [order[i], order[j]] = [order[j], order[i]];
  }
  // About one and a half photos per slot: a repeated photo is always far round the wall.
  const columns = Math.max(8, Math.round((photos.length * 1.5) / ROWS));
  const items: Item[] = [];
  for (let c = 0; c < columns; c++) {
    for (let r = 0; r < ROWS; r++) {
      const photo = photos[order[(c * ROWS + r) % photos.length]];
      const aspect = photo.width / photo.height;
      let h = between(0.24, 0.4);
      let w = h * aspect;
      if (w > 0.52) { w = 0.52; h = w / aspect; } // keep wide photos from dominating
      items.push({
        photo: order[(c * ROWS + r) % photos.length],
        // Loose, not a grid: each photo wanders within its slot and floats at its own depth.
        angle: ((c + (r % 2) * 0.5 + between(-0.35, 0.35)) / columns) * 2 * Math.PI,
        y: (r - (ROWS - 1) / 2) * ROW_GAP + between(-0.13, 0.13),
        depth: RADIUS * between(0.9, 1.4),
        w,
        h,
        float: between(6, 14),
        duration: between(6, 11),
        delay: -between(0, 11),
      });
    }
  }
  return items;
}

export function PhotoWall({ photos, label }: { photos: GalleryPhoto[]; label: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const world = useRef<HTMLDivElement>(null);
  const items = useMemo(() => layout(photos), [photos]);
  const lightbox = useLightbox(photos);
  const openPhoto = lightbox.open;
  const [announcement, setAnnouncement] = useState("");
  const [moved, setMoved] = useState(false);

  useEffect(() => {
    const root = stage.current;
    const ball = world.current;
    if (!root || !ball) return;
    const nodes = Array.from(ball.children) as HTMLElement[];
    const shown = new Array<string>(nodes.length).fill("");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let p = 600; // --p in px
    let panLimit = 0;
    let yaw = 0, pan = 0, vYaw = 0, vPan = 0;
    let drag: { id: number; x: number; y: number; moved: number } | null = null;
    let lastTouch = -Infinity;
    let keyboardMove = false;
    let announced = -1;
    let visible = false;
    let frame = 0;

    const markMoved = () => setMoved(true);

    const resize = () => {
      // Small camera distance = wide view = a strong curve at the sides.
      // On tall phone screens the height counts too, so photos are not tiny.
      p = Math.max(280, Math.min(Math.max(root.clientWidth * 0.42, root.clientHeight * 0.4), 640));
      root.style.setProperty("--p", `${p}px`);
      // The wall can slide up and down until its top or bottom row is in view.
      const wallHalf = ((ROWS - 1) / 2) * ROW_GAP * p + 0.25 * p;
      panLimit = Math.max(0, wallHalf - root.clientHeight * 0.32);
    };

    // Where an item is relative to the camera: depth in front of it, and sideways offset.
    const place = (item: Item) => {
      const a = item.angle + yaw;
      const r = item.depth * p;
      return { front: r * Math.cos(a) + BEHIND * p, side: -r * Math.sin(a) };
    };

    const render = () => {
      ball.style.transform = `translateZ(${(1 - BEHIND) * p}px) translateY(${pan}px) rotateY(${yaw}rad)`;
      for (let i = 0; i < nodes.length; i++) {
        const { front, side } = place(items[i]);
        // Hide what is behind the camera or so far to the side that it would be a sliver.
        const near = 0.25 * p;
        const ok = front > near && Math.abs(side) < front * 2.6;
        const opacity = ok ? Math.min(1, (front - near) / (0.3 * p)) : 0;
        const key = opacity.toFixed(2);
        if (key === shown[i]) continue;
        shown[i] = key;
        nodes[i].style.visibility = opacity > 0 ? "visible" : "hidden";
        nodes[i].style.opacity = key;
      }
    };

    // The photo nearest the middle of the screen (for the keyboard and screen readers).
    const centre = () => {
      let best = 0, bestScore = Infinity;
      items.forEach((item, i) => {
        const { front, side } = place(item);
        if (front <= 0) return;
        const score = (side / front) ** 2 + ((item.y * p + pan) / front) ** 2;
        if (score < bestScore) { bestScore = score; best = i; }
      });
      return best;
    };

    const tick = (now: number) => {
      frame = 0;
      if (!drag) {
        if (reduced.matches) { vYaw = vPan = 0; }
        yaw += vYaw;
        pan += vPan;
        vYaw *= FRICTION;
        vPan *= FRICTION;
        // Ease back inside the top and bottom of the wall.
        if (pan > panLimit) { pan += (panLimit - pan) * 0.12; vPan *= 0.5; }
        if (pan < -panLimit) { pan += (-panLimit - pan) * 0.12; vPan *= 0.5; }
        const gliding = Math.abs(vYaw) > 0.00005 || Math.abs(vPan) > 0.05;
        if (!gliding && keyboardMove) {
          keyboardMove = false;
          const i = centre();
          if (items[i].photo !== announced) {
            announced = items[i].photo;
            setAnnouncement(`Photo ${announced + 1} of ${photos.length}: ${photos[announced].alt}`);
          }
        }
        if (!gliding && !reduced.matches && now - lastTouch > IDLE_MS) yaw -= DRIFT;
      }
      render();
      const settled = reduced.matches && !drag && Math.abs(pan) <= panLimit + 0.5;
      if (visible && !settled) frame = requestAnimationFrame(tick);
    };
    const wake = () => { if (!frame && visible) frame = requestAnimationFrame(tick); };

    const open = (i: number) => {
      // Grow the photo out of where it is drawn now.
      openPhoto(items[i].photo, root, nodes[i].getBoundingClientRect());
      lastTouch = performance.now() + IDLE_MS;
    };

    // Which photo is under a point? Of the photos whose drawn box contains it, the nearest.
    const pick = (x: number, y: number) => {
      let best = -1, bestDistance = Infinity;
      nodes.forEach((node, i) => {
        if (node.style.visibility === "hidden") return;
        const box = node.getBoundingClientRect();
        if (x < box.left || x > box.right || y < box.top || y > box.bottom) return;
        const { front, side } = place(items[i]);
        const distance = Math.hypot(front, side);
        if (distance < bestDistance) { bestDistance = distance; best = i; }
      });
      return best;
    };

    const onDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: 0 };
      vYaw = vPan = 0;
      lastTouch = performance.now();
      root.setPointerCapture(event.pointerId);
      root.classList.add("is-dragging");
      wake();
    };
    const onMove = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return;
      const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
      drag.x = event.clientX;
      drag.y = event.clientY;
      drag.moved += Math.abs(dx) + Math.abs(dy);
      // The wall follows the finger, one to one at the nearest part of the wall.
      const dYaw = -dx / p;
      let dPan = dy;
      if (Math.abs(pan + dPan) > panLimit) dPan *= 0.35; // rubber band at the top and bottom
      yaw += dYaw;
      pan += dPan;
      vYaw = vYaw * 0.6 + dYaw * 0.4;
      vPan = vPan * 0.6 + dPan * 0.4;
      lastTouch = performance.now();
      if (drag.moved > 6) markMoved();
    };
    const onUp = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return;
      const tap = drag.moved < 6;
      drag = null;
      root.classList.remove("is-dragging");
      lastTouch = performance.now();
      if (tap) {
        vYaw = vPan = 0;
        const i = pick(event.clientX, event.clientY);
        if (i >= 0) open(i);
      }
      wake();
    };

    const onKey = (event: KeyboardEvent) => {
      const glide: Record<string, [number, number]> = {
        ArrowLeft: [-0.018, 0],
        ArrowRight: [0.018, 0],
        ArrowUp: [0, 14],
        ArrowDown: [0, -14],
      };
      const g = glide[event.key];
      if (g) {
        event.preventDefault();
        markMoved();
        keyboardMove = true;
        lastTouch = performance.now();
        if (reduced.matches) { yaw += g[0] * 20; pan = Math.max(-panLimit, Math.min(panLimit, pan + g[1] * 20)); }
        else { vYaw += g[0]; vPan += g[1]; }
        wake();
        if (reduced.matches) { keyboardMove = false; const i = centre(); announced = items[i].photo; setAnnouncement(`Photo ${announced + 1} of ${photos.length}: ${photos[announced].alt}`); }
      } else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        open(centre());
      }
    };

    resize();
    render();
    const resizer = new ResizeObserver(() => { resize(); render(); });
    resizer.observe(root);
    const watcher = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    watcher.observe(root);
    root.addEventListener("pointerdown", onDown);
    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerup", onUp);
    root.addEventListener("pointercancel", onUp);
    root.addEventListener("keydown", onKey);
    reduced.addEventListener("change", wake);
    return () => {
      cancelAnimationFrame(frame);
      resizer.disconnect();
      watcher.disconnect();
      root.removeEventListener("pointerdown", onDown);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointercancel", onUp);
      root.removeEventListener("keydown", onKey);
      reduced.removeEventListener("change", wake);
    };
  }, [items, photos, openPhoto]);

  return (
    <>
      <div
        className={`photo-wall${moved ? " has-moved" : ""}`}
        ref={stage}
        tabIndex={0}
        role="group"
        aria-roledescription="photo wall"
        aria-label={label}
        aria-describedby="photo-wall-help"
      >
        <p id="photo-wall-help" className="sr-only">
          {`${photos.length} photographs. Use the arrow keys to move around the wall and Enter to open the photo in the middle.`}
        </p>
        <div className="photo-wall-world" ref={world} aria-hidden="true">
          {items.map((item, i) => (
            <div
              className="photo-wall-item"
              key={i}
              style={{
                width: `calc(var(--p) * ${item.w.toFixed(4)})`,
                height: `calc(var(--p) * ${item.h.toFixed(4)})`,
                transform: `rotateY(${item.angle.toFixed(4)}rad) translateY(calc(var(--p) * ${item.y.toFixed(4)})) translateZ(calc(var(--p) * ${(-item.depth).toFixed(4)})) translate(-50%, -50%)`,
              }}
            >
              <div
                className="photo-wall-float"
                style={{
                  "--float": `${item.float.toFixed(1)}px`,
                  animationDuration: `${item.duration.toFixed(2)}s`,
                  animationDelay: `${item.delay.toFixed(2)}s`,
                } as React.CSSProperties}
              >
                <img src={photos[item.photo].thumb} alt="" draggable={false} loading="lazy" decoding="async" />
              </div>
            </div>
          ))}
        </div>
        <p className="photo-wall-hint" aria-hidden="true">Drag to explore · tap a photo</p>
        <p className="sr-only" aria-live="polite">{announcement}</p>
      </div>
      {lightbox.element}
    </>
  );
}
