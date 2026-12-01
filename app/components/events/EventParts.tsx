import Link from "next/link";
import { dateParts, eventStatus, googleCalendarHref, icsHref, statusLabel, type MonEvent } from "../../content/events";
import { pillarById } from "../../content/pillars";
import { ExternalLink, Spark } from "../editorial";

/** The event's approved poster, or a typographic plate when there is none. */
export function EventVisual({ event, priority = false, className = "" }: { event: MonEvent; priority?: boolean; className?: string }) {
  if (event.poster) {
    return (
      <img
        className={`event-visual event-poster ${className}`}
        src={event.poster.src}
        alt={event.poster.alt}
        width={event.poster.width}
        height={event.poster.height}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
      />
    );
  }
  const { tone, top, word } = event.plate;
  return (
    <div className={`event-visual plate plate-${tone} plate-landscape ${className}`} aria-hidden="true">
      <span>{top}</span>
      <Spark />
      <strong>{word.split(" ").map((part) => <span className="plate-word" key={part}>{part}</span>)}</strong>
    </div>
  );
}

export function DateBlock({ event }: { event: MonEvent }) {
  if (!event.start) {
    return (
      <div className="date-block is-tba">
        <span className="date-day">TBA</span>
        <span className="date-month">Date to come</span>
      </div>
    );
  }
  const parts = dateParts(event.start);
  return (
    <time className="date-block" dateTime={event.start}>
      <span className="date-day">{parts.day}</span>
      <span className="date-month">{parts.weekday} · {parts.month} {parts.year}</span>
    </time>
  );
}

export function PillarTag({ event }: { event: MonEvent }) {
  const pillar = pillarById(event.pillar);
  return <span className="pillar-tag" data-pillar={pillar.id}>{pillar.title}</span>;
}

export function RegisterButton({ event, className = "" }: { event: MonEvent; className?: string }) {
  if (!event.signUp || eventStatus(event) !== "Upcoming") return null;
  return (
    <ExternalLink href={event.signUp} className={`button button-register ${className}`}>
      Sign up for {event.title.replace(/^MON /, "")}
    </ExternalLink>
  );
}

export function CalendarLinks({ event }: { event: MonEvent }) {
  const ics = icsHref(event);
  const google = googleCalendarHref(event);
  if (!ics || !google || eventStatus(event) !== "Upcoming") return null;
  return (
    <div className="calendar-links">
      <p className="label">Add to calendar</p>
      <a className="arrow-link" href={ics} download={`${event.slug}.ics`}>
        <span>Download .ics</span><span aria-hidden="true">↓</span>
      </a>
      <ExternalLink href={google}>Google Calendar</ExternalLink>
    </div>
  );
}

/** One line of the editorial listing. Used on the homepage and the Events page. */
export function EventRow({ event, heading: Heading = "h3" }: { event: MonEvent; heading?: "h2" | "h3" }) {
  const status = eventStatus(event);
  return (
    <article className="event-row" data-pillar={event.pillar} data-reveal>
      <DateBlock event={event} />
      <Link className="event-row-visual" href={`/events/${event.slug}`} tabIndex={-1} aria-hidden="true">
        <EventVisual event={event} />
      </Link>
      <div className="event-row-body">
        <div className="event-row-tags">
          <PillarTag event={event} />
          <span className="status-tag" data-status={statusLabel(event)}>{statusLabel(event)}</span>
          {event.series ? <span className="series-tag">Regular</span> : null}
        </div>
        <Heading className="event-row-title"><Link href={`/events/${event.slug}`}>{event.title}</Link></Heading>
        <p>{event.summary}</p>
        <dl className="facts">
          <div><dt>When</dt><dd>{event.when}</dd></div>
          <div><dt>Where</dt><dd>{event.where}</dd></div>
          {event.price ? <div><dt>Price</dt><dd>{event.price}</dd></div> : null}
        </dl>
      </div>
      <div className="event-row-actions">
        <RegisterButton event={event} />
        <Link className="arrow-link" href={`/events/${event.slug}`}>
          <span>{status === "Past event" && event.archive ? "See the recap" : "Event details"}</span><span aria-hidden="true">→</span>
        </Link>
      </div>
    </article>
  );
}
