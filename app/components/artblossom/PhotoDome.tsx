"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useLightbox, type GalleryPhoto } from "./Lightbox";

/**
 * A dome of photographs: tiles line the inside of a sphere and the visitor
 * stands at its centre.
 *
 * - Drag in any direction (mouse, touch or pen): the dome follows the finger,
 *   coasts briefly, then settles with one photo in front. That photo grows,
 *   comes forward and is captioned; the rest are dimmed.
 * - Tap a photo: the dome turns it to the front and it grows into the viewer.
 * - Left alone, the dome turns slowly.
 * - Keyboard and screen readers: the dome is a focusable group. Arrow keys move
 *   from photo to photo, Enter opens the one in front, and each stop is
 *   announced with the photo's description.
 * - Reduced motion: no drift and no coasting; it jumps straight to each photo.
 *
 * Pure CSS 3D. The stage's `perspective` equals the sphere's radius, so the
 * camera sits at the centre. Each tile is placed with
 * rotateY(longitude) rotateX(latitude) translateZ(-radius).
 */

const TILE = 0.27; // tile size, as an angle on the sphere (radians); keep in step with --dome-tile in artblossom.css
const GAP = 0.05;
const MAX_LAT = 1.45; // rows reach about ±80°, so looking up or down never shows a hole
const MAX_PITCH = 40; // how far the visitor can look up or down (degrees)
const DRAG = 0.2; // degrees per pixel dragged
const FRICTION = 0.93;
const DRIFT = 0.03; // idle turn, degrees per frame
const REST_MS = 3500; // pause on a photo before drifting again
const FOCUS = 0.22; // angular radius of the "front" zone (radians)
const POP_SCALE = 0.32; // how much the front photo grows…
const POP_NEAR = 0.16; // …and how far it comes forward (fraction of the radius)

type Tile = {
  photo: number;
  lon: number;
  lat: number;
  row: number;
  dir: [number, number, number];
};

function buildTiles(count: number): Tile[] {
  const tiles: Tile[] = [];
  const step = TILE + GAP;
  const rows = Math.floor(MAX_LAT / step);
  let k = 0;
  for (let r = -rows; r <= rows; r++) {
    const lat = r * step;
    const columns = Math.max(4, Math.floor((2 * Math.PI * Math.cos(lat)) / step));
    for (let c = 0; c < columns; c++) {
      const lon = ((c + (r % 2 ? 0.5 : 0)) / columns) * 2 * Math.PI; // stagger rows like brickwork
      // Direction of the tile from the centre, in the sphere's own space
      // (CSS axes: x right, y down, z towards the viewer).
      const dir: [number, number, number] = [-Math.sin(lon) * Math.cos(lat), -Math.sin(lat), -Math.cos(lon) * Math.cos(lat)];
      // Pick a photo that does not already appear nearby (within about 57°).
      let photo = k % count;
      for (let tries = 0; tries < count; tries++) {
        const candidate = (k * 7 + tries) % count;
        const clash = tiles.some((t) => t.photo === candidate && t.dir[0] * dir[0] + t.dir[1] * dir[1] + t.dir[2] * dir[2] > Math.cos(1));
        if (!clash) { photo = candidate; break; }
      }
      tiles.push({ photo, lon, lat, row: r, dir });
      k++;
    }
  }
  return tiles;
}

const deg = (rad: number) => (rad * 180) / Math.PI;
const pad = (n: number) => String(n).padStart(2, "0");

