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
  },
  {
    id: "connect",
    number: "02",
    title: "Connect",
    description: "Meet people over something you both enjoy and let the conversation take care of itself.",
    lead: "Meet through shared experiences instead of forced introductions.",
    examples: "Game Night · community sessions · peer circles · shared meals",
    details: ["Game Night and relaxed social sessions", "Peer community circles", "Shared meals and creative gatherings", "Accountability check-ins", "Space to step away and come back without shame"],
  },
  {
    id: "move",
    number: "03",
    title: "Move",
    description: "Feel good in your body, boost your energy and explore the world around you.",
    lead: "Reconnect with your body, energy and surroundings.",
    examples: "Dance · sports · walks · yoga · somatic exercises · low-pressure movement",
    details: ["Dance and music-led movement", "Team and social sports", "Walks and outdoor sessions", "Yoga and mindful movement", "Activities built for different comfort levels"],
  },
  {
    id: "grow",
    number: "04",
    title: "Grow",
    description: "Build confidence by learning, contributing and discovering what you're capable of.",
    lead: "Build confidence through small choices, useful skills and contribution.",
    examples: "Study sessions · talks · workshops · volunteering · accountability",
    details: ["Study sessions and skill sharing", "Talks and practical workshops", "Community volunteering projects", "Youth-led event and hosting roles", "Wellbeing conversations with qualified professionals"],
  },
];

export const pillarById = (id: PillarId) => pillars.find((pillar) => pillar.id === id)!;
