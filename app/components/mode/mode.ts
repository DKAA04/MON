export type Mode = "calm" | "active";

export const MODE_KEY = "mon-mode";
export const DEFAULT_MODE: Mode = "calm";
export const THEME_COLOR: Record<Mode, string> = { calm: "#f5f2ee", active: "#0a0a0a" };

/**
 * Runs in <head> before first paint so the stored experience is applied
 * without a flash. Calm is the default for first-time visitors.
 */
export const modeScript = `(function(){var d=document.documentElement,m="${DEFAULT_MODE}";try{var s=localStorage.getItem("${MODE_KEY}");if(s==="calm"||s==="active")m=s}catch(e){}d.setAttribute("data-mode",m);var t=document.querySelector('meta[name="theme-color"]');if(t)t.setAttribute("content",m==="active"?"${THEME_COLOR.active}":"${THEME_COLOR.calm}")})();`;
