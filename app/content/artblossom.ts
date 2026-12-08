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
  /** More photos from the album. They appear only in the 3D photo dome, alongside `photos`. */
  moreFromTheDay?: ArtBlossomPhoto[];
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
    moreFromTheDay: [
      { name: "hanging-the-photo-wall", width: 1600, height: 1066, alt: "A student pins large photographs to the wall while two visitors sit on the low stage.", caption: "Hanging the photo wall" },
      { name: "calling-the-next-bid", width: 1600, height: 1066, alt: "The auctioneer in a black hoodie and sunglasses points across the room in front of the photo wall.", caption: "Calling the next bid" },
      { name: "gathered-for-the-auction", width: 1600, height: 1066, alt: "Visitors seen from behind gather near the stage, facing the photo wall.", caption: "Gathered for the auction" },
      { name: "contour-relief", width: 1066, height: 1600, alt: "A sand-coloured relief panel of raised contour lines stands on a table between strands of pink flowers.", caption: "Contour lines in relief" },
      { name: "drinks-table", width: 1600, height: 1067, alt: "A volunteer in black stands behind a table lined with rows of drink cans and bottles.", caption: "Drinks, ready for the evening" },
      { name: "in-the-courtyard", width: 1067, height: 1600, alt: "A smiling woman with long wavy hair and turquoise earrings, photographed against green leaves in the courtyard.", caption: "In the courtyard" },
      { name: "browsing-the-prints", width: 1066, height: 1600, alt: "A visitor in a white beanie looks down at prints on a long table while a woman in a burgundy headscarf smiles nearby.", caption: "Browsing the prints" },
      { name: "illustrations-in-print", width: 1600, height: 1066, alt: "Eight illustrated character prints on a table, from a girl with crows to a small figure at an airport window.", caption: "Illustrations in print" },
      { name: "black-and-white-laid-flat", width: 1066, height: 1600, alt: "Black and white paintings of curled-up figures laid along a white table, each with a name card.", caption: "Black and white, laid flat" },
      { name: "arranging-the-prints", width: 1600, height: 1066, alt: "A person in a black hoodie arranges rows of prints across the tables.", caption: "Arranging the prints" },
      { name: "sold", width: 1066, height: 1600, alt: "The auctioneer grins as he brings a wooden gavel down on the table.", caption: "Sold" },
      { name: "arm-in-arm", width: 1066, height: 1600, alt: "Two women in black pose arm in arm in front of a screen showing hairstyles.", caption: "Arm in arm" },
      { name: "between-the-tables", width: 1600, height: 1066, alt: "Visitors holding drinks talk beside a table of black and white works.", caption: "Between the tables" },
      { name: "on-the-decks", width: 1600, height: 816, alt: "Two young men laugh over a DJ controller and a laptop by the courtyard windows.", caption: "On the decks" },
      { name: "under-the-photo-wall", width: 1066, height: 1600, alt: "A visitor crouches, smiling, beneath a wall of photographs while others talk in the foreground.", caption: "Under the photo wall" },
      { name: "a-closer-look", width: 1066, height: 1600, alt: "A visitor in a purple shawl studies the works on a table while others chat and pose behind.", caption: "A closer look" },
      { name: "pastry-queue", width: 1600, height: 1066, alt: "Visitors crowd around a pastry table with a wavy white mirror.", caption: "The pastry queue" },
      { name: "under-the-ceiling-lights", width: 1066, height: 1600, alt: "Two women, one in white and one in black, pose together under the patterned ceiling lights.", caption: "Under the ceiling lights" },
      { name: "all-smiles", width: 1066, height: 1600, alt: "A young man in a grey sweatshirt with a backpack smiles broadly at the camera.", caption: "All smiles" },
      { name: "desserts-are-served", width: 1066, height: 1600, alt: "A woman in a brown headscarf tilts her head and smiles behind trays of desserts.", caption: "Desserts are served" },
      { name: "passing-a-pastry", width: 1066, height: 1600, alt: "A gloved hand passes a pastry across the dessert table to a visitor in a patterned cap.", caption: "Passing a pastry" },
      { name: "setting-up", width: 1066, height: 1600, alt: "A woman in black moves a table in the quiet room before the doors open.", caption: "Setting up" },
      { name: "mirror-mirror", width: 1066, height: 1600, alt: "A woman in a brown headscarf adjusts a wavy white mirror while two visitors look on.", caption: "Mirror, mirror" },
      { name: "up-close-with-the-photographs", width: 1600, height: 1066, alt: "Visitors lean in to look at large photographs on the wall.", caption: "Up close with the photographs" },
    ],
    album: {
      href: "https://drive.google.com/drive/folders/1VloAXiRwXns6thugi4Q5SurIidVk2ngs",
      count: 90,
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
