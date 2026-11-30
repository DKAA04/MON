/**
 * ArtBlossom × MON archive.
 *
 * To publish photographs once they are selected and cleared for use:
 * 1. Put the files in `public/images/artblossom/`.
 * 2. Add one entry per photograph to `artblossomPhotos` below, with its real
 *    pixel dimensions, a description for screen readers and a short caption.
 * The exhibition page switches from the typographic wall to the photographic
 * hang automatically. Layout positions repeat every six photographs.
 */
export type ExhibitionPhoto = {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
};

export const artblossomPhotos: ExhibitionPhoto[] = [];

export const artblossom = {
  title: "ArtBlossom × MON",
  format: "Student Art Exhibition & Live Auction",
  date: "18 May 2026",
  dateTime: "2026-05-18",
  shortDate: "18.05.2026",
  venue: "KU Leuven Brussels Campus",
  room: "Hermes 1.119",
  hours: "15:00–20:00",
  instagram: "https://www.instagram.com/artblossom.collective/",
};