export function PhotoDome({ photos, label }: { photos: GalleryPhoto[]; label: string }) {
  const stage = useRef<HTMLDivElement>(null);
  const sphere = useRef<HTMLDivElement>(null);
  const tiles = useMemo(() => buildTiles(photos.length), [photos.length]);
  const lightbox = useLightbox(photos);
  const openPhoto = lightbox.open;
  const [front, setFront] = useState(0); // photo index in front, for the caption
  const [announcement, setAnnouncement] = useState("");
  const [moved, setMoved] = useState(false);

  useEffect(() => {
    const root = stage.current;
    const ball = sphere.current;
    if (!root || !ball) return;
    const nodes = Array.from(ball.children) as HTMLElement[];
    const last = new Array<string>(nodes.length).fill("");
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");

    let yaw = 0, pitch = 0, vYaw = 0, vPitch = 0;
    let mode: "drift" | "drag" | "coast" | "snap" | "rest" = "drift";
    let target: { yaw: number; pitch: number; then: (() => void) | null } | null = null;
    let restUntil = 0;
    let frontTile = -1;
    let announced = -1;
    let userMoved = false;
    let drag: { id: number; x: number; y: number; moved: number } | null = null;
    let visible = false;
    let frame = 0;

    const markMoved = () => { if (!userMoved) { userMoved = true; setMoved(true); } };

    const resize = () => {
      // Small camera distance = wide field of view = strong curve at the edges.
      // On tall phone screens the height decides, so up and down feel as deep as sideways.
      const r = Math.max(260, Math.min(Math.max(root.clientWidth * 0.4, root.clientHeight * 0.46), 600));
      root.style.setProperty("--dome-r", `${r}px`);
    };

    const render = () => {
      ball.style.transform = `translateZ(var(--dome-r)) rotateX(${pitch}deg) rotateY(${yaw}deg)`;
      const y = (yaw * Math.PI) / 180, p = (pitch * Math.PI) / 180;
      const cy = Math.cos(y), sy = Math.sin(y), cp = Math.cos(p), sp = Math.sin(p);
      const cosFocus = Math.cos(FOCUS);
      let best = -1, bestFacing = -2;
      for (let i = 0; i < nodes.length; i++) {
        const [x0, y0, z0] = tiles[i].dir;
        // rotateY then rotateX, matching the sphere's transform above.
        const z1 = -x0 * sy + z0 * cy;
        const facing = -(y0 * sp + z1 * cp); // 1 = dead ahead, 0 = at 90° to the side
        if (facing > bestFacing) { bestFacing = facing; best = i; }
        const node = nodes[i];
        if (facing <= 0.1) {
          if (last[i] !== "hidden") { node.style.visibility = "hidden"; last[i] = "hidden"; }
          continue;
        }
        const w = facing > cosFocus ? Math.pow((facing - cosFocus) / (1 - cosFocus), 1.5) : 0; // 1 dead centre
        const fade = Math.min(1, (facing - 0.1) / 0.3);
        const key = `${w.toFixed(3)}|${fade.toFixed(2)}`;
        if (key === last[i]) continue;
        last[i] = key;
        const tile = tiles[i];
        node.style.visibility = "visible";
        node.style.transform = `rotateY(${tile.lon}rad) rotateX(${-tile.lat}rad) translateZ(calc(var(--dome-r) * ${-(1 - POP_NEAR * w)})) scale(${1 + POP_SCALE * w})`;
        node.style.setProperty("--dim", ((1 - fade) * 0.9 + fade * 0.5 * (1 - w)).toFixed(3)); // dark at the rim, bright in front
        node.style.zIndex = String(Math.round(w * 10));
      }
      if (best !== frontTile) {
        if (frontTile >= 0) nodes[frontTile].classList.remove("is-front");
        frontTile = best;
        nodes[frontTile].classList.add("is-front");
        setFront(tiles[frontTile].photo);
      }
    };

    const snapTo = (i: number, then: (() => void) | null = null) => {
      const t = tiles[i];
      const want = -deg(t.lon);
      target = {
        yaw: want + 360 * Math.round((yaw - want) / 360), // the shortest way round
        pitch: Math.max(-MAX_PITCH, Math.min(MAX_PITCH, deg(t.lat))),
        then,
      };
      mode = "snap";
      wake();
    };

    const tick = (now: number) => {
      frame = 0;
      if (mode === "coast") {
        yaw += vYaw; pitch += vPitch; vYaw *= FRICTION; vPitch *= FRICTION;
        if (Math.abs(vYaw) < 0.08 && Math.abs(vPitch) < 0.08) snapTo(frontTile);
      } else if (mode === "snap" && target) {
        const k = reduced.matches ? 1 : 0.16;
        yaw += (target.yaw - yaw) * k;
        pitch += (target.pitch - pitch) * k;
        if (Math.abs(target.yaw - yaw) < 0.03 && Math.abs(target.pitch - pitch) < 0.03) {
          yaw = target.yaw; pitch = target.pitch;
          const then = target.then;
          target = null;
          mode = "rest";
          restUntil = now + REST_MS;
          render();
          // Tell screen reader users where they landed (only after they moved it themselves).
          const photo = tiles[frontTile].photo;
          if (userMoved && photo !== announced) {
            announced = photo;
            setAnnouncement(`Photo ${photo + 1} of ${photos.length}: ${photos[photo].alt}`);
          }
          if (then) then();
        }
      } else if (mode === "rest") {
        if (now > restUntil && !reduced.matches) mode = "drift";
      } else if (mode === "drift" && !reduced.matches) {
        yaw += DRIFT;
        pitch *= 0.99; // drift back towards the horizon
      }
      if (mode !== "drag") {
        if (pitch > MAX_PITCH) pitch += (MAX_PITCH - pitch) * 0.2;
        if (pitch < -MAX_PITCH) pitch += (-MAX_PITCH - pitch) * 0.2;
      }
      render();
      const still = (mode === "rest" || mode === "drift") && reduced.matches;
      if (visible && !still) frame = requestAnimationFrame(tick);
    };
    const wake = () => { if (!frame && visible) frame = requestAnimationFrame(tick); };

    const open = (i: number) => {
      const node = nodes[i];
      // The front tile is scaled up; measure it as drawn so the photo grows out of it.
      openPhoto(tiles[i].photo, root, node.getBoundingClientRect());
      mode = "rest";
      restUntil = performance.now() + REST_MS * 2;
    };

    // Which tile is under a screen point? Browsers hit-test 3D tiles
    // unreliably, so cast a ray from the camera (the sphere's centre) instead.
    const pick = (clientX: number, clientY: number) => {
      const rect = root.getBoundingClientRect();
      const r = parseFloat(getComputedStyle(root).getPropertyValue("--dome-r"));
      let x = clientX - rect.left - rect.width / 2, y = clientY - rect.top - rect.height / 2, z = -r;
      const len = Math.hypot(x, y, z);
      x /= len; y /= len; z /= len;
      const p = (-pitch * Math.PI) / 180, q = (-yaw * Math.PI) / 180;
      const y1 = y * Math.cos(p) - z * Math.sin(p), z1 = y * Math.sin(p) + z * Math.cos(p);
      const x2 = x * Math.cos(q) + z1 * Math.sin(q), z2 = -x * Math.sin(q) + z1 * Math.cos(q);
      let best = -1, bestDot = Math.cos(TILE * 0.75);
      tiles.forEach((t, i) => {
        // The front tile is drawn larger, so give it a little more room to be hit.
        const dot = t.dir[0] * x2 + t.dir[1] * y1 + t.dir[2] * z2 + (i === frontTile ? 0.01 : 0);
        if (dot > bestDot) { bestDot = dot; best = i; }
      });
      return best;
    };

    const onDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY, moved: 0 };
      mode = "drag";
      vYaw = vPitch = 0;
      root.setPointerCapture(event.pointerId);
      root.classList.add("is-dragging");
      wake();
    };
    const onMove = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return;
      const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
      drag.x = event.clientX; drag.y = event.clientY;
      drag.moved += Math.abs(dx) + Math.abs(dy);
      const dYaw = -dx * DRAG; // the dome follows the finger
      let dPitch = dy * DRAG;
      if (Math.abs(pitch + dPitch) > MAX_PITCH) dPitch *= 0.3; // rubber band at the limits
      yaw += dYaw; pitch += dPitch;
      vYaw = vYaw * 0.5 + dYaw * 0.5;
      vPitch = vPitch * 0.5 + dPitch * 0.5;
      if (drag.moved > 6) markMoved();
    };
    const onUp = (event: PointerEvent) => {
      if (!drag || event.pointerId !== drag.id) return;
      const tap = drag.moved < 6;
      drag = null;
      root.classList.remove("is-dragging");
      if (tap) {
        const i = pick(event.clientX, event.clientY);
        if (i >= 0) { markMoved(); snapTo(i, () => open(i)); } else snapTo(frontTile);
      } else if (reduced.matches) {
        snapTo(frontTile);
      } else {
        mode = "coast";
      }
      wake();
    };

    // Arrow keys: the next photo left or right in the same row, or the
    // closest one in the row above or below.
    const neighbour = (dRow: number, side: number) => {
      const current = tiles[frontTile];
      const angle = (lon: number) => ((lon - current.lon + 3 * Math.PI) % (2 * Math.PI)) - Math.PI;
      let pool = tiles.filter((t) => t.row === current.row + dRow);
      if (!pool.length) return frontTile;
      if (side) pool = pool.filter((t) => t !== current && Math.sign(angle(t.lon)) === side);
      pool.sort((a, b) => Math.abs(angle(a.lon)) - Math.abs(angle(b.lon)));
      return pool.length ? tiles.indexOf(pool[0]) : frontTile;
    };
    const onKey = (event: KeyboardEvent) => {
      const moves: Record<string, [number, number]> = { ArrowLeft: [0, 1], ArrowRight: [0, -1], ArrowUp: [1, 0], ArrowDown: [-1, 0] };
      const move = moves[event.key];
      if (move) {
        event.preventDefault();
        markMoved();
        snapTo(neighbour(...move));
      } else if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        markMoved();
        const i = frontTile;
        snapTo(i, () => open(i));
      }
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
  }, [tiles, photos, openPhoto]);

  const current = photos[front];

  return (
    <>
      <div
        className={`dome on-dark${moved ? " has-moved" : ""}`}
        ref={stage}
        tabIndex={0}
        role="group"
        aria-roledescription="3D photo gallery"
        aria-label={label}
        aria-describedby="dome-help"
      >
        <p id="dome-help" className="sr-only">
          {`${photos.length} photographs. Use the arrow keys to move between them and Enter to open the one in front.`}
        </p>
        <div className="dome-sphere" ref={sphere} aria-hidden="true">
          {tiles.map((tile, i) => (
            <div
              className="dome-tile"
              key={i}
              style={{ transform: `rotateY(${tile.lon}rad) rotateX(${-tile.lat}rad) translateZ(calc(var(--dome-r) * -1))` }}
            >
              <img src={photos[tile.photo].thumb} alt="" draggable={false} loading="lazy" decoding="async" />
            </div>
          ))}
        </div>
        <div className="dome-ui" aria-hidden="true">
          <p className="dome-caption">{current?.caption}</p>
          <p className="dome-count">{pad(front + 1)} / {pad(photos.length)}</p>
          <p className="dome-hint">Drag to look around · tap a photo</p>
        </div>
        <p className="sr-only" aria-live="polite">{announcement}</p>
      </div>
      {lightbox.element}
    </>
  );
}
