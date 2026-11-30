"use client";

import { useSyncExternalStore } from "react";
import { Moon, Spark } from "../editorial";
import { DEFAULT_MODE, MODE_KEY, THEME_COLOR, type Mode } from "./mode";

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-mode"] });
  return () => observer.disconnect();
}
const getMode = (): Mode => (document.documentElement.dataset.mode === "active" ? "active" : "calm");
const getServerMode = (): Mode => DEFAULT_MODE;

/**
 * Switches the experience in place: no reload, so routes, scroll position and
 * anything typed into a form are kept. The section at the top of the viewport
 * is used as an anchor so a change in layout height does not move the reader.
 */
export function applyMode(next: Mode) {
  const root = document.documentElement;
  if (root.dataset.mode === next) return;

  const headerBottom = document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 0;
  const probeY = Math.min(window.innerHeight - 1, Math.max(8, headerBottom + 8));
  const anchor = window.scrollY > 8
    ? document.elementFromPoint(window.innerWidth / 2, probeY)?.closest("section, article, footer, .longform-body, main")
    : null;
  const before = anchor?.getBoundingClientRect().top ?? 0;

  const commit = () => {
    root.dataset.mode = next;
    try { window.localStorage.setItem(MODE_KEY, next); } catch { /* private mode: keep the session choice only */ }
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLOR[next]);
    if (anchor && anchor.isConnected) {
      const after = anchor.getBoundingClientRect().top;
      window.scrollTo({ top: window.scrollY + (after - before), behavior: "instant" });
    }
  };

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const doc = document as Document & { startViewTransition?: (callback: () => void) => unknown };
  if (!reduceMotion && typeof doc.startViewTransition === "function") doc.startViewTransition(commit);
  else commit();
}

export function ModeSwitch({ className = "" }: { className?: string }) {
  const mode = useSyncExternalStore(subscribe, getMode, getServerMode);

  return (
    <div className={`mode-switch ${className}`} role="group" aria-label="Choose your experience of the site">
      <button type="button" aria-pressed={mode === "calm"} onClick={() => applyMode("calm")} title="Calm: quieter, editorial, reflective">
        <Moon />
        <span className="mode-switch-label">Calm</span>
      </button>
      <span className="mode-switch-divider" aria-hidden="true">/</span>
      <button type="button" aria-pressed={mode === "active"} onClick={() => applyMode("active")} title="Active: bolder, expressive, energetic">
        <Spark />
        <span className="mode-switch-label">Active</span>
      </button>
    </div>
  );
}
