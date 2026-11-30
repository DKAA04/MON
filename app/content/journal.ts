import type { PillarId } from "./pillars";

/**
 * The MON Journal: recaps, photo essays and community stories.
 * Add an entry only when the story, date and any photographs are real and approved.
 */
export type JournalEntry = {
  slug: string;
  href: string;
  issue: string;
  title: string;
  titleEm?: string;
  kind: string;
  pillar: PillarId;
  date: string;
  dateTime: string;
  place: string;
  summary: string;
  /** Optional cover photograph (approved for publication). */
  image?: { src: string; width: number; height: number; alt: string };
};

export const journal: JournalEntry[] = [
  {
    slug: "artblossom",
    href: "/artblossom/edition-01",
    issue: "001",
    title: "ArtBlossom",
    titleEm: "× MON",
    kind: "Event recap",
    pillar: "create",
    date: "18 May 2026",
    dateTime: "2026-05-18",
    place: "KU Leuven Brussels",
    summary: "Our student art exhibition and live auction brought creative expression and community together. A first chapter in showing what can happen when people make something together.",
    image: {
      src: "/images/artblossom/edition-01/artists-with-their-work-1600.webp",
      width: 1600,
      height: 1066,
      alt: "Two students smiling and holding up their paintings at ArtBlossom.",
    },
  },
];
