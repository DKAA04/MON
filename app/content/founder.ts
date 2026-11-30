/**
 * The founder's note.
 *
 * Only verified wording belongs here. The headline comes from MON's own
 * founder's-note design reference. The full text of the note was not found in
 * the project files, backups or history, so `paragraphs` is empty: the site
 * shows the headline and links to the full story without inventing anything.
 *
 * To publish the full note, paste the original paragraphs into `paragraphs`
 * (one string per paragraph), optionally add `pullQuote`, and confirm the
 * `name`, `role` and `portrait` fields. Everything renders automatically.
 */
export const founder = {
  eyebrow: "A note from the founder",
  headline: { first: "I wanted to build", second: "what I once needed." },
  /** Confirm before publishing. Leave null to show the note without a name. */
  name: null as string | null,
  role: "Founder, Mind Over Numb",
  portrait: null as null | { src: string; width: number; height: number; alt: string },
  paragraphs: [] as string[],
  pullQuote: null as string | null,
};

export const founderNoteIsComplete = () => founder.paragraphs.length > 0;
