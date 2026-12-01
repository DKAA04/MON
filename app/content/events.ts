import type { PillarId } from "./pillars";
import { series, type EventSeries } from "./series";

/**
 * MON events. Add confirmed events only.
 *
 * - `start`/`end` are ISO dates with the Brussels offset. Events without a
 *   `start` are shown as "in planning" and never get a registration button or
 *   calendar export.
 * - An event moves from "upcoming" to "past" automatically once `end` passes.
 * - `signUp` must be the real registration link.
 */
export type MonEvent = {
  slug: string;
  title: string;
  pillar: PillarId;
  format: string;
  summary: string;
  body: string[];
  start?: string;
  end?: string;
  when: string;
  where: string;
  campus?: string;
  city: string;
  price?: string;
  note?: string;
  signUp?: string;
  /** Where a past event's archive story lives. */
  archive?: string;
  poster?: { src: string; width: number; height: number; alt: string };
  /** Set when this date belongs to a recurring activity in `series.ts`. */
  series?: string;
  /** Typographic plate used when there is no approved image. */
  plate: { tone: "fuchsia" | "burgundy" | "ink" | "chartreuse" | "raw"; top: string; word: string };
};

const oneOffEvents: MonEvent[] = [
  {
    slug: "friendsgiving",
    title: "MON Friendsgiving",
    pillar: "connect",
    format: "Shared buffet",
    summary: "An evening of sharing food, meeting new people and coming together around one table.",
    body: [
      "Bring a dish from your country or a favourite of yours — you’re also welcome to come without food!",
      "Come with friends or come on your own — there’s a place for you.",
    ],
    start: "2026-12-02T18:00:00+01:00",
    end: "2026-12-02T21:00:00+01:00",
    when: "Wednesday, 2 December 2026 · 18:00–21:00",
    where: "KU Leuven Brussels campus · Breakroom 1119",
    campus: "ku-leuven-brussels",
    city: "Brussels",
    price: "€2 if you bring food · €5.50 if you don’t",
    note: "Spaces are limited!",
    signUp: "https://forms.gle/XPLpjAFgNXBp9wZK6",
    poster: {
      src: "/images/events/friendsgiving.jpg",
      width: 940,
      height: 788,
      alt: "Invitation: MON Friendsgiving, a shared buffet and an evening together. KU Leuven Brussels campus, Breakroom 1119. Wednesday 2 December, 18:00 to 21:00.",
    },
    plate: { tone: "burgundy", top: "Friendsgiving", word: "One table" },
  },
  {
    slug: "game-night",
    title: "MON Game Night",
    pillar: "connect",
    format: "Social evening",
    summary: "Games, music and an easy way to meet the community without needing a perfect introduction.",
    body: [],
    when: "Date to be announced",
    where: "Brussels",
    city: "Brussels",
    plate: { tone: "raw", top: "Brussels", word: "Game Night" },
  },
  {
    slug: "pub-crawl",
    title: "MON Pub Crawl",
    pillar: "connect",
    format: "Pub crawl",
    summary: "A night out in central Brussels. We met at Scott’s Pub and walked to each next stop together.",
    body: [
      "Come solo or bring a friend: we met at Scott’s Pub and walked to the next stop together.",
      "Anyone joining later followed @mon.brussels on Instagram, where our Stories shared each next stop live.",
    ],
    start: "2026-11-20T21:00:00+01:00",
    when: "Friday, 20 November 2026 · from 21:00",
    where: "Scott’s Pub, Rue Montagne aux Herbes Potagères 2, 1000 Brussels",
    city: "Brussels",
    poster: {
      src: "/images/events/pub-crawl.jpg",
      width: 1080,
      height: 1080,
      alt: "Poster: MON Pub Crawl. Friday 20 November, 9 PM. Meet at Scott’s Pub, Rue Montagne aux Herbes Potagères 2, 1000 Brussels. Follow MON.brussels and check our Stories for each next stop. Three people walk down a pink-lit Brussels street at night.",
    },
    plate: { tone: "ink", top: "Brussels", word: "Pub Crawl" },
  },
  {
    slug: "artblossom",
    title: "ArtBlossom × MON",
    pillar: "create",
    format: "Student Art Exhibition & Live Auction",
    summary: "Our first creative gathering featured art, music and community.",
    body: [
      "Our student art exhibition and live auction brought creative expression and community together. A first chapter in showing what can happen when people make something together.",
    ],
    start: "2026-05-18T15:00:00+02:00",
    end: "2026-05-18T20:00:00+02:00",
    when: "18 May 2026 · 15:00–20:00",
    where: "KU Leuven Brussels Campus, Hermes 1.119",
    campus: "ku-leuven-brussels",
    city: "Brussels",
    archive: "/artblossom/edition-01",
    poster: {
      src: "/images/artblossom/edition-01/artists-with-their-work-800.webp",
      width: 800,
      height: 533,
      alt: "Two students smiling and holding up their paintings at ArtBlossom.",
    },
    plate: { tone: "fuchsia", top: "ArtBlossom", word: "18.05" },
  },
];

