import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLink, Folio, PageOpener, Spark } from "../components/editorial";
import { SiteFooter } from "../components/SiteFooter";
import { SiteHeader } from "../components/SiteHeader";
import { journal } from "../content/journal";
import { pillarById } from "../content/pillars";

export const metadata: Metadata = {
  title: "Journal",
  description: "The MON Journal: event recaps, photo essays and stories documenting the Mind Over Numb community as it grows.",
};

export default function JournalPage() {
  const [cover, ...rest] = journal;

  return (
    <>
      <SiteHeader />
      <main id="main" className="journal">
        <PageOpener
          label="The MON Journal"
          meta={`${journal.length} ${journal.length === 1 ? "entry" : "entries"} so far`}
          title={<>A record of what we <em>make</em> together.</>}
          intro="Recaps, photo essays and community stories, documenting MON as it grows. Every entry is a real gathering."
        />

        {cover ? (
          <section className="wrap journal-cover" aria-labelledby="cover-title">
            <Folio label={`Issue ${cover.issue} · Cover story`} meta={cover.kind} />
            <article className="grid journal-cover-grid" data-pillar={cover.pillar}>
              {cover.image ? (
                <Link className="journal-cover-photo" href={cover.href} tabIndex={-1} aria-hidden="true">
                  <img src={cover.image.src} alt="" width={cover.image.width} height={cover.image.height} decoding="async" />
                </Link>
              ) : (
                <Link className="journal-cover-plate plate plate-fuchsia" href={cover.href} tabIndex={-1} aria-hidden="true">
                  <span>{cover.title} {cover.titleEm}</span>
                  <Spark />
                  <b>18.05</b>
                  <span>{cover.place}</span>
                </Link>
              )}
              <div className="journal-cover-body">
                <p className="journal-meta">
                  <span className="pillar-tag" data-pillar={cover.pillar}>{pillarById(cover.pillar).title}</span>
                  <time dateTime={cover.dateTime}>{cover.date}</time>
                </p>
                <h2 id="cover-title"><Link href={cover.href}>{cover.title} <em>{cover.titleEm}</em></Link></h2>
                <p className="journal-cover-summary">{cover.summary}</p>
                <ArrowLink href={cover.href}>Read the recap</ArrowLink>
              </div>
            </article>
          </section>
        ) : null}

        {rest.length ? (
          <section className="wrap journal-index" aria-label="More entries">
            <Folio label="More from the archive" />
            <ol className="grid journal-grid">
              {rest.map((entry, index) => (
                <li className={`journal-card journal-card-${index % 4}`} key={entry.slug}>
                  <p className="journal-meta"><span>{entry.kind}</span><time dateTime={entry.dateTime}>{entry.date}</time></p>
                  <h3><Link href={entry.href}>{entry.title} {entry.titleEm}</Link></h3>
                  <p>{entry.summary}</p>
                </li>
              ))}
            </ol>
          </section>
        ) : null}

        <section className="journal-next band-sand section" aria-labelledby="next-title">
          <div className="wrap grid journal-next-grid">
            <p className="label">The next chapter</p>
            <h2 id="next-title">The archive grows with every <em>gathering</em>.</h2>
            <div className="journal-next-copy">
              <p>New recaps appear here after events, once their photographs and stories are ready to share.</p>
              <div className="actions">
                <Link className="button" href="/events">See what’s on</Link>
                <ArrowLink href="/contact?reason=hello">Share a story idea</ArrowLink>
              </div>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
