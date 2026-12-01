import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLink, ExternalLink } from "../../components/editorial";
import { CalendarLinks, DateBlock, EventVisual, PillarTag, RegisterButton } from "../../components/events/EventParts";
import { SiteFooter } from "../../components/SiteFooter";
import { SiteHeader } from "../../components/SiteHeader";
import { eventStatus, events, getEvent, seriesDates, statusLabel, type MonEvent } from "../../content/events";
import { getSeries } from "../../content/series";
import { pillarById } from "../../content/pillars";
import { campusName, site } from "../../content/site";

// Event status (upcoming / past) depends on today's date, so refresh hourly.
export const revalidate = 3600;

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return events.map((event) => ({ slug: event.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const event = getEvent((await params).slug);
  if (!event) return { title: "Event not found" };
  return {
    title: event.title,
    description: `${event.summary} ${event.when}, ${event.where}.`,
    openGraph: {
      title: `${event.title} | Mind Over Numb`,
      description: event.summary,
      images: event.poster ? [{ url: event.poster.src, width: event.poster.width, height: event.poster.height, alt: event.poster.alt }] : undefined,
    },
  };
}

/** schema.org Event, built only from verified fields. */
function structuredData(event: MonEvent) {
  if (!event.start) return null;
  return {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    description: event.summary,
    startDate: event.start,
    endDate: event.end,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: { "@type": "Place", name: event.where, address: { "@type": "PostalAddress", addressLocality: event.city, addressCountry: "BE" } },
    organizer: { "@type": "Organization", name: "Mind Over Numb", sameAs: [site.instagram.href] },
  };
}

export default async function EventPage({ params }: Params) {
  const event = getEvent((await params).slug);
  if (!event) notFound();

  const status = eventStatus(event);
  const pillar = pillarById(event.pillar);
  const data = structuredData(event);
  const campus = campusName(event.campus);
  const recurring = event.series ? getSeries(event.series) : undefined;
  const allDates = recurring ? seriesDates(recurring.slug) : [];

  return (
    <>
      <SiteHeader />
      <main id="main" className="event-page" data-pillar={event.pillar}>
        {data ? <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} /> : null}
        <div className="wrap">
          <nav className="breadcrumb" aria-label="Breadcrumb">
            <Link href="/events">What’s on</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{event.title}</span>
          </nav>
        </div>

        <article className="wrap grid event-detail" aria-labelledby="event-title">
          <div className="event-detail-head">
            <div className="event-row-tags">
              <PillarTag event={event} />
              <span className="status-tag" data-status={statusLabel(event)}>{statusLabel(event)}</span>
              {event.series ? <span className="series-tag">Regular</span> : null}
            </div>
            <h1 id="event-title">{event.title}</h1>
            <p className="event-detail-lead">{event.summary}</p>
          </div>

          <figure className="event-detail-visual">
            <EventVisual event={event} priority />
          </figure>

          <div className="event-detail-body">
            <DateBlock event={event} />
            <dl className="facts">
              <div><dt>When</dt><dd>{event.start ? <time dateTime={event.start}>{event.when}</time> : event.when}</dd></div>
              <div><dt>Where</dt><dd>{event.where}</dd></div>
              {campus ? <div><dt>Campus</dt><dd>{campus}</dd></div> : null}
              <div><dt>Format</dt><dd>{event.format}</dd></div>
              <div><dt>Pillar</dt><dd>{pillar.title}</dd></div>
              {event.price ? <div><dt>Price</dt><dd>{event.price}</dd></div> : null}
            </dl>

            {event.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            {recurring?.menu ? (
              <div className="event-menu">
                <p className="label label-accent">{recurring.menu.label}</p>
                <ul>{recurring.menu.items.map((item) => <li key={item}>{item}</li>)}</ul>
              </div>
            ) : null}
            {event.note && status === "Upcoming" ? <p><strong>{event.note}</strong></p> : null}

            {status === "Upcoming" ? (
              <div className="event-register">
                {event.signUp ? (
                  <>
                    <RegisterButton event={event} className="button-wide" />
                    <p className="lf-small">Registration opens in a Google Form in a new tab.</p>
                  </>
                ) : (
                  <p className="event-dropin"><strong>No sign-up needed.</strong> Just drop by.</p>
                )}
                <CalendarLinks event={event} />
              </div>
            ) : null}

            {status === "In planning" ? (
              <div className="event-register">
                <p>This event is being planned. The date, place and registration link will appear here once confirmed.</p>
                <Link className="button" href="/contact?reason=events">Get event updates</Link>
                <ExternalLink href={site.instagram.href}>{`Follow ${site.instagram.label} for the date`}</ExternalLink>
              </div>
            ) : null}

            {status === "Past event" ? (
              <div className="event-register">
                <p>This event has taken place.</p>
                {event.archive ? <Link className="button" href={event.archive}>Read the recap</Link> : null}
              </div>
            ) : null}

            {recurring ? (
              <section className="event-series" aria-labelledby="series-title">
                <p className="label label-accent">A MON regular · {recurring.cadence}</p>
                <h2 id="series-title">Every date</h2>
                <ol className="series-dates">
                  {allDates.map((item) => (
                    <li key={item.slug}>
                      <Link href={`/events/${item.slug}`} aria-current={item.slug === event.slug ? "page" : undefined}>
                        <span>{item.when}</span>
                        <span className="series-date-status">{statusLabel(item)}</span>
                      </Link>
                    </li>
                  ))}
                </ol>
                <p className="lf-small">New dates are announced on Instagram first.</p>
                <ExternalLink href={site.instagram.href}>{`Follow ${site.instagram.label}`}</ExternalLink>
              </section>
            ) : null}

            <div className="event-contact">
              <p className="label">Questions or access needs?</p>
              <ArrowLink href="/contact?reason=events">Contact MON</ArrowLink>
            </div>
          </div>
        </article>

        <div className="wrap event-back">
          <ArrowLink href="/events">All events</ArrowLink>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