/* ---------- Recurring activities: one event per date ---------- */

/** The Brussels UTC offset on a given day, e.g. "+01:00" (winter) or "+02:00". */
function brusselsOffset(day: string, time: string) {
  const probe = new Date(`${day}T${time}:00Z`);
  const name = new Intl.DateTimeFormat("en-GB", { timeZone: "Europe/Brussels", timeZoneName: "shortOffset" })
    .formatToParts(probe)
    .find((part) => part.type === "timeZoneName")?.value ?? "GMT+1";
  const match = name.match(/GMT([+-])(\d{1,2})(?::(\d{2}))?/);
  if (!match) return "+00:00";
  return `${match[1]}${match[2].padStart(2, "0")}:${match[3] ?? "00"}`;
}

function longDate(day: string) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", weekday: "long", day: "numeric", month: "long", year: "numeric" })
    .format(new Date(`${day}T12:00:00Z`))
    .replace(/^(\w+) /, "$1, ");
}

function occurrence(item: EventSeries, day: string): MonEvent {
  return {
    slug: `${item.slug}-${day}`,
    title: item.title,
    pillar: item.pillar,
    format: item.format,
    summary: item.summary,
    body: item.body,
    start: `${day}T${item.startTime}:00${brusselsOffset(day, item.startTime)}`,
    end: `${day}T${item.endTime}:00${brusselsOffset(day, item.endTime)}`,
    when: `${longDate(day)} · ${item.startTime}–${item.endTime}`,
    where: item.where,
    campus: item.campus,
    city: item.city,
    poster: item.poster,
    plate: item.plate,
    series: item.slug,
  };
}

export const events: MonEvent[] = [
  ...oneOffEvents,
  ...series.flatMap((item) => item.dates.map((day) => occurrence(item, day))),
];

/** Every date of a recurring activity, oldest first. */
export const seriesDates = (slug: string) =>
  events.filter((event) => event.series === slug).sort((a, b) => Date.parse(a.start!) - Date.parse(b.start!));

const ends = (event: MonEvent) => Date.parse(event.end ?? event.start ?? "");

export function upcomingEvents(now = Date.now()) {
  return events
    .filter((event) => event.start && ends(event) > now)
    .sort((a, b) => Date.parse(a.start!) - Date.parse(b.start!));
}

export function plannedEvents() {
  return events.filter((event) => !event.start);
}

export function pastEvents(now = Date.now()) {
  return events
    .filter((event) => event.start && ends(event) <= now)
    .sort((a, b) => Date.parse(b.start!) - Date.parse(a.start!));
}

export const getEvent = (slug: string) => events.find((event) => event.slug === slug);

/** Status shown to visitors. */
export function eventStatus(event: MonEvent, now = Date.now()) {
  if (!event.start) return "In planning";
  return ends(event) > now ? "Upcoming" : "Past event";
}

/** The status label, made more specific on the day itself. */
export function statusLabel(event: MonEvent, now = Date.now()) {
  const status = eventStatus(event, now);
  if (status !== "Upcoming" || !event.start) return status;
  if (Date.parse(event.start) <= now) return "Happening now";
  const day = (time: number) => new Intl.DateTimeFormat("en-CA", { timeZone: tz, dateStyle: "short" }).format(new Date(time));
  return day(Date.parse(event.start)) === day(now) ? "Today" : status;
}

/* ---------- Dates, shown in Brussels time whatever the visitor's zone ---------- */
const tz = "Europe/Brussels";
export function dateParts(iso: string) {
  const date = new Date(iso);
  const part = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("en-GB", { timeZone: tz, ...options }).format(date);
  return { day: part({ day: "2-digit" }), month: part({ month: "short" }), year: part({ year: "numeric" }), weekday: part({ weekday: "short" }) };
}

/* ---------- Calendar export ---------- */
const utcStamp = (iso: string) => new Date(iso).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
const icsText = (value: string) => value.replace(/\\/g, "\\\\").replace(/[,;]/g, (match) => `\\${match}`).replace(/\n/g, "\\n");

export function icsHref(event: MonEvent) {
  if (!event.start || !event.end) return null;
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Mind Over Numb//Events//EN",
    "CALSCALE:GREGORIAN",
    "BEGIN:VEVENT",
    `UID:${event.slug}-${utcStamp(event.start)}@mindovernumb`,
    `DTSTAMP:${utcStamp(event.start)}`,
    `DTSTART:${utcStamp(event.start)}`,
    `DTEND:${utcStamp(event.end)}`,
    `SUMMARY:${icsText(event.title)}`,
    `DESCRIPTION:${icsText(event.summary + (event.signUp ? `\nSign up: ${event.signUp}` : ""))}`,
    `LOCATION:${icsText(event.where)}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ];
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(lines.join("\r\n"))}`;
}

export function googleCalendarHref(event: MonEvent) {
  if (!event.start || !event.end) return null;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: event.title,
    dates: `${utcStamp(event.start)}/${utcStamp(event.end)}`,
    details: event.summary + (event.signUp ? `\n\nSign up: ${event.signUp}` : ""),
    location: event.where,
    ctz: tz,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
