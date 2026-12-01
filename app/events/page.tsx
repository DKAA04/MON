import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLink, ExternalLink, Folio, PageOpener } from "../components/editorial";
import { EventRow } from "../components/events/EventParts";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { eventStatus, pastEvents, plannedEvents, seriesDates, statusLabel, upcomingEvents } from "../content/events";
import { pillarById } from "../content/pillars";
import { series } from "../content/series";
import { site } from "../content/site";

// Event status (upcoming / past) depends on today's date, so refresh hourly.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: "What’s On",
  description: "Upcoming Mind Over Numb community events in Brussels: dates, locations, prices and registration links.",
};

const formats = [
  { name: "Art Exhibitions", type: "Create", copy: "Future exhibitions and shared creative showcases. New dates will be announced when confirmed.", plate: "plate-burgundy plate-portrait" },
  { name: "Game Night", type: "Connect", copy: "Board games, quizzes and low-pressure ways to meet people without needing a perfect introduction.", plate: "plate-raw plate-square" },
  { name: "Open Mic", type: "Create", copy: "Music, poetry, unfinished work and first attempts are welcome. Participation is always optional.", plate: "plate-ink plate-portrait" },
  { name: "Creative Studio", type: "Grow", copy: "A guided making session with painting, photography, collage or another shared creative practice.", plate: "plate-chartreuse plate-landscape" },
];

