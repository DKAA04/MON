"use client";

import { useEffect, useMemo, useRef } from "react";
import { useLightbox, type GalleryPhoto } from "./Lightbox";

/**
 * A dome of photographs: tiles sit on the inside of a sphere and the visitor
 * stands at its centre. Drag (mouse, touch or pen) to look around; the dome
 * keeps turning briefly after release and drifts slowly when idle. A click
 * on a tile opens the photo viewer.
 *
 * Pure CSS 3D: the stage sets `perspective`, the sphere is moved to the
 * camera and rotated, and each tile is placed with
 * rotateY(longitude) rotateX(latitude) translateZ(-radius). Only the sphere's
 * transform and the tiles' opacity change per frame.
 *
 * The dome is decorative and hidden from assistive technology: the same
 * photos are in the accessible hang below it. With reduced motion it does
 * not drift or coast; dragging still works.
 */

const TILE = 0.27; // tile size as a fraction of the radius (≈ angular size in radians)
const GAP = 0.05;
const MAX_LAT = 1.2; // rows reach ±69°
const MAX_PITCH = 32; // degrees the visitor can look up or down
const DRAG = 0.22; // degrees per pixel dragged
const FRICTION = 0.94;
const DRIFT = 0.025; // degrees per frame when idle

type Tile = { photo: number; lon: number; lat: number; dir: [number, number, number] };

function buildTiles(count: number): Tile[] {
  const tiles: Tile[] = [];
  const step = TILE + GAP;
  const rows = Math.floor(MAX_LAT / step);
  for (let r = -rows; r <= rows; r++) {
    const lat = r * step;
    const columns = Math.max(4, Math.floor((2 * Math.PI * Math.cos(lat)) / step));
    const offset = r % 2 ? 0.5 : 0; // stagger rows like brickwork
    for (let c = 0; c < columns; c++) {
      const lon = ((c + offset) / columns) * 2 * Math.PI;
      // Direction of the tile from the centre, in the sphere's own space
      // (CSS axes: x right, y down, z towards the viewer).
      const dir: [number, number, number] = [
        Math.sin(lon) * -Math.cos(lat),
        -Math.sin(lat),
        -Math.cos(lon) * Math.cos(lat),
      ];
      // Neighbours along a row differ by one photo, rows are shifted by five,
      // so the same picture is never next to itself.
      tiles.push({ photo: (((c + r * 5) % count) + count) % count, lon, lat, dir });
    }
  }
  return tiles;
}

