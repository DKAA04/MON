import Link from "next/link";
import { ArrowLink, CroppedWordmark, ExternalLink, Folio, Portrait, Spark } from "./components/editorial";
import { CalendarLinks, EventRow, EventVisual, PillarTag, RegisterButton } from "./components/events/EventParts";
import { SiteFooter } from "./components/SiteFooter";
import { SiteHeader } from "./components/SiteHeader";
import { ScrollText } from "./components/editorial/ScrollText";
import { LogoScatter } from "./components/home/LogoScatter";
import { TeamCallout } from "./components/team/TeamCallout";
import { plannedEvents, upcomingEvents } from "./content/events";
import { founder } from "./content/founder";
import { journal } from "./content/journal";
import { pillars } from "./content/pillars";
import { site } from "./content/site";

// Event status (upcoming / past) depends on today's date, so refresh hourly.
export const revalidate = 3600;

const pathways = [
  { title: "Come to an event", copy: "Pick a date, sign up and come as you are. Come with friends or on your own.", href: "/events", cta: "See what’s on" },
  { title: "Join the community", copy: "Tell us you’re curious. A simple first message is enough.", href: "/contact?reason=join", cta: "Say hello" },
  { title: "Volunteer", copy: "Host, create, welcome people, share a skill or help MON reach the right community. You do not need to arrive as an expert.", href: "/contact?reason=volunteer", cta: "Volunteer with MON", roles: ["Welcome and peer hosts", "Creative facilitators", "Content and outreach", "Wellbeing professionals"] },
  { title: "Collaborate or partner", copy: "Have a room, skill or idea that could become a MON event? Let’s talk about it.", href: "/contact?reason=partnership", cta: "Partner with us" },
];

