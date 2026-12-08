/** The four MON pillars. Copy comes from the existing site; examples are the programme MON describes, not confirmed dates. */
export type PillarId = "create" | "connect" | "move" | "grow";

export type Pillar = {
  id: PillarId;
  number: string;
  title: string;
  description: string;
  lead: string;
  examples: string;
  details: string[];
  /** Photo for the pillar's card on the homepage. For now these are ArtBlossom photos; swap in pillar photos when there are some. */
  photo: { src: string; alt: string };
};

export const pillars: Pillar[] = [
  {
    id: "create",
    number: "01",
    title: "Create",
    description: "Make things for the fun of it. No experience needed.",
    lead: "Make something before you decide whether you are good at it.",
    examples: "Painting · photography · exhibitions · cooking · open mics · jam sessions",
    details: ["Painting, photography and collaborative art", "Art exhibitions and creative showcases", "Open mics and jam sessions", "Cooking and shared making", "Low-pressure workshops for first attempts"],
    photo: { src: "/images/artblossom/edition-01/artists-with-their-work-1600.webp", alt: "Two students smiling and holding up their paintings of trees under starry skies." },
  },
  {
    id: "connect",
    number: "02",
    title: "Connect",
    description: "Meet people over something you both enjoy and let the conversation take care of itself.",
    lead: "Meet through shared experiences instead of forced introductions.",
    examples: "Game Night · community sessions · peer circles · shared meals",
    details: ["Game Night and relaxed social sessions", "Peer community circles", "Shared meals and creative gatherings", "Accountability check-ins", "Space to step away and come back without shame"],
    photo: { src: "/images/artblossom/edition-01/between-the-tables-1600.webp", alt: "Visitors holding drinks talk beside a table of artworks." },
  },
  {
    id: "move",
    number: "03",
    title: "Move",
    description: "Feel good in your body, boost your energy and explore the world around you.",
    lead: "Reconnect with your body, energy and surroundings.",
    examples: "Dance · sports · walks · yoga · somatic exercises · low-pressure movement",
    details: ["Dance and music-led movement", "Team and social sports", "Walks and outdoor sessions", "Yoga and mindful movement", "Activities built for different comfort levels"],
    photo: { src: "/images/artblossom/edition-01/on-the-decks-1600.webp", alt: "Two young men laugh over a DJ controller by the courtyard windows." },
  },
  {
    id: "grow",
    number: "04",
    title: "Grow",
    description: "Build confidence by learning, contributing and discovering what you're capable of.",
    lead: "Build confidence through small choices, useful skills and contribution.",
    examples: "Study sessions · talks · workshops · volunteering · accountability",
    details: ["Study sessions and skill sharing", "Talks and practical workshops", "Community volunteering projects", "Youth-led event and hosting roles", "Wellbeing conversations with qualified professionals"],
    photo: { src: "/images/artblossom/edition-01/hanging-the-photo-wall-1600.webp", alt: "A student pins large photographs to the wall while hanging an exhibition." },
  },
];

export const pillarById = (id: PillarId) => pillars.find((pillar) => pillar.id === id)!;
