/**
 * Organisation-wide facts. Everything here is already published on the site;
 * change it in one place.
 */
export const site = {
  name: "Mind Over Numb",
  short: "MON",
  tagline: "A youth-led creative wellbeing community.",
  places: "Brussels · Luxembourg",
  email: "n.haririan@mindovernumb.org",
  whatsapp: { href: "https://wa.me/971581407650", label: "+971 58 140 7650" },
  /** Recruitment: joining the team behind MON. Separate from the contact form (sessions, volunteering skills, partnerships). */
  teamForm: {
    href: "https://docs.google.com/forms/d/e/1FAIpQLSfpK38GvjPfdymuHI85UZUKNVZarot3xDdDzR_B5UAYq8AzBA/viewform",
    label: "Team Interests & Involvement Form",
  },
  artblossomInstagram: { href: "https://www.instagram.com/artblossom.collective/", label: "@artblossom.collective" },
  /** The MON Instagram handle is not confirmed yet (the Friendsgiving poster shows @mon.brussels). Set it here once approved. */
  instagram: null as null | { href: string; label: string },
  timeZone: "Europe/Brussels",
};

/**
 * Campus structure, ready for more locations. Only `active` campuses are shown
 * to visitors; a selector appears only when more than one is active.
 */
export type Campus = {
  id: string;
  name: string;
  city: string;
  status: "active" | "planned";
};

export const campuses: Campus[] = [
  { id: "ku-leuven-brussels", name: "KU Leuven Brussels Campus", city: "Brussels", status: "active" },
];

export const activeCampuses = () => campuses.filter((campus) => campus.status === "active");
export const campusName = (id?: string) => campuses.find((campus) => campus.id === id)?.name;
