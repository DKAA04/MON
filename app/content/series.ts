import type { PillarId } from "./pillars";

/**
 * Recurring activities: small formats MON repeats on some weeks, such as the
 * Bake Sale. Lighter than a project like ArtBlossom: one description and a
 * list of dates.
 *
 * Every date becomes a normal event (see `events.ts`) with its own page at
 * `/events/<slug>-<date>`, so it appears under Upcoming and moves to Past
 * automatically. The series itself is presented under "Regulars" on What’s on.
 *
 * To announce a new date, add it to `dates` (YYYY-MM-DD). Add only confirmed
 * dates.
 */
export type EventSeries = {
  slug: string;
  title: string;
  pillar: PillarId;
  format: string;
  /** How often it happens, in plain words. */
  cadence: string;
  tagline: string;
  summary: string;
  body: string[];
  /** What is usually on offer. */
  menu?: { label: string; items: string[] };
  where: string;
  campus?: string;
  city: string;
  /** Local Brussels times, HH:MM. */
  startTime: string;
  endTime: string;
  dates: string[];
  poster?: { src: string; width: number; height: number; alt: string };
  plate: { tone: "fuchsia" | "burgundy" | "ink" | "chartreuse" | "raw"; top: string; word: string };
};

export const series: EventSeries[] = [
  {
    slug: "bake-sale",
    title: "MON Bake Sale",
    pillar: "connect",
    format: "Bake sale",
    cadence: "Some weeks during term",
    tagline: "Something sweet between classes.",
    summary: "Carrot muffins, cookies and banana bread at the main entrance of Hermes 1. Drop by between classes and say hi.",
    body: [
      "Some weeks, MON sets up a table of bakes just inside the main entrance of Hermes 1.",
      "Grab a carrot muffin, a cookie or a slice of banana bread between classes, and stay for a chat with the MON team.",
    ],
    menu: { label: "On the table", items: ["Carrot muffins", "Cookies", "Banana bread"] },
    where: "Hermes 1 · Inside the main entrance",
    campus: "ku-leuven-brussels",
    city: "Brussels",
    startTime: "12:00",
    endTime: "16:00",
    dates: ["2026-11-26", "2026-12-01"],
    poster: {
      src: "/images/events/bake-sale.jpg",
      width: 1000,
      height: 1413,
      alt: "Poster: MON Bake Sale. Drawings of carrot muffins, cookies and banana bread. Hermes 1, inside the main entrance, 12 PM to 4 PM.",
    },
    plate: { tone: "fuchsia", top: "Hermes 1", word: "Bake Sale" },
  },
];

export const getSeries = (slug: string) => series.find((item) => item.slug === slug);
