import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLink, ExternalLink, Folio, PageOpener, Portrait, Spark } from "../components/editorial";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { events, eventStatus } from "../content/events";
import { site } from "../content/site";
import { pillarById, pillars, type PillarId } from "../content/pillars";

// Event status (upcoming / past) depends on today's date, so refresh hourly.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "What We Do",
  description: "Create, connect, move and grow: the four pillars of the Mind Over Numb programme.",
};

function Details({ items }: { items: string[] }) {
  return (
    <ul className="detail-list">
      {items.map((detail) => <li key={detail}>{detail}</li>)}
    </ul>
  );
}

/** Real events linked to a pillar, newest first. */
function Related({ id }: { id: PillarId }) {
  // A recurring activity is listed once, linking to its Regulars entry.
  const seen = new Set<string>();
  const related = events
    .filter((event) => event.pillar === id)
    .filter((event) => !event.series || (!seen.has(event.series) && seen.add(event.series)))
    .map((event) => event.series
      ? { slug: event.series, title: event.title, href: `/events#${event.series}`, status: "Regular" }
      : { slug: event.slug, title: event.title, href: `/events/${event.slug}`, status: eventStatus(event) });
  if (!related.length) return null;
  return (
    <div className="related">
      <p className="label">{pillarById(id).title} at MON</p>
      <ul>
        {related.map((event) => (
          <li key={event.slug}>
            <Link href={event.href}>
              <span>{event.title}</span>
              <span className="related-status">{event.status}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function ProgramsPage() {
  const [create, connect, move, grow] = pillars;

  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageOpener
          label="What we do / the program"
          meta="Four pillars"
          title={<>Support, creativity and something real to <em>show up</em> for.</>}
          intro="MON is designed as a growing program, not one fixed format. Each activity connects to belonging, expression or agency."
        >
          <nav className="opener-index" aria-label="Program pillars">
            {pillars.map((pillar) => <a href={`#${pillar.id}`} key={pillar.id}>{pillar.title}</a>)}
          </nav>
        </PageOpener>

        {/* 01: full-height photograph beside a short description */}
        <section className="feature feature-create" id="create" data-pillar="create" aria-labelledby="create-title">
          <figure className="feature-photo">
            <Portrait crop="smile" sizes="(min-width: 900px) 58vw, 100vw" alt="Illustrated art prints laid out in rows on a white table" />
          </figure>
          <div className="feature-body band-sand">
            <span className="feature-number" aria-hidden="true">{create.number}</span>
            <h2 id="create-title">{create.title}<span className="pillar-dot">.</span></h2>
            <p className="feature-lead">{create.lead}</p>
            <Details items={create.details} />
            <Related id="create" />
          </div>
        </section>

        {/* 02: oversized number and two-column text */}
        <section className="feature-connect" id="connect" data-pillar="connect" aria-labelledby="connect-title">
          <div className="wrap grid connect-grid">
            <span className="connect-number" aria-hidden="true">{connect.number}</span>
            <h2 id="connect-title">{connect.title}<span className="pillar-dot">.</span></h2>
            <p className="feature-lead" data-reveal>{connect.lead}</p>
            <div className="connect-list"><Details items={connect.details} /><Related id="connect" /></div>
          </div>
        </section>

        {/* 03: wide typographic banner */}
        <section className="feature-move" id="move" data-pillar="move" aria-labelledby="move-title">
          <div className="move-banner band-chartreuse">
            <div className="wrap">
              <span aria-hidden="true">{move.number}</span>
              <h2 id="move-title">{move.title}</h2>
            </div>
          </div>
          <div className="wrap grid move-grid">
            <p className="feature-lead">{move.lead}</p>
            <div className="move-list"><Details items={move.details} /></div>
          </div>
        </section>

        {/* 04: featured spread across the full grid */}
        <section className="feature-grow on-dark" id="grow" data-pillar="grow" aria-labelledby="grow-title">
          <div className="wrap grid grow-grid">
            <span className="grow-number" aria-hidden="true">{grow.number}</span>
            <h2 id="grow-title"><em>{grow.title}</em></h2>
            <Spark className="grow-spark" />
            <p className="feature-lead">{grow.lead}</p>
            <div className="grow-list"><Details items={grow.details} /></div>
          </div>
        </section>

        <section className="callout section" aria-labelledby="sessions-title">
          <div className="wrap">
            <Folio label="How sessions work" />
            <h2 id="sessions-title">Show up in your <em>own</em> way.</h2>
            <div className="grid callout-grid">
              <p className="callout-lead">Come once or come often. Step away when you need to. You are welcome back without having to explain.</p>
              <div className="callout-aside">
                <p>Before each event, we will clearly share the format, who it is for, accessibility, cost and registration details.</p>
                <div className="actions">
                  <Link className="button" href="/events">View upcoming events</Link>
                  <ArrowLink href="/contact?reason=programs">Suggest a program</ArrowLink>
                  <ExternalLink href={site.teamForm.href}>Join the team</ExternalLink>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
