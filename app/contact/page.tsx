import type { Metadata } from "next";
import Link from "next/link";
import { PageOpener } from "../components/editorial";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { TeamCallout } from "../components/team/TeamCallout";
import { site } from "../content/site";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = {
  title: "Join Us",
  description: "Come to an event, join the community, volunteer, join the team or explore a partnership with Mind Over Numb.",
};

const pathways = [
  { id: "attend", who: "Community members", title: "Come to an event", copy: "Pick a date on the calendar, sign up and come with friends or on your own.", href: "/events", cta: "See what’s on" },
  { id: "volunteer", who: "Volunteers", title: "Host, create, welcome", copy: "Welcome and peer hosts, creative facilitators, content and outreach, wellbeing professionals. You do not need to arrive as an expert.", href: "/contact?reason=volunteer#message-form", cta: "Volunteer with MON" },
  { id: "collaborate", who: "Collaborators", title: "Bring an idea", copy: "A workshop, a room, a skill or a project that could become a MON event.", href: "/contact?reason=programs#message-form", cta: "Suggest a program" },
  { id: "partner", who: "Partners", title: "Work with MON", copy: "Universities, cultural organisations and institutions who want to build something with the community.", href: "/contact?reason=partnership#message-form", cta: "Explore a partnership" },
];

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<{ reason?: string | string[] }>;
}) {
  const params = await searchParams;
  const requestedReason = Array.isArray(params.reason) ? params.reason[0] : params.reason;

  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageOpener
          label="Join us · Contact"
          meta={site.places}
          title={<>Let’s make something <em>meaningful</em>.</>}
          intro="Join a future session, volunteer your skills or talk to us about a partnership. A simple first message is enough."
        />

        <section className="wrap join-pathways" aria-labelledby="pathways-title">
          <h2 id="pathways-title" className="sr-only">Ways to take part</h2>
          <ol className="grid pathways-grid">
            {pathways.map((pathway, index) => (
              <li className="join-card" key={pathway.id} data-reveal>
                <p className="label"><span aria-hidden="true">0{index + 1} · </span>{pathway.who}</p>
                <h3>{pathway.title}</h3>
                <p>{pathway.copy}</p>
                <Link className="arrow-link" href={pathway.href}><span>{pathway.cta}</span><span aria-hidden="true">→</span></Link>
              </li>
            ))}
          </ol>
        </section>

        <div className="wrap contact-team">
          <TeamCallout />
        </div>

        <section className="contact" id="message-form" aria-labelledby="contact-title">
          <div className="grid contact-grid">
            <div className="contact-aside on-dark">
              <p className="label">Start here</p>
              <h2 id="contact-title">You don’t need a perfect <em>pitch</em>.</h2>
              <p>
                Tell us what brought you here and what you would like to explore.
                We’ll keep the conversation human.
              </p>
              <dl className="contact-channels">
                <div>
                  <dt>Email</dt>
                  <dd><a href={`mailto:${site.email}`}>{site.email}</a></dd>
                </div>
                <div>
                  <dt>Contact MON on WhatsApp</dt>
                  <dd><a href={site.whatsapp.href} target="_blank" rel="noopener noreferrer">{site.whatsapp.label}<span className="sr-only"> (opens in a new tab)</span></a></dd>
                </div>
                <div>
                  <dt>ArtBlossom on Instagram</dt>
                  <dd><a href={site.artblossomInstagram.href} target="_blank" rel="noopener noreferrer">{site.artblossomInstagram.label}<span className="sr-only"> (opens in a new tab)</span></a></dd>
                </div>
                <div>
                  <dt>MON on Instagram</dt>
                  <dd><a href={site.instagram.href} target="_blank" rel="noopener noreferrer">{site.instagram.label}<span className="sr-only"> (opens in a new tab)</span></a></dd>
                </div>
              </dl>
            </div>
            <div className="contact-form-column">
              <ContactForm initialReason={requestedReason} key={requestedReason ?? "default"} />
            </div>
          </div>
        </section>

        <section className="care-note band-burgundy" aria-labelledby="care-note-title">
          <div className="wrap grid care-note-grid">
            <h2 id="care-note-title">Need urgent support?</h2>
            <p>
              Mind Over Numb is a community initiative, not an emergency or
              clinical service. If you or someone else is in immediate danger,
              contact your local emergency service or a trusted person now.
            </p>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
