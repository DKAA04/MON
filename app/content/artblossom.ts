/**
 * ArtBlossom: a recurring student art exhibition, a Mind Over Numb initiative.
 *
 * Each edition is one entry in `editions` and gets its own page at
 * `/artblossom/<slug>`. The series page `/artblossom` lists every edition,
 * grouped by year, newest first.
 *
 * To add an edition:
 * 1. Copy an entry below and give it the next number and a new slug
 *    (`edition-02`, `edition-03`…).
 * 2. Before the photos exist, leave `photos` empty and `album` null. The page
 *    shows a typographic placeholder instead of the gallery.
 * 3. After the event, put a selection of 8–14 photos in
 *    `public/images/artblossom/<slug>/` as `<name>-1600.webp` and
 *    `<name>-800.webp`, list them in `photos`, and link the full album.
 * Add only confirmed dates, places and figures.
 */

export type ArtBlossomPhoto = {
  /** File name without the size suffix, e.g. "live-auction". */
  name: string;
  /** Pixel size of the 1600 version. */
  width: number;
  height: number;
  /** What a screen-reader user needs to know about the picture. */
  alt: string;
  caption: string;
};

export type ArtBlossomEdition = {
  slug: string;
  number: number;
  /** "First edition", "Second edition"… */
  name: string;
  year: number;
  format: string;
  date: string;
  dateTime: string;
  hours: string;
  venue: string;
  room?: string;
  summary: string;
  body: string[];
  /** The photo used on cards, the journal and social previews. */
  cover?: string;
  photos: ArtBlossomPhoto[];
  /** The full album, e.g. a shared Google Drive folder. */
  album: { href: string; count: number; label: string } | null;
  /** Verified figures only (taken from the platform's own insights). */
  reach?: { label: string; value: string }[];
  reachNote?: string;
};

export const artblossomSeries = {
  title: "ArtBlossom",
  tagline: "A student art exhibition, one edition at a time.",
  intro:
    "ArtBlossom is a Mind Over Numb initiative that gives student artists a wall, an audience and a night of their own. Each edition brings new work, new artists and a live auction.",
  instagram: { href: "https://www.instagram.com/artblossom.collective/", label: "@artblossom.collective" },
  /** Shown on the series page until the next edition is confirmed. */
  next: {
    title: "The next edition is in the works.",
    copy: "Dates, venue and the open call for artists will be announced on Instagram and here first.",
  },
};

export const editions: ArtBlossomEdition[] = [
  {
    slug: "edition-01",
    number: 1,
    name: "First edition",
    year: 2026,
    format: "Student Art Exhibition & Live Auction",
    date: "18 May 2026",
    dateTime: "2026-05-18",
    hours: "15:00–20:00",
    venue: "KU Leuven Brussels Campus",
    room: "Hermes 1.119",
    summary:
      "Our student art exhibition and live auction brought creative expression and community together. A first chapter in showing what can happen when people make something together.",
    body: [
      "Our student art exhibition and live auction brought creative expression and community together. A first chapter in showing what can happen when people make something together.",
      "Painting, illustration, ink and sculpture filled the room for the afternoon and evening, alongside a live auction.",
    ],
    cover: "artists-with-their-work",
    photos: [
      { name: "artists-with-their-work", width: 1600, height: 1066, alt: "Two students smiling and holding up their paintings of trees under starry and cloudy skies.", caption: "Artists with their work" },
      { name: "golden-leaf-triptych", width: 1066, height: 1600, alt: "A three-panel green painting with a large golden leaf stretching across all three panels.", caption: "A golden leaf across three panels" },
      { name: "shards-of-blue", width: 1066, height: 1600, alt: "A small mosaic vase in blues and greens on a white table between dried flowers, with a label reading Shards of blue.", caption: "Shards of blue" },
      { name: "illustration-wall", width: 1600, height: 1066, alt: "A wall of illustrated portraits and moody night scenes, hung in rows.", caption: "The illustration wall" },
      { name: "ink-portrait", width: 1600, height: 1066, alt: "A black and white painting of a face looking upward beneath white branching lines.", caption: "Ink and acrylic, looking up" },
      { name: "painting-on-the-table", width: 1066, height: 1600, alt: "A large abstract painting of a fragmented city and dark water, laid flat on a table.", caption: "Laid flat for a closer look" },
      { name: "hanging-the-work", width: 1066, height: 1600, alt: "A student pressing a red painting onto the wall while hanging the exhibition.", caption: "Hanging the show" },
      { name: "visitors-at-the-wall", width: 1600, height: 1066, alt: "Visitors standing in front of a wall of photographs and paintings.", caption: "Visitors at the wall" },
      { name: "hands", width: 1600, height: 1062, alt: "A painting of two clasped hands in grey against dark, scratched texture.", caption: "Hands, in grey and black" },
      { name: "peace-sign", width: 1066, height: 1600, alt: "A smiling visitor in a burgundy headscarf making a peace sign beside the golden leaf painting.", caption: "Good energy in the room" },
      { name: "thumbs-up", width: 1066, height: 1600, alt: "A visitor with a backpack giving a thumbs up to the camera.", caption: "Thumbs up from the floor" },
      { name: "live-auction", width: 1600, height: 1066, alt: "The auctioneer in a black hoodie holding a gavel and speaking with a guest.", caption: "The live auction" },
    ],
    album: {
      href: "https://drive.google.com/drive/folders/1VloAXiRwXns6thugi4Q5SurIidVk2ngs",
      count: 50,
      label: "ArtBlossom First Edition Pictures",
    },
    reach: [
      { label: "Instagram views", value: "13,195" },
      { label: "Accounts reached", value: "3,006" },
      { label: "Audience aged 18–24", value: "57.6%" },
    ],
    reachNote: "Instagram insights, 21 April – 20 May 2026.",
  },
];

/** Newest first. */
export const editionsNewestFirst = () => [...editions].sort((a, b) => b.dateTime.localeCompare(a.dateTime));

/** Editions grouped by year, newest year first. */
export function editionsByYear() {
  const years = new Map<number, ArtBlossomEdition[]>();
  for (const edition of editionsNewestFirst()) {
    years.set(edition.year, [...(years.get(edition.year) ?? []), edition]);
  }
  return [...years.entries()].map(([year, list]) => ({ year, editions: list }));
}

export const getEdition = (slug: string) => editions.find((edition) => edition.slug === slug);
export const editionHref = (edition: ArtBlossomEdition) => `/artblossom/${edition.slug}`;
export const photoSrc = (edition: ArtBlossomEdition, name: string, size: 800 | 1600 = 1600) =>
  `/images/artblossom/${edition.slug}/${name}-${size}.webp`;
export const editionNumber = (edition: ArtBlossomEdition) => String(edition.number).padStart(2, "0");