export default function Home() {
  const upcoming = upcomingEvents();
  const planned = plannedEvents();
  const [featured, ...moreUpcoming] = upcoming;
  const nextByPillar = (id: string) => upcoming.filter((event) => event.pillar === id).length;
  const story = journal[0];

  return (
    <>
      <SiteHeader />
      <main id="main" className="home">
        {/* 00 — The MON logo assembles from a tumbled pile as you scroll */}
        <LogoScatter />

        {/* 01 — Hero: one purpose, two compositions */}
        <section className="hero" aria-label="Introduction">
          <div className="hero-calm" data-show="calm">
            <div className="hero-calm-copy">
              <p className="kicker label-accent">Creativity. Community. Belonging.</p>
              <h1>Find your <em>spark</em>.</h1>
              <p className="hero-intro">Create, connect, move and grow with people who are figuring life out too.</p>
              <div className="actions">
                <Link className="button" href="/events">Find your next experience <span aria-hidden="true">→</span></Link>
                <ArrowLink href="/about">Discover MON</ArrowLink>
              </div>
            </div>
            <figure className="hero-calm-figure">
              <Portrait crop="hero" priority sizes="(min-width: 1024px) 50vw, 100vw" alt="Illustrated art prints laid out in rows on a white table" />
            </figure>
            <Spark className="hero-calm-spark spark-green" />
          </div>

          <div className="hero-active" data-show="active">
            <p className="kicker hero-active-kicker">Not just a community. A movement.</p>
            <h1 className="hero-words">
              {pillars.map((pillar) => (
                <span className="hero-word" data-pillar={pillar.id} key={pillar.id}>{pillar.title}.</span>
              ))}
            </h1>
            <figure className="hero-active-figure">
              <Portrait crop="hero" sizes="(min-width: 1024px) 34vw, 100vw" alt="Illustrated art prints laid out in rows on a white table" />
            </figure>
            <Spark className="hero-active-spark" />
            <Link className="hero-bar" href="/events">
              <span>Find your next experience</span>
              <span aria-hidden="true">↗</span>
            </Link>
          </div>

          <nav className="hero-index" aria-label="The four pillars">
            {pillars.map((pillar) => (
              <Link href={`/programs#${pillar.id}`} key={pillar.id} data-pillar={pillar.id}>
                <span aria-hidden="true">{pillar.number}</span>
                {pillar.title}
              </Link>
            ))}
          </nav>
        </section>

        <div className="marquee" data-show="active" aria-hidden="true">
          <div className="marquee-track">
            {[0, 1].map((copy) => (
              <span className="marquee-set" key={copy}>
                {pillars.map((pillar) => (
                  <span key={pillar.id}>{pillar.title} <Spark /></span>
                ))}
                <span>{site.places} <Spark /></span>
              </span>
            ))}
          </div>
        </div>

        {/* 02 — What's on */}
        <section className="home-events section" id="events" aria-labelledby="events-title">
          <div className="wrap">
            <Folio label="What’s on" meta="Upcoming · Brussels" />
            <header className="section-head">
              <h2 id="events-title">Put something good in the <em>calendar</em>.</h2>
              <ArrowLink href="/events">See all events</ArrowLink>
            </header>

            {featured ? (
              <article className="event-feature grid" data-pillar={featured.pillar} aria-labelledby="featured-event-title">
                <Link className="event-feature-visual" href={`/events/${featured.slug}`} tabIndex={-1} aria-hidden="true">
                  <EventVisual event={featured} />
                </Link>
                <div className="event-feature-body">
                  <div className="event-row-tags">
                    <p className="label label-accent">You’re invited</p>
                    <PillarTag event={featured} />
                  </div>
                  <h3 id="featured-event-title" className="event-feature-title">
                    <Link href={`/events/${featured.slug}`}>{featured.title}</Link>
                  </h3>
                  <p className="event-feature-lead">{featured.summary}</p>
                  {featured.body.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                  <dl className="facts">
                    <div><dt>When</dt><dd><time dateTime={featured.start}>{featured.when}</time></dd></div>
                    <div><dt>Where</dt><dd>{featured.where}</dd></div>
                    {featured.price ? <div><dt>Price</dt><dd>{featured.price}</dd></div> : null}
                  </dl>
                  {featured.note ? <p><strong>{featured.note}</strong></p> : null}
                  <div className="actions">
                    <RegisterButton event={featured} />
                    <ArrowLink href={`/events/${featured.slug}`}>Event details</ArrowLink>
                  </div>
                  <CalendarLinks event={featured} />
                </div>
              </article>
            ) : (
              <div className="events-empty">
                <p className="label label-accent">No dates announced right now</p>
                <h3>New dates are on their way.</h3>
                <p>We’re planning more ways to create, connect, move and grow. Dates and registration details are added here once confirmed.</p>
                <div className="actions">
                  <Link className="button" href="/contact?reason=events">Get event updates</Link>
                  <ArrowLink href="/journal">Explore past events</ArrowLink>
                </div>
              </div>
            )}

            {moreUpcoming.length + planned.length > 0 ? (
              <div className="event-list">
                {[...moreUpcoming, ...planned].map((event) => <EventRow event={event} key={event.slug} />)}
              </div>
            ) : null}
          </div>
        </section>

        {/* 03 — Why MON exists */}
        <section className="home-founder section longform" aria-labelledby="founder-title">
          <div className="wrap">
            <p className="kicker label-accent">Why MON exists</p>
            <div className="founder-display">
              <h2 id="founder-title" className="founder-headline">
                <span>{founder.headline.first}</span> <em>{founder.headline.second}</em>
              </h2>
              <Spark className="founder-spark spark-green" />
            </div>
            <div className="founder-split">
              <nav className="founder-index" aria-label="Read more about MON">
                <p className="label">On this page</p>
                <Link href="/about#story">Our story</Link>
                <Link href="/about#beliefs">Our beliefs</Link>
                <Link href="/about#pillars">Our community</Link>
              </nav>
              <div className="founder-copy">
                <p className="label">{founder.eyebrow}</p>
                <p className="founder-standfirst">Discover the story, purpose and people behind Mind Over Numb.</p>
                <ScrollText className="founder-excerpt" text="MON began with a simple frustration: people are often told to seek help only once everything has become *unbearable.* We want to create something *earlier.*" />
                <ArrowLink href="/about">Read our story</ArrowLink>
              </div>
            </div>
          </div>
        </section>

        <section className="mission band-sand" id="mission" aria-labelledby="mission-title">
          <div className="wrap grid mission-grid">
            <p className="label mission-label">What MON is</p>
            <h2 id="mission-title" data-reveal>Build a life that feels like <em>yours</em>.</h2>
            <ScrollText className="mission-lead" text="Mind Over Numb is a youth-led creative wellbeing community for young people who want more *colour,* *connection* and *energy* in their lives. Whether life feels a bit flat or you’re going through loss, burnout or a big change, there’s *room* *for* *you* *here.* It’s not therapy and there are no labels, just good people and things to do." />
            <p className="mission-aside">Go at your own pace. Show up when it feels right. Keep choosing yourself.</p>
          </div>
        </section>

        {/* 04 — The four pillars */}
        <section className="home-pillars section" id="pillars" aria-labelledby="pillars-title">
          <div className="wrap">
            <Folio label="The four pillars" meta="Create · Connect · Move · Grow" />
            <header className="section-head">
              <h2 id="pillars-title">Four ways to find your <em>spark</em>.</h2>
              <p>Sparks catch faster in good company. Actual things to do, new people to meet and good reasons to say yes.</p>
            </header>
            <ol className="pillar-list">
              {pillars.map((pillar) => {
                const next = nextByPillar(pillar.id);
                return (
                  <li key={pillar.id} data-pillar={pillar.id} data-reveal>
                    <Link className="pillar-row" href={`/programs#${pillar.id}`}>
                      <span className="pillar-number" aria-hidden="true">{pillar.number}</span>
                      <h3 className="pillar-name">{pillar.title}<span className="pillar-dot" aria-hidden="true">.</span></h3>
                      <div className="pillar-copy">
                        <p>{pillar.description}</p>
                        <p className="pillar-examples">{pillar.examples}</p>
                        {next ? <p className="pillar-next">{next} upcoming {next === 1 ? "event" : "events"}</p> : null}
                      </div>
                      <Spark className="pillar-spark" />
                    </Link>
                  </li>
                );
              })}
            </ol>
          </div>
        </section>

        {/* 05/06 — Community archive */}
        {story ? (
          <section className="home-archive band-burgundy" aria-labelledby="archive-title">
            <div className="wrap grid archive-grid">
              <p className="label archive-label">The MON Journal / Issue {story.issue} · {story.kind}</p>
              <h2 id="archive-title">{story.title} <em>{story.titleEm}</em></h2>
              <p className="archive-date"><time dateTime={story.dateTime}>{story.date}</time> · {story.place}</p>
              <div className="archive-copy">
                <p>{story.summary}</p>
                <div className="actions">
                  <ArrowLink href={story.href}>Read the recap</ArrowLink>
                  <ArrowLink href="/journal">Open the journal</ArrowLink>
                </div>
              </div>
              <div className="archive-day" aria-hidden="true" data-reveal>
                <strong>18</strong>
                <span>May<br />2026</span>
              </div>
            </div>
            <CroppedWordmark word="ARTBLOSSOM" />
          </section>
        ) : null}

        {/* Support, honestly framed */}
        <section className="support section" aria-labelledby="support-title">
          <div className="wrap grid support-grid">
            <div className="support-main">
              <p className="label label-accent">Extra support, when you want it</p>
              <h2 id="support-title">Connect with the right <em>professional</em>.</h2>
              <p>MON can help you understand the next step and connect you with an appropriate therapist, counsellor, support service or partner professional as the network grows.</p>
              <p className="boundary">MON does not diagnose, provide emergency care or replace treatment. If there is immediate danger, contact local emergency services.</p>
              <Link className="button" href="/contact?reason=professional-support">Ask for a professional connection</Link>
            </div>
            <aside className="support-bot" aria-labelledby="bot-title">
              <p className="label">MON Bot · coming soon</p>
              <h3 id="bot-title">A quick check-in to help you choose your first step.</h3>
              <p>The MON Bot will help you reflect, discover activities, find upcoming events and understand when professional support may be the better next step. It will not act as a therapist or crisis service.</p>
              <ArrowLink href="/contact?reason=app">Join the early-interest list</ArrowLink>
            </aside>
          </div>
        </section>

        {/* 07 — Participation */}
        <section className="participate section on-dark" id="volunteer" aria-labelledby="participate-title">
          <div className="wrap">
            <Folio label="Get involved" meta="Four ways in" />
            <header className="section-head">
              <h2 id="participate-title">Be part of <em>something</em>.</h2>
              <p>Every way in is different. Choose the one that fits you right now.</p>
            </header>
            <ol className="pathways">
              {pathways.map((pathway, index) => (
                <li className="pathway" key={pathway.title} data-reveal>
                  <span className="pathway-number" aria-hidden="true">0{index + 1}</span>
                  <h3>{pathway.title}</h3>
                  <p>{pathway.copy}</p>
                  {pathway.roles ? (
                    <ul className="pathway-roles" aria-label="Volunteer roles">
                      {pathway.roles.map((role) => <li key={role}>{role}</li>)}
                    </ul>
                  ) : null}
                  <ArrowLink href={pathway.href}>{pathway.cta}</ArrowLink>
                </li>
              ))}
            </ol>
            <TeamCallout />
          </div>
        </section>

        <section className="closing band-fuchsia" aria-labelledby="closing-title">
          <div className="wrap">
            <Folio label="Join the MON community" meta={site.places} />
            <h2 id="closing-title">Every spark starts small.</h2>
            <div className="actions">
              <ArrowLink href="/contact" className="arrow-link-lead">Start a conversation</ArrowLink>
              <ExternalLink href={site.instagram.href} className="arrow-link arrow-link-lead">{`Follow ${site.instagram.label}`}</ExternalLink>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