export default function EventsPage() {
  const upcoming = upcomingEvents();
  const planned = plannedEvents();
  const past = pastEvents();

  return (
    <>
      <SiteHeader />
      <main id="main">
        <PageOpener
          label="What’s on / upcoming dates"
          meta={site.places}
          title={<>Plans worth leaving the <em>house</em> for.</>}
          intro="This is the official place for confirmed MON dates, registration links, locations and prices. Times are Brussels time."
        >
          <nav className="opener-index" aria-label="On this page">
            <a href="#upcoming">Upcoming</a>
            {series.length ? <a href="#regulars">Regulars</a> : null}
            {planned.length ? <a href="#planning">In planning</a> : null}
            {past.length ? <a href="#past">Past events</a> : null}
          </nav>
        </PageOpener>

        <section className="wrap events-group" id="upcoming" aria-labelledby="upcoming-title">
          <Folio label="Upcoming" meta={`${upcoming.length} confirmed`} />
          <h2 id="upcoming-title" className="sr-only">Upcoming events</h2>
          {upcoming.length ? (
            <div className="event-list">
              {upcoming.map((event) => <EventRow event={event} key={event.slug} />)}
            </div>
          ) : (
            <div className="events-empty">
              <p className="label label-accent">No dates announced right now</p>
              <h3>New dates are on their way.</h3>
              <p>We’re planning more ways to create, connect, move and grow. Dates and registration details will be added once confirmed.</p>
              <div className="actions">
                <Link className="button" href="/contact?reason=events">Get event updates</Link>
                <ExternalLink href={site.instagram.href}>{`Follow ${site.instagram.label}`}</ExternalLink>
                <ArrowLink href="/journal">Explore past events</ArrowLink>
              </div>
            </div>
          )}
        </section>

        {series.length ? (
          <section className="wrap events-group regulars" id="regulars" aria-labelledby="regulars-title">
            <Folio label="Regulars" meta="Recurring activities" />
            <h2 id="regulars-title" className="sr-only">Regular activities</h2>
            {series.map((item) => {
              const dates = seriesDates(item.slug);
              const next = dates.find((date) => eventStatus(date) === "Upcoming");
              const previous = dates.filter((date) => eventStatus(date) === "Past event").reverse();
              return (
                <article className="regular" id={item.slug} key={item.slug} data-pillar={item.pillar} aria-labelledby={`${item.slug}-title`}>
                  {item.poster ? (
                    <img className="regular-poster" src={item.poster.src} alt={item.poster.alt} width={item.poster.width} height={item.poster.height} loading="lazy" decoding="async" />
                  ) : null}
                  <div className="regular-body">
                    <p className="regular-meta">
                      <span className="pillar-tag" data-pillar={item.pillar}>{pillarById(item.pillar).title}</span>
                      <span>{item.cadence}</span>
                    </p>
                    <h3 id={`${item.slug}-title`}>{item.title.replace(/^MON /, "")}</h3>
                    <p className="regular-tagline">{item.tagline}</p>
                    <p>{item.summary}</p>
                    {item.menu ? (
                      <ul className="regular-menu" aria-label={item.menu.label}>
                        {item.menu.items.map((food) => <li key={food}>{food}</li>)}
                      </ul>
                    ) : null}
                    <dl className="facts">
                      <div><dt>Where</dt><dd>{item.where}</dd></div>
                      <div><dt>Hours</dt><dd>{item.startTime}–{item.endTime}</dd></div>
                    </dl>
                    <div className="regular-next">
                      <p className="label label-accent">Next date</p>
                      {next ? (
                        <Link className="regular-next-link" href={`/events/${next.slug}`}>
                          <span>{next.when}</span>
                          <span className="status-tag" data-status={statusLabel(next)}>{statusLabel(next)}</span>
                        </Link>
                      ) : (
                        <p>To be announced. <a href={site.instagram.href} target="_blank" rel="noopener noreferrer">Follow {site.instagram.label}<span className="sr-only"> (opens in a new tab)</span></a> for the next one.</p>
                      )}
                    </div>
                    {previous.length ? (
                      <div className="regular-past">
                        <p className="label">Previous dates</p>
                        <ul>
                          {previous.map((date) => (
                            <li key={date.slug}><Link href={`/events/${date.slug}`}>{date.when.replace(/ · .*/, "")}</Link></li>
                          ))}
                        </ul>
                      </div>
                    ) : null}
                  </div>
                </article>
              );
            })}
          </section>
        ) : null}

        {planned.length ? (
          <section className="wrap events-group" id="planning" aria-labelledby="planning-title">
            <Folio label="In planning" meta="Dates to be announced" />
            <h2 id="planning-title" className="sr-only">Events in planning</h2>
            <div className="event-list">
              {planned.map((event) => <EventRow event={event} key={event.slug} />)}
            </div>
          </section>
        ) : null}

        {past.length ? (
          <section className="wrap events-group" id="past" aria-labelledby="past-title">
            <Folio label="Past events" meta="From the archive" />
            <h2 id="past-title" className="sr-only">Past events</h2>
            <div className="event-list is-past">
              {past.map((event) => <EventRow event={event} key={event.slug} />)}
            </div>
          </section>
        ) : null}

        <section className="formats section" aria-labelledby="formats-title">
          <div className="wrap">
            <Folio label="In development" meta="Planned formats" />
            <div className="grid formats-grid">
              <header className="formats-heading">
                <h2 id="formats-title">Event formats we are <em>building</em>.</h2>
                <p>These are planned formats, not confirmed dates. Each becomes official only when its full event information appears above.</p>
              </header>
              {formats.map((format, index) => (
                <article className="format" key={format.name} data-reveal>
                  <div className="format-title">
                    <p className="label">0{index + 1} / {format.type}</p>
                    <h3>{format.name}</h3>
                  </div>
                  <div className={`plate ${format.plate}`} aria-hidden="true">
                    <span>0{index + 1}</span>
                    <strong>{format.name.split(" ").map((word) => <span className="plate-word" key={word}>{word}</span>)}</strong>
                  </div>
                  <p className="format-copy">{format.copy}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="callout band-chartreuse" aria-labelledby="host-title">
          <div className="wrap">
            <Folio label="Host or collaborate" />
            <h2 id="host-title">Have a room, skill or idea that could become a MON event?</h2>
            <div className="actions">
              <Link className="button" href="/contact?reason=partnership">Start a conversation</Link>
              <a className="arrow-link" href={site.artblossomInstagram.href} target="_blank" rel="noopener noreferrer">
                <span>Follow {site.artblossomInstagram.label}</span><span aria-hidden="true">↗</span><span className="sr-only"> (opens in a new tab)</span>
              </a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