export function PhotoDome({ photos }: { photos: GalleryPhoto[] }) {
  const stage = useRef<HTMLDivElement>(null);
  const sphere = useRef<HTMLDivElement>(null);
  const tiles = useMemo(() => buildTiles(photos.length), [photos.length]);
  const lightbox = useLightbox(photos);
  const openPhoto = lightbox.open;

  useEffect(() => {
    const root = stage.current;
    const ball = sphere.current;
    if (!root || !ball) return;
    const nodes = Array.from(ball.children) as HTMLElement[];
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let yaw = 0;
    let pitch = 0;
    let vYaw = 0;
    let vPitch = 0;
    let dragging: { id: number; x: number; y: number; moved: number; t: number } | null = null;
    let lastMove = 0;
    let visible = false;
    let frame = 0;
    const alpha = new Float32Array(nodes.length).fill(-1);

    const resize = () => {
      // Camera distance: a wide field of view makes the dome curve at the edges.
      const width = root.clientWidth;
      const radius = Math.max(260, Math.min(width * 0.42, 620));
      root.style.setProperty("--dome-r", `${radius}px`);
    };

    const render = () => {
      ball.style.transform = `translateZ(var(--dome-r)) rotateX(${pitch}deg) rotateY(${yaw}deg)`;
      const y = (yaw * Math.PI) / 180;
      const p = (pitch * Math.PI) / 180;
      const cy = Math.cos(y), sy = Math.sin(y), cp = Math.cos(p), sp = Math.sin(p);
      for (let i = 0; i < nodes.length; i++) {
        const [x0, y0, z0] = tiles[i].dir;
        // rotateY then rotateX, matching the CSS transform order above.
        const z1 = -x0 * sy + z0 * cy;
        const z2 = y0 * sp + z1 * cp;
        // -z2 is 1 straight ahead and 0 at 90° to the side: fade towards the rim, hide behind.
        const facing = -z2;
        const a = facing <= 0.12 ? 0 : Math.min(1, (facing - 0.12) / 0.35);
        const rounded = Math.round(a * 20) / 20;
        if (rounded !== alpha[i]) {
          alpha[i] = rounded;
          nodes[i].style.opacity = String(rounded);
          nodes[i].style.visibility = rounded === 0 ? "hidden" : "visible";
        }
      }
    };

    // Which tile is under a screen point? Browsers hit-test 3D tiles
    // unreliably, so cast a ray from the camera (the sphere's centre) instead.
    const pick = (clientX: number, clientY: number) => {
      const rect = root.getBoundingClientRect();
      const r = parseFloat(getComputedStyle(root).getPropertyValue("--dome-r"));
      let x = clientX - rect.left - rect.width / 2;
      let y = clientY - rect.top - rect.height / 2;
      let z = -r;
      const len = Math.hypot(x, y, z);
      x /= len; y /= len; z /= len;
      // Undo rotateX(pitch), then rotateY(yaw).
      const p = (-pitch * Math.PI) / 180;
      const y1 = y * Math.cos(p) - z * Math.sin(p);
      const z1 = y * Math.sin(p) + z * Math.cos(p);
      const q = (-yaw * Math.PI) / 180;
      const x2 = x * Math.cos(q) + z1 * Math.sin(q);
      const z2 = -x * Math.sin(q) + z1 * Math.cos(q);
      let best = -1;
      let bestDot = Math.cos(TILE * 0.7);
      tiles.forEach((tile, i) => {
        const dot = tile.dir[0] * x2 + tile.dir[1] * y1 + tile.dir[2] * z2;
        if (dot > bestDot) { bestDot = dot; best = i; }
      });
      return best < 0 ? null : tiles[best].photo;
    };

    const tick = () => {
      frame = 0;
      if (!dragging) {
        if (!reduced.matches && (Math.abs(vYaw) > 0.01 || Math.abs(vPitch) > 0.01)) {
          yaw += vYaw;
          pitch += vPitch;
          vYaw *= FRICTION;
          vPitch *= FRICTION;
        } else {
          vYaw = vPitch = 0;
          if (!reduced.matches && performance.now() - lastMove > 1500) yaw += DRIFT;
        }
        // Ease back inside the pitch limits.
        if (pitch > MAX_PITCH) { pitch += (MAX_PITCH - pitch) * 0.15; vPitch = 0; }
        if (pitch < -MAX_PITCH) { pitch += (-MAX_PITCH - pitch) * 0.15; vPitch = 0; }
      }
      render();
      const still = reduced.matches && !dragging && vYaw === 0 && Math.abs(pitch) <= MAX_PITCH + 0.01;
      if (visible && !still) frame = requestAnimationFrame(tick);
    };
    const wake = () => { if (!frame && visible) frame = requestAnimationFrame(tick); };

    const onDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      dragging = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: 0, t: performance.now() };
      vYaw = vPitch = 0;
      root.setPointerCapture(event.pointerId);
      root.classList.add("is-dragging");
      wake();
    };
    const onMove = (event: PointerEvent) => {
      if (!dragging || event.pointerId !== dragging.id) return;
      const dx = event.clientX - dragging.x;
      const dy = event.clientY - dragging.y;
      dragging.x = event.clientX;
      dragging.y = event.clientY;
      dragging.moved += Math.abs(dx) + Math.abs(dy);
      // Grab-and-pull: dragging right brings what's on the left into view.
      const dYaw = dx * DRAG;
      let dPitch = -dy * DRAG;
      if (Math.abs(pitch + dPitch) > MAX_PITCH) dPitch *= 0.3; // rubber band
      yaw += dYaw;
      pitch += dPitch;
      vYaw = vYaw * 0.5 + dYaw * 0.5;
      vPitch = vPitch * 0.5 + dPitch * 0.5;
      lastMove = performance.now();
    };
    const onUp = (event: PointerEvent) => {
      if (!dragging || event.pointerId !== dragging.id) return;
      const wasClick = dragging.moved < 6;
      dragging = null;
      root.classList.remove("is-dragging");
      lastMove = performance.now();
      if (wasClick) {
        vYaw = vPitch = 0;
        const hit = pick(event.clientX, event.clientY);
        if (hit !== null) openPhoto(hit);
      }
      wake();
    };

    resize();
    render();
    const resizer = new ResizeObserver(resize);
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
    reduced.addEventListener("change", wake);
    return () => {
      cancelAnimationFrame(frame);
      resizer.disconnect();
      watcher.disconnect();
      root.removeEventListener("pointerdown", onDown);
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerup", onUp);
      root.removeEventListener("pointercancel", onUp);
      reduced.removeEventListener("change", wake);
    };
  }, [tiles, openPhoto]);

  return (
    <>
      <div className="dome" ref={stage} aria-hidden="true">
        <div className="dome-sphere" ref={sphere}>
          {tiles.map((tile, i) => {
            const photo = photos[tile.photo];
            return (
              <div
                className="dome-tile"
                key={i}
                data-photo={tile.photo}
                style={{ transform: `rotateY(${tile.lon}rad) rotateX(${-tile.lat}rad) translateZ(calc(var(--dome-r) * -1))` }}
              >
                <img src={photo.thumb} alt="" draggable={false} loading="lazy" decoding="async" />
              </div>
            );
          })}
        </div>
        <p className="dome-hint">Drag to look around</p>
      </div>
      {lightbox.element}
    </>
  );
}
